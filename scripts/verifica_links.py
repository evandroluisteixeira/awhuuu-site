"""Confere os links curtos do Mercado Livre (meli.la) usados no site.

Todo link de afiliado do Mercado Livre abre o perfil social do Awhuuu com o produto em destaque
no topo; isso é normal. O script segue cada meli.la, lê na página o produto em destaque e o preço
(meta og:title, "Nome - R$ 123") e acusa os links que abrem o perfil SEM produto (anúncio fora do ar).
Também lista o preço de cada link, para a conferência de segunda.

Uso: python3 scripts/verifica_links.py            (relatório no terminal)
     python3 scripts/verifica_links.py --md arq   (grava o relatório em markdown)
Sai com código 1 se houver link sem produto.
"""
import glob
import html
import os
import re
import sys
import time
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQUIVOS = glob.glob(os.path.join(RAIZ, "src/_data/*.json")) + glob.glob(os.path.join(RAIZ, "src/materias/*.md"))
IGNORAR = {"links.json"}  # a página /links/ aponta de propósito para o perfil, sem produto
PADRAO = re.compile(r"https://meli\.la/[A-Za-z0-9]+")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"


def produto_do_link(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            pagina = r.read().decode("utf-8", "replace")
    except Exception as e:
        return None, None, f"sem resposta ({e})"
    m = re.search(r'<meta property="og:title" content="([^"]*)"', pagina)
    titulo = html.unescape(m.group(1)) if m else ""
    p = re.search(r"^(.*) - (R\$ [\d.,]+)$", titulo)
    if not p:
        return None, None, "abre o perfil sem produto"
    return p.group(1), p.group(2), ""


def main():
    onde = {}
    for f in ARQUIVOS:
        if os.path.basename(f) in IGNORAR:
            continue
        for u in set(PADRAO.findall(open(f, encoding="utf-8").read())):
            onde.setdefault(u, []).append(os.path.relpath(f, RAIZ).replace("src/_data/", "").replace("src/materias/", "matéria "))
    ok, ruins = [], []
    for u in sorted(onde):
        nome, preco, erro = produto_do_link(u)
        (ruins if erro else ok).append((u, nome, preco, erro))
        time.sleep(0.4)
    linhas = [f"# Links do Mercado Livre: {len(onde)} conferidos", ""]
    if ruins:
        linhas += [f"## {len(ruins)} com problema", "", "| link | problema | onde aparece |", "|---|---|---|"]
        linhas += [f"| {u} | {e} | {', '.join(sorted(onde[u]))} |" for u, _, _, e in ruins]
    else:
        linhas.append("Nenhum link sem produto.")
    linhas += ["", "## Preço de cada link (o preço cheio do anúncio; o desconto do dia pode baixar)", "", "| link | produto | preço | onde aparece |", "|---|---|---|---|"]
    linhas += [f"| {u} | {n[:70]} | {p} | {', '.join(sorted(onde[u]))} |" for u, n, p, _ in ok]
    texto = "\n".join(linhas) + "\n"
    if "--md" in sys.argv:
        open(sys.argv[sys.argv.index("--md") + 1], "w", encoding="utf-8").write(texto)
    else:
        print(texto)
    resumo = os.environ.get("GITHUB_STEP_SUMMARY")
    if resumo:
        open(resumo, "a", encoding="utf-8").write(texto)
    sys.exit(1 if ruins else 0)


if __name__ == "__main__":
    main()
