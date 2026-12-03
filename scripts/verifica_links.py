"""Confere os links curtos do Mercado Livre (meli.la) usados no site.

Link de afiliado do Mercado Livre que perdeu o anúncio não dá erro: ele cai no perfil social
(mercadolivre.com.br/social/...). Este script segue cada meli.la e acusa os que terminam lá
ou dão erro, dizendo em que arquivo cada um aparece. Roda toda segunda no GitHub Actions
(.github/workflows/links.yml), sem custo de Claude; se achar link quebrado, o job falha e o
GitHub avisa por e-mail. Uso local: python3 scripts/verifica_links.py
"""
import glob
import os
import re
import sys
import time
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQUIVOS = glob.glob(os.path.join(RAIZ, "src/_data/*.json")) + glob.glob(os.path.join(RAIZ, "src/materias/*.md"))
IGNORAR = {"links.json"}  # a página /links/ aponta de propósito para o perfil social
PADRAO = re.compile(r"https://meli\.la/[A-Za-z0-9]+")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"


def destino(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return r.status, r.geturl()
    except urllib.error.HTTPError as e:
        return e.code, e.geturl() or url
    except Exception as e:  # rede, tempo esgotado
        return 0, str(e)


def main():
    onde = {}
    for f in ARQUIVOS:
        if os.path.basename(f) in IGNORAR:
            continue
        for u in set(PADRAO.findall(open(f, encoding="utf-8").read())):
            onde.setdefault(u, []).append(os.path.relpath(f, RAIZ))
    quebrados, duvida = [], []
    for u in sorted(onde):
        status, final = destino(u)
        if status == 0:
            duvida.append((u, final))
        elif "/social/" in final or status >= 400:
            quebrados.append((u, status, final))
        time.sleep(0.5)
    linhas = [f"# Links do Mercado Livre: {len(onde)} conferidos", ""]
    if quebrados:
        linhas += [f"## {len(quebrados)} quebrados (o anúncio saiu do ar)", "", "| link | onde aparece |", "|---|---|"]
        linhas += [f"| {u} | {', '.join(sorted(onde[u]))} |" for u, _, _ in quebrados]
    else:
        linhas.append("Nenhum link quebrado.")
    if duvida:
        linhas += ["", f"## {len(duvida)} sem resposta (conferir à mão)", ""] + [f"- {u}: {erro[:120]}" for u, erro in duvida]
    texto = "\n".join(linhas) + "\n"
    print(texto)
    resumo = os.environ.get("GITHUB_STEP_SUMMARY")
    if resumo:
        open(resumo, "a", encoding="utf-8").write(texto)
    sys.exit(1 if quebrados else 0)


if __name__ == "__main__":
    main()
