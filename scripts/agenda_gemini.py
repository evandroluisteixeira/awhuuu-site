#!/usr/bin/env python3
"""Busca semanal de shows de rock: Sympla (fonte principal, sem IA) + sites das casas lidos pelo Gemini (plano gratuito).

Roda no GitHub Actions (.github/workflows/agenda.yml), sem gastar créditos do Claude.
Pede ao Gemini, com busca do Google, shows de rock confirmados em página oficial,
confere cada link (tem de abrir e citar a banda ou a data) e acrescenta os aprovados
em src/_data/agenda.json. Nunca apaga nem altera shows que já estão lá.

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
MAX_NOVOS = 10

REGIOES = [
    ("Sul fora de SC", "Curitiba, Porto Alegre, Londrina, Caxias do Sul"),
    ("Sudeste", "São Paulo, Rio de Janeiro, Belo Horizonte, Campinas, Vitória"),
    ("Nordeste e Norte", "Salvador, Recife, Fortaleza, Belém, Manaus"),
    ("Centro-Oeste e interior", "Brasília, Goiânia, Campo Grande, Cuiabá, Uberlândia, Ribeirão Preto"),
]
CAMPOS = ["banda", "data", "hora", "local", "cidade", "estado", "pais", "preco", "link_ingresso",
          "cartaz", "cartaz_url", "credito", "texto", "destaque", "publicidade", "link_evento"]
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
                "chico buarque", "milton nascimento", "tim maia", "roberto carlos", "marisa monte", "jazz e bossa")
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
                    "_fonte": "sympla"})
            time.sleep(1)
        por_cidade.sort(key=lambda x: x["data"])
        achados += por_cidade[:MAX_POR_CIDADE]
    return achados, erros


def norm(t):
    t = unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9 ]+", " ", t).strip()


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


def gemini(prompt):
    corpo = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.1}}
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


def main():
    if not CHAVE:
        resumo("Sem GEMINI_API_KEY: só os eventos estruturados serão usados.")
    hoje = dt.date.today()
    limite = hoje + dt.timedelta(days=45)
    regiao, cidades = REGIOES[hoje.isocalendar()[1] % 4]
    agenda = json.load(open(AGENDA, encoding="utf-8"))
    casas = json.load(open(CASAS, encoding="utf-8")).get("casas", [])
    existentes = {(s.get("data"), norm(s.get("banda"))) for s in agenda["shows"]}
    ja_listados = "; ".join(f'{s["data"]} {s["banda"]}' for s in agenda["shows"] if s.get("data", "") >= hoje.isoformat())

    limite_sympla = hoje + dt.timedelta(days=60)
    cidades = SYMPLA_SC + SYMPLA_BR[hoje.isocalendar()[1] % 4]
    da_sympla, erros_sympla = buscar_sympla(hoje, limite_sympla, cidades)
    resumo(f"Sympla: {len(da_sympla)} shows de rock em {len(cidades)} cidades (SC toda semana; fora de SC: {', '.join(SYMPLA_BR[hoje.isocalendar()[1] % 4])}); consultas com erro: {erros_sympla}")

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

    novos, recusados = [], []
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
                     ("banda", "data", "hora", "local", "cidade", "estado", "preco", "link_ingresso", "texto", "cartaz_url", "credito")})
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
    if novos:
        agenda["shows"].extend(novos)
        agenda["shows"].sort(key=lambda s: s.get("data", ""))
        with open(AGENDA, "w", encoding="utf-8") as f:
            json.dump(agenda, f, ensure_ascii=False, indent=2)
            f.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
