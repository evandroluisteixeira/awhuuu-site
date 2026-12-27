#!/usr/bin/env python3
"""Bilhete do Lobo: o e-mail semanal e aberto do Substack, montado sozinho a partir do que o site já tem.

Proposta de 9/12/2026 para tirar o Substack do abandono sem pedir texto novo toda semana.
Toda quarta (.github/workflows/bilhete.yml, sem créditos do Claude) gera, para a sexta seguinte:
  - substack/bilhete-AAAA-MM-DD.md  (texto, para conferir no GitHub)
  - substack/bilhete-AAAA-MM-DD.html (abrir no navegador, Ctrl+A, Ctrl+C e colar no editor do Substack:
    títulos, links e fotos vão junto)
Conteúdo: o que saiu no site na semana, o que vem aí, os shows do fim de semana (SC primeiro),
os achados da semana com foto e o endereço fixo /p/<id>/ (onde ficam as lojas lado a lado),
uma peça da loja do lobo e o convite para a assinatura paga.
Sem preço no texto (regra do Evandro, 4/12): o preço do dia fica na página do produto.

Uso: python3 scripts/bilhete_semanal.py [AAAA-MM-DD]   (a sexta do bilhete; sem argumento: a próxima sexta)
"""
import datetime as dt
import html
import json
import os
import re
import sys
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "_data")
SITE = "https://awhuuu.com.br"
SUBSTACK = "https://awhuuu.substack.com"
DIAS = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"]
MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro",
         "novembro", "dezembro"]
ABERTURAS = [
    "Sexta de novo. O lobo separou o que vale a sua semana: o que saiu no site, onde tem rock ao vivo e o que achou nas lojas.",
    "A lua não espera ninguém. Aqui vai o resumo da semana do Awhuuu!, para ler no ônibus e decidir o fim de semana.",
    "Bilhete curto, como prometido: as histórias da semana, os shows de sexta a domingo e os achados do lobo.",
    "O lobo passou a semana fuçando. O que ele trouxe está aqui embaixo, do texto ao disco.",
]


def convite_clube(sexta):
    """Convite do fim do bilhete, com as promessas do /clube/ (Bia, comercial:campanha-clube, 20/12/2026).
    O texto antigo prometia a matéria antes do site, que o clube não promete. Contagem só com campanha.ativa."""
    texto = ("Uma vez por mês, na noite de lua cheia, o clube recebe o álbum do mês aberto faixa a faixa, com a playlist pronta, "
             "e o pôster do mês. Tem ainda uma matéria exclusiva por mês, a HQ completa e o podcast três dias antes. A partir de R$ 24,90 por mês. "
             "A Primeira Fila leva também o kit do lobo (camiseta, caneca e ecobag) e o Almanaque do ano em PDF.")
    try:
        c = json.load(open(os.path.join(DADOS, "clube.json"), encoding="utf-8")).get("campanha") or {}
        lua = dt.date.fromisoformat(c.get("lua", ""))
    except Exception:
        c, lua = {}, None
    if c.get("ativa") and lua and sexta < lua:
        n = (lua - sexta).days
        return (f"Faltam {n} noites para a primeira lua cheia do clube.", texto + " Quem entra antes de 22 de janeiro recebe desde o primeiro disco.")
    return ("Quer mais do que o bilhete?", texto)


def dedicatoria(sexta):
    """Prêmio das palhetas 'Bilhete do Lobo dedicado a você' (21/12/2026, infra:premios-codigo).
    Pede ao banco o nome da sexta (rpc dedicatoria_bilhete: entrega o resgate mais antigo e repõe o estoque).
    Só roda no GitHub Actions ou com AW_DEDICATORIA=1, para um teste local não gastar a fila. Qualquer erro: sem dedicatória."""
    if not (os.environ.get("GITHUB_ACTIONS") or os.environ.get("AW_DEDICATORIA") == "1"):
        return None
    try:
        f = json.load(open(os.path.join(DADOS, "clube.json"), encoding="utf-8"))["formulario"]
        req = urllib.request.Request(f["supabase_url"].rstrip("/") + "/rest/v1/rpc/dedicatoria_bilhete",
                                     data=json.dumps({"p_sexta": sexta.isoformat()}).encode(),
                                     headers={"apikey": f["chave_publica"], "Authorization": "Bearer " + f["chave_publica"],
                                              "Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=30) as r:
            nome = json.load(r)
        nome = re.sub(r"\s+", " ", str(nome or "")).strip()[:60]
        return nome or None
    except Exception as e:
        print(f"Dedicatória: sem resposta do banco ({str(e)[:120]})")
        return None


def frontmatter(caminho):
    txt = open(caminho, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    dados = {}
    if m:
        for linha in m.group(1).split("\n"):
            mm = re.match(r'^(title|date|editoria|resumo|rascunho|draft):\s*"?(.*?)"?\s*$', linha)
            if mm:
                dados[mm.group(1)] = mm.group(2)
    dados["slug"] = os.path.splitext(os.path.basename(caminho))[0]
    return dados


def materias():
    pasta = os.path.join(RAIZ, "src", "materias")
    out = []
    for nome in os.listdir(pasta):
        if not nome.endswith(".md"):
            continue
        d = frontmatter(os.path.join(pasta, nome))
        if not d.get("date") or not d.get("editoria") or d.get("draft") == "true" or d.get("rascunho") == "true":
            continue
        try:
            d["quando"] = dt.datetime.fromisoformat(d["date"]).date()
        except ValueError:
            continue
        d["url"] = f"{SITE}/{d['editoria']}/{d['slug']}/"
        out.append(d)
    return sorted(out, key=lambda d: d["quando"])


def proxima_sexta(hoje):
    return hoje + dt.timedelta(days=(4 - hoje.weekday()) % 7 or 7)


def main():
    sexta = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else proxima_sexta(dt.date.today())
    domingo = sexta + dt.timedelta(days=2)
    semana_ini = sexta - dt.timedelta(days=7)      # o que saiu: da sexta passada até ontem
    proxima_fim = sexta + dt.timedelta(days=7)     # o que vem: até a sexta seguinte

    todas = materias()
    saiu = [m for m in todas if semana_ini <= m["quando"] < sexta]   # a da própria sexta sai às 20h: de manhã ainda não tem link
    vem = [m for m in todas if sexta <= m["quando"] < proxima_fim]

    shows = [s for s in json.load(open(os.path.join(DADOS, "agenda.json"), encoding="utf-8"))["shows"]
             if sexta.isoformat() <= str(s.get("data", "")) <= domingo.isoformat() and not s.get("publicidade")]
    vistos, unicos = set(), []
    for s in sorted(shows, key=lambda s: (s.get("estado") != "SC", s.get("data", ""), s.get("banda", ""))):
        chave = (s.get("data"), (s.get("banda") or "").lower()[:40])
        if chave not in vistos:
            vistos.add(chave)
            unicos.append(s)
    sc = [s for s in unicos if s.get("estado") == "SC"]
    fora = [s for s in unicos if s.get("estado") != "SC"]

    achados = [a for a in json.load(open(os.path.join(DADOS, "achadosDoLobo.json"), encoding="utf-8"))["achados"]
               if sexta.isoformat() <= a["data"][:10] <= (sexta + dt.timedelta(days=6)).isoformat()]

    loja = json.load(open(os.path.join(DADOS, "loja.json"), encoding="utf-8"))
    proprios = [p for p in loja.get("proprios", {}).get("itens", []) if p.get("ativo") is not False]
    peca = proprios[sexta.isocalendar()[1] % len(proprios)] if proprios else None

    n = sexta.isocalendar()[1]
    titulo = f"Bilhete do Lobo · {sexta.day} de {MESES[sexta.month - 1]}"
    sub = f"O que saiu no Awhuuu!, os shows de {sexta.day} a {domingo.day}/{domingo.month} e os achados da semana"

    # ---------- markdown ----------
    M = [f"# {titulo}", "", f"_{sub}_", "", ABERTURAS[n % len(ABERTURAS)], ""]
    dedica = dedicatoria(sexta)
    if dedica:
        M += [f"**Este bilhete vai dedicado a {dedica}, da matilha.** Um uivo pra você. 🐺", ""]
    if saiu:
        M += ["## Saiu nesta semana", ""]
        for m in saiu:
            M += [f"**[{m['title']}]({m['url']}?de=substack)**", "", m.get("resumo", ""), ""]
    if vem:
        M += ["## Vem aí no site", ""] + [f"- **{DIAS[m['quando'].weekday()]} {m['quando'].day}/{m['quando'].month}** · {m['title']}" for m in vem]
        M += [""]

    def onde(s):
        partes = [x for x in (s.get("local", ""), s.get("cidade", "")) if x and not re.match(r"(rua|r\.|av)", x, re.I)]
        uf = f" ({s['estado']})" if s.get("estado") and s.get("estado") != "SC" else ""
        return ", ".join(dict.fromkeys(partes)) + uf

    def link_show(s):
        return s.get("link_ingresso") or s.get("link_evento") or ""

    M += ["## Rock ao vivo neste fim de semana", ""]
    if unicos:
        for s in (sc + fora)[:12]:
            d = dt.date.fromisoformat(s["data"])
            nome = f"[{s['banda']}]({link_show(s)})" if link_show(s) else s["banda"]
            M.append(f"- **{DIAS[d.weekday()]} {d.day}** · {nome} · {onde(s)}")
        M += ["", f"A agenda inteira, com filtro por cidade: [{SITE.replace('https://', '')}/agenda]({SITE}/agenda/?de=substack)", ""]
    else:
        M += [f"A agenda da semana está em [{SITE.replace('https://', '')}/agenda]({SITE}/agenda/?de=substack).", ""]

    if achados:
        M += ["## Achados do lobo", "", "Um por dia nas redes; aqui vão todos de uma vez. Cada link abre a página do produto com as lojas lado a lado: você escolhe.", ""]
        for a in achados:
            pid = a.get("produto") or a["id"]
            M += [f"- **[{a['nome']}]({SITE}/p/{pid}/?de=substack)** · {a.get('detalhe', '')}"]
        M += ["", "_Links de afiliado: comprando por eles, o Awhuuu! ganha uma comissão e você não paga nada a mais._", ""]

    if peca:
        M += ["## Da loja do lobo", "", f"**[{peca['nome']}]({peca['link']})** · {peca.get('texto', '')} Feita sob demanda pela Uma Penca, entrega para todo o Brasil.", ""]

    conv_titulo, conv_texto = convite_clube(sexta)
    M += ["---", "",
          f"**{conv_titulo}** {conv_texto}", "",
          f"[Conhecer o Clube da Lua Cheia]({SITE}/clube/?de=bilhete)", "",
          f"Responda este e-mail com o show que você vai ver. O lobo lê tudo. 🐺", ""]

    # ---------- html (para colar no Substack) ----------
    e = html.escape
    H = ["<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>" + e(titulo) + "</title>",
         "<style>body{font-family:Georgia,serif;max-width:680px;margin:40px auto;padding:0 16px;line-height:1.6;color:#111}"
         "img{max-width:220px;display:block;margin:8px 0}h2{margin-top:32px}.aviso{font-size:.85em;color:#555}"
         ".dica{background:#fff6d9;border:1px solid #e5c76b;padding:10px 14px;font-family:sans-serif;font-size:14px}</style></head><body>",
         "<p class='dica'>Para publicar: Ctrl+A, Ctrl+C aqui e Ctrl+V no editor do Substack (título e subtítulo vão nos campos próprios). Apague este aviso.</p>",
         f"<h1>{e(titulo)}</h1>", f"<p><em>{e(sub)}</em></p>", f"<p>{e(ABERTURAS[n % len(ABERTURAS)])}</p>"]
    if dedica:
        H.insert(3, f"<p class='dica'>Dedicatória de um prêmio das palhetas: confira se o nome '{e(dedica)}' pode sair antes de publicar. Apague este aviso.</p>")
        H.append(f"<p><strong>Este bilhete vai dedicado a {e(dedica)}, da matilha.</strong> Um uivo pra você. 🐺</p>")
    if saiu:
        H.append("<h2>Saiu nesta semana</h2>")
        for m in saiu:
            H += [f"<h3><a href='{e(m['url'])}?de=substack'>{e(m['title'])}</a></h3>", f"<p>{e(m.get('resumo', ''))}</p>"]
    if vem:
        H.append("<h2>Vem aí no site</h2><ul>")
        H += [f"<li><strong>{DIAS[m['quando'].weekday()]} {m['quando'].day}/{m['quando'].month}</strong> · {e(m['title'])}</li>" for m in vem]
        H.append("</ul>")
    H.append("<h2>Rock ao vivo neste fim de semana</h2>")
    if unicos:
        H.append("<ul>")
        for s in (sc + fora)[:12]:
            d = dt.date.fromisoformat(s["data"])
            nome = f"<a href='{e(link_show(s))}'>{e(s['banda'])}</a>" if link_show(s) else e(s["banda"])
            H.append(f"<li><strong>{DIAS[d.weekday()]} {d.day}</strong> · {nome} · {e(onde(s))}</li>")
        H.append(f"</ul><p>A agenda inteira, com filtro por cidade: <a href='{SITE}/agenda/?de=substack'>awhuuu.com.br/agenda</a></p>")
    else:
        H.append(f"<p>A agenda da semana está em <a href='{SITE}/agenda/?de=substack'>awhuuu.com.br/agenda</a>.</p>")
    if achados:
        H.append("<h2>Achados do lobo</h2><p>Um por dia nas redes; aqui vão todos de uma vez. Cada link abre a página do produto com as lojas lado a lado: você escolhe.</p>")
        for a in achados:
            pid = a.get("produto") or a["id"]
            url = f"{SITE}/p/{pid}/?de=substack"
            foto = a.get("foto") or ""
            # 24/12: a CDN do Magalu recusa o Substack; usa a cópia guardada no repositório
            if "mlcdn.com.br" in foto and a.get("foto_video"):
                foto = a["foto_video"]
            if foto.startswith("src/img/"):  # no site, src/img vira /img (com /src/ a imagem não abre)
                foto = SITE + "/" + foto[4:]
            elif foto and not foto.startswith("http"):
                foto = "https://raw.githubusercontent.com/evandroluisteixeira/awhuuu-site/main/" + foto.lstrip("/")
            H.append(f"<h3><a href='{e(url)}'>{e(a['nome'])}</a></h3>")
            if foto:
                H.append(f"<a href='{e(url)}'><img src='{e(foto)}' alt='{e(a['nome'])}'></a>")
            H.append(f"<p>{e(a.get('detalhe', ''))} · <a href='{e(url)}'>Ver as lojas</a></p>")
        H.append("<p class='aviso'>Links de afiliado: comprando por eles, o Awhuuu! ganha uma comissão e você não paga nada a mais.</p>")
    if peca:
        img = peca.get("imagem", "")
        img = SITE + img if img.startswith("/") else img
        H += ["<h2>Da loja do lobo</h2>", f"<h3><a href='{e(peca['link'])}'>{e(peca['nome'])}</a></h3>"]
        if img:
            H.append(f"<a href='{e(peca['link'])}'><img src='{e(img)}' alt='{e(peca.get('imagem_alt', peca['nome']))}'></a>")
        H.append(f"<p>{e(peca.get('texto', ''))} Feita sob demanda pela Uma Penca, entrega para todo o Brasil.</p>")
    H += ["<hr>",
          f"<p><strong>{e(conv_titulo)}</strong> {e(conv_texto)}</p>",
          f"<p><a href='{SITE}/clube/?de=bilhete'>Conhecer o Clube da Lua Cheia</a></p>",
          "<p>Responda este e-mail com o show que você vai ver. O lobo lê tudo. 🐺</p></body></html>"]

    pasta = os.path.join(RAIZ, "substack")
    os.makedirs(pasta, exist_ok=True)
    base = os.path.join(pasta, f"bilhete-{sexta.isoformat()}")
    open(base + ".md", "w", encoding="utf-8").write("\n".join(M))
    open(base + ".html", "w", encoding="utf-8").write("\n".join(H))
    resumo = (f"Bilhete de {sexta.isoformat()}: {len(saiu)} matérias da semana, {len(vem)} a caminho, "
              f"{len(sc)} shows em SC e {len(fora)} fora, {len(achados)} achados -> {os.path.relpath(base, RAIZ)}.md/.html")
    print(resumo)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8").write(resumo + "\n\n" + "\n".join(M))
    return 0


if __name__ == "__main__":
    sys.exit(main())
