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


# Nome do anúncio cabendo no cartão (11/12, pedido do Evandro: títulos cortados no meio da palavra).
# Corta na última palavra inteira antes do limite e tira o que fica pendurado no fim
# (vírgula, barra, "com", "de", "para"...).
_PENDURADOS = {"com", "de", "da", "do", "das", "dos", "e", "para", "pra", "em", "na", "no", "a", "o", "ou", "|", "-", "/", "+"}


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
    return " ".join(palavras).rstrip(",;:|/-+ ，") or t[:limite]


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
                if not nome or excluir.search(nome) or n.get("itemId") in vistos or (deve and not deve.search(nome)):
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
                "nome": nome_curto(n["productName"]),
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
