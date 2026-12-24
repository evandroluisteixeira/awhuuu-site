"""Achados do lobo automáticos (sem Claude, roda no GitHub Actions depois do garimpo).

Mantém a fila de achados cheia alguns dias à frente: para cada dia sem achado, escolhe um disco do
garimpo (src/_data/garimpo.json, loja Magalu do Awhuuu!, link já de afiliado, vendedor conferido),
grava o achado em src/_data/achadosDoLobo.json e gera o vídeo em img/posts/achados/<id>.mp4
(ferramentas/video/produto.py). O robô de publicação (scripts/fila_buffer.py) leva ao Buffer.

Combinado com o Evandro em 9/12: um por dia, ao meio-dia; vídeo SEM preço gravado (o carimbo diz
CD ou VINIL; o preço do dia fica no site); comentário com LOBO (o Beacons já responde LOBO -> /links/,
onde o achado do dia é o primeiro).

Regras de escolha (REGRAS abaixo):
- só dias a partir do dia seguinte ao último achado e de amanhã; até HORIZONTE dias à frente;
- preço do garimpo com no máximo 5 dias; CD entre R$ 25 e R$ 90, vinil até R$ 350; nota do vendedor >= 4,6;
- o mesmo produto não volta em 180 dias; a mesma banda não volta em 10 dias;
- sábado é dia de vinil (se houver um bom); quarta é dia de achado caro (equipamento, ver CARO); nos outros dias, CD;
- bandas com vitrine (as das matérias) e discos que já estavam na vitrine pesam mais; uma banda brasileira por semana, no mínimo;
- empate: o mais barato.

Antes de escolher, confere os achados automáticos que ainda não saíram: preço atualizado pelo garimpo;
se o disco sumiu do garimpo e o post ainda não foi para o Buffer, o achado sai e outro entra no lugar.

Uso: python3 scripts/achados_auto.py [--hoje AAAA-MM-DD] [--sem-video] [--previa PASTA]
"""
import datetime as dt
import json
import os
import random
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.request
import urllib.request

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DADOS = os.path.join(RAIZ, "src", "_data")
ARQ = os.path.join(DADOS, "achadosDoLobo.json")
VIDEOS = os.path.join(RAIZ, "img", "posts", "achados")
BR = dt.timezone(dt.timedelta(hours=-3))

HORIZONTE = 9
REGRAS = {"cd": (25, 90), "vinil": (0, 350), "nota_min": 4.6, "dias_preco": 5,
          "repete_produto_dias": 180, "repete_banda_dias": 10}
PERSONAGENS = ["src/img/personagens/vampira-loja-de-discos.webp", "src/img/personagens/lobo-vinil-lua.webp",
               "src/img/personagens/matilha-sofa.webp", "src/img/personagens/lobo-guitarra-quarto.webp",
               "src/img/personagens/vampira-loja-de-discos-2.webp", "src/img/personagens/lobo-uivo-telhado.webp",
               "src/img/personagens/criatura-fitas.webp"]
TRILHAS = ["galope.mp3", "lama.mp3", "estrada.mp3", "punk.mp3", "pantano.mp3", "matilha.mp3"]


def ler(nome):
    return json.load(open(os.path.join(DADOS, nome), encoding="utf-8"))


def preco_num(txt):
    m = re.search(r"([\d.]+,\d{2}|[\d.]+)", txt or "")
    return float(m.group(1).replace(".", "").replace(",", ".")) if m else None


def data_preco(txt, hoje):
    """garimpo grava ISO (2026-12-09); aceita também d/m."""
    if not txt:
        return None
    if re.match(r"\d{4}-\d{2}-\d{2}", txt):
        return dt.date.fromisoformat(txt[:10])
    d, m = (int(x) for x in txt.split("/")[:2])
    ano = hoje.year if m <= hoje.month + 1 else hoje.year - 1
    return dt.date(ano, m, d)


def dia_do(achado):
    return dt.datetime.fromisoformat(achado["data"]).date()


# Achado caro da semana (Bia, 24/12/2026, plano de vendas aprovado pelo Diretor): toda quarta, no lugar do CD,
# um equipamento (toca-discos, guitarra, amplificador, pedal, caixa de som, fone). A comissão de uma venda dessas
# vale a de muitos CDs. Sai do cadastro (catalogo.json e vitrines.json), só com oferta do Mercado Livre ou da
# Magalu disponível e com preço lido há no máximo 5 dias (src/_data/precos.json); Amazon fica de fora (sem preço).
CARO = {"dia": 2, "min": 300, "repete_dias": 60}
EQUIPAMENTO = re.compile(r"guitarra|toca.?discos|vitrola|amplificador|pedal|caixa de som|monitor de [aá]udio|fone|headphone|contrabaixo|viol[aã]o", re.I)
NAO_E = re.compile(r"miniatura|chaveiro|camiseta|vinil|\blp\b|\bcd\b", re.I)


def candidatos_caros(hoje):
    try:
        lidas = ler("precos.json").get("ofertas", {})
    except Exception:
        return []
    produtos = list(ler("catalogo.json").get("produtos", []))
    for k, v in ler("vitrines.json").items():
        if not k.startswith("_"):
            produtos += [it for s in v["secoes"] for it in s["itens"]]
    out, vistos = [], set()
    for pr in produtos:
        if pr["id"] in vistos or not pr.get("imagem"):
            continue
        melhor = None
        for o in pr.get("ofertas", []):
            l = lidas.get(o.get("url")) or {}
            nome = l.get("nome") or pr.get("nome") or ""
            if l.get("loja") not in ("Mercado Livre", "Magalu") or not l.get("disponivel"):
                continue
            if not EQUIPAMENTO.search(nome + " " + (pr.get("nome") or "")) or NAO_E.search(pr.get("nome") or nome):
                continue
            v = preco_num(l.get("preco"))
            try:
                d, m = (int(x) for x in l.get("visto", "").split("/")[:2])
                visto = dt.date(hoje.year if m <= hoje.month + 1 else hoje.year - 1, m, d)
            except Exception:
                continue
            if v is None or v < CARO["min"] or (hoje - visto).days > REGRAS["dias_preco"]:
                continue
            if not melhor or v < melhor["valor"]:
                melhor = {"valor": v, "preco": l["preco"], "url": o["url"], "loja": l["loja"], "visto": visto, "rotulo": o.get("rotulo") or ""}
        if melhor:
            vistos.add(pr["id"])
            out.append({"produto": pr, **melhor})
    return out


def escolher_caro(cands, dia, achados, rnd):
    recentes = {a.get("produto") or a["id"] for a in achados if abs((dia_do(a) - dia).days) < CARO["repete_dias"]}
    ok = [c for c in cands if c["produto"]["id"] not in recentes]
    return rnd.choice(ok) if ok else None


def montar_caro(c, dia, n):
    pr = c["produto"]
    nome = pr.get("nome") or pr["id"]
    tipo = EQUIPAMENTO.search(nome)
    selo = (tipo.group(0) if tipo else (c["rotulo"] or "achado")).upper().replace("TOCA DISCOS", "TOCA-DISCOS")
    loja = "no Mercado Livre" if c["loja"] == "Mercado Livre" else "na loja Magalu do Awhuuu!"
    return {
        "id": f"{pr['id']}-caro-{dia.strftime('%m%d')}",
        "data": f"{dia.isoformat()}T12:00:00-03:00",
        "nome": nome,
        "detalhe": (pr.get("nota") or f"{selo.capitalize()} · o achado caro da semana").rstrip("."),
        "preco": c["preco"],
        "loja": c["loja"],
        "url": c["url"],
        "foto": pr["imagem"],
        "personagem": PERSONAGENS[n % len(PERSONAGENS)],
        "trilha": "ferramentas/video/trilhas/" + TRILHAS[n % len(TRILHAS)],
        "preco_em": f"{c['visto'].day}/{c['visto'].month}",
        "chamada": "COMENTA LOBO",
        "trilha_inicio": 0,
        "palavra": "LOBO",
        "produto": pr["id"],
        "selo": selo[:12],
        "loja_video": f"{loja} · preço do dia no link",
        "auto": True,
        "caro": True,
        "crf": 30,
    }


def render_caro(achado, pasta):
    """Vídeo do achado caro: a foto do produto vem do cadastro (não da capa do disco)."""
    os.makedirs(pasta, exist_ok=True)
    tmp = os.path.join(pasta, "_ficha.json")
    json.dump([achado], open(tmp, "w", encoding="utf-8"), ensure_ascii=False)
    try:
        subprocess.run([sys.executable, os.path.join(RAIZ, "ferramentas", "video", "produto.py"), tmp, pasta], check=True)
        sys.path.insert(0, os.path.join(RAIZ, "ferramentas", "video"))
        from story_achado import ficha_story, SAIDA
        json.dump([ficha_story(achado)], open(tmp, "w", encoding="utf-8"), ensure_ascii=False)
        subprocess.run([sys.executable, os.path.join(RAIZ, "ferramentas", "video", "produto.py"), tmp, SAIDA], check=True)
        capa_story = os.path.join(SAIDA, achado["id"] + "-capa.jpg")
        if os.path.exists(capa_story):
            os.remove(capa_story)
        return True
    except subprocess.CalledProcessError as e:
        print(f"  vídeo falhou para {achado['id']}: {e}")
        return False
    finally:
        os.remove(tmp)


def candidatos(garimpo, bandas, hoje):
    out = []
    for slug, itens in garimpo.get("bandas", {}).items():
        b = bandas.get(slug)
        if not b:
            continue
        anos = sorted(int(d["ano"]) for d in b.get("discografia") or [] if str(d.get("ano", "")).isdigit())
        for it in itens:
            for o in it["ofertas"]:
                fmt = "vinil" if o["rotulo"].lower().startswith("vinil") else "cd"
                p = preco_num(o["preco"])
                quando = data_preco(o.get("precos_em"), hoje)
                lo, hi = REGRAS[fmt]
                if p is None or not (lo <= p <= hi):
                    continue
                if not quando or (hoje - quando).days > REGRAS["dias_preco"]:
                    continue
                if (o.get("nota_vendedor") or 0) < REGRAS["nota_min"]:
                    continue
                out.append({"item": it, "oferta": o, "fmt": fmt, "preco": p, "banda": b, "primeiro": bool(anos) and str(anos[0]) == str(it.get("ano"))})
    return out


def escolher(cands, dia, achados, vitrine, curados, rnd):
    recentes = [a for a in achados if abs((dia_do(a) - dia).days) < REGRAS["repete_banda_dias"]]
    bandas_rec = {a.get("banda") for a in recentes}
    prod_rec = {a.get("produto") or a["id"] for a in achados if abs((dia_do(a) - dia).days) < REGRAS["repete_produto_dias"]}
    semana = [a for a in achados if 0 < (dia - dia_do(a)).days < 7]
    falta_br = not any(a.get("pais") == "Brasil" or a.get("banda") in ("raul-seixas", "legiao-urbana") for a in semana)
    quer = "vinil" if dia.weekday() == 5 else "cd"
    melhores = []
    for c in cands:
        b = c["banda"]
        if b["slug"] in bandas_rec or c["item"]["id"] in prod_rec:
            continue
        nota = 0.0
        nota += 3 if c["fmt"] == quer else 0
        nota += 2 if b["slug"] in vitrine else 0
        nota += 1.5 if falta_br and b.get("pais") == "Brasil" else 0
        nota += 0.5 if c["primeiro"] else 0
        nota += 1 if c["item"]["id"] in curados else 0  # disco que já estava escolhido a dedo na vitrine
        nota += (c["oferta"].get("nota_vendedor") or 0) - 4.6
        nota -= c["preco"] / (60 if c["fmt"] == "cd" else 250)
        nota += rnd.random() * 0.6  # variedade: duas rodadas não escolhem sempre igual
        melhores.append((nota, c))
    melhores.sort(key=lambda x: -x[0])
    return melhores[0][1] if melhores else None


def montar(c, dia, n):
    it, o, b = c["item"], c["oferta"], c["banda"]
    fmt = "CD" if c["fmt"] == "cd" else "Vinil"
    ano = it.get("ano")
    # nunca dizer "o primeiro disco": o "primeiro" daqui é só o mais antigo do nosso catálogo
    # (Led Zeppelin II e Strange Days saíram errados assim; corrigido em 23/12/2026)
    if ano:
        detalhe = f"{fmt} · disco de {ano}"
    else:
        detalhe = fmt
    foto = it.get("imagem") or ""
    return {
        "id": f"{it['id']}-{c['fmt']}",
        "data": f"{dia.isoformat()}T12:00:00-03:00",
        "nome": f"{b['nome']} — {it['disco']}",
        "detalhe": detalhe,
        "preco": o["preco"],
        "loja": "Magalu",
        "url": o["url"],
        "foto": foto,
        "personagem": PERSONAGENS[n % len(PERSONAGENS)],
        "trilha": "ferramentas/video/trilhas/" + TRILHAS[n % len(TRILHAS)],
        "preco_em": f"{int(o['precos_em'][8:10])}/{int(o['precos_em'][5:7])}" if re.match(r"\d{4}-", o.get("precos_em", "")) else o.get("precos_em"),
        "chamada": "COMENTA LOBO",
        "trilha_inicio": 0,
        "palavra": "LOBO",
        "banda": b["slug"],
        "pais": b.get("pais"),
        "produto": it["id"],
        "selo": fmt.upper(),
        "loja_video": "na loja Magalu do Awhuuu! · preço do dia no link",
        "auto": True,
        "crf": 30,  # ~1,2 MB por vídeo (o repositório guarda todos; com 24 seriam ~4,5 MB)
    }


def baixar_foto(achado, pasta):
    """A CDN do Magalu só serve alguns tamanhos e recusa pedidos sem cara de navegador: tenta do maior
    para o menor e guarda a foto no repositório (o vídeo e o site usam a cópia)."""
    url = achado["foto"]
    if not url.startswith("http"):
        return True
    destino_rel = f"img/posts/achados/fotos/{achado['id']}.jpg"
    destino = os.path.join(RAIZ, destino_rel) if pasta == VIDEOS else os.path.join(pasta, "fotos", achado["id"] + ".jpg")
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    for tam in ("1000x1000", "800x800", "600x600", "500x500"):
        u = re.sub(r"/\d+x\d+/", f"/{tam}/", url)
        req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
                                                 "Referer": "https://www.magazinevoce.com.br/", "Accept": "image/avif,image/webp,image/*,*/*"})
        try:
            dados = urllib.request.urlopen(req, timeout=30).read()
        except Exception as e:
            print(f"  foto {tam}: {e}")
            continue
        if len(dados) > 2000:
            open(destino, "wb").write(dados)
            achado["foto"] = destino_rel if pasta == VIDEOS else destino
            return True
    return False


UA = {"User-Agent": "AwhuuuSite/1.0 ( https://awhuuu.com.br )"}


def pega(u, tentativas=5):
    for i in range(tentativas):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 502, 503) and i < tentativas - 1:
                time.sleep(2 + 3 * i)  # MusicBrainz limita a 1 pedido por segundo
                continue
            raise


def capa_do_disco(banda, disco):
    """Capa do disco pelo Cover Art Archive (acervo aberto ligado ao MusicBrainz). A foto do anúncio
    do Magalu fica no site; a CDN dela recusa downloads vindos dos servidores do GitHub."""
    mb = banda.get("musicbrainz")
    if not mb:
        return None
    titulo = re.split(r"[:(\[]", disco)[0].strip().replace("’", "'")
    q = f'releasegroup:"{titulo}" AND arid:{mb}'
    try:
        d = json.loads(pega("https://musicbrainz.org/ws/2/release-group/?" + urllib.parse.urlencode({"query": q, "fmt": "json", "limit": 5})))
    except Exception as e:
        print(f"  MusicBrainz: {e}")
        return None
    grupos = sorted(d.get("release-groups", []), key=lambda r: (r.get("primary-type") != "Album", -int(r.get("score", 0))))
    for rg in grupos[:3]:
        time.sleep(1.1)
        try:
            dados = pega(f"https://coverartarchive.org/release-group/{rg['id']}/front-500", 2)
            if len(dados) > 2000:
                return dados
        except Exception:
            continue
    return None


def render(achado, pasta, banda, disco):
    os.makedirs(pasta, exist_ok=True)
    dados = capa_do_disco(banda, disco)
    if not dados:
        print(f"  sem capa para {achado['id']}")
        return False
    fotos = os.path.join(pasta, "fotos")
    os.makedirs(fotos, exist_ok=True)
    caminho = os.path.join(fotos, achado["id"] + ".jpg")
    open(caminho, "wb").write(dados)
    achado["foto_video"] = os.path.relpath(caminho, RAIZ)
    tmp = os.path.join(pasta, "_ficha.json")
    json.dump([achado], open(tmp, "w", encoding="utf-8"), ensure_ascii=False)
    try:
        subprocess.run([sys.executable, os.path.join(RAIZ, "ferramentas", "video", "produto.py"), tmp, pasta], check=True)
        # versão story (RESPONDE LOBO, sem preço), para o story das 17h e o destaque "Achados"
        sys.path.insert(0, os.path.join(RAIZ, "ferramentas", "video"))
        from story_achado import ficha_story, SAIDA
        json.dump([ficha_story(achado)], open(tmp, "w", encoding="utf-8"), ensure_ascii=False)
        subprocess.run([sys.executable, os.path.join(RAIZ, "ferramentas", "video", "produto.py"), tmp, SAIDA], check=True)
        capa_story = os.path.join(SAIDA, achado["id"] + "-capa.jpg")
        if os.path.exists(capa_story):
            os.remove(capa_story)
        return True
    except subprocess.CalledProcessError as e:
        print(f"  vídeo falhou para {achado['id']}: {e}")
        return False
    finally:
        os.remove(tmp)


def main():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    args = sys.argv[1:]
    hoje = dt.datetime.now(BR).date()
    if "--hoje" in args:
        hoje = dt.date.fromisoformat(args[args.index("--hoje") + 1])
    sem_video = "--sem-video" in args
    previa = args[args.index("--previa") + 1] if "--previa" in args else None

    doc = json.load(open(ARQ, encoding="utf-8"))
    achados = doc["achados"]
    garimpo = ler("garimpo.json")
    bandas = {b["slug"]: b for b in ler("bandas.json")["bandas"]}
    vit = ler("vitrines.json")
    vitrine = {k for k in vit if not k.startswith("_")}
    curados = {it["id"] for k, v in vit.items() if not k.startswith("_") for s in v["secoes"] for it in s["itens"]}
    try:
        estado = ler("fila_estado.json")["itens"]
    except Exception:
        estado = {}
    ofertas_vivas = {o["url"]: o for v in garimpo.get("bandas", {}).values() for i in v for o in i["ofertas"]}
    linhas = []

    # 1. achados automáticos que ainda não saíram: preço novo, ou sai se o disco sumiu do garimpo
    # 14/12: achado feito à mão também sai (e outro entra) se a loja dele esgotou e nenhuma outra loja do
    # produto está no ar (src/_data/precos.json), desde que ainda não tenha ido para o Buffer.
    try:
        lidas = ler("precos.json").get("ofertas", {})
    except Exception:
        lidas = {}
    esgotou = lambda u: (lidas.get(u) or {}).get("disponivel") is False
    lojas_do = {c["id"]: [o["url"] for o in c.get("ofertas", [])] for c in ler("catalogo.json").get("produtos", [])}
    manter = []
    for a in achados:
        if not a.get("auto") and dia_do(a) > hoje + dt.timedelta(days=1):
            us = [a["url"]] + lojas_do.get(a.get("produto") or a["id"], [])
            no_buffer = any(k.startswith(f"achado:{a['id']}:") for k in estado)
            if all(esgotou(u) for u in us) and not no_buffer:
                linhas.append(f"- ↩️ {a['data'][:10]} {a['nome']} (feito à mão): loja esgotada, sai e outro entra")
                continue
        if not a.get("auto") or dia_do(a) < hoje:
            manter.append(a)
            continue
        no_buffer = any(k.startswith(f"achado:{a['id']}:") for k in estado)
        if a.get("caro"):  # achado caro da semana: não vem do garimpo; fica enquanto a loja dele estiver no ar
            if esgotou(a["url"]) and not no_buffer and dia_do(a) > hoje + dt.timedelta(days=1):
                linhas.append(f"- ↩️ {a['data'][:10]} {a['nome']} (achado caro): loja esgotada, sai e outro entra")
                for ext in (".mp4", "-capa.jpg"):
                    pth = os.path.join(VIDEOS, a["id"] + ext)
                    if os.path.exists(pth):
                        os.remove(pth)
            else:
                manter.append(a)
            continue
        viva = ofertas_vivas.get(a["url"])
        if viva:
            a["preco"] = viva["preco"]
            pe = viva.get("precos_em", "")
            a["preco_em"] = f"{int(pe[8:10])}/{int(pe[5:7])}" if re.match(r"\d{4}-", pe) else pe
            manter.append(a)
        elif no_buffer or dia_do(a) <= hoje + dt.timedelta(days=1):
            manter.append(a)  # já agendado: fica; a página do produto mostra outras lojas se esgotar
            linhas.append(f"- ⚠️ {a['data'][:10]} {a['nome']}: sumiu do garimpo, mas já está agendado")
        else:
            linhas.append(f"- ↩️ {a['data'][:10]} {a['nome']}: sumiu do garimpo, sai e outro entra")
            for ext in (".mp4", "-capa.jpg"):
                p = os.path.join(VIDEOS, a["id"] + ext)
                if os.path.exists(p):
                    os.remove(p)
    achados[:] = manter

    # 2. dias sem achado até o horizonte
    ocupados = {dia_do(a) for a in achados}
    ultimo = max(ocupados) if ocupados else hoje
    dias = [hoje + dt.timedelta(days=k) for k in range(1, HORIZONTE + 1)]
    dias = [d for d in dias if d not in ocupados]
    if previa:
        dias = [ultimo + dt.timedelta(days=k) for k in range(1, 4)]

    cands = candidatos(garimpo, bandas, hoje)
    caros = candidatos_caros(hoje)
    feitos = []
    for d in dias:
        rnd = random.Random(d.toordinal())
        if d.weekday() == CARO["dia"]:
            cc = escolher_caro(caros, d, achados + feitos, rnd)
            if cc:
                a = montar_caro(cc, d, d.toordinal())
                from atalho import preencher
                preencher(achados + feitos + [a], d)
                if sem_video or render_caro(a, previa or VIDEOS):
                    feitos.append(a)
                    linhas.append(f"- 💰 {a['data'][:10]} {a['nome']} (achado caro da semana, {a['preco']} em {a['preco_em']})")
                    continue
            linhas.append(f"- ⚠️ {d}: sem achado caro com preço lido; vai um CD")
        fora = set()
        for _ in range(6):
            c = escolher([x for x in cands if (x["item"]["id"], x["fmt"]) not in fora], d, achados + feitos, vitrine, curados, rnd)
            if not c:
                break
            a = montar(c, d, d.toordinal())
            if any(x["id"] == a["id"] for x in achados + feitos):
                a["id"] += f"-{d.strftime('%m%d')}"
            # endereço curto na tela do vídeo (awhuuu.com.br/<curto>/), plano de vendas de 24/12/2026
            from atalho import preencher
            preencher(achados + feitos + [a], d)
            if sem_video or render(a, previa or VIDEOS, c["banda"], c["item"]["disco"]):
                feitos.append(a)
                linhas.append(f"- ✅ {a['data'][:10]} {a['nome']} ({a['detalhe']}, {a['preco']} em {a['preco_em']})")
                break
            fora.add((c["item"]["id"], c["fmt"]))
        else:
            c = None
        if not c:
            linhas.append(f"- ❌ {d}: nenhum disco do garimpo passou nas regras (ou sem capa); fica para a próxima rodada")

    if previa:
        json.dump(feitos, open(os.path.join(previa, "previa.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    else:
        achados.extend(feitos)
        achados.sort(key=lambda x: x["data"])
        with open(ARQ, "w", encoding="utf-8") as f:
            json.dump(doc, f, ensure_ascii=False, indent=1)
            f.write("\n")

    rel = f"## Achados automáticos ({hoje.strftime('%d/%m')})\n" + ("\n".join(linhas) if linhas else "- nada a fazer: a fila está cheia até " + str(hoje + dt.timedelta(days=HORIZONTE)))
    print(rel)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(rel + "\n")


if __name__ == "__main__":
    main()
