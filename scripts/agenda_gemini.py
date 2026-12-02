#!/usr/bin/env python3
"""Busca semanal de shows de rock com a IA do Google (Gemini, plano gratuito).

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
    corpo = {"contents": [{"parts": [{"text": prompt}]}], "tools": [{"google_search": {}}],
             "generationConfig": {"temperature": 0.2}}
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
        resumo("Sem GEMINI_API_KEY: nada feito.")
        return 0
    hoje = dt.date.today()
    limite = hoje + dt.timedelta(days=45)
    regiao, cidades = REGIOES[hoje.isocalendar()[1] % 4]
    agenda = json.load(open(AGENDA, encoding="utf-8"))
    casas = json.load(open(CASAS, encoding="utf-8")).get("casas", [])
    nomes_casas = ", ".join(c["nome"] for c in casas if c.get("ativa", True))
    existentes = {(s.get("data"), norm(s.get("banda"))) for s in agenda["shows"]}
    ja_listados = "; ".join(f'{s["data"]} {s["banda"]}' for s in agenda["shows"] if s.get("data", "") >= hoje.isoformat())

    prompt = f"""Hoje é {hoje.isoformat()}. Procure na web shows de ROCK (rock, metal e subgêneros, punk, hardcore,
grunge, post-punk, indie de guitarra, blues rock, rock nacional, tributos de bandas de rock) entre {hoje.isoformat()}
e {limite.isoformat()}:
1) até 6 em Santa Catarina (Florianópolis, São José, Palhoça, Joinville, Blumenau, Balneário Camboriú, Itajaí,
   Jaraguá do Sul, Criciúma, Chapecó). Casas de rock que já conhecemos: {nomes_casas}.
2) até 4 na região {regiao} ({cidades}).
Fontes: páginas de evento da Sympla, Blueticket, Ticket360, Eventim, Bilheteria Digital, Shotgun, Ingresse,
Ticketmaster, Pensa no Evento, ou o site oficial da casa ou da banda. Só inclua shows cuja página oficial
confirme data e local. Nunca use revenda (StubHub, Viagogo) nem página inicial de site.
Já temos estes, não repita: {ja_listados}.
Responda SÓ com um bloco ```json contendo uma lista de objetos com os campos:
banda, data (AAAA-MM-DD), hora (ex. "21h" ou ""), local, cidade, estado (sigla), preco (ex. "a partir de R$ 40" ou ""),
link_ingresso (URL da página do evento), texto (1 ou 2 frases factuais em português do Brasil, sem adjetivos vazios,
dizendo o estilo e onde comprar). Sem informação, use "". Não invente nada."""

    try:
        candidatos = extrair_json(gemini(prompt))
    except Exception as e:
        resumo(f"Erro ao consultar o Gemini: {e}")
        return 1

    novos, recusados = [], []
    for c in candidatos:
        if len(novos) >= MAX_NOVOS:
            break
        data = str(c.get("data", ""))
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", data) or not (hoje.isoformat() <= data <= limite.isoformat()):
            recusados.append((c.get("banda"), "data fora do prazo"))
            continue
        chave = (data, norm(c.get("banda")))
        if chave in existentes:
            continue
        if not pagina_confirma(c.get("link_ingresso", ""), c):
            recusados.append((c.get("banda"), "link não abriu ou não confirma o show"))
            continue
        show = {k: "" for k in CAMPOS}
        show.update({k: str(c.get(k, "") or "").strip() for k in
                     ("banda", "data", "hora", "local", "cidade", "estado", "preco", "link_ingresso", "texto")})
        show.update({"pais": "Brasil", "destaque": False, "publicidade": False})
        novos.append(show)
        existentes.add(chave)

    resumo(f"## Agenda: busca semanal ({hoje.isoformat()}, região em foco: {regiao})")
    resumo(f"Sugeridos pelo Gemini: {len(candidatos)}. Aprovados: {len(novos)}. Recusados: {len(recusados)}.")
    for s in novos:
        resumo(f"- {s['data']} · {s['banda']} · {s['cidade']}/{s['estado']} · {s['link_ingresso']}")
    for b, motivo in recusados:
        resumo(f"- recusado: {b} ({motivo})")
    if novos:
        agenda["shows"].extend(novos)
        agenda["shows"].sort(key=lambda s: s.get("data", ""))
        with open(AGENDA, "w", encoding="utf-8") as f:
            json.dump(agenda, f, ensure_ascii=False, indent=2)
            f.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
