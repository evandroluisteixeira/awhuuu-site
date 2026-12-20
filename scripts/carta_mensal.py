#!/usr/bin/env python3
"""Carta do mês para os assinantes do Substack, montada sozinha a partir do que o site já tem.

Gera substack/carta-AAAA-MM.md com:
  - Shows do mês (src/_data/agenda.json): SC primeiro, depois os outros estados, por data, com a linha
    (Sombra, Pesada, Clássica/tributo, Alternativa) e o link do ingresso;
  - Achados do lobo do mês (src/_data/achadosDoLobo.json), com o endereço fixo /p/<id>/;
  - Seções a completar no chat ou à mão: indicações do mês, playlist exclusiva, cupons, notícias por linha.
Roda no GitHub Actions no dia da lua cheia (.github/workflows/carta.yml + guarda em scripts/lua_cheia.py), sem créditos do Claude, para o mês seguinte.
O Substack não tem API de publicação: o Evandro copia o texto para um rascunho só para assinantes pagos.

Uso: python3 scripts/carta_mensal.py [AAAA-MM]   (sem argumento: o mês que vem)
"""
import datetime as dt
import json
import os
import re
import sys
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro",
         "novembro", "dezembro"]
DIAS = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"]
LINHAS = [
    ("Sombra", ("gótic", "goth", "post-punk", "pós-punk", "post punk", "darkwave", "deathrock", "coldwave", "batcave", "industrial")),
    ("Pesada", ("metal", "hardcore", "thrash", "death", "black", "doom", "grind", "crust", "stoner", "sludge")),
    ("Porão", ("autoral", "punk", "garagem", "underground", "independente", "fest")),
    ("Alternativa", ("indie", "grunge", "emo", "alternativ", "nu metal", "pop punk", "shoegaze")),
    ("Clássica", ("tributo", "cover", "classic", "anos 70", "anos 80", "beatles", "queen", "zeppelin", "floyd")),
]


def norm(t):
    return unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()


def linha(show):
    txt = (show.get("banda", "") + " " + show.get("texto", "")).lower()
    for nome, chaves in LINHAS:
        if any(k in txt for k in chaves):
            return nome
    return "Rock"


def mes_alvo(arg):
    if arg:
        a, m = map(int, arg.split("-"))
        return a, m
    hoje = dt.date.today()
    return (hoje.year + (hoje.month == 12), hoje.month % 12 + 1)


def main():
    ano, mes = mes_alvo(sys.argv[1] if len(sys.argv) > 1 else "")
    prefixo = f"{ano}-{mes:02d}"
    nome_mes = MESES[mes - 1]
    site = "https://awhuuu.com.br"

    shows = [s for s in json.load(open(os.path.join(DADOS, "agenda.json"), encoding="utf-8"))["shows"]
             if str(s.get("data", "")).startswith(prefixo) and not s.get("publicidade")]
    vistos, unicos = set(), []
    for s in sorted(shows, key=lambda s: (s.get("data", ""), norm(s.get("banda")))):
        chave = (s.get("data"), norm(s.get("banda"))[:40])
        if chave not in vistos:
            vistos.add(chave)
            unicos.append(s)
    sc = [s for s in unicos if s.get("estado") == "SC"]
    fora = [s for s in unicos if s.get("estado") != "SC"]

    def linha_show(s):
        d = dt.date.fromisoformat(s["data"])
        partes = [x for x in (s.get("local", ""), s.get("cidade", "")) if x and not re.match(r"(rua|r\.|av)", x, re.I)]
        onde = ", ".join(dict.fromkeys(partes))
        link = s.get("link_ingresso") or s.get("link_evento") or ""
        nome = f"[{s['banda']}]({link})" if link else s["banda"]
        return f"- **{DIAS[d.weekday()]} {d.day}/{d.month}** · {nome} · {onde}{' (' + s['estado'] + ')' if s.get('estado') and s.get('estado') != 'SC' else ''} · _{linha(s)}_"

    achados = [a for a in json.load(open(os.path.join(DADOS, "achadosDoLobo.json"), encoding="utf-8"))["achados"]
               if a["data"].startswith(prefixo)]

    L = [f"# Carta da Lua Cheia: {nome_mes} de {ano}", "",
         "_Só para quem assina. O que o lobo separou para o mês: os shows, os achados, as indicações e a playlist._", "",
         "## Os shows do mês", ""]
    if sc:
        L += [f"### Em Santa Catarina ({len(sc)})", ""] + [linha_show(s) for s in sc] + [""]
    por_estado = {}
    for s in fora:
        por_estado.setdefault(s.get("estado") or s.get("pais") or "outros", []).append(s)
    if fora:
        L += [f"### Pelo Brasil e fora ({len(fora)})", ""]
        for uf in sorted(por_estado, key=lambda u: -len(por_estado[u])):
            L += [f"**{uf}**", ""] + [linha_show(s) for s in por_estado[uf]] + [""]
    if not unicos:
        L += ["_A agenda do mês ainda está sendo montada; ela cresce toda segunda em " + site + "/agenda/._", ""]
    contagem = {}
    for s in unicos:
        contagem[linha(s)] = contagem.get(linha(s), 0) + 1
    if contagem:
        L += ["Por linha: " + " · ".join(f"{k} {v}" for k, v in sorted(contagem.items(), key=lambda x: -x[1])), ""]

    L += ["## Achados do lobo do mês", ""]
    if achados:
        for a in achados:
            d = dt.date.fromisoformat(a["data"][:10])
            L.append(f"- **{d.day}/{d.month}** · [{a['nome']}]({site}/p/{a.get('produto') or a['id']}/) · {a.get('detalhe', '')}")
        L += ["", "_Preço do dia na página de cada produto; todas as lojas lado a lado._", ""]
    else:
        L += ["_A lista do mês sai quando os achados forem escolhidos._", ""]

    L += ["## Indicações do lobo", "", "_(completar: dois ou três artistas novos ou esquecidos, um por linha, com um parágrafo e um link)_", "",
          "## A playlist do mês, só para assinantes", "", "_(completar: link do Spotify e, se houver, do Apple Music)_", "",
          "## Cupons e vantagens", "", "_(completar: cupons que as lojas liberarem; desconto da Uma Penca para assinantes, se houver)_", "",
          "## O que rolou nas tribos", "", "_(completar: notícias curtas por linha: Clássica, Pesada, Sombra, Porão, Alternativa)_", "",
          "---", "Conhece alguém que ia gostar do clube? Encaminhe esta carta ou mande o endereço awhuuu.com.br/clube. Na Primeira Fila você leva a camiseta do lobo, o nome nos créditos da HQ e o voto no disco do mês seguinte. Dúvidas e sugestões: responda este e-mail. 🐺", ""]

    pasta = os.path.join(RAIZ, "substack")
    os.makedirs(pasta, exist_ok=True)
    caminho = os.path.join(pasta, f"carta-{prefixo}.md")
    open(caminho, "w", encoding="utf-8").write("\n".join(L))
    resumo = f"Carta de {nome_mes}/{ano}: {len(sc)} shows em SC, {len(fora)} fora, {len(achados)} achados -> {os.path.relpath(caminho, RAIZ)}"
    print(resumo)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(resumo + "\n\n" + "\n".join(L))
    return 0


if __name__ == "__main__":
    sys.exit(main())
