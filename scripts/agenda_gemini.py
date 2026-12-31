#!/usr/bin/env python3
"""Busca semanal de shows de rock, sem gastar créditos do Claude (roda no GitHub Actions, Gemini no plano gratuito).

Fontes (versão 2, 13/12/2026):
1. Sympla (endpoint público de busca), SC toda semana e um grupo de capitais por semana.
   Cada evento novo tem a página lida (descrição e preço) e passa por uma triagem do Gemini,
   que diz se é rock de verdade, o gênero (uma das FAMILIAS) e escreve 1 ou 2 frases factuais.
2. Sites das casas (casas.json), lidos e resumidos pelo Gemini.
3. Busca do Google pelo Gemini (bilheterias, sites das casas, imprensa local), só entra o que o
   link oficial confirma (pagina_confirma).
Revisão: shows futuros que o próprio robô trouxe da Sympla com texto padrão são triados de novo;
os que não são rock saem, os outros ganham gênero, preço e texto melhor. Shows escritos à mão
nunca são mexidos.

Variáveis de ambiente: GEMINI_API_KEY (segredo do repositório), GEMINI_MODEL (opcional).
"""
import datetime as dt
import json
import os
import re
import sys
import unicodedata
import time
import urllib.error
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGENDA = os.path.join(RAIZ, "src", "_data", "agenda.json")
CASAS = os.path.join(RAIZ, "src", "_data", "casas.json")
MODELO = (os.environ.get("GEMINI_MODEL") or "").strip()
CHAVE = os.environ.get("GEMINI_API_KEY", "")
MAX_NOVOS = 20

REGIOES = [
    ("Sul fora de SC", "Curitiba, Porto Alegre, Londrina, Caxias do Sul"),
    ("Sudeste", "São Paulo, Rio de Janeiro, Belo Horizonte, Campinas, Vitória"),
    ("Nordeste e Norte", "Salvador, Recife, Fortaleza, Belém, Manaus"),
    ("Centro-Oeste e interior", "Brasília, Goiânia, Campo Grande, Cuiabá, Uberlândia, Ribeirão Preto"),
]
CAMPOS = ["banda", "data", "hora", "local", "cidade", "estado", "pais", "preco", "link_ingresso",
          "cartaz", "cartaz_url", "credito", "texto", "genero", "destaque", "publicidade", "link_evento"]
# Gêneros que aparecem no filtro da página /agenda/ (campo "genero" de cada show).
FAMILIAS = ["Rock", "Metal", "Punk e hardcore", "Gótico e post-punk", "Indie e alternativo", "Blues e rockabilly"]
# Só o texto que o próprio robô escrevia ("Show de rock em Bar X. Ingressos pela Sympla."); texto à mão não casa.
TEXTO_PADRAO = re.compile(r"^(Show|Noite) de [a-zà-ú -]+( em [^.,]+)?\. Ingressos pela Sympla\.$", re.I)
MAX_REVISAO = 40
REVENDA = ("stubhub", "viagogo", "ticketswap")


ROCK = ("rock", "metal", "punk", "hardcore", "grunge", "blues", "tributo", "cover", "thrash", "doom", "stoner",
        "indie", "post-punk", "pós-punk", "rockabilly", "psicodel", "heavy")
CIDADES_SC = ["florianopolis-sc", "sao-jose-sc", "palhoca-sc", "joinville-sc", "blumenau-sc", "balneario-camboriu-sc",
              "itajai-sc", "jaragua-do-sul-sc", "criciuma-sc", "chapeco-sc"]
CIDADES_REGIAO = [
    ["curitiba-pr", "porto-alegre-rs", "londrina-pr", "caxias-do-sul-rs"],
    ["sao-paulo-sp", "rio-de-janeiro-rj", "belo-horizonte-mg", "campinas-sp"],
    ["salvador-ba", "recife-pe", "fortaleza-ce", "belem-pa"],
    ["brasilia-df", "goiania-go", "campo-grande-ms", "cuiaba-mt"],
]


def baixar(url, limite=1_500_000):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (AwhuuuAgenda/1.0; contato@awhuuu.com.br)",
                                               "Accept-Language": "pt-BR,pt;q=0.9"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read(limite).decode("utf-8", "ignore")


def eventos_jsonld(html, origem):
    """Eventos schema.org embutidos na página (formato padrão das bilheterias)."""
    achados = []
    for bloco in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', html, re.S | re.I):
        try:
            dados = json.loads(bloco.strip())
        except json.JSONDecodeError:
            continue
        pilha = dados if isinstance(dados, list) else [dados]
        while pilha:
            d = pilha.pop()
            if isinstance(d, dict):
                pilha.extend(v for v in d.values() if isinstance(v, (list, dict)))
                if "Event" in str(d.get("@type", "")):
                    loc = d.get("location") or {}
                    loc = loc[0] if isinstance(loc, list) and loc else loc
                    end = loc.get("address", {}) if isinstance(loc, dict) else {}
                    end = end if isinstance(end, dict) else {}
                    oferta = d.get("offers") or {}
                    oferta = oferta[0] if isinstance(oferta, list) and oferta else oferta
                    achados.append({"banda": d.get("name", ""), "inicio": str(d.get("startDate", "")),
                                    "local": loc.get("name", "") if isinstance(loc, dict) else "",
                                    "cidade": end.get("addressLocality", ""), "estado": end.get("addressRegion", ""),
                                    "link": d.get("url") or origem,
                                    "preco": str(oferta.get("price", "") if isinstance(oferta, dict) else ""),
                                    "descricao": re.sub(r"\s+", " ", str(d.get("description", "")))[:300]})
            elif isinstance(d, list):
                pilha.extend(d)
    return achados


def texto_visivel(html, n=5000):
    html = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    links = re.findall(r'href="(https?://[^"]+)"[^>]*>([^<]{3,80})<', html)
    corpo = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html)).strip()
    return corpo[:n], links[:80]


def coletar(regiao_idx, casas):
    # A Sympla monta a lista por JavaScript (o HTML vem vazio); por isso as fontes são os sites das casas.
    fontes = [c["site"] for c in casas if c.get("ativa", True) and str(c.get("site", "")).startswith("http")]
    eventos, textos, falhas = [], [], []
    for url in fontes:
        try:
            html = baixar(url)
        except Exception as e:
            falhas.append(f"{url} ({e.__class__.__name__})")
            continue
        eventos += eventos_jsonld(html, url)
        corpo, links = texto_visivel(html)
        textos.append(f"FONTE {url}\n{corpo}\nLINKS: " + " | ".join(f"{t.strip()} -> {h}" for h, t in links))
        time.sleep(1.5)
    return eventos, textos, falhas


# ---- Sympla (fonte principal desde 4/12/2026) ----
# A busca do site da Sympla usa um endpoint público que devolve JSON com nome, data, casa, cidade,
# gênero ("subtheme": "ROCK"), etiquetas e foto. Não é API oficial: se mudar, o resumo da execução avisa
# ("Sympla: 0 eventos") e a busca segue só com os sites das casas.
SYMPLA = "https://www.sympla.com.br/api/discovery-bff/search?"
SYMPLA_SC = ["florianopolis", "sao jose", "palhoca", "joinville", "blumenau", "balneario camboriu", "itajai",
             "criciuma", "chapeco", "jaragua do sul", "lages", "tubarao"]
SYMPLA_BR = [["curitiba", "porto alegre", "londrina", "caxias do sul", "maringa"],
             ["sao paulo", "rio de janeiro", "belo horizonte", "campinas", "santos"],
             ["salvador", "recife", "fortaleza", "belem", "natal"],
             ["brasilia", "goiania", "campo grande", "cuiaba", "ribeirao preto"]]
SYMPLA_TERMOS = ["rock", "metal", "punk", "tributo", "gótico", "post-punk"]
GENEROS = ["deathrock", "darkwave", "post-punk", "pós-punk", "gótico", "goth", "heavy metal", "thrash", "death metal", "black metal", "doom", "stoner", "metal", "hardcore", "punk rock", "punk",
           "grunge", "post-punk", "pós-punk", "indie rock", "rock alternativo", "rockabilly", "blues", "hard rock",
           "rock nacional", "classic rock", "rock"]
NAO_SHOW = ("boate", "dj", "karaoke", "karaokê", "curso", "workshop", "oficina", "palestra", "aula", "tantric", "tântric")
MAX_POR_CIDADE = 12
# festas e tributos fora do rock que a Sympla às vezes marca como ROCK
FORA_DO_ROCK = ("britney", "michael jackson", "mj the show", "tinder", "cringe", "pop anos", "flashback", "retrô", "retro ",
                "sertanej", "pagode", "samba", "funk", "forró", "forro", "axé", "k-pop", "kpop", "taylor swift", "beyonc",
                "madonna", "lady gaga", "abba", "infantil", "kids", "little rockers", "réveillon", "reveillon", "happy new year",
                "o rappa", "skank", "john mayer", "pista", "baile",
                # MPB e afins que a busca por "tributo" traz (9/12: "Elis em Nós" entrou no Último Bonde)
                "mpb", "elis", "canta elis", "bossa nova", "chorinho", "choro ", "djavan", "caetano", "gal costa",
                "chico buarque", "milton nascimento", "tim maia", "roberto carlos", "marisa monte", "jazz e bossa",
                # 13/12: entraram na agenda e não eram rock
                "stand up", "stand-up", "comedy", "comédia", "humor", "só toca pop", "so toca pop", "justin", "coldplay",
                "adele", "reginaldo rossi", "belchior", "belchian", "jazz", "lô borges", "lo borges", "hip hop", "hip-hop",
                "rap ", "trap", "r&b", "reggaeton", "pop anos 2000", "eletrônic", "eletronic", "techno", "house music",
                # 24/12: soprano lírica, noite de DJ, evento sem casa nem gênero confirmado
                "carmen monarcha", "theuzzo", "bardo e fada", "camp unity")
ENDERECO = re.compile(r"(rua|r\.|av\.|av|avenida|alameda|rodovia|estrada|travessa|praça|servidão)(\s|$)", re.I)


# Cena sombria (gótico, post-punk, darkwave...): vive muito em noite de DJ; entra mesmo sem banda ao vivo.
SOMBRA = ("gótic", "gotic", "goth", "post-punk", "pós-punk", "post punk", "darkwave", "dark wave", "deathrock",
          "coldwave", "batcave", "industrial", "ebm", "minimal wave", "synthwave dark", "dark night", "noite dark")


def _sympla_eh_show(e):
    tags = [str(t).lower() for t in (e.get("tags") or [])]
    texto = (e.get("name", "") + " " + " ".join(tags)).lower()
    if str(e.get("event_status", "PUBLICADO")) != "PUBLICADO":
        return False
    if any(k in texto for k in ("kink", "fetiche", "fetish", "swing", "sensual")):
        return False
    if any(k in texto for k in SOMBRA) and not any(k in texto for k in ("curso", "workshop", "oficina", "palestra")):
        return True
    # A marca "ROCK" da Sympla sozinha não basta: entram festas pop e tributos de MPB. Quem decide é a
    # triagem do Gemini (triar); aqui só sai o que claramente não é show.
    rock = e.get("subtheme") == "ROCK" or any(g in texto for g in ROCK)
    if not rock:
        return False
    fmt = str(e.get("format") or "").lower()
    ao_vivo = any(k in texto for k in ("ao vivo", "show", "banda", "tributo", "cover", "turnê", "tour", "festival"))
    if fmt == "boate" and not ao_vivo:
        return False
    if any(k in tags for k in NAO_SHOW) and not ao_vivo:
        return False
    if any(k in texto for k in ("curso", "workshop", "oficina", "palestra", "tântric", "tantric")):
        return False
    if any(k in texto for k in FORA_DO_ROCK):
        return False
    return True


def buscar_sympla(hoje, limite, cidades):
    import urllib.parse
    vistos, achados, erros = set(), [], 0
    for cidade in cidades:
        por_cidade = []
        for termo in SYMPLA_TERMOS:
            url = SYMPLA + urllib.parse.urlencode({"q": termo, "location": cidade, "limit": 100})
            try:
                dados = json.loads(baixar(url, 3_000_000))
            except Exception:
                erros += 1
                continue
            for e in (dados.get("events") or {}).get("data", []):
                if e.get("id") in vistos or not _sympla_eh_show(e):
                    continue
                try:
                    inicio = dt.datetime.fromisoformat(str(e.get("start_date", "")).replace("Z", "+00:00")) - dt.timedelta(hours=3)
                except ValueError:
                    continue
                if not (hoje <= inicio.date() <= limite):
                    continue
                vistos.add(e.get("id"))
                loc = e.get("location") or {}
                tags = " ".join(str(t).lower() for t in (e.get("tags") or [])) + " " + e.get("name", "").lower()
                gen = next((g for g in GENEROS if g in tags), "rock")
                nome = re.sub(r"\s*[|\-–]\s*(%s)\b.*$" % re.escape(loc.get("city", "") or "@@"), "", e.get("name", "").strip(), flags=re.I)
                local = loc.get("name") or ""
                por_cidade.append({
                    "banda": nome[:120], "data": inicio.date().isoformat(),
                    "hora": f"{inicio.hour}h" + (f"{inicio.minute:02d}" if inicio.minute else ""),
                    "local": local, "cidade": loc.get("city") or e.get("city", ""), "estado": loc.get("state") or e.get("state", ""),
                    "preco": "", "link_ingresso": e.get("url") or e.get("event_url", ""),
                    "cartaz_url": ((e.get("images") or {}).get("lg") or ""), "credito": "Divulgação (Sympla)",
                    "texto": f"{'Noite' if (str(e.get('format') or '').lower() == 'boate' or 'dj' in tags.split()) else 'Show'} de {gen}{' em ' + local if local and not ENDERECO.match(local) else ''}. Ingressos pela Sympla.",
                    "genero": familia(tags), "_fonte": "sympla", "_tags": tags[:400],
                    "_rock_no_nome": any(g in tags for g in ROCK), "_formato": str(e.get("format") or "")})
            time.sleep(1)
        por_cidade.sort(key=lambda x: x["data"])
        achados += por_cidade[:MAX_POR_CIDADE]
    return achados, erros


def norm(t):
    t = unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9 ]+", " ", t).strip()


def nome_limpo(nome, local=""):
    """Tira do nome do evento o que já está nos outros campos: "[Reservas de mesa]", "(Cópia)", a data, o dia da
    semana, a hora e a casa entre barras ("ROTA DO ROCK | A & B | 02/01 | ROTA 677 | 19H" -> "ROTA DO ROCK: A & B")."""
    n = re.sub(r"^\s*\[reservas? de mesas?\]\s*", "", nome or "", flags=re.I)
    n = re.sub(r"\s*\((cópia|copia)\)\s*$", "", n, flags=re.I)
    if "|" not in n:
        return n.strip() or nome
    fora = re.compile(r"(\d{1,2}[/.]\d{1,2}([/.]\d{2,4})?|\d{1,2}h(\d{2})?|\d{1,2}:\d{2}|segunda|terça|quarta|quinta|sexta|sábado|domingo)", re.I)
    partes = []
    for t in n.split("|"):
        t = re.sub(r"^\s*bandas?\s*:\s*", "", t.strip(), flags=re.I)
        resto = re.sub(r"[\s\-–—,·]+", "", fora.sub("", t))
        numero = re.search(r"\b(\d{2,})$", t)  # "ROTA 677" na "R. Vila Rica, 677"
        casa = local and (norm(t) == norm(local) or (numero and re.search(r"\b%s$" % numero.group(1), local) and len(t.split()) <= 3))
        if t and resto and not casa:
            partes.append(t)
    if not partes:
        return nome
    return (partes[0] + ": " + ", ".join(partes[1:])) if len(partes) > 1 else partes[0]


def resumo(linha):
    caminho = os.environ.get("GITHUB_STEP_SUMMARY")
    print(linha)
    if caminho:
        with open(caminho, "a", encoding="utf-8") as f:
            f.write(linha + "\n")


def listar_modelos():
    """GEMINI_MODEL, se definido; senão os Flash que a chave enxerga, do mais novo ao mais antigo."""
    if MODELO:
        return [MODELO]
    url = f"https://generativelanguage.googleapis.com/v1beta/models?key={CHAVE}&pageSize=200"
    with urllib.request.urlopen(url, timeout=60) as r:
        modelos = json.load(r).get("models", [])
    nomes = [m["name"].split("/", 1)[1] for m in modelos
             if "generateContent" in m.get("supportedGenerationMethods", []) and "flash" in m["name"]
             and not any(x in m["name"] for x in ("image", "tts", "audio", "live", "thinking"))]
    def chave(n):
        v = re.findall(r"\d+(?:\.\d+)?", n)
        # estáveis antes de prévia/experimental; versões novas antes das antigas
        return (any(x in n for x in ("exp", "preview")), -(float(v[0]) if v else 0), "lite" in n)
    return sorted(set(nomes), key=chave)


def gemini(prompt, busca=False):
    corpo = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.1}}
    if busca:
        corpo["tools"] = [{"google_search": {}}]
    tentativas = []
    for modelo in listar_modelos()[:8]:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent?key={CHAVE}"
        req = urllib.request.Request(url, data=json.dumps(corpo).encode(), headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                dados = json.load(r)
        except urllib.error.HTTPError as e:
            tentativas.append(f"{modelo}: {e.code}")
            if e.code in (400, 403, 404, 429, 500, 503):
                time.sleep(3)
                continue
            raise
        resumo(f"Modelo usado: {modelo}" + (f" (antes: {', '.join(tentativas)})" if tentativas else ""))
        partes = dados.get("candidates", [{}])[0].get("content", {}).get("parts", [])
        return "".join(p.get("text", "") for p in partes)
    raise RuntimeError("nenhum modelo aceitou o pedido: " + "; ".join(tentativas))


def extrair_json(texto):
    m = re.search(r"```(?:json)?\s*(\[.*?\])\s*```", texto, re.S) or re.search(r"(\[\s*\{.*\}\s*\])", texto, re.S)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return []


def pagina_confirma(url, show):
    """O link tem de abrir e citar a banda (ou a data no formato dd/mm)."""
    if not url or not url.startswith("http") or any(r in url for r in REVENDA):
        return False
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (AwhuuuAgenda/1.0; contato@awhuuu.com.br)"})
        with urllib.request.urlopen(req, timeout=20) as r:
            if r.status >= 400:
                return False
            html = r.read(800_000).decode("utf-8", "ignore")
    except Exception:
        return False
    texto = norm(html)
    palavras = [p for p in norm(show.get("banda", "")).split() if len(p) > 3][:3]
    d = show.get("data", "")
    data_br = f"{d[8:10]}/{d[5:7]}" if len(d) == 10 else "@@"
    return any(p in texto for p in palavras) or data_br in html


def familia(texto):
    """Gênero do filtro da agenda a partir de nome, etiquetas e descrição."""
    t = (texto or "").lower()
    regras = [
        ("Gótico e post-punk", ("gótic", "gotic", "goth", "post-punk", "pós-punk", "post punk", "darkwave", "deathrock",
                                "coldwave", "batcave", "new wave")),
        ("Metal", ("metal", "thrash", "doom", "stoner", "death", "black ", "sepultura", "iron maiden", "metallica",
                   "slayer", "megadeth", "pantera", "rammstein", "arch enemy", "nu metal", "korn", "system of a down")),
        ("Punk e hardcore", ("punk", "hardcore", "hc", "ska", "emo", "ramones", "offspring", "green day", "blink")),
        ("Blues e rockabilly", ("blues", "rockabilly", "psychobilly", "surf music")),
        ("Indie e alternativo", ("indie", "alternativ", "grunge", "shoegaze", "pixies", "los hermanos", "nirvana")),
    ]
    for nome, chaves in regras:
        if any(k in t for k in chaves):
            return nome
    return "Rock"


def ler_pagina(url):
    """Descrição e preço da página do evento (JSON-LD ou metatag), para a triagem e o card."""
    try:
        html = baixar(url, 1_200_000)
    except Exception:
        return {"descricao": "", "preco": ""}
    descricao, preco = "", ""
    for ev in eventos_jsonld(html, url):
        descricao = descricao or ev.get("descricao", "")
        preco = preco or ev.get("preco", "")
    if not descricao:
        m = re.search(r'<meta[^>]+(?:name|property)="(?:og:)?description"[^>]+content="([^"]{20,})"', html, re.I)
        descricao = re.sub(r"\s+", " ", m.group(1)) if m else ""
    if not preco:
        m = re.search(r'"(?:lowPrice|price)"\s*:\s*"?(\d+(?:[.,]\d{1,2})?)', html)
        preco = m.group(1) if m else ""
    try:
        valor = float(str(preco).replace(",", "."))
    except ValueError:
        valor = 0
    preco_txt = ""
    if valor > 0:
        preco_txt = "a partir de R$ " + (f"{valor:.2f}".replace(".", ",") if valor % 1 else f"{int(valor)}")
    return {"descricao": descricao[:600], "preco": preco_txt}


def casas_de_rock():
    """Nomes (normalizados) das casas de rock cadastradas, incluindo os apelidos usados na agenda."""
    try:
        casas = json.load(open(CASAS, encoding="utf-8")).get("casas", [])
    except Exception:
        return set()
    nomes = set()
    for c in casas:
        for n in [c.get("nome", "")] + list(c.get("nomes_na_agenda") or []):
            if norm(n):
                nomes.add(norm(n))
    return nomes


def eh_casa_de_rock(local, nomes):
    l = norm(local)
    return bool(l) and any(n == l or (len(n) > 5 and n in l) for n in nomes)


def triar(itens):
    """Gemini diz, para cada evento, se é show de rock, o gênero e um texto curto e factual.

    Devolve {indice: {"rock": bool, "genero": str, "texto": str}}. Sem Gemini, devolve {}.
    """
    if not CHAVE or not itens:
        return {}
    casas = casas_de_rock()
    lista = [{"i": i, "nome": c.get("banda", ""), "local": c.get("local", ""), "cidade": c.get("cidade", ""),
              "casa_de_rock": eh_casa_de_rock(c.get("local", ""), casas),
              "formato": c.get("_formato", ""), "etiquetas": c.get("_tags", ""), "descricao": c.get("_descricao", "")}
             for i, c in enumerate(itens)]
    respostas = {}
    for ini in range(0, len(lista), 40):
        bloco = lista[ini:ini + 40]
        prompt = f"""Você faz a triagem da agenda de um site de ROCK brasileiro. Para cada evento abaixo, decida:
- "rock": "sim" se for show ou festa de rock em sentido amplo: rock, hard rock, heavy metal e subgêneros, punk,
  hardcore, grunge, emo e pop punk, post-punk, gótico e darkwave, rock alternativo e indie de guitarra, blues rock,
  rock nacional, rockabilly, psicodelia, manguebeat, tributos e covers de bandas de rock. Bandas autorais pequenas
  tocando numa casa de rock ("casa_de_rock": true) contam como "sim", mesmo sem você conhecer a banda.
  "nao" para: pop, MPB, samba, pagode, sertanejo, forró, funk, hip hop, rap, R&B, reggae, eletrônico, jazz, stand up e
  humor, festas de anos 80/90/2000 de pop ou pop rock, tributos a artistas que não são de rock, cursos e palestras.
  "duvida" quando o material não deixa claro.
- "genero": um destes, exatamente: {", ".join(FAMILIAS)}.
- "texto": 1 ou 2 frases em português do Brasil, factuais, só com o que está no nome, nas etiquetas e na descrição
  (bandas, tributo a quem, estilo, convidados). Não invente nada, não elogie, não use exclamação. Termine com
  "Ingressos pela Sympla." Máximo de 220 caracteres.
Responda SÓ com um bloco ```json com uma lista de objetos {{"i", "rock", "genero", "texto"}}, um para cada evento.

EVENTOS:
{json.dumps(bloco, ensure_ascii=False)}"""
        try:
            for r in extrair_json(gemini(prompt)):
                if isinstance(r, dict) and isinstance(r.get("i"), int):
                    gen = r.get("genero") if r.get("genero") in FAMILIAS else ""
                    v = str(r.get("rock")).lower()
                    veredito = "sim" if v in ("sim", "true") else "nao" if v in ("nao", "não", "false") else "duvida"
                    respostas[r["i"]] = {"rock": veredito, "genero": gen,
                                         "texto": str(r.get("texto") or "").strip()[:260]}
        except Exception as e:
            resumo(f"Triagem do Gemini falhou ({e}); usando só as palavras-chave.")
            return {}
    return respostas


def aplicar_triagem(itens, revisao=False):
    """Lê a página de cada item, faz a triagem e devolve (aprovados, recusados, triou).

    "nao" recusa. "duvida" entra se o nome, as etiquetas ou a descrição falam de rock ou se o local é casa de
    rock cadastrada; na revisão de shows já listados, a dúvida sempre fica (só sai o que a triagem diz que não é)."""
    casas = casas_de_rock()
    for c in itens:
        pagina = ler_pagina(c.get("link_ingresso", ""))
        c["_descricao"] = pagina["descricao"]
        if pagina["preco"] and not c.get("preco"):
            c["preco"] = pagina["preco"]
        time.sleep(0.7)
    triagem = triar(itens)
    aprovados, recusados = [], []
    triou = bool(triagem)
    for i, c in enumerate(itens):
        t = triagem.get(i)
        if t is None:
            # sem resposta do Gemini: só entra o que tem palavra de rock no nome ou nas etiquetas
            if c.get("_rock_no_nome") or any(k in (c.get("_tags", "") + " " + c.get("_descricao", "")).lower() for k in ROCK):
                c["genero"] = c.get("genero") or familia(c.get("_tags", "") + " " + c.get("_descricao", ""))
                aprovados.append(c)
            else:
                recusados.append((c.get("banda"), "sem palavra de rock e sem triagem"))
            continue
        if t["rock"] == "nao":
            recusados.append((c.get("banda"), "triagem: não é rock"))
            continue
        if t["rock"] == "duvida" and not revisao:
            pista = (c.get("banda", "") + " " + c.get("_tags", "") + " " + c.get("_descricao", "")).lower()
            if not (any(k in pista for k in ROCK) or eh_casa_de_rock(c.get("local", ""), casas)):
                recusados.append((c.get("banda"), "triagem: dúvida, sem pista de rock"))
                continue
        c["genero"] = t["genero"] or c.get("genero") or familia(c.get("_tags", ""))
        if t["texto"] and len(t["texto"]) > 20:
            c["texto"] = t["texto"]
        aprovados.append(c)
    return aprovados, recusados, triou


def buscar_na_web(hoje, limite, regiao, cidades, ja_listados):
    """Gemini com busca do Google: bilheterias, sites das casas e imprensa local."""
    if not CHAVE:
        return []
    prompt = f"""Hoje é {hoje.isoformat()}. Procure na web shows de ROCK (rock, metal e subgêneros, punk, hardcore,
grunge, post-punk, gótico, indie de guitarra, blues rock, rock nacional, tributos de bandas de rock) entre
{hoje.isoformat()} e {limite.isoformat()} em Santa Catarina (Florianópolis, Joinville, Blumenau, Balneário Camboriú,
Itajaí, Criciúma, Chapecó, Lages, Jaraguá do Sul) e em {cidades} ({regiao}).
Procure em: Eventim, Ticketmaster, Blueticket, Ticket360, Bilheteria Digital, Minha Entrada, Pensa no Evento, Ingresse,
Shotgun, sites das casas de show e das produtoras (30e, Live Nation, Mercury Concerts, Move Concerts), guias e jornais locais.
Regras: só shows confirmados; link_ingresso tem de ser a página DAQUELE show na bilheteria ou no site da casa
(nunca página inicial, busca ou revenda). Não repita estes: {ja_listados[:6000]}.
Responda SÓ com um bloco ```json com até 15 objetos: banda, data (AAAA-MM-DD), hora ("21h" ou ""), local, cidade,
estado (sigla), preco ("a partir de R$ 80" ou ""), link_ingresso, genero (um destes: {", ".join(FAMILIAS)}),
texto (1 ou 2 frases factuais em português do Brasil: estilo, turnê ou disco, abertura, e onde comprar). Sem informação, use ""."""
    erro = None
    for espera in (40, 90):
        time.sleep(espera)  # o plano gratuito limita pedidos por minuto; a triagem acabou de usar alguns
        try:
            return extrair_json(gemini(prompt, busca=True))
        except Exception as e:
            erro = e
    resumo(f"Busca na web pelo Gemini falhou ({erro}).")
    return []


def revisar_existentes(agenda, hoje):
    """Shows futuros que o robô trouxe da Sympla com texto padrão: tria de novo, tira o que não é rock."""
    alvo = [s for s in agenda["shows"] if s.get("data", "") >= hoje.isoformat()
            and s.get("credito") == "Divulgação (Sympla)" and TEXTO_PADRAO.match(s.get("texto", "") or "")
            and not s.get("destaque") and not s.get("publicidade")][:MAX_REVISAO]
    if not alvo or not CHAVE:
        return 0, 0
    itens = [dict(s, _tags=s.get("banda", ""), _rock_no_nome=False) for s in alvo]
    aprovados, recusados, triou = aplicar_triagem(itens, revisao=True)
    if not triou:
        resumo("Revisão: sem triagem do Gemini nesta rodada; nada foi mexido.")
        return 0, 0
    if not aprovados and recusados and len(recusados) == len(itens):
        resumo("Revisão: a triagem recusou tudo; nada foi tirado por segurança.")
        return 0, 0
    ok = {a["link_ingresso"]: a for a in aprovados}
    nomes_fora = {b for b, motivo in recusados if motivo == "triagem: não é rock"}
    fora = {c.get("link_ingresso") for c in itens if c.get("link_ingresso") not in ok and c.get("banda") in nomes_fora}
    for s in agenda["shows"]:
        a = ok.get(s.get("link_ingresso"))
        if a and s in alvo:
            s["texto"], s["genero"] = a["texto"], a.get("genero", "")
            if a.get("preco") and not s.get("preco"):
                s["preco"] = a["preco"]
    tirados = [s for s in alvo if s.get("link_ingresso") in fora]
    agenda["shows"] = [s for s in agenda["shows"] if not (s in alvo and s.get("link_ingresso") in fora)]
    for s in tirados:
        resumo(f"- revisão tirou: {s['data']} · {s['banda']} · {s.get('cidade', '')}")
    return len(aprovados), len(tirados)


def main():
    if not CHAVE:
        resumo("Sem GEMINI_API_KEY: só os eventos estruturados serão usados.")
    hoje = dt.date.today()
    limite = hoje + dt.timedelta(days=45)
    regiao, cidades_web = REGIOES[hoje.isocalendar()[1] % 4]
    agenda = json.load(open(AGENDA, encoding="utf-8"))
    casas = json.load(open(CASAS, encoding="utf-8")).get("casas", [])
    existentes = {(s.get("data"), norm(s.get("banda"))) for s in agenda["shows"]}
    ja_listados = "; ".join(f'{s["data"]} {s["banda"]}' for s in agenda["shows"] if s.get("data", "") >= hoje.isoformat())

    limite_sympla = hoje + dt.timedelta(days=60)
    cidades = SYMPLA_SC + SYMPLA_BR[hoje.isocalendar()[1] % 4]
    da_sympla, erros_sympla = buscar_sympla(hoje, limite_sympla, cidades)
    resumo(f"Sympla: {len(da_sympla)} candidatos em {len(cidades)} cidades (SC toda semana; fora de SC: {', '.join(SYMPLA_BR[hoje.isocalendar()[1] % 4])}); consultas com erro: {erros_sympla}")
    links_ja = {s.get("link_ingresso") for s in agenda["shows"]}
    da_sympla = [c for c in da_sympla if c.get("link_ingresso") not in links_ja
                 and (c.get("data"), norm(c.get("banda"))) not in existentes]
    da_sympla, recusados_sympla, _ = aplicar_triagem(da_sympla)
    resumo(f"Sympla depois da triagem: {len(da_sympla)} aprovados, {len(recusados_sympla)} recusados.")
    revistos, tirados = revisar_existentes(agenda, hoje)
    resumo(f"Revisão dos shows já listados: {revistos} melhorados, {tirados} tirados por não serem rock.")
    existentes = {(s.get("data"), norm(s.get("banda"))) for s in agenda["shows"]}

    eventos, textos, falhas = coletar(hoje.isocalendar()[1] % 4, casas)
    resumo(f"Páginas lidas: {len(textos)}; eventos estruturados achados: {len(eventos)}; fontes com falha: {len(falhas)}")
    for f in falhas[:10]:
        resumo(f"- fonte com falha: {f}")
    futuros = [e for e in eventos if hoje.isoformat() <= e["inicio"][:10] <= limite.isoformat()]
    material = json.dumps(futuros[:150], ensure_ascii=False) + "\n\n" + "\n\n".join(textos)[:90000]
    prompt = f"""Hoje é {hoje.isoformat()}. Abaixo estão eventos e textos copiados de páginas de bilheterias e de casas de show.
Escolha SÓ shows de ROCK (rock, metal e subgêneros, punk, hardcore, grunge, post-punk, indie de guitarra, blues rock,
rock nacional, tributos de bandas de rock) entre {hoje.isoformat()} e {limite.isoformat()} que APAREÇAM no material.
Não invente nada: data, local e link têm de estar no material. Já temos estes, não repita: {ja_listados}.
Responda SÓ com um bloco ```json com uma lista de objetos: banda, data (AAAA-MM-DD), hora ("21h" ou ""), local, cidade,
estado (sigla), preco ("a partir de R$ 40" ou ""), link_ingresso (URL do evento tirada do material), texto (1 ou 2
frases factuais em português do Brasil, dizendo o estilo e onde comprar). Sem informação, use "".

MATERIAL:
{material}"""

    try:
        candidatos = extrair_json(gemini(prompt))
    except Exception as e:
        resumo(f"Gemini indisponível ({e}); seguindo só com os eventos estruturados.")
        candidatos = []
        for ev in futuros:
            alvo = norm(ev["banda"] + " " + ev["descricao"])
            if any(norm(k) in alvo for k in ROCK):
                candidatos.append({"banda": ev["banda"], "data": ev["inicio"][:10],
                                   "hora": (ev["inicio"][11:13] + "h") if len(ev["inicio"]) > 12 else "",
                                   "local": ev["local"], "cidade": ev["cidade"], "estado": ev["estado"],
                                   "preco": f"a partir de R$ {ev['preco']}" if ev["preco"] not in ("", "0", "0.0") else "",
                                   "link_ingresso": ev["link"], "texto": ""})
    da_web = buscar_na_web(hoje, limite, regiao, cidades_web, ja_listados)
    resumo(f"Busca na web (Google pelo Gemini): {len(da_web)} sugestões.")
    candidatos += [c for c in da_web if isinstance(c, dict)]

    novos, recusados = [], list(recusados_sympla)
    links_existentes = {s.get("link_ingresso") for s in agenda["shows"] if s.get("link_ingresso")}
    for c in da_sympla + candidatos:
        sympla = c.get("_fonte") == "sympla"
        if not sympla and sum(1 for n in novos if not n.get("_s")) >= MAX_NOVOS:
            continue
        if c.get("link_ingresso") in links_existentes:
            continue
        data = str(c.get("data", ""))
        prazo = limite_sympla if sympla else limite
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", data) or not (hoje.isoformat() <= data <= prazo.isoformat()):
            recusados.append((c.get("banda"), "data fora do prazo"))
            continue
        chave = (data, norm(c.get("banda")))
        if chave in existentes:
            continue
        if not sympla and not pagina_confirma(c.get("link_ingresso", ""), c):
            recusados.append((c.get("banda"), "link não abriu ou não confirma o show"))
            continue
        show = {k: "" for k in CAMPOS}
        show.update({k: str(c.get(k, "") or "").strip() for k in
                     ("banda", "data", "hora", "local", "cidade", "estado", "preco", "link_ingresso", "texto", "cartaz_url", "credito", "genero")})
        show["banda"] = nome_limpo(show["banda"], show["local"])
        if show["genero"] not in FAMILIAS:
            show["genero"] = familia(show["banda"] + " " + show["texto"])
        show.update({"pais": "Brasil", "destaque": False, "publicidade": False, "link_evento": show["link_ingresso"]})
        if sympla:
            show["_s"] = True
        novos.append(show)
        links_existentes.add(show["link_ingresso"])
        existentes.add(chave)

    resumo(f"## Agenda: busca semanal ({hoje.isoformat()}, região em foco: {regiao})")
    resumo(f"Da Sympla: {len(da_sympla)}. Sugeridos pelo Gemini (sites das casas): {len(candidatos)}. Novos na agenda: {len(novos)}. Recusados: {len(recusados)}.")
    for s in novos:
        resumo(f"- {s['data']} · {s['banda']} · {s['cidade']}/{s['estado']} · {s['link_ingresso']}")
    for b, motivo in recusados[:20]:
        resumo(f"- recusado: {b} ({motivo})")
    for s_ in novos:
        s_.pop("_s", None)
    if novos or tirados or revistos:
        agenda["shows"].extend(novos)
        agenda["shows"].sort(key=lambda s: s.get("data", ""))
        with open(AGENDA, "w", encoding="utf-8") as f:
            json.dump(agenda, f, ensure_ascii=False, indent=2)
            f.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
