"""Vitrine Shopee do Awhuuu! — roda no GitHub Actions, sem Claude.

Lê src/_data/shopeeBuscas.json, busca na API de afiliados da Shopee
(productOfferV2), escolhe os melhores itens de cada seção, gera o link curto
de afiliado (generateShortLink) e grava src/_data/shopee.json, que a Loja
do lobo mostra.

Precisa dos segredos SHOPEE_APP_ID e SHOPEE_SECRET (Settings > Secrets and
variables > Actions). Sem eles, sai sem mudar nada.

Autenticação da API (Shopee Affiliate Open API):
  Authorization: SHA256 Credential=<AppId>, Timestamp=<ts>, Signature=<sha256(AppId+ts+corpo+Secret)>
"""
import hashlib, json, os, re, sys, time, urllib.request
from datetime import datetime, timezone, timedelta

URL = "https://open-api.affiliate.shopee.com.br/graphql"
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BUSCAS = os.path.join(RAIZ, "src", "_data", "shopeeBuscas.json")
SAIDA = os.path.join(RAIZ, "src", "_data", "shopee.json")
VETOS = os.path.join(RAIZ, "src", "_data", "garimpo_vetos.json")


def _norm(t):
    import unicodedata
    t = re.sub(r"['’`´]", "", str(t or ""))
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


# Título de anúncio da Shopee vira nome de vitrine (13/12, revisão do site: títulos crus,
# em Title Case e com propaganda, pareciam loja bagunçada). Tira propaganda e código,
# põe em minúsculas (menos siglas e nomes de banda) e corta palavra repetida.
_LIXO = re.compile(
    r"\b(oferta rel[aâ]mpago|promo[cç][aã]o|envio r[aá]pido|pronta entrega|frete gr[aá]tis|"
    r"lan[cç]amento|linha premium|tend[eê]ncia moda feminina|ref\.?\s*:?\s*\w+|20[2-3]\d)\b",
    re.I,
)
_TROCAS = [
    (r"(?i)^\s*(novo|nova)\b", ""),
    (r"(?i)\b(\d+)\s*pcs\b", r"\1 peças"),
    (r"(\d+)%(?=\S)", r"\1% "),
    (r"(?i)\bmetalalicas\b", "metálicas"),
    (r"(?i)\bsliver\b", "prata"),
    (r"(?i)\btendencia\b", "tendência"),
    (r"(?i)\bsintetico\b", "sintético"),
    (r"(?i)\bclassico\b", "clássico"),
    (r"(?i)\bgotico\b", "gótico"),
    (r"(?i)\bziper\b", "zíper"),
    (r"(?i)\bremovivel\b", "removível"),
    (r"(?i)\bviolao\b", "violão"),
    (r"(?i)\bacessorios\b", "acessórios"),
    (r"(?i)\bjoias\b|\bjóias\b", "joias"),
    # 14/12: anúncio traduzido por máquina ("caneta da substituição para o jogador" = agulha de reposição)
    (r"(?i)\bda substitui[cç][aã]o\b", "de reposição"),
    (r"(?i)\s*\bcaneta\b", ""),
    (r"(?i)\s*\bpara o jogador\b", ""),
    (r"\s*[|–—/]\s*(?=[A-Za-zÀ-ú])(?<![A-Za-z]/)", ", "),
    (r"(?<=[a-zà-ú]{3})/(?=[A-Za-zÀ-ú]{3})", ", "),
    (r"，", ","),
    (r"\s+,", ","),
    (r",\s*,", ","),
    (r",(?=[A-Za-zÀ-ú])", ", "),
]
_EXTRAS = ["Destroyer", "Lord of This World", "Snapshoes", "Notorian", "Raveo", "Sonetto", "Chelsea", "Y2K", "Hip Hop", "Rock N Roll"]
_PENDURADOS_FIM = {"com", "de", "da", "do", "das", "dos", "e", "para", "pra", "em", "na", "no", "a", "o", "ou", "nas", "nos"}


def _nomes_proprios(raiz):
    try:
        bandas = [b["nome"] for b in json.load(open(os.path.join(raiz, "src", "_data", "bandas.json"), encoding="utf-8"))["bandas"]]
    except Exception:
        bandas = []
    base = ["Metallica", "Iron Maiden", "AC/DC", "Nirvana", "Ramones", "Black Sabbath", "Legião Urbana", "Slipknot", "Misfits", "Kiss", "Queen", "Guns N' Roses"]
    return sorted(set(bandas + base + _EXTRAS), key=len, reverse=True)


def _sigla(p):
    letras = re.sub(r"[^A-Za-zÀ-ú]", "", p)
    return (bool(re.search(r"\d", p) and re.search(r"[A-Z]", p)) or "/" in p
            or (letras.isupper() and 1 < len(letras) <= 4))


def nome_vitrine(nome, raiz=RAIZ):
    t = re.sub(r"\s+", " ", str(nome or "")).strip()
    t = _LIXO.sub(" ", t)
    for a, b in _TROCAS:
        t = re.sub(a, b, t)
    t = re.sub(r"\s+", " ", t).strip(" ,;:-")
    # minúsculas, menos siglas (AC/DC, PU, LP, Y2K) e palavras repetidas fora
    vistas, saida = set(), []
    for p in t.split(" "):
        chave = re.sub(r"[^a-zà-ú0-9]", "", p.lower())
        if len(chave) >= 5 and chave in vistas:
            continue
        vistas.add(chave)
        saida.append(p if _sigla(p) else p.lower())
    t = " ".join(saida)
    for n in _nomes_proprios(raiz):
        t = re.sub(r"(?<![\w])" + re.escape(n) + r"(?![\w])", n, t, flags=re.I)
    palavras = t.split(" ")
    while palavras and palavras[-1].lower().strip(",;:") in _PENDURADOS_FIM:
        palavras.pop()
    t = " ".join(palavras).strip(" ,;:-")
    # 24/12: resto curto depois da última vírgula num nome comprido ("..., para elétrica") parece título cortado: sai
    if len(t) >= 75 and "," in t:
        antes, resto = t.rsplit(",", 1)
        if len(resto.split()) <= 2 and len(antes) >= 40:
            t = antes.strip(" ,;:-")
    return t[:1].upper() + t[1:]


# Nome do anúncio cabendo no cartão (11/12, pedido do Evandro: títulos cortados no meio da palavra).
# Corta na última palavra inteira antes do limite e tira o que fica pendurado no fim
# (vírgula, barra, "com", "de", "para"...).
_PENDURADOS = {"com", "de", "da", "do", "das", "dos", "e", "para", "pra", "em", "na", "no", "a", "o", "ou", "|", "-", "/", "+", "plus"}


def nome_curto(nome, limite=90):
    t = re.sub(r"\s+", " ", str(nome or "")).strip()
    if len(t) <= limite:
        return t
    palavras = t[: limite + 1].split(" ")[:-1]  # a última pode estar cortada
    while palavras and (palavras[-1].lower().strip(",;:|/-+") in _PENDURADOS or not palavras[-1].strip(",;:|/-+")):
        palavras.pop()
    if palavras and "/" in palavras[-1]:  # "Caseira/De" -> "Caseira"
        partes = palavras[-1].split("/")
        while len(partes) > 1 and partes[-1].lower() in _PENDURADOS:
            partes.pop()
        palavras[-1] = "/".join(partes)
    t2 = " ".join(palavras).rstrip(",;:|/-+ ，")
    # 14/12: o pedaço depois da última vírgula costuma ficar sem sentido quando corta ("..., nas cores",
    # "..., timbre"): se esse pedaço for curto (até 3 palavras) e sobrar um nome razoável, ele sai.
    if "," in t2:
        antes, resto = t2.rsplit(",", 1)
        if len(resto.split()) <= 3 and len(antes) >= 40:
            t2 = antes.rstrip(",;:|/-+ ，")
    return t2 or t[:limite]


# Vendedores vetados (mesmo arquivo do garimpo do Magalu; ex.: Total Cd's, CD Músicas, 9/12).
try:
    _VETOS = [v for v in json.load(open(VETOS, encoding="utf-8")).get("vetos", []) if v]
except Exception:
    _VETOS = []


def vetado(n):
    loja, link = _norm(n.get("shopName")), str(n.get("productLink") or n.get("offerLink") or "")
    return any(_norm(v) == loja or (v in link) for v in _VETOS)

APP_ID = os.environ.get("SHOPEE_APP_ID", "").strip()
SECRET = os.environ.get("SHOPEE_SECRET", "").strip()


def chamar(query, tentativas=4):
    """Erro 10000 ("System Error") da Shopee é passageiro (11/12: metade das buscas caiu nele em sequência):
    espera e tenta de novo, com pausa crescente."""
    for i in range(tentativas):
        try:
            return _chamar(query)
        except RuntimeError as e:
            if "10000" not in str(e) or i == tentativas - 1:
                raise
            time.sleep(5 * (i + 1))


def _chamar(query):
    corpo = json.dumps({"query": query}, separators=(",", ":"))
    ts = str(int(time.time()))
    assinatura = hashlib.sha256((APP_ID + ts + corpo + SECRET).encode("utf-8")).hexdigest()
    req = urllib.request.Request(URL, data=corpo.encode("utf-8"), method="POST", headers={
        "Content-Type": "application/json",
        "Authorization": f"SHA256 Credential={APP_ID}, Timestamp={ts}, Signature={assinatura}",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        resp = json.load(r)
    if resp.get("errors"):
        raise RuntimeError(json.dumps(resp["errors"], ensure_ascii=False)[:500])
    time.sleep(1.2)  # a API limita a frequência; sem pressa
    return resp["data"]


def buscar(termo, pagina=1, limite=30):
    termo_q = json.dumps(termo, ensure_ascii=False)
    q = ("query{productOfferV2(keyword:%s,sortType:2,page:%d,limit:%d){nodes{"
         "itemId productName price priceMin priceMax commissionRate sellerCommissionRate "
         "shopeeCommissionRate sales ratingStar imageUrl shopName productLink offerLink}"
         "pageInfo{hasNextPage}}}") % (termo_q, pagina, limite)
    return chamar(q)["productOfferV2"]["nodes"] or []


def link_curto(url, sub="vitrine"):
    q = 'mutation{generateShortLink(input:{originUrl:%s,subIds:["%s"]}){shortLink}}' % (json.dumps(url), sub)
    return chamar(q)["generateShortLink"]["shortLink"]


def num(x, padrao=0.0):
    try:
        return float(x)
    except (TypeError, ValueError):
        return padrao


def preco_br(v):
    v = num(v)
    inteiro, cent = f"{v:,.2f}".split(".")
    return "R$ " + inteiro.replace(",", ".") + ("," + cent if cent != "00" else "")


def main():
    if not APP_ID or not SECRET:
        print("Sem SHOPEE_APP_ID/SHOPEE_SECRET: nada a fazer.")
        return 0
    cfg = json.load(open(BUSCAS, encoding="utf-8"))
    excluir = re.compile("|".join(re.escape(x) for x in cfg["excluir"]), re.I)
    nmin, vmin, por = cfg["minimo_nota"], cfg["minimo_vendas"], cfg["itens_por_secao"]
    # anúncios tirados à mão da vitrine, pelo id (13/12: jaqueta "de couro" a R$ 33,90 não é couro)
    fora = {str(x) for x in cfg.get("fora", [])}
    vistos, secoes = set(), []
    try:
        anteriores = {x["nome"]: x["itens"] for x in json.load(open(SAIDA, encoding="utf-8")).get("secoes", [])}
    except Exception:
        anteriores = {}
    for sec in cfg["secoes"]:
        cand = []
        # o nome do anúncio tem de ter uma destas palavras (11/12: sem isso vinham graxa de sapato, clutch de festa, cinto country)
        deve = re.compile(sec["deve_ter"], re.I) if sec.get("deve_ter") else None
        for termo in sec["buscas"]:
            try:
                nodes = buscar(termo)
            except Exception as e:  # uma busca ruim não derruba a vitrine
                print(f"[aviso] busca '{termo}': {e}", file=sys.stderr)
                continue
            for n in nodes:
                nome = (n.get("productName") or "").strip()
                if not nome or str(n.get("itemId")) in fora or excluir.search(nome) or n.get("itemId") in vistos or (deve and not deve.search(nome)):
                    continue
                if num(n.get("ratingStar")) < nmin or num(n.get("sales")) < vmin:
                    continue
                if vetado(n):
                    print(f"[veto] {n.get('shopName')}: {nome[:60]}")
                    continue
                cand.append(n)
        # comissão mais alta primeiro; empate decide pelas vendas
        cand.sort(key=lambda n: (num(n.get("commissionRate")), num(n.get("sales"))), reverse=True)
        itens = [dict(x) for x in sec.get("fixos", [])]  # escolhidos à mão (ex.: jaqueta de couro legítimo a 13%)
        vistos.update(x.get("url") for x in itens)
        for n in cand:
            if len(itens) >= por:
                break
            chave = _norm(n.get("productName"))[:40]  # mesmo anúncio repetido (cor ou loja diferente): fica um só
            if n["itemId"] in vistos or chave in vistos:
                continue
            try:
                url = link_curto(n.get("productLink") or n["offerLink"])
            except Exception as e:
                print(f"[aviso] link de {n['itemId']}: {e}", file=sys.stderr)
                url = n.get("offerLink")
            if not url:
                continue
            vistos.add(n["itemId"]); vistos.add(chave)
            itens.append({
                "id": str(n["itemId"]),
                "nome": nome_curto(nome_vitrine(n["productName"])),
                "preco": preco_br(n.get("priceMin") or n.get("price")),
                "imagem": n.get("imageUrl"),
                "url": url,
                "loja": n.get("shopName"),
                "nota": round(num(n.get("ratingStar")), 1),
                "vendas": int(num(n.get("sales"))),
                "comissao": round(num(n.get("commissionRate")) * 100, 1) if num(n.get("commissionRate")) < 1 else num(n.get("commissionRate")),
            })
        print(f"{sec['nome']}: {len(itens)} itens (de {len(cand)} candidatos)")
        if not itens and sec["nome"] in anteriores:  # busca falhou ou não achou: mantém a seção da semana passada
            itens = anteriores[sec["nome"]]
            print(f"  {sec['nome']}: mantidos os {len(itens)} itens da vitrine anterior")
        if itens:
            secoes.append({"nome": sec["nome"], "itens": itens})
    if not secoes:
        print("Nenhum item passou nos filtros; vitrine mantida como estava.")
        return 0
    agora = datetime.now(timezone(timedelta(hours=-3)))
    saida = {
        "_leia": "Gerado por scripts/shopee_vitrine.py. Não editar à mão: mude src/_data/shopeeBuscas.json.",
        "atualizado": agora.strftime("%d/%m/%Y"),
        "secoes": secoes,
    }
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump(saida, f, ensure_ascii=False, indent=1)
        f.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
