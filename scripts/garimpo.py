"""Garimpo automático de produtos (sem Claude, roda no GitHub Actions).

Para cada banda de src/_data/bandas.json que tem discografia, busca CD e vinil dentro da loja
Magalu do Awhuuu! (magazinevoce.com.br/magazineawhuuu, link que já é de afiliado), confere cada
anúncio contra a discografia oficial e contra regras de confiança, e grava os escolhidos em
src/_data/garimpo.json. O site (src/_data/produtos.js) junta isso sozinho:
  - disco que já está no site ganha a oferta do Magalu ao lado das outras lojas;
  - disco novo vira página /p/<id>/ e aparece na página da banda, em "Garimpo do lobo".

Controle do Evandro: src/_data/garimpo_vetos.json (ids de produto, trechos de URL ou nome do vendedor que o robô
deve ignorar) e as constantes de REGRAS abaixo.
Shopee entra aqui quando a API de afiliados for liberada (mesma saída, outra fonte).

Uso: python3 scripts/garimpo.py [slug ...]   (sem slug = todas as bandas)
"""
import datetime as dt
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
SAIDA = os.path.join(DADOS, "garimpo.json")
LOJA = "https://www.magazinevoce.com.br"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36",
      "Accept-Language": "pt-BR,pt;q=0.9"}

REGRAS = {
    "nota_vendedor_min": 4.1,      # nota do vendedor no Magalu (0 a 5); acima de 4, pedido do Evandro em 11/12 (era 4.5)
    "vendas_vendedor_min": 500,    # vendas totais do vendedor
    "dias_de_casa_min": 180,       # vendedor no Magalu há pelo menos ~6 meses
    "faixa_cd": (20, 150),         # preço aceitável (R$, no cartão)
    "faixa_vinil": (100, 700),
    "itens_por_banda_max": 24,
    "bandas_por_rodada_fundo": 20,   # bandas que recebem busca disco por disco em cada rodada (rodízio)
    "discos_por_banda_fundo": 15,
}
SUSPEITOS = ("usado", "usada", "seminovo", "semi novo", "cd r", "cdr", "replica", "fanmade", "fan made", "autorado",
             "bootleg", "pirata", "karaoke", "tributo", "tribute", "cover", "nao oficial", "lacrado copia", "copia",
             "dvd", "blu ray", "bluray", "k7", "cassete", "fita", "camiseta", "poster", "quadro", "chaveiro", "caneca")
# 22/12/2026: outro artista tocando o disco da banda ("Cd Train  Train Does Led Zeppelin II" entrou como se fosse
# o Led Zeppelin II e virou achado de 24/12). Recusa quando a palavra vem ANTES do nome da banda no anúncio.
OUTRO_ARTISTA = (" does ", " plays ", " play ", " sings ", " performs ", " performed by ", " in the style of ",
                 " as made famous by ", " salute to ", " revisited ", " reimagined ", " interpreta ", " canta ",
                 " homenagem ", " tributo ", " tribute ", " covers ", " versoes de ", " songbook ")


def norm(t):
    t = re.sub(r"['’`´]", "", str(t or ""))
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return " " + re.sub(r"[^a-z0-9]+", " ", t).strip() + " "


def slug(t):
    return norm(t).strip().replace(" ", "-")


def baixar(url):
    for tentativa in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return r.read().decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001
            erro = e
            time.sleep(4 * (tentativa + 1))
    raise erro


def buscar_magalu(termo):
    u = f"{LOJA}/magazineawhuuu/busca/{urllib.parse.quote_plus(re.sub(r'[/?#]+', ' ', termo))}/"
    h = baixar(u)
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', h, re.S)
    if not m:
        return []
    d = json.loads(m.group(1))
    return (((d.get("props") or {}).get("pageProps") or {}).get("data") or {}).get("search", {}).get("products") or []


def formato(titulo_n):
    if re.search(r" (vinil|vinyl|lp|lps) ", titulo_n):
        return "Vinil"
    if re.search(r" (cd|cds) ", titulo_n):
        return "CD"
    return None


def preco_num(p, chave):
    try:
        return float((p.get("price") or {}).get(chave) or 0)
    except ValueError:
        return 0.0


def reais(v):
    return "R$ " + f"{v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def avaliar(p, banda, discos, vetos, hoje):
    """Devolve (item, None) se aprovado ou (None, motivo)."""
    tit = p.get("title") or ""
    tn = norm(tit)
    nome_b = norm(banda["nome"])
    nome_b_sem_the = norm(re.sub(r"^the ", "", banda["nome"], flags=re.I))
    if nome_b not in tn and nome_b_sem_the not in tn:
        return None, "outra banda"
    if not p.get("available", True):
        return None, "indisponível"
    if any(norm(s) in tn for s in SUSPEITOS):
        return None, "anúncio suspeito"
    pos_b = min(i for i in (tn.find(nome_b), tn.find(nome_b_sem_the)) if i >= 0)
    if any(0 <= tn.find(w) < pos_b for w in OUTRO_ARTISTA):  # "X does <banda>"; "Elvis Sings ..." passa
        return None, "outro artista tocando a banda"
    fmt = formato(tn)
    if not fmt:
        return None, "não é CD nem vinil"
    # disco: o título mais longo da discografia que aparece inteiro no anúncio
    # (também vale o título até os dois-pontos ou o parêntese: "Que país é este: 1978/1987" = "Que país é este")
    variantes = []
    for d in discos:
        for t in {d["titulo"], re.split(r"[:(\[]", d["titulo"])[0]}:
            if len(norm(t).strip()) >= 3:
                variantes.append((t, d))
    achado = None
    for titulo, d in sorted(variantes, key=lambda x: -len(norm(x[0]))):
        dn = norm(titulo)
        if len(dn.strip()) < 3:
            continue
        if dn == nome_b or dn == nome_b_sem_the:  # disco homônimo: exige o ano no anúncio
            resto = tn.replace(nome_b, " ", 1)
            if str(d.get("ano") or "") and f" {d.get('ano')} " in tn and not any(
                    norm(o["titulo"]) in resto for o in discos if norm(o["titulo"]) not in (nome_b, nome_b_sem_the)):
                achado = d
                break
            continue
        # o título do disco tem de aparecer além do nome da banda
        if dn in tn.replace(nome_b, " ", 1) or (dn in tn and dn not in nome_b):
            achado = d
            break
    if not achado:
        return None, "disco fora da discografia"
    v = p.get("seller") or {}
    det = v.get("details") or {}
    if (det.get("score") or 0) < REGRAS["nota_vendedor_min"]:
        return None, "vendedor com nota baixa"
    if (det.get("totalSales") or 0) < REGRAS["vendas_vendedor_min"]:
        return None, "vendedor com poucas vendas"
    if ((det.get("deliveryRate") or {}).get("status") or "success") != "success":
        return None, "vendedor com atraso"
    desde = str(det.get("sellerSince") or "")[:10]
    if desde:
        try:
            if (hoje - dt.date.fromisoformat(desde)).days < REGRAS["dias_de_casa_min"]:
                return None, "vendedor novo"
        except ValueError:
            pass
    preco = preco_num(p, "price") or preco_num(p, "fullPrice")
    pix = preco_num(p, "bestPrice")
    lo, hi = REGRAS["faixa_vinil" if fmt == "Vinil" else "faixa_cd"]
    if not (lo <= preco <= hi):
        return None, "preço fora da faixa"
    url = LOJA + (p.get("path") or p.get("url") or "")
    if "/magazineawhuuu/" not in url:
        return None, "link fora da loja"
    pid = f"{banda['slug']}-{slug(re.split(r'[:(\[]', achado['titulo'])[0])}"
    vend = {norm(str(v.get("description") or "")), norm(str(v.get("id") or ""))} - {""}
    if pid in vetos or any(v_ and v_ in url for v_ in vetos) or any(norm(v_) in vend for v_ in vetos):
        return None, "vetado"
    img = (p.get("image") or "").replace("{w}x{h}", "500x500")
    return {
        "id": pid, "banda": banda["slug"], "disco": achado["titulo"], "ano": str(achado.get("ano") or ""),
        "nome": f"{achado['titulo']} ({achado['ano']})" if achado.get("ano") else achado["titulo"],
        "imagem": img,
        "oferta": {"rotulo": fmt, "preco": reais(preco), "preco_pix": reais(pix) if pix and pix < preco else "",
                   "url": url, "loja": "Magalu", "precos_em": hoje.isoformat(), "origem": "garimpo",
                   "vendedor": v.get("description") or v.get("id") or "", "nota_vendedor": det.get("score"),
                   "anuncio": tit},
        "_preco": preco,
    }, None


def velho_ainda_vale(velho, banda, vetos):
    """24/12/2026: o disco guardado de uma rodada anterior passa de novo pelos vetos e pela regra de outro artista
    (o CD do Train ficou no ar como Led Zeppelin II porque só a busca nova era filtrada)."""
    if velho["id"] in vetos:
        return False
    nomes = {norm(banda["nome"]), norm(re.sub(r"^the ", "", banda["nome"], flags=re.I))}
    for o in velho["ofertas"]:
        if any(v_ and v_ in (o.get("url") or "") for v_ in vetos) or any(norm(v_) in norm(o.get("vendedor") or "") for v_ in vetos):
            return False
        tn = norm(o.get("anuncio") or "")
        pos = [i for i in (tn.find(n) for n in nomes) if i >= 0]
        if pos and any(0 <= tn.find(w) < min(pos) for w in OUTRO_ARTISTA):
            return False
    return True


def main():
    hoje = dt.date.today()
    bandas = [b for b in json.load(open(os.path.join(DADOS, "bandas.json"), encoding="utf-8"))["bandas"] if b.get("discografia")]
    if len(sys.argv) > 1:
        bandas = [b for b in bandas if b["slug"] in sys.argv[1:]]
    vet_arq = os.path.join(DADOS, "garimpo_vetos.json")
    vetos = set(json.load(open(vet_arq, encoding="utf-8")).get("vetos", [])) if os.path.exists(vet_arq) else set()
    antigo = json.load(open(SAIDA, encoding="utf-8")) if os.path.exists(SAIDA) else {"bandas": {}}
    saida = {"_leia": "Gravado sozinho por scripts/garimpo.py (GitHub Actions, segunda e quinta). Não editar à mão: para "
                      "tirar um produto, ponha o id ou um trecho do link em garimpo_vetos.json.",
             "gerado_em": hoje.isoformat(), "regras": REGRAS, "bandas": dict(antigo.get("bandas", {})), "relatorio": {}}
    motivos_total = {}
    rodada = int(hoje.strftime("%j")) // 3  # muda a cada rodada (segunda/quinta)
    n = REGRAS["bandas_por_rodada_fundo"]
    fundo = set(b["slug"] for i, b in enumerate(bandas) if (i // n) % max(1, -(-len(bandas) // n)) == rodada % max(1, -(-len(bandas) // n)))
    if len(sys.argv) > 1:
        fundo = set(b["slug"] for b in bandas)
    for b in bandas:
        escolhidos = {}
        motivos = {}
        vistos = 0
        try:
            termos = [f"{b['nome']} cd", f"{b['nome']} vinil"]
            if b["slug"] in fundo:
                termos += [f"{b['nome']} {re.split(r'[:(]', d['titulo'])[0].strip()}" for d in b["discografia"][: REGRAS["discos_por_banda_fundo"]]]
            for termo in termos:
                for p in buscar_magalu(termo):
                    vistos += 1
                    item, motivo = avaliar(p, b, b["discografia"], vetos, hoje)
                    if not item:
                        motivos[motivo] = motivos.get(motivo, 0) + 1
                        continue
                    chave = (item["id"], item["oferta"]["rotulo"])
                    if chave not in escolhidos or item["_preco"] < escolhidos[chave]["_preco"]:
                        escolhidos[chave] = item
                time.sleep(1.5)
        except Exception as e:  # noqa: BLE001
            print(f"[{b['slug']}] busca falhou: {e} (mantém a lista anterior)")
            continue
        # agrupa CD e vinil do mesmo disco num produto só
        prods = {}
        for (pid, _), it in sorted(escolhidos.items(), key=lambda kv: (kv[1]["ano"], kv[0][1])):
            pr = prods.setdefault(pid, {k: it[k] for k in ("id", "banda", "disco", "ano", "nome", "imagem")} | {"ofertas": []})
            pr["ofertas"].append(it["oferta"])
        if b["slug"] not in fundo:  # rodada rasa: guarda o que a rodada funda achou antes, se ainda não reapareceu
            for velho in antigo.get("bandas", {}).get(b["slug"], []):
                if velho["id"] not in prods and velho_ainda_vale(velho, b, vetos) and (hoje - dt.date.fromisoformat(velho["ofertas"][0]["precos_em"][:10])).days <= 8:
                    prods[velho["id"]] = velho
        lista = list(prods.values())[: REGRAS["itens_por_banda_max"]]
        saida["bandas"][b["slug"]] = lista
        saida["relatorio"][b["slug"]] = {"anuncios_vistos": vistos, "produtos": len(lista),
                                         "ofertas": sum(len(x["ofertas"]) for x in lista), "descartes": motivos}
        for k, v in motivos.items():
            motivos_total[k] = motivos_total.get(k, 0) + v
        print(f"[{b['slug']}] {vistos} anúncios, {len(lista)} discos, {sum(len(x['ofertas']) for x in lista)} ofertas")
    json.dump(saida, open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    tot_p = sum(len(v) for v in saida["bandas"].values())
    tot_o = sum(len(p["ofertas"]) for v in saida["bandas"].values() for p in v)
    resumo = [f"## Garimpo do lobo ({hoje.strftime('%d/%m/%Y')})", "",
              f"- {tot_p} discos e {tot_o} ofertas do Magalu em {sum(1 for v in saida['bandas'].values() if v)} bandas.",
              "- Descartes: " + ", ".join(f"{k} {v}" for k, v in sorted(motivos_total.items(), key=lambda kv: -kv[1]))]
    print("\n".join(resumo))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write("\n".join(resumo) + "\n")


if __name__ == "__main__":
    main()
