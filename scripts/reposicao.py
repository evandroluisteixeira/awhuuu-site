"""Reposição automática de ofertas (roda no GitHub Actions, sem Claude).

Pedido do Evandro (14/12/2026): a busca de preço, estoque e substituto nas quatro lojas tem de andar sozinha.
O robô de preços (scripts/precos_estoque.py, scripts/shopee_precos.py) já diz qual oferta esgotou.
Este robô pega cada produto que ficou sem a oferta de um formato (CD, vinil, DVD...) e procura substituto:

  - Magalu: busca na loja do Awhuuu! (magazinevoce.com.br/magazineawhuuu), link que já é de afiliado,
    com as mesmas regras de confiança do garimpo (nota, vendas e tempo de casa do vendedor, faixa de preço).
  - Shopee: API de afiliados (productOfferV2) e link curto de afiliado gerado na hora (generateShortLink).
  - Mercado Livre: link de afiliado só sai do Gerador, logado na conta do Evandro (não há API para isso).
    O robô tenta achar o anúncio substituto e deixa o pedido em "pendentes"; o Claude gera o link no Chrome dele.
  - Amazon: sem API até as 10 primeiras vendas e o contrato proíbe robô; fica em "pendentes" para troca à mão.

Saída: src/_data/reposicao.json. O site (src/_data/produtos.js) soma essas ofertas às do produto,
e os robôs de preço passam a ler esses links como os outros. O arquivo é do robô: não editar à mão.
Vetos do Evandro: src/_data/garimpo_vetos.json (vale para Magalu e Shopee).

Uso: python3 scripts/reposicao.py            (prévia: só mostra o que faria)
     python3 scripts/reposicao.py --aplicar  (grava src/_data/reposicao.json)
     python3 scripts/reposicao.py --simular <link> ...  (prévia fingindo que esses links esgotaram, para testar)
"""
import datetime as dt
import json
import os
import re
import sys
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import garimpo as g  # noqa: E402
import shopee_vitrine as sv  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
SAIDA = os.path.join(DADOS, "reposicao.json")
LEIA = ("Ofertas de reposição achadas pelo robô scripts/reposicao.py (Actions > Reposição de ofertas). "
        "Não editar à mão: o robô reescreve. Para tirar uma oferta, ponha o vendedor, o trecho do link ou o id "
        "do produto em garimpo_vetos.json. 'pendentes' lista o que o robô não consegue fazer sozinho: "
        "Mercado Livre (link só sai do Gerador, na conta do Evandro) e Amazon (troca à mão).")

FAIXAS = {"CD": (20, 150), "CD box": (20, 700), "Vinil": (100, 700), "DVD": (20, 300)}
SHOPEE = json.load(open(os.path.join(DADOS, "shopeeBuscas.json"), encoding="utf-8"))
SUSPEITOS = tuple(s for s in g.SUSPEITOS if s not in ("dvd", "blu ray", "bluray"))


def ler(nome, padrao=None):
    try:
        return json.load(open(os.path.join(DADOS, nome), encoding="utf-8"))
    except FileNotFoundError:
        return padrao


def formato(texto):
    t = g.norm(texto)
    if re.search(r" (vinil|vinyl|lp|lps) ", t):
        return "Vinil"
    if re.search(r" (dvd|blu ray|bluray) ", t):
        return "DVD"
    if re.search(r" (cd|cds) ", t):
        return "CD box" if re.search(r" (box|triplo|duplo|2cd|3cd|2 cds|3 cds) ", t) else "CD"
    return None


def loja(url):
    if re.search(r"meli\.la|mercadoli[vb]re", url):
        return "Mercado Livre"
    if re.search(r"amazon\.|amzn\.", url):
        return "Amazon"
    if re.search(r"shopee|collshp", url):
        return "Shopee"
    if re.search(r"magazinevoce|magalu", url):
        return "Magalu"
    return "outra"


def produtos():
    """id -> {nome, banda, ofertas} juntando vitrines, catálogo e as ofertas do próprio robô."""
    nomes = {b["slug"]: b["nome"] for b in ler("bandas.json")["bandas"]}
    out = {}
    for slug, v in ler("vitrines.json").items():
        if slug.startswith("_"):
            continue
        for sec in v["secoes"]:
            for it in sec["itens"]:
                out[it["id"]] = {"nome": it["nome"], "banda": nomes.get(slug, slug), "ofertas": list(it["ofertas"])}
    for c in ler("catalogo.json")["produtos"]:
        p = out.setdefault(c["id"], {"nome": c.get("nome") or c["id"], "banda": nomes.get(c.get("banda"), ""), "ofertas": []})
        p["ofertas"] += [o for o in c["ofertas"] if o["url"] not in {x["url"] for x in p["ofertas"]}]
    return out


def faltas(prods, mortos, minhas):
    """Produtos que perderam a oferta de um formato e não têm outra viva do mesmo formato."""
    res = []
    for pid, p in prods.items():
        ofertas = p["ofertas"] + minhas.get(pid, [])
        vivas = [o for o in ofertas if o["url"] not in mortos]
        for o in ofertas:
            if o["url"] not in mortos:
                continue
            fmt = formato(o.get("rotulo", "")) or formato(p["nome"]) or "Produto"
            if any((formato(v.get("rotulo", "")) or formato(p["nome"]) or "Produto") == fmt for v in vivas):
                continue
            if any(r["id"] == pid and r["formato"] == fmt for r in res):
                continue
            res.append({"id": pid, "nome": p["nome"], "banda": p["banda"], "formato": fmt,
                        "rotulo": o.get("rotulo") or fmt, "morta": o["url"], "loja_morta": loja(o["url"]),
                        "sem_nenhuma": not vivas})
    return res


def nucleo(nome):
    """Nome do disco sem ano e sem parênteses: 'In Utero (1993)' -> 'In Utero'."""
    return re.split(r",| — | - ", re.sub(r"\s*[\(\[].*?[\)\]]", "", nome))[0].strip()


def casa(titulo, f):
    """O anúncio é o mesmo produto? Banda e nome do disco inteiros no título, formato igual, nada suspeito."""
    tn = g.norm(titulo)
    banda = g.norm(f["banda"]) if f["banda"] else " "
    banda_sem_the = g.norm(re.sub(r"^the ", "", f["banda"], flags=re.I)) if f["banda"] else " "
    if f["banda"] and banda not in tn and banda_sem_the not in tn:
        return "outra banda"
    if any(g.norm(s) in tn for s in SUSPEITOS):
        return "anúncio suspeito"
    disco = g.norm(nucleo(f["nome"]))
    if disco.strip() in (banda.strip(), banda_sem_the.strip()):  # disco homônimo: exige o ano
        ano = re.search(r"(19|20)\d\d", f["nome"])
        if not ano or f" {ano.group(0)} " not in tn:
            return "disco homônimo sem o ano"
    elif disco not in tn.replace(banda, " ", 1) and disco not in tn:
        return "outro disco"
    if f["formato"] != "Produto":
        fa = formato(titulo)
        if fa is None or fa.split()[0] != f["formato"].split()[0]:
            return "outro formato"
    return None


def magalu(f, vetos, hoje):
    try:
        anuncios = g.buscar_magalu(f"{f['banda']} {nucleo(f['nome'])} {f['formato'].split()[0]}".strip())
    except Exception as e:  # noqa: BLE001
        return None, f"busca falhou ({e})"
    motivos = []
    bons = []
    for p in anuncios[:30]:
        if not p.get("available", True):
            continue
        m = casa(p.get("title") or "", f)
        if m:
            motivos.append(m)
            continue
        v = p.get("seller") or {}
        det = v.get("details") or {}
        if (det.get("score") or 0) < g.REGRAS["nota_vendedor_min"] or (det.get("totalSales") or 0) < g.REGRAS["vendas_vendedor_min"]:
            motivos.append("vendedor fraco")
            continue
        if ((det.get("deliveryRate") or {}).get("status") or "success") != "success":
            motivos.append("vendedor com atraso")
            continue
        desde = str(det.get("sellerSince") or "")[:10]
        if desde and (hoje - dt.date.fromisoformat(desde)).days < g.REGRAS["dias_de_casa_min"]:
            motivos.append("vendedor novo")
            continue
        preco = g.preco_num(p, "price") or g.preco_num(p, "fullPrice")
        lo, hi = FAIXAS.get(f["formato"], (1, 100000))
        if not (lo <= preco <= hi):
            motivos.append("preço fora da faixa")
            continue
        url = g.LOJA + (p.get("path") or p.get("url") or "")
        vend = g.norm(str(v.get("description") or v.get("id") or ""))
        if "/magazineawhuuu/" not in url or f["id"] in vetos or any(x in url or g.norm(x) == vend for x in vetos):
            motivos.append("vetado ou fora da loja")
            continue
        o = {"rotulo": f["rotulo"], "preco": g.reais(preco), "precos_em": hoje.isoformat(), "url": url,
             "vendedor": v.get("description") or v.get("id") or "", "anuncio": p.get("title") or "", "origem": "reposicao"}
        if re.search(r"nocnoc", o["vendedor"], re.I):
            o["aviso"] = "Compra internacional: entrega da Nocnoc, vinda do Uruguai, com prazo maior; impostos podem ser cobrados à parte."
        bons.append((preco, o))
    if not bons:
        return None, resumo(motivos, len(anuncios))
    return sorted(bons, key=lambda x: x[0])[0][1], None


def shopee(f, vetos, hoje):
    if not sv.APP_ID:
        return None, "sem chave da Shopee"
    try:
        nodes = sv.buscar(f"{f['banda']} {nucleo(f['nome'])} {f['formato'].split()[0]}".strip(), limite=30)
    except Exception as e:  # noqa: BLE001
        return None, f"busca falhou ({e})"
    excluir = re.compile("|".join(re.escape(x) for x in SHOPEE["excluir"]), re.I)
    motivos, bons = [], []
    for n in nodes:
        nome = n.get("productName") or ""
        m = casa(nome, f)
        if m:
            motivos.append(m)
            continue
        if excluir.search(nome) or sv.vetado(n) or str(n.get("itemId")) in {str(x) for x in SHOPEE.get("fora", [])}:
            motivos.append("vetado")
            continue
        if sv.num(n.get("ratingStar")) < SHOPEE["minimo_nota"] or sv.num(n.get("sales")) < SHOPEE["minimo_vendas"]:
            motivos.append("vendedor fraco")
            continue
        preco = sv.num(n.get("priceMin") or n.get("price"))
        lo, hi = FAIXAS.get(f["formato"], (1, 100000))
        if not (lo <= preco <= hi):
            motivos.append("preço fora da faixa")
            continue
        bons.append((preco, n))
    if not bons:
        return None, resumo(motivos, len(nodes))
    preco, n = sorted(bons, key=lambda x: x[0])[0]
    try:
        link = sv.link_curto(n.get("productLink") or n.get("offerLink"), "reposicao")
    except Exception as e:  # noqa: BLE001
        return None, f"link de afiliado falhou ({e})"
    return {"rotulo": f["rotulo"], "preco": sv.preco_br(preco), "precos_em": hoje.isoformat(), "url": link,
            "vendedor": n.get("shopName") or "", "anuncio": nome_limpo(n.get("productName")), "origem": "reposicao"}, None


def nome_limpo(n):
    return re.sub(r"\s+", " ", str(n or ""))[:120]


def resumo(motivos, total):
    if not total:
        return "a busca não achou nada"
    conta = {}
    for m in motivos:
        conta[m] = conta.get(m, 0) + 1
    return f"{total} anúncios, nenhum aprovado (" + ", ".join(f"{k}: {v}" for k, v in sorted(conta.items(), key=lambda x: -x[1])) + ")"


ML_UA = {"User-Agent": g.UA["User-Agent"], "Accept-Language": "pt-BR"}


def ml_candidatos(f):
    """Tenta achar o anúncio substituto no Mercado Livre (só para o Claude gerar o link depois).
    O ML costuma recusar robô (403); nesse caso fica só o termo de busca."""
    termo = f"{f['banda']} {nucleo(f['nome'])} {f['formato'].split()[0]}".strip()
    url = "https://api.mercadolibre.com/sites/MLB/search?" + urllib.parse.urlencode({"q": termo, "condition": "new", "limit": 15})
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=ML_UA), timeout=30) as r:
            res = json.load(r).get("results") or []
    except Exception as e:  # noqa: BLE001
        return termo, [], f"ML recusou o robô ({str(e)[:60]})"
    cands = []
    for it in res:
        if casa(it.get("title") or "", f):
            continue
        cands.append({"titulo": it.get("title"), "preco": it.get("price"), "url": it.get("permalink"),
                      "vendas": it.get("sold_quantity")})
    return termo, cands[:3], None


def main():
    aplicar = "--aplicar" in sys.argv
    hoje = dt.date.today()
    precos = ler("precos.json", {"ofertas": {}})["ofertas"]
    precos_sh = (ler("precos_shopee.json", {}) or {}).get("ofertas", {})
    mortos = {u for u, o in {**precos_sh, **precos}.items() if o.get("disponivel") is False}
    # teste: --simular <url> [<url> ...] trata esses links como esgotados (só na prévia)
    if "--simular" in sys.argv and not aplicar:
        mortos |= {a for a in sys.argv[sys.argv.index("--simular") + 1:] if a.startswith("http")}
    vetos = set(_vetos())
    antigo = ler("reposicao.json", {"produtos": {}}) or {"produtos": {}}
    minhas = {pid: [o for o in os_ if o["url"] not in mortos] for pid, os_ in (antigo.get("produtos") or {}).items()}
    minhas = {k: v for k, v in minhas.items() if v}
    prods = produtos()
    lista = faltas(prods, mortos, minhas)
    linhas = [f"# Reposição de ofertas — {hoje.strftime('%d/%m/%Y')} ({'aplicada' if aplicar else 'prévia, nada gravado'})", "",
              f"{len(mortos)} ofertas fora do ar no site; {len(lista)} produtos ficaram sem um formato.", ""]
    pendentes, novas = [], 0
    ml_teste = None
    for f in lista:
        achou = []
        for nome_loja, fn in (("Magalu", magalu), ("Shopee", shopee)):
            o, motivo = fn(f, vetos, hoje)
            if o:
                o["loja"] = nome_loja
                if not any(x["url"] == o["url"] for x in minhas.get(f["id"], [])):
                    minhas.setdefault(f["id"], []).append(o)
                    novas += 1
                achou.append(f"{nome_loja}: {o['preco']} · {o['vendedor']} · {o.get('anuncio','')[:70]}")
            else:
                achou.append(f"{nome_loja}: — {motivo}")
            if o:
                break  # um substituto basta; a próxima loja só se esta falhar
        termo, cands, erro_ml = ml_candidatos(f)
        ml_teste = ml_teste or ("bloqueado" if erro_ml else "aberto")
        if f["loja_morta"] in ("Mercado Livre", "Amazon") or not any(not a.split(": ")[1].startswith("—") for a in achou):
            pendentes.append({"id": f["id"], "produto": f"{f['banda']} — {f['nome']}".strip(" —"), "formato": f["rotulo"],
                              "loja": "Mercado Livre" if f["loja_morta"] != "Amazon" else "Amazon", "busca": termo,
                              "candidatos": cands, "desde": hoje.isoformat()})
        linhas.append(f"## {f['banda']} — {f['nome']} ({f['rotulo']}){' · SEM NENHUMA LOJA' if f['sem_nenhuma'] else ''}")
        linhas += [f"- {a}" for a in achou]
        linhas.append(f"- Mercado Livre: {erro_ml or (str(len(cands)) + ' candidatos')} · busca \"{termo}\"")
        for c in cands:
            linhas.append(f"  - {c['titulo']} · R$ {c['preco']} · {c['vendas']} vendas · {c['url']}")
        linhas.append("")
    linhas.append(f"Ofertas novas de Magalu/Shopee: {novas}. Pendentes para o Claude (ML) ou à mão (Amazon): {len(pendentes)}. "
                  f"Busca do Mercado Livre por robô: {ml_teste or 'não testada'}.")
    texto = "\n".join(linhas)
    print(texto)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(texto + "\n")
    if aplicar:
        json.dump({"_leia": LEIA, "atualizado": hoje.isoformat(), "produtos": minhas, "pendentes": pendentes},
                  open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        open(SAIDA, "a", encoding="utf-8").write("\n")


def _vetos():
    v = ler("garimpo_vetos.json", [])
    if isinstance(v, dict):
        v = [x for k, xs in v.items() if not k.startswith("_") for x in (xs if isinstance(xs, list) else [xs])]
    return [str(x) for x in v]


if __name__ == "__main__":
    main()
