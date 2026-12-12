"""Preços da Shopee pelas ofertas do próprio site — roda no GitHub Actions, sem Claude.

Por que existe (12/12/2026): os links curtos da Shopee (s.shopee.com.br) abrem um app em JavaScript, então o
robô de preços (precos_estoque.py) não consegue ler. Sem leitura, o preço digitado à mão some do site depois de
10 dias (lib/precos.js) e os kits de presente ficavam sem o "Tudo junto". Este robô lê o preço pela API de
afiliados da Shopee (a mesma da Vitrine Shopee) e grava src/_data/precos_shopee.json, que lib/precos.js junta
ao precos.json.

Como acha cada anúncio (o link curto não diz o número do produto):
  1. número já guardado em precos_shopee.json (campo item_id), de uma rodada anterior;
  2. o endereço para onde o link curto redireciona (…/product/<loja>/<item> ou …-i.<loja>.<item>);
  3. busca pelo nome do produto na API, aceitando só o anúncio cuja foto é a mesma do cadastro.
Depois pede o preço do item pelo número (productOfferV2 com itemId).

Precisa dos segredos SHOPEE_APP_ID e SHOPEE_SECRET. Sem eles, sai sem mudar nada.
Uso local: python3 scripts/shopee_precos.py
"""
import glob
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timedelta, timezone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shopee_vitrine as sv  # noqa: E402  (chamar(), preco_br(), num(), APP_ID, SECRET)

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DADOS = os.path.join(RAIZ, "src", "_data")
SAIDA = os.path.join(DADOS, "precos_shopee.json")
IGNORAR = {"shopee.json", "precos.json", "precos_shopee.json", "shopeeBuscas.json"}
CURTO = re.compile(r"https://s\.shopee\.com\.br/[A-Za-z0-9]+")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
CAMPOS = "itemId shopId productName price priceMin priceMax ratingStar sales imageUrl shopName"


def aviso(msg):
    # vira anotação na execução do Actions (dá para ler pela API, sem baixar o log)
    print(f"::warning::{msg}")


def hash_foto(url):
    h = str(url or "").rstrip("/").split("/")[-1].split("?")[0]
    return re.sub(r"(_tn)?(\.(webp|jpe?g|png))?$", "", h)


def coletar():
    """{link curto: {nome, foto}} de todos os dados do site e das matérias."""
    achados = {}

    def anda(o, pai=None):
        if isinstance(o, dict):
            url = o.get("url")
            if isinstance(url, str) and CURTO.fullmatch(url.strip()):
                ref = pai or o
                d = achados.setdefault(url.strip(), {"nome": "", "foto": ""})
                d["nome"] = d["nome"] or ref.get("nome") or o.get("nome") or o.get("titulo") or ""
                d["foto"] = d["foto"] or o.get("imagem") or ref.get("imagem") or o.get("foto") or ref.get("foto") or ""
            for k, v in o.items():
                anda(v, o if k == "ofertas" else None)
        elif isinstance(o, list):
            for v in o:
                anda(v, pai)

    for arq in sorted(glob.glob(os.path.join(DADOS, "*.json"))):
        if os.path.basename(arq) in IGNORAR:
            continue
        try:
            anda(json.load(open(arq, encoding="utf-8")))
        except Exception as e:  # noqa: BLE001
            aviso(f"{os.path.basename(arq)} não abriu: {e}")
    for arq in glob.glob(os.path.join(RAIZ, "src", "materias", "**", "*.md"), recursive=True):
        for u in CURTO.findall(open(arq, encoding="utf-8").read()):
            achados.setdefault(u, {"nome": "", "foto": ""})
    return achados


class _Anota(urllib.request.HTTPRedirectHandler):
    def __init__(self):
        self.saltos = []

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        self.saltos.append(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def ids_do_redirecionamento(url):
    h = _Anota()
    abre = urllib.request.build_opener(h)
    try:
        with abre.open(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20) as r:
            h.saltos.append(r.geturl())
    except Exception as e:  # noqa: BLE001  a página final pode recusar robô; o que vale são os saltos
        print(f"  redirecionamento de {url}: {e}")
    for s in h.saltos:
        s = urllib.request.unquote(s)
        for padrao in (r"/product/(\d+)/(\d+)", r"-i\.(\d+)\.(\d+)", r"/opaanlp/(\d+)/(\d+)"):
            m = re.search(padrao, s)
            if m:
                return m.group(1), m.group(2)
        m = re.search(r"itemId=(\d+)", s)
        if m:
            loja = re.search(r"shopId=(\d+)", s)
            return (loja.group(1) if loja else ""), m.group(1)
    if h.saltos:
        print(f"  {url} foi para {h.saltos[-1][:120]} (sem número do produto)")
    return None


def por_numero(item_id, loja_id=""):
    args = f"itemId:{int(item_id)}" + (f",shopId:{int(loja_id)}" if loja_id else "")
    q = "query{productOfferV2(%s,limit:1){nodes{%s}}}" % (args, CAMPOS)
    nodes = sv.chamar(q)["productOfferV2"]["nodes"] or []
    return nodes[0] if nodes else None


def por_foto(nome, foto):
    alvo = hash_foto(foto)
    if not nome or not alvo:
        return None
    termo = json.dumps(re.sub(r"\s+", " ", nome)[:80], ensure_ascii=False)
    for tipo in (1, 2):  # relevância, depois mais vendidos
        for pagina in (1, 2):
            q = "query{productOfferV2(keyword:%s,sortType:%d,page:%d,limit:50){nodes{%s}}}" % (termo, tipo, pagina, CAMPOS)
            try:
                nodes = sv.chamar(q)["productOfferV2"]["nodes"] or []
            except Exception as e:  # noqa: BLE001
                print(f"  busca '{nome}': {e}")
                return None
            for n in nodes:
                if hash_foto(n.get("imageUrl")) == alvo:
                    return n
    return None


def main():
    if not sv.APP_ID or not sv.SECRET:
        print("Sem SHOPEE_APP_ID/SHOPEE_SECRET: nada a fazer.")
        return 0
    try:
        antes = json.load(open(SAIDA, encoding="utf-8")).get("ofertas", {})
    except Exception:  # noqa: BLE001
        antes = {}
    agora = datetime.now(timezone(timedelta(hours=-3)))
    ofertas, sem = {}, []
    for url, info in sorted(coletar().items()):
        velho = antes.get(url, {})
        loja_id, item_id = velho.get("loja_id", ""), velho.get("item_id", "")
        como = "guardado" if item_id else ""
        if not item_id:
            par = ids_do_redirecionamento(url)
            if par:
                loja_id, item_id, como = par[0], par[1], "redirecionamento"
        n = None
        try:
            if item_id:
                n = por_numero(item_id, loja_id) or (por_numero(item_id) if loja_id else None)
            if not n:
                n = por_foto(info["nome"], info["foto"])
                if n:
                    como = "foto"
        except Exception as e:  # noqa: BLE001  uma oferta ruim não derruba as outras
            print(f"  {url}: {e}")
        if not n:
            sem.append(f"{info['nome'] or url} ({url})")
            if velho.get("item_id"):  # guarda o número para tentar de novo na próxima rodada, sem preço
                ofertas[url] = {"loja": "Shopee", "item_id": velho["item_id"], "loja_id": velho.get("loja_id", ""),
                                "nome": velho.get("nome", ""), "nao_lido_em": agora.date().isoformat()}
            continue
        preco = sv.num(n.get("priceMin") or n.get("price"))
        ofertas[url] = {
            "loja": "Shopee", "disponivel": True,
            "preco": sv.preco_br(preco) if preco else "",
            "visto": f"{agora.day}/{agora.month}", "lido_em": agora.date().isoformat(),
            "nome": sv.nome_curto(n.get("productName"), 90),
            "item_id": str(n.get("itemId") or item_id), "loja_id": str(n.get("shopId") or loja_id or ""),
            "vendedor": n.get("shopName") or "", "nota": round(sv.num(n.get("ratingStar")), 1),
        }
        print(f"{ofertas[url]['preco']:>12}  {info['nome'][:50]}  (achado por {como})")
    for s in sem:
        aviso(f"Shopee sem preço lido: {s}")
    saida = {
        "_leia": "Gravado sozinho por scripts/shopee_precos.py (GitHub Actions, segunda e quinta), sem créditos do "
                 "Claude. Não editar à mão. Chave = link curto da Shopee. preco/visto: lido pela API de afiliados "
                 "(vale 10 dias, regra em lib/precos.js). item_id/loja_id: número do anúncio, guardado para a "
                 "próxima rodada. Sem preco = não deu para ler nesta rodada.",
        "atualizado": agora.date().isoformat(),
        "ofertas": ofertas,
    }
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump(saida, f, ensure_ascii=False, indent=1)
        f.write("\n")
    lidas = sum(1 for o in ofertas.values() if o.get("preco"))
    print(f"\nShopee: {lidas} preços lidos, {len(sem)} sem leitura.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
