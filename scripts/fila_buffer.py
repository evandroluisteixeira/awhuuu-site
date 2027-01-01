#!/usr/bin/env python3
"""Publicação automática nas redes, sem créditos do Claude e sem ninguém postar à mão.

Roda no GitHub Actions toda hora (.github/workflows/publicar.yml):
  1. Monta a FILA a partir do próprio site:
     - matérias com o campo `carrossel` (pasta em img/posts/): carrossel no Instagram e no Facebook na hora
       da matéria, e a versão vertical (pasta tiktok/) no TikTok meia hora depois;
     - achados do lobo (src/_data/achadosDoLobo.json): Reel no Instagram e no Facebook ao meio-dia;
     - posts avulsos (src/_data/posts_avulsos.json): guias, produtos, vídeos nativos, avisos.
     Grava a fila em src/_data/fila.json (a página /bastidor/postar/ mostra a fila e o que já foi).
  2. Mantém o Buffer cheio: conta quantos posts estão agendados lá em cada rede (o plano grátis aceita 10 por rede)
     e agenda os próximos da fila até completar 10 em cada uma. O Buffer publica na hora certa. Cada item agendado fica registrado em
     src/_data/fila_estado.json, para nunca ir duas vezes.
Item cuja hora já passou sem ter entrado no Buffer não é publicado atrasado: fica marcado como "perdido" no estado.

Precisa do segredo BUFFER_API_KEY (Buffer > Settings > API > Personal key), que o Evandro grava em
GitHub > Settings > Secrets and variables > Actions. Sem a chave, só monta a fila (útil para conferir).

Painel de controle (14/12, pedido do Evandro): src/_data/controle.json guarda o que ele mandou fazer em cada post
(pausar, cancelar, mudar hora ou legenda). O robô aplica esses comandos ao montar a fila. Se o post já está no Buffer,
o robô apaga lá e, quando for o caso, agenda de novo com a hora ou a legenda nova. Desfazer = o painel tira o comando.

Uso local: python3 scripts/fila_buffer.py [--so-fila] [--simular]
"""
import hashlib
import datetime as dt
import glob
import json
import os
import re
import sys
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
RAW = "https://raw.githubusercontent.com/evandroluisteixeira/awhuuu-site/main/"
SITE = "https://awhuuu.com.br"
API = "https://api.buffer.com"
ORG = "6b06eba7e9318a348b74c223"
CANAIS = {"instagram": "6b06ecd68541f09ecb9d8ebf", "facebook": "6b12df298541f09ecb44c72b", "tiktok": "6b06edc68541f09ecb9d9c42"}
LIMITE_BUFFER = 10          # posts agendados ao mesmo tempo, por rede, no plano grátis
FOLGA_MIN = 10              # só agenda o que sai daqui a pelo menos 10 minutos
TROCA_HORAS = 24           # Buffer cheio: pendente que sai em até 24 h troca com o mais distante (que sai 24 h ou mais depois dele)
BRT = dt.timezone(dt.timedelta(hours=-3))
EDITORIAS = {"rota-666": "Rota 666", "hora-do-lobo": "Hora do Lobo", "mondo-bizarro": "Mondo Bizarro",
             "as-imortais": "As Imortais", "remendo": "Remendo", "fita-gasta": "Fita Gasta", "pedrada-do-dia": "Pedrada do Dia",
             "garagem": "Garagem", "trapos-e-bugigangas": "Trapos e Bugigangas"}
TAGS_ED = {"rota-666": "#historiadorock #casasdeshow", "hora-do-lobo": "#showhistorico #aovivo",
           "mondo-bizarro": "#lendasdorock #historiasdorock", "as-imortais": "#mulheresnorock",
           "remendo": "#cover #versoes", "fita-gasta": "#playlist #discos"}


def agora():
    return dt.datetime.now(BRT)


def quando(s):
    """'2026-12-09T23:58' ou '2026-12-09T23:58:00-03:00' -> datetime com fuso de Brasília."""
    s = str(s)[:16]
    return dt.datetime.fromisoformat(s).replace(tzinfo=BRT)


def frente(texto):
    """Campos simples do topo de uma matéria (title, date, resumo, editoria, carrossel...)."""
    m = re.match(r"---\n(.*?)\n---", texto, re.S)
    campos = {}
    for linha in (m.group(1) if m else "").splitlines():
        mm = re.match(r"^([a-z_]+):\s*(.*)$", linha)
        if mm and mm.group(2):
            v = mm.group(2).strip()
            if len(v) >= 2 and v[0] == v[-1] == '"':
                v = v[1:-1].replace('\\"', '"')
            campos[mm.group(1)] = v
    return campos


def imagens(pasta):
    base = os.path.join(RAIZ, "img", "posts", pasta)
    return [RAW + f"img/posts/{pasta}/{n}" for n in sorted(os.listdir(base)) if n.lower().endswith((".jpg", ".jpeg", ".png")) and not n.lower().startswith("story")] if os.path.isdir(base) else []


def campanha_clube():
    """Linha do Clube da Lua Cheia nas legendas das matérias (Bia, comercial:campanha-clube, 20/12/2026).
    Liga em src/_data/clube.json > campanha.ativa; vale até campanha.fim_legendas. Desfazer: ativa=false."""
    try:
        c = json.load(open(os.path.join(DADOS, "clube.json"), encoding="utf-8")).get("campanha") or {}
    except Exception:
        return None
    if not c.get("ativa"):
        return None
    return c


# Carrosséis do TikTok saem como vídeo (21/12/2026, infra:tiktok-fotos-em-video): o Buffer falha com fotos no
# TikTok desde ~19/12. scripts/tiktok_video.py monta o vídeo (img/posts/tiktok-video/) e aqui as fotos são
# trocadas por ele. Desligar: False (as fotos voltam a ir como foto; decidir pelos números se o Buffer consertar).
TIKTOK_FOTOS_EM_VIDEO = True


VIDEO_DA_MATERIA = True
FIM_CONVITE_BILHETE = "2027-01-03"
CONVITE_BILHETE = "🐺 Assine de graça o Bilhete do Lobo e ganhe o Mapa do Draugr em PDF: awhuuu.com.br/links"


def nome_video_tiktok(item_id):
    """materia:acabou-chorare:tiktok -> acabou-chorare.mp4; avulso:20261223T1930:tiktok -> avulso-20261223T1930.mp4"""
    nome = item_id[len("materia:"):] if item_id.startswith("materia:") else item_id
    nome = nome[:-len(":tiktok")] if nome.endswith(":tiktok") else nome
    return nome.replace(":", "-") + ".mp4"


def montar_fila(com_video=True):
    fila = []
    clube = campanha_clube()

    # 1. matérias com carrossel
    for f in glob.glob(os.path.join(RAIZ, "src", "materias", "*.md")):
        c = frente(open(f, encoding="utf-8").read())
        if not c.get("carrossel") or not c.get("date") or c.get("rascunho") == "true":
            continue
        slug = os.path.splitext(os.path.basename(f))[0]
        ed = c.get("editoria", "")
        url = f"{SITE}/{ed}/{slug}/" if ed else SITE
        nome_ed = EDITORIAS.get(ed, "")
        tags = f"#rock {TAGS_ED.get(ed, '#historiadorock')} #awhuuu"
        linhas_c = c.get("linha") or []
        if isinstance(linhas_c, str):
            linhas_c = [x.strip(" '\"") for x in linhas_c.strip("[]").split(",")]
        if "porao" in linhas_c:
            tags += " #underground"
        if c.get("cena") == "grande-florianopolis":
            tags += " #floripa #rocksc"
        resumo = c.get("legenda") or c.get("resumo") or c.get("title", "")
        q = quando(c["date"])
        fotos, fotos_tt = imagens(c["carrossel"]), imagens(c["carrossel"] + "/tiktok")
        cab = f"{nome_ed}. " if nome_ed else ""
        if c.get("serie"):
            cab = f"{c['serie']}. "
        # @ das casas, bandas e lojas citadas (campo marcar, só @ confirmados pelo Muse): IG e FB; TikTok só quando houver @ de TikTok
        marcar = f"\nNa cena: {c['marcar']}" if c.get("marcar") else ""
        clube_ig = clube_fb = ""
        # linha a mais só no Facebook (campo extra_facebook da matéria; Ademir, pedido:substack-guia-lojas, 25/12/2026)
        extra_fb = f"\n\n{c['extra_facebook']}" if c.get("extra_facebook") else ""
        if clube and q.date().isoformat() <= clube.get("fim_legendas", ""):
            clube_ig, clube_fb = f"\n\n{clube['legenda_instagram']}", f"\n\n{clube['legenda_facebook']}"
        # 27/12/2026, com o sim do Diretor: até esta data a legenda chama para a newsletter grátis, não para o clube.
        # Se a matéria já tem o convite do mapa em extra_facebook, não repete.
        if "2026-12-27" <= q.date().isoformat() <= FIM_CONVITE_BILHETE:
            clube_ig = "\n\n🐺 Assine de graça o Bilhete do Lobo e ganhe o Mapa do Draugr em PDF. Link na bio."
            clube_fb = "" if "mapa do Draugr" in extra_fb else f"\n\n{CONVITE_BILHETE}"
        if fotos:
            fila.append({"id": f"materia:{slug}:instagram", "quando": q.isoformat(), "rede": "instagram", "tipo": "post",
                         "texto": f"{resumo}\n\n{cab}A história completa no link da bio. Arrasta →\n💬 Comenta LOBO e o link chega no seu direct.{marcar}{clube_ig}\n\n{tags}",
                         "midias": fotos[:10]})
            fila.append({"id": f"materia:{slug}:facebook", "quando": q.isoformat(), "rede": "facebook", "tipo": "post",
                         "texto": f"{resumo}\n\n{cab}A história completa: {url}{marcar}{extra_fb}{clube_fb}\n\n{tags}", "midias": fotos[:10]})
        story = os.path.join(RAIZ, "img", "posts", c["carrossel"], "story.jpg")
        if fotos and os.path.exists(story):  # story para os destaques (10/12): 3 h depois do post
            fila.append({"id": f"materia:{slug}:story", "quando": (q + dt.timedelta(hours=3)).isoformat(), "rede": "instagram",
                         "tipo": "story", "texto": "", "midias": [RAW + f"img/posts/{c['carrossel']}/story.jpg"]})
        # Vídeo da matéria (pedido do Diretor, 27/12/2026): o carrossel continua; no dia seguinte o vídeo entra a mais,
        # como story no Instagram (12h) e Reel no Facebook (17h). Só sai se img/posts/video-materia/<slug>.mp4 existir
        # (ferramentas/video/materia_video.py). Desligar: VIDEO_DA_MATERIA = False.
        video = f"img/posts/video-materia/{slug}.mp4"
        if VIDEO_DA_MATERIA and os.path.exists(os.path.join(RAIZ, video)):
            dia = q.replace(hour=0, minute=0) + dt.timedelta(days=1)
            fila.append({"id": f"materia:{slug}:story-video", "quando": (dia + dt.timedelta(hours=12)).isoformat(), "rede": "instagram",
                         "tipo": "story", "texto": "", "midias": [RAW + video]})
            fila.append({"id": f"materia:{slug}:reel-facebook", "quando": (dia + dt.timedelta(hours=17)).isoformat(), "rede": "facebook", "tipo": "reel",
                         "texto": f"{resumo}\n\nA história completa: {url}\n\n{CONVITE_BILHETE}\n\n{tags}",
                         "titulo": c.get("title", "")[:90], "midias": [RAW + video]})
        if fotos_tt:
            fila.append({"id": f"materia:{slug}:tiktok", "quando": (q + dt.timedelta(minutes=30)).isoformat(), "rede": "tiktok", "tipo": "post",
                         "texto": f"{c.get('title', '')} 🐺 História completa no link da bio. {tags}", "titulo": c.get("title", "")[:90],
                         "midias": fotos_tt[:35]})

    # 2. achados do lobo
    for a in json.load(open(os.path.join(DADOS, "achadosDoLobo.json"), encoding="utf-8"))["achados"]:
        proprio = "umapenca" in a.get("url", "") or "penca" in a.get("loja", "").lower()
        aviso = "" if proprio else "\nLink de afiliado: comprando por ele, o Awhuuu! ganha uma comissão e você não paga nada a mais."
        # Sem banda (guitarra, camiseta), a hashtag vem do endereço curto, e não do id (01/01/2027: saía #tagimatg530caro0106).
        tag = "#" + re.sub(r"[^a-z0-9]", "", (a.get("banda") or a.get("curto") or a["id"]).lower())
        video = RAW + f"img/posts/achados/{a['id']}.mp4"
        pid = a.get("produto") or a["id"]
        base = f"Achado do lobo: {a['nome']}.\n\n{a.get('detalhe', '')}\n\n"
        # hora_instagram (21/12/2026, teste do Marcão, pedido:redes-fb-ig-dezembro): o Reel do Instagram sai noutro horário
        # (ex.: "10:00", pico do Instagram); Facebook, TikTok e story seguem a hora do achado.
        q_ig = quando(a["data"])
        if re.match(r"^\d{2}:\d{2}$", a.get("hora_instagram") or ""):
            q_ig = q_ig.replace(hour=int(a["hora_instagram"][:2]), minute=int(a["hora_instagram"][3:]))
        fila.append({"id": f"achado:{a['id']}:instagram", "quando": q_ig.isoformat(), "rede": "instagram", "tipo": "reel",
                     "texto": base + f"💬 Comenta {a.get('palavra') or 'LOBO'} e o link chega no seu direct. Ou pelo link na bio: awhuuu.com.br/links{aviso}\n\n{tag} #achadinhos #rock #awhuuu",
                     "midias": [video], "capa_ms": CAPA_ACHADO_MS})
        fila.append({"id": f"achado:{a['id']}:facebook", "quando": quando(a["data"]).isoformat(), "rede": "facebook", "tipo": "reel",
                     "texto": base + (f"🛒 Digita no navegador: awhuuu.com.br/{a['curto']}" if a.get("curto") else f"🛒 Link direto: {SITE}/p/{pid}/")
                     + f"{aviso}" + ("\n👉 Segue a página: amanhã tem outro achado." if a.get("curto") else "") + f"\n\n{tag} #achadinhos #rock #awhuuu",
                     "midias": [video], "titulo": f"Achado do lobo: {a['nome']}"[:90]})
        # Story do achado (10/12): às 17h, para o destaque "Achados". Usa a versão story do vídeo
        # (img/posts/achados/story/<id>.mp4: chamada RESPONDE LOBO, sem preço), feita por ferramentas/video/story_achado.py
        if os.path.exists(os.path.join(RAIZ, "img", "posts", "achados", "story", a["id"] + ".mp4")):
            fila.append({"id": f"achado:{a['id']}:story", "quando": (quando(a["data"]) + dt.timedelta(hours=5)).isoformat(), "rede": "instagram",
                         "tipo": "story", "texto": "", "midias": [RAW + f"img/posts/achados/story/{a['id']}.mp4"]})
        # TESTE (4/12, com o Evandro): achado no TikTok só segunda, quarta e sexta, 13h30 (o Bonde de sexta sai no TikTok às 12h30).
        # O TikTok não deixa link clicável abaixo de 1.000 seguidores. Desde 9/12 o post vai marcado como
        # conteúdo comercial pela API (isBrandedContent; produto próprio = isBrandOrganic) e a legenda também avisa.
        dia = quando(a["data"])
        if dia.weekday() in (0, 2, 4) and dia.date() >= dt.date(2026, 12, 7):
            aviso_tt = "" if proprio else " #publi Link de afiliado: o Awhuuu! ganha comissão e você não paga nada a mais."
            fila.append({"id": f"achado:{a['id']}:tiktok", "quando": (dia + dt.timedelta(minutes=90)).isoformat(), "rede": "tiktok",
                         "tipo": "post", "texto": f"Achado do lobo: {a['nome']}. {(a.get('detalhe') or '').rstrip('. ')}. Onde comprar: awhuuu.com.br/links (endereço no perfil).{aviso_tt} {tag} #rock #awhuuu"[:2100],
                         "midias": [video], "titulo": f"Achado do lobo: {a['nome']}"[:90],
                         "capa_ms": CAPA_ACHADO_MS, "comercial": "proprio" if proprio else "afiliado"})

    # 3. avulsos
    av = os.path.join(DADOS, "posts_avulsos.json")
    if os.path.exists(av):
        for p in json.load(open(av, encoding="utf-8"))["posts"]:
            midias = p.get("midias") or imagens(p.get("pasta", ""))
            fila.append({**p, "quando": quando(p["quando"]).isoformat(), "midias": midias})

    if com_video and TIKTOK_FOTOS_EM_VIDEO:
        for i in fila:
            m = i.get("midias") or []
            if i["rede"] == "tiktok" and m and not any(u.lower().endswith(".mp4") for u in m):
                nome = nome_video_tiktok(i["id"])
                if os.path.exists(os.path.join(RAIZ, "img", "posts", "tiktok-video", nome)):
                    i["midias"] = [RAW + f"img/posts/tiktok-video/{nome}"]

    fila.sort(key=lambda x: (x["quando"], x["rede"]))
    return fila


# Capa dos vídeos de achado (9/12, pedido do Evandro): o vídeo abre com o lobisomem e o disco só entra
# em ~1,5 s; sem capa escolhida, Instagram e TikTok mostram o 1º quadro na grade. 2,5 s = disco, nome e preço.
# O Buffer só aplica capa no Instagram e no TikTok (no Facebook não há esse campo).
CAPA_ACHADO_MS = 2500

ACOES = ("pausar", "cancelar", "mudar")


def ler_controle():
    """src/_data/controle.json: {"comandos": {"<id do post>": {"acao": "pausar"|"cancelar"|"mudar", "quando", "texto", "por", "em"}}}."""
    c = os.path.join(DADOS, "controle.json")
    if not os.path.exists(c):
        return {}
    try:
        cmds = json.load(open(c, encoding="utf-8")).get("comandos") or {}
    except Exception as e:
        resumo(f"controle.json ilegível, ignorado: {str(e)[:120]}")
        return {}
    return {k: v for k, v in cmds.items() if isinstance(v, dict) and v.get("acao") in ACOES}


def aplicar_controle(fila, cmds):
    """Devolve a fila com os comandos aplicados. Item pausado/cancelado fica na fila (para o painel ver), marcado em "controle"."""
    for i in fila:
        c = cmds.get(i["id"])
        if not c:
            continue
        i["controle"] = c["acao"]
        if c["acao"] == "mudar":
            orig = {}
            if c.get("quando"):
                try:
                    novo = quando(c["quando"]).isoformat()
                    if novo != i["quando"]:
                        orig["quando"] = i["quando"]
                        i["quando"] = novo
                except ValueError:
                    i["controle_aviso"] = "hora nova ilegível, mantive a original"
            if isinstance(c.get("texto"), str) and c["texto"].strip() and c["texto"] != i.get("texto"):
                orig["texto"] = i.get("texto", "")
                i["texto"] = c["texto"]
            if orig:
                i["original"] = orig
    fila.sort(key=lambda x: (x["quando"], x["rede"]))
    return fila


def assinatura(item):
    """O que importa para o post que está no Buffer: hora e legenda."""
    return hashlib.sha1((item["quando"][:16] + "\n" + item.get("texto", "")).encode()).hexdigest()[:12]


def apagar(chave, bid):
    """Tira um post do Buffer. Já publicado ou já apagado (NotFound) conta como fora do Buffer."""
    q = """mutation($input: DeletePostInput!) { deletePost(input: $input) { ... on DeletePostSuccess { id } ... on MutationError { message } } }"""
    try:
        d = gql(chave, q, {"input": {"id": bid}})
    except RuntimeError as e:
        if "DeletePostInput" not in str(e):  # nome do campo diferente na API: tenta postId
            raise
        d = gql(chave, q, {"input": {"postId": bid}})
    r = d["deletePost"]
    if "id" not in r and "not found" not in str(r.get("message", "")).lower():
        raise RuntimeError(r.get("message", "erro desconhecido"))


def gql(chave, consulta, variaveis=None):
    req = urllib.request.Request(API, data=json.dumps({"query": consulta, "variables": variaveis or {}}).encode(),
                                 headers={"Authorization": f"Bearer {chave}", "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        resp = json.load(r)
    if resp.get("errors"):
        raise RuntimeError(json.dumps(resp["errors"], ensure_ascii=False)[:500])
    return resp["data"]


def agendados(chave):
    d = gql(chave, """query($org: OrganizationId!) { posts(input: {organizationId: $org, filter: {status: [scheduled, sending]}}, first: 100) { edges { node { id dueAt channelId } } } }""", {"org": ORG})
    return [e["node"] for e in d["posts"]["edges"]]


def criar(chave, item):
    meta = {}
    if item["rede"] == "instagram":
        meta = {"instagram": {"type": item.get("tipo", "post"), "shouldShareToFeed": item.get("tipo") != "story", **({"isAiGenerated": True} if item.get("ia") else {})}}
    elif item["rede"] == "facebook":
        meta = {"facebook": {"type": item.get("tipo", "post")}}
    elif item["rede"] == "tiktok":
        meta = {"tiktok": {k: v for k, v in (("title", item.get("titulo")), ("isAiGenerated", True if item.get("ia") else None),
                                               ("isBrandedContent", True if item.get("comercial") == "afiliado" else None),
                                               ("isBrandOrganic", True if item.get("comercial") == "proprio" else None)) if v}}
    assets = []
    for u in item["midias"]:
        if u.lower().endswith(".mp4"):
            v = {"url": u}
            md = {}
            if item.get("titulo") and item["rede"] != "tiktok":
                md["title"] = item["titulo"]
            if item.get("capa_ms") is not None and item["rede"] in ("instagram", "tiktok"):
                md["thumbnailOffset"] = int(item["capa_ms"])
            if md:
                v["metadata"] = md
            assets.append({"video": v})
        else:
            assets.append({"image": {"url": u, "metadata": {"altText": ""}}})
    entrada = {"channelId": CANAIS[item["rede"]], "text": item["texto"], "schedulingType": "automatic", "mode": "customScheduled",
               "dueAt": dt.datetime.fromisoformat(item["quando"]).astimezone(dt.timezone.utc).isoformat().replace("+00:00", "Z"),
               "assets": assets, "metadata": meta}
    d = gql(chave, """mutation($input: CreatePostInput!) { createPost(input: $input) { ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }""", {"input": entrada})
    r = d["createPost"]
    if "post" not in r:
        raise RuntimeError(r.get("message", "erro desconhecido"))
    return r["post"]["id"]


def trocas(pendentes, feitos, por_id, vagas, ag, t0):
    """Pares (entra, sai) para as redes sem vaga. Só para pendente das próximas TROCA_HORAS horas, e só tira post
    que este robô agendou, que ainda está no Buffer com a hora da fila (não mexido à mão) e que sai bem depois."""
    no_buffer = {p["id"]: p for p in ag}
    livres, usados, pares = dict(vagas), set(), []
    for i in pendentes:
        r, q = i["rede"], dt.datetime.fromisoformat(i["quando"])
        if q > t0 + dt.timedelta(hours=TROCA_HORAS):
            break
        if livres.get(r, 0) > 0:
            livres[r] -= 1
            continue
        cand = []
        for pid, e in feitos.items():
            o = por_id.get(pid)
            if not o or o["rede"] != r or pid in usados or e.get("situacao") != "no_buffer" or e.get("buffer") not in no_buffer:
                continue
            qo = dt.datetime.fromisoformat(o["quando"])
            hb = no_buffer[e["buffer"]].get("dueAt")
            if not hb or abs((dt.datetime.fromisoformat(hb.replace("Z", "+00:00")) - qo).total_seconds()) > 60:
                continue
            if qo > q + dt.timedelta(hours=TROCA_HORAS):
                cand.append((qo, pid))
        if cand:
            sai = max(cand)[1]
            usados.add(sai)
            pares.append((i["id"], sai))
    return pares


def resumo(linha):
    print(linha)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(linha + "\n")


def main():
    args = sys.argv[1:]
    base = {i["id"]: i for i in montar_fila()}
    cmds = ler_controle()
    fila = aplicar_controle([dict(i) for i in base.values()], cmds)
    json.dump({"_leia": "Gerado por scripts/fila_buffer.py a cada hora. Não editar: mude a matéria, o achado ou src/_data/posts_avulsos.json.",
               "posts": fila}, open(os.path.join(DADOS, "fila.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    caminho_estado = os.path.join(DADOS, "fila_estado.json")
    estado = json.load(open(caminho_estado, encoding="utf-8")) if os.path.exists(caminho_estado) else {"itens": {}}
    feitos = estado.setdefault("itens", {})
    t0 = agora()
    chave = os.environ.get("BUFFER_API_KEY", "")
    simular = "--simular" in args or "--so-fila" in args or not chave

    # Painel de controle: post que já está no Buffer e foi pausado, cancelado ou mudado sai do Buffer.
    # Se foi mudado, volta a ser pendente e entra de novo abaixo, com a hora e a legenda novas.
    por_id = {i["id"]: i for i in fila}
    for pid, e in list(feitos.items()):
        if e.get("situacao") != "no_buffer" or pid not in por_id:
            continue
        # Só mexe no que o painel mandou (comando ativo) ou já mexeu antes (desfazer). Mudança feita na fonte
        # ou à mão no Buffer segue como antes: o robô não apaga nem reagenda (24/12, segurança).
        if pid not in cmds and not e.get("via_controle"):
            continue
        i = por_id[pid]
        enviado = e.get("sig") or (assinatura(base[pid]) if pid in base else None)
        if i.get("controle") not in ("pausar", "cancelar") and assinatura(i) == enviado:
            continue
        hora_buffer = dt.datetime.fromisoformat((base.get(pid) or i)["quando"]) if not e.get("quando") else dt.datetime.fromisoformat(e["quando"])
        if hora_buffer < t0 + dt.timedelta(minutes=FOLGA_MIN):
            i["controle_aviso"] = "chegou tarde: o post já estava saindo pelo Buffer"
            continue
        if simular:
            resumo(f"- (simulação) tirar do Buffer por ordem do painel: {pid} ({i.get('controle')})")
            continue
        try:
            if e.get("buffer"):
                apagar(chave, e["buffer"])
            del feitos[pid]
            resumo(f"- tirado do Buffer por ordem do painel: {pid} ({i.get('controle')})")
        except Exception as ex:
            i["controle_aviso"] = f"não consegui tirar do Buffer: {str(ex)[:150]}"
            resumo(f"- ERRO ao tirar {pid} do Buffer: {str(ex)[:200]}")

    pendentes = [i for i in fila if i["id"] not in feitos and i.get("controle") not in ("pausar", "cancelar")]
    for i in pendentes:  # hora passou sem entrar no Buffer: não publica atrasado
        if dt.datetime.fromisoformat(i["quando"]) < t0 + dt.timedelta(minutes=FOLGA_MIN):
            feitos[i["id"]] = {"situacao": "perdido", "em": t0.isoformat(timespec="minutes")}
    pendentes = [i for i in pendentes if i["id"] not in feitos]
    resumo(f"## Fila de publicação ({t0:%d/%m %H:%M})\nNa fila: {len(fila)}. A agendar: {len(pendentes)}. Comandos do painel: {len(cmds)}.")
    if "--so-fila" in args or not chave:
        if not chave:
            resumo("Sem BUFFER_API_KEY: só montei a fila. Grave a chave nos Secrets do GitHub para publicar sozinho.")
    else:
        ag = agendados(chave)
        rede_de = {v: k for k, v in CANAIS.items()}
        vagas = {r: LIMITE_BUFFER for r in CANAIS}
        for p in ag:
            r = rede_de.get(p.get("channelId"))
            if r:
                vagas[r] -= 1
        resumo("Buffer, vagas por rede: " + ", ".join(f"{r} {max(0, v)}" for r, v in vagas.items()))
        # 24/12: Buffer cheio e um pendente que sai logo (Último Bonde, montado na quinta): o post mais distante
        # da mesma rede, posto pelo próprio robô, cede a vaga e volta sozinho quando abrir outra.
        for novo, sai in trocas(pendentes, feitos, por_id, vagas, ag, t0):
            if "--simular" in args:
                resumo(f"- (simulação) troca de vaga: sai {sai}, entra {novo}")
                vagas[por_id[novo]["rede"]] += 1
                continue
            try:
                apagar(chave, feitos[sai]["buffer"])
            except Exception as ex:
                resumo(f"- ERRO na troca de vaga de {sai}: {str(ex)[:200]}")
                continue
            del feitos[sai]
            vagas[por_id[novo]["rede"]] += 1
            resumo(f"- troca de vaga: {sai} volta para a fila, entra {novo}")
        escolhidos = []
        for i in pendentes:
            if vagas.get(i["rede"], 0) > 0:
                escolhidos.append(i)
                vagas[i["rede"]] -= 1
        for i in escolhidos:
            if "--simular" in args:
                resumo(f"- (simulação) {i['quando'][:16]} {i['rede']} {i['id']}")
                continue
            try:
                bid = criar(chave, i)
                feitos[i["id"]] = {"situacao": "no_buffer", "buffer": bid, "em": t0.isoformat(timespec="minutes"),
                                   "quando": i["quando"], "sig": assinatura(i)}
                if i.get("controle") or i["id"] in cmds:
                    feitos[i["id"]]["via_controle"] = True
                resumo(f"- agendado: {i['quando'][:16]} {i['rede']} {i['id']}")
            except Exception as e:
                resumo(f"- ERRO em {i['id']}: {str(e)[:200]}")
                if i.get("tipo") == "story":  # story que falha não trava a fila dos posts
                    feitos[i["id"]] = {"situacao": "erro", "erro": str(e)[:200], "em": t0.isoformat(timespec="minutes")}
                    continue
                break
    json.dump(estado, open(caminho_estado, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if any(i.get("controle_aviso") for i in fila):  # regrava a fila com os avisos do painel
        json.dump({"_leia": "Gerado por scripts/fila_buffer.py a cada hora. Não editar: mude a matéria, o achado ou src/_data/posts_avulsos.json.",
                   "posts": fila}, open(os.path.join(DADOS, "fila.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
