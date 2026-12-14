#!/usr/bin/env python3
"""Preços e estoque das lojas, sem créditos do Claude.

Roda no GitHub Actions (.github/workflows/precos.yml) segunda e quinta de manhã. Lê todos os links de
loja do site (src/_data/*.json e as matérias), visita os do Mercado Livre e do Magalu e grava em
src/_data/precos.json o preço do dia e se o anúncio está no ar. O site usa esse arquivo no build
(lib/precos.js): oferta esgotada some e o produto cai para a próxima loja; o preço mostrado é o lido.

Fora da leitura automática:
  - Amazon: o contrato de Associados proíbe robô de coleta e só deixa mostrar preço vindo da API
    oficial. O site mostra "ver preço" na Amazon.
  - Shopee: os links curtos abrem um app em JavaScript; a leitura vem com a Open API (pedida em 4/12).
  - Uma Penca: loja própria, preço fixo.

Saída: relatório no resumo da execução e em relatorio-precos.md. Termina com código 2 quando há
REPOSIÇÃO URGENTE (achado dos próximos 14 dias com a loja esgotada, ou produto sem nenhuma loja no ar),
para o GitHub mandar e-mail. O precos.json é gravado antes, de qualquer jeito.

Uso local: python3 scripts/precos_estoque.py [--md arquivo] [--so-ml] [--limite N]
"""
import datetime as dt
import glob
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
SAIDA = os.path.join(DADOS, "precos.json")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
LINK = re.compile(r"https://(?:meli\.la/[A-Za-z0-9]+|(?:www\.)?magazinevoce\.com\.br/[^\s\"')<>]+)")
IGNORAR = {"links.json", "precos.json"}
MUDANCA_GRANDE = 0.15  # avisa quando o preço sobe ou desce mais que 15%


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.geturl(), r.read(2_500_000).decode("utf-8", "replace")


def num(preco):
    m = re.search(r"(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d{1,2}))?", str(preco or "").replace(" ", ""))
    return float(m.group(1).replace(".", "") + "." + (m.group(2) or "0")) if m else None


def reais(v):
    inteiro, cent = f"{v:.2f}".split(".")
    inteiro = f"{int(inteiro):,}".replace(",", ".")
    return f"R$ {inteiro}" + ("" if cent == "00" else f",{cent}")


def ler_ml(url):
    """Todo meli.la abre o perfil social com o produto no topo. Sem produto = anúncio fora do ar."""
    _, pagina = baixar(url)
    m = re.search(r'<meta property="og:title" content="([^"]*)"', pagina)
    titulo = html.unescape(m.group(1)) if m else ""
    p = re.search(r"^(.*) - R\$ ?([\d.,]+)$", titulo)
    if not p:
        return {"disponivel": False, "nome": ""}
    v = num(p.group(2).replace(".", ",") if re.fullmatch(r"\d+\.\d{2}", p.group(2)) else p.group(2))
    return {"disponivel": True, "preco": reais(v) if v else "", "nome": p.group(1)[:90]}


def ler_magalu(url):
    """Página do produto na loja do Magalu (magazinevoce): dados estruturados schema.org."""
    final, pagina = baixar(url)
    # O Magalu costuma responder a robôs com um captcha. Não se contorna captcha: conta como "não lido"
    # e a oferta fica com o preço manual (que some do site depois de 10 dias).
    if "az-request-verify" in final or "<title>Captcha" in pagina:
        raise RuntimeError("Magalu pediu captcha (leitura manual)")
    if "/p/" not in final:  # mandou para a busca ou para a home: produto saiu
        return {"disponivel": False, "nome": ""}
    preco, disp, nome = None, None, ""
    for bloco in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', pagina, re.S | re.I):
        try:
            d = json.loads(bloco.strip())
        except json.JSONDecodeError:
            continue
        for item in (d if isinstance(d, list) else [d]):
            if not isinstance(item, dict) or "Product" not in str(item.get("@type", "")):
                continue
            nome = str(item.get("name", ""))[:90]
            of = item.get("offers") or {}
            of = of[0] if isinstance(of, list) and of else of
            if isinstance(of, dict):
                preco = of.get("price") or of.get("lowPrice") or preco
                disp = str(of.get("availability", "")) or disp
    if preco is None:
        m = re.search(r'"price"\s*:\s*"?(\d+(?:\.\d+)?)', pagina)
        preco = m.group(1) if m else None
    if disp is None and re.search(r"indispon[ií]vel|esgotado|avise-me quando chegar", pagina, re.I):
        disp = "OutOfStock"
    if preco is None and not disp:
        raise ValueError("página sem preço legível")
    if disp and re.search(r"OutOfStock|SoldOut|Discontinued", disp):
        return {"disponivel": False, "nome": nome}
    v = float(preco) if preco is not None else None
    return {"disponivel": True, "preco": reais(v) if v else "", "nome": nome}


def links_do_site():
    """link -> lista de lugares onde aparece; e o mapa de achados (para saber o que é urgente)."""
    onde = {}
    arquivos = glob.glob(os.path.join(DADOS, "*.json")) + glob.glob(os.path.join(RAIZ, "src", "materias", "*.md"))
    for f in arquivos:
        if os.path.basename(f) in IGNORAR:
            continue
        txt = open(f, encoding="utf-8").read()
        nome = os.path.relpath(f, RAIZ).replace("src/_data/", "").replace("src/materias/", "matéria ")
        for u in set(LINK.findall(txt)):
            onde.setdefault(u.rstrip(".,"), set()).add(nome)
    return onde


def precos_manuais():
    """Preço digitado à mão para cada link (vitrines, achados, catálogo), para comparar."""
    manual = {}
    def varre(x):
        if isinstance(x, dict):
            if isinstance(x.get("url"), str) and x.get("preco"):
                manual.setdefault(x["url"], str(x["preco"]))
            for v in x.values():
                varre(v)
        elif isinstance(x, list):
            for v in x:
                varre(v)
    for nome in ("vitrines.json", "achadosDoLobo.json", "catalogo.json", "kits.json"):
        try:
            varre(json.load(open(os.path.join(DADOS, nome), encoding="utf-8")))
        except FileNotFoundError:
            pass
    return manual


def catalogo():
    """id do produto -> (nome, [urls]) juntando vitrines, achados e catálogo; e os achados."""
    prods = {}
    vit = json.load(open(os.path.join(DADOS, "vitrines.json"), encoding="utf-8"))
    for slug, v in vit.items():
        if slug.startswith("_"):
            continue
        for sec in v["secoes"]:
            for it in sec["itens"]:
                prods[it["id"]] = [it["nome"] + f" ({slug})", [o["url"] for o in it["ofertas"]]]
    ach = json.load(open(os.path.join(DADOS, "achadosDoLobo.json"), encoding="utf-8"))["achados"]
    for a in ach:
        pid = a.get("produto") or a["id"]
        prods.setdefault(pid, [a["nome"], []])
        if a["url"] not in prods[pid][1]:
            prods[pid][1].append(a["url"])
    for c in json.load(open(os.path.join(DADOS, "catalogo.json"), encoding="utf-8"))["produtos"]:
        prods.setdefault(c["id"], [c.get("nome") or c["id"], []])
        for o in c["ofertas"]:
            if o["url"] not in prods[c["id"]][1]:
                prods[c["id"]][1].append(o["url"])
    return prods, ach


def main():
    args = sys.argv[1:]
    so_ml = "--so-ml" in args
    limite = int(args[args.index("--limite") + 1]) if "--limite" in args else 0
    hoje = dt.date.today()
    visto = f"{hoje.day}/{hoje.month}"
    antigo = json.load(open(SAIDA, encoding="utf-8")) if os.path.exists(SAIDA) else {"ofertas": {}}
    ofertas = antigo.get("ofertas", {})
    antes = {u: dict(v) for u, v in ofertas.items()}  # leitura anterior, para não repetir aviso já dado
    onde = links_do_site()
    # a página inicial da loja do Magalu não é produto: não tem preço e caía como "fora do ar" (falso alarme de 11/12)
    urls = sorted(u for u in onde if not (so_ml and "magazinevoce" in u) and not ("magazinevoce" in u and "/p/" not in u))
    if limite:
        urls = urls[:limite]
    manual = precos_manuais()

    lidos, falhas, mudancas, esgotados = 0, [], [], []
    for u in urls:
        loja = "Mercado Livre" if "meli.la" in u else "Magalu"
        try:
            r = ler_ml(u) if loja == "Mercado Livre" else ler_magalu(u)
        except urllib.error.HTTPError as e:
            if e.code not in (404, 410):  # outro erro: fica a leitura anterior
                falhas.append((u, loja, f"HTTP {e.code}"))
                continue
            r = {"disponivel": False, "nome": ""}  # página do produto não existe mais
        except Exception as e:  # erro de rede não muda nada: fica a leitura anterior
            falhas.append((u, loja, f"{e.__class__.__name__}: {str(e)[:80]}"))
            continue
        lidos += 1
        anterior = ofertas.get(u, {})
        base = num(anterior.get("preco") or manual.get(u))
        novo = num(r.get("preco"))
        if r["disponivel"] and base and novo and abs(novo - base) / base > MUDANCA_GRANDE:
            mudancas.append((u, r.get("nome") or "", reais(base), r["preco"]))
        if not r["disponivel"]:
            esgotados.append(u)
        ofertas[u] = {"loja": loja, "disponivel": r["disponivel"], "preco": r.get("preco", "") if r["disponivel"] else "",
                      "visto": visto, "nome": r.get("nome", "")}
        time.sleep(0.5 if loja == "Mercado Livre" else 1.5)

    # tira do arquivo os links que saíram do site
    if not limite:
        ofertas = {u: v for u, v in ofertas.items() if u in onde}
    json.dump({"_leia": antigo.get("_leia", ""), "atualizado": hoje.isoformat(), "ofertas": dict(sorted(ofertas.items()))},
              open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(SAIDA, "a", encoding="utf-8").write("\n")

    # o que precisa de reposição
    no_ar = lambda u: not (u in ofertas and ofertas[u].get("disponivel") is False)
    prods, achados = catalogo()
    sem_loja = [(pid, nome) for pid, (nome, us) in prods.items() if us and not any(no_ar(u) for u in us)]
    # 14/12 (revisão de pendências): produto que já estava sem loja na leitura anterior não dispara o alerta de novo
    # (o e-mail de segunda e quinta repetia os mesmos itens). Ele vai para "continuam sem loja", no fim do relatório.
    no_ar_antes = lambda u: not (u in antes and antes[u].get("disponivel") is False)
    ja_sem = {pid for pid, (nome, us) in prods.items() if us and not any(no_ar_antes(u) for u in us)}
    continuam = [(pid, nome) for pid, nome in sem_loja if pid in ja_sem]
    sem_loja = [(pid, nome) for pid, nome in sem_loja if pid not in ja_sem]
    limite_urg = (hoje + dt.timedelta(days=14)).isoformat()
    urgentes = [a for a in achados if hoje.isoformat() <= a["data"][:10] <= limite_urg and not no_ar(a["url"])]

    L = [f"# Preços e estoque, {hoje.strftime('%d/%m/%Y')}", "",
         f"Links de Mercado Livre e Magalu no site: {len(urls)}. Lidos: {lidos}. Falha de leitura (fica a leitura anterior): {len(falhas)}.",
         "Amazon e Shopee não são lidas por robô (ver docs/LOJAS.md).", ""]
    if urgentes or sem_loja:
        L += ["## REPOSIÇÃO URGENTE", ""]
        for a in urgentes:
            L.append(f"- Achado de {a['data'][:10]}, **{a['nome']}**: a loja do achado esgotou ({a['url']}). O site já manda para /p/{a.get('produto') or a['id']}/; trocar o link ou o achado.")
        for pid, nome in sem_loja:
            L.append(f"- **{nome}** (/p/{pid}/) ficou sem nenhuma loja no ar. Achar novo link ou tirar do site.")
        L.append("")
    if continuam:
        L += [f"## Continuam sem loja ({len(continuam)}): já avisados; a página do produto diz esgotado e aponta a banda", ""]
        L += [f"- {nome} (/p/{pid}/)" for pid, nome in continuam]
        L.append("")
    if esgotados:
        L += [f"## Esgotados ou fora do ar ({len(esgotados)}): já saíram do site sozinhos", "", "| link | onde aparece |", "|---|---|"]
        L += [f"| {u} | {', '.join(sorted(onde.get(u, [])))} |" for u in esgotados]
        L.append("")
    if mudancas:
        L += [f"## Preço mudou mais de {int(MUDANCA_GRANDE * 100)}% ({len(mudancas)}): o site já mostra o novo", "",
              "| produto | antes | agora | link |", "|---|---|---|---|"]
        L += [f"| {n[:60]} | {a} | {b} | {u} |" for u, n, a, b in mudancas]
        L.append("")
    if falhas:
        L += ["## Não deu para ler", "", "| link | loja | erro |", "|---|---|---|"]
        L += [f"| {u} | {l} | {e} |" for u, l, e in falhas]
        L.append("")
    texto = "\n".join(L) + "\n"
    print(texto)
    if "--md" in args:
        open(args[args.index("--md") + 1], "w", encoding="utf-8").write(texto)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(texto)
    if os.environ.get("GITHUB_OUTPUT"):
        open(os.environ["GITHUB_OUTPUT"], "a").write(f"urgente={'sim' if (urgentes or sem_loja) else 'nao'}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
