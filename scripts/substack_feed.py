#!/usr/bin/env python3
"""Gera _site/substack.xml: o feed RSS com as matérias INTEIRAS do site, para o
importador do Substack (Settings > Import/Export > Import posts > URL do feed).

Roda depois do build do Eleventy (deploy.yml). Lê as páginas de matéria já
prontas em _site, tira o que só faz sentido no site (formulários, botões de
compartilhar, chamada do clube, newsletter) e deixa o resto: texto, imagens,
ficha, citações, vídeos (como link do YouTube, que o Substack transforma em
player), playlists e produtos com link de afiliado. Tudo com endereço absoluto.

Uso: python3 scripts/substack_feed.py [pasta do site] [url do site]
Decisão do Diretor, 21/12/2026: toda matéria do site também vai para o Substack.
"""
import email.utils
import pathlib
import re
import sys
from datetime import datetime, timezone

from bs4 import BeautifulSoup

SITE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "_site")
URL = (sys.argv[2] if len(sys.argv) > 2 else "https://awhuuu.com.br").rstrip("/")
TIRAR = [
    "form", "script", "style", "noscript",
    "link", "section.pltc", "section.news", ".clube-chamada", ".carta-meio", ".nota ol.fases", ".compartilhar", ".compartilhe",
    "nav.navega", ".pular", ".news-nota", ".comp-copiar", ".comp-nativo",
]


def absoluta(u):
    if not u or u.startswith(("http://", "https://", "mailto:", "#", "data:")):
        return u
    return URL + (u if u.startswith("/") else "/" + u)


def limpar(art, link):
    for sel in TIRAR:
        for el in art.select(sel):
            el.decompose()
    # vídeo: botão do player leve -> link do YouTube (o Substack vira player)
    for b in art.select("button.yt-lite"):
        vid = b.get("data-id")
        p = art.new_tag("p")
        if vid:
            a = art.new_tag("a", href=f"https://www.youtube.com/watch?v={vid}")
            a.string = f"https://www.youtube.com/watch?v={vid}"
            p.append(a)
        b.replace_with(p)
    for b in art.find_all("button"):
        b.decompose()
    for s in art.find_all("svg"):
        s.decompose()
    # iframes (YouTube e Spotify) -> link sozinho num parágrafo; o Substack
    # transforma link de YouTube e de Spotify em player
    for fr in art.find_all("iframe"):
        src = fr.get("src", "")
        m = re.search(r"youtube(?:-nocookie)?\.com/embed/([\w-]+)", src)
        n = re.search(r"open\.spotify\.com/embed/(\w+)/(\w+)", src)
        if m and m.group(1) == "videoseries":
            # embed de PLAYLIST (embed/videoseries?list=...): vira o link da
            # playlist, nunca watch?v=videoseries (link quebrado)
            lm = re.search(r"[?&]list=([\w-]+)", src)
            u = f"https://www.youtube.com/playlist?list={lm.group(1)}" if lm else src
        elif m:
            u = f"https://www.youtube.com/watch?v={m.group(1)}"
        elif n:
            u = f"https://open.spotify.com/{n.group(1)}/{n.group(2)}"
        else:
            u = src
        p = art.new_tag("p")
        if u:
            a = art.new_tag("a", href=u)
            a.string = u
            p.append(a)
        alvo = fr.parent if fr.parent and fr.parent.name == "div" and len(fr.parent.find_all(True)) == 1 else fr
        alvo.replace_with(p)
    # 24/12: o link do vídeo sai do <figure> e fica sozinho no parágrafo, com a legenda embaixo. Colado no editor
    # do Substack como texto, ele vira player (passo a passo: docs/SUBSTACK-COLAR.md, no cérebro)
    for fig in art.select("figure.video-materia"):
        cap = fig.find("figcaption")
        if cap:
            cap.name = "p"
        for d in fig.find_all("div"):
            d.unwrap()
        fig.unwrap()
    # ficha técnica: o Substack não tem <dl> e separava rótulo e valor em parágrafos soltos
    for dl in art.find_all("dl"):
        ul = art.new_tag("ul")
        for dt_ in dl.find_all("dt"):
            dd = dt_.find_next_sibling("dd")
            li = art.new_tag("li")
            forte = art.new_tag("strong")
            forte.string = dt_.get_text(" ", strip=True) + ": "
            li.append(forte)
            if dd:
                li.append(dd.get_text(" ", strip=True))
            ul.append(li)
        dl.replace_with(ul)
    for el in art.find_all(True):
        for at in ("href", "src", "poster"):
            if el.has_attr(at):
                el[at] = absoluta(el[at])
        for at in ("srcset", "sizes", "loading", "decoding", "fetchpriority", "style",
                   "data-umami-event", "data-umami-event-produto", "onclick"):
            if el.has_attr(at):
                del el[at]
        if el.name == "a":
            el["target"] = "_blank"
    # o cabeçalho (título e data) o Substack já mostra; fica a linha fina
    cab = art.select_one("header.materia-cab")
    linha = ""
    if cab:
        lf = cab.select_one(".linha-fina")
        linha = lf.get_text(" ", strip=True) if lf else ""
        cab.decompose()
    corpo = "".join(str(c) for c in art.contents).strip()
    rodape = (
        f'<hr><p><em>Publicado também em <a href="{link}">awhuuu.com.br</a>, '
        f'onde estão a agenda de shows, o mapa do rock e os jogos.</em></p>'
        f'<p><strong>Clube da Lua Cheia:</strong> todo mês, um disco dissecado faixa a faixa, '
        f'a HQ e o podcast antes de todo mundo e o pôster do mês. '
        f'<a href="{URL}/clube/">Conheça o clube</a>.</p>'
    )
    return linha, corpo + rodape


def main():
    itens = []
    for f in SITE.rglob("index.html"):
        t = f.read_text(encoding="utf-8")
        if 'class="materia-cab"' not in t:
            continue
        s = BeautifulSoup(t, "html.parser")
        art = s.find("article")
        h1 = art.find("h1") if art else None
        tempo = art.find("time") if art else None
        if not (art and h1 and tempo and tempo.get("datetime")):
            continue
        quando = datetime.fromisoformat(tempo["datetime"].replace("Z", "+00:00"))
        if quando > datetime.now(timezone.utc):
            continue  # matéria do futuro (build de prévia): não vai
        rel = "/" + str(f.parent.relative_to(SITE)).strip("/") + "/"
        link = URL + rel
        titulo = h1.get_text(" ", strip=True)
        ed = art.select_one("header.materia-cab .ed")
        editoria = ed.get_text(" ", strip=True) if ed else ""
        linha, html = limpar(art, link)
        itens.append((quando, titulo, link, linha, html, editoria))
    itens.sort(reverse=True)

    def esc(x):
        return x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

    out = [
        '<?xml version="1.0" encoding="utf-8"?>',
        '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" '
        'xmlns:atom="http://www.w3.org/2005/Atom">',
        "<channel>",
        "<title>Awhuuu! — matérias completas</title>",
        f"<link>{URL}/</link>",
        f'<atom:link href="{URL}/substack.xml" rel="self" type="application/rss+xml"/>',
        "<description>As matérias do Awhuuu! inteiras, para o Substack.</description>",
        "<language>pt-BR</language>",
    ]
    for quando, titulo, link, linha, html, editoria in itens:
        out += [
            "<item>",
            f"<title>{esc(titulo)}</title>",
            f"<link>{link}</link>",
            f'<guid isPermaLink="true">{link}</guid>',
            f"<pubDate>{email.utils.format_datetime(quando)}</pubDate>",
            f"<category>{esc(editoria)}</category>" if editoria else "",
            f"<description>{esc(linha)}</description>",
            "<content:encoded><![CDATA[" + html.replace("]]>", "]]]]><![CDATA[>") + "]]></content:encoded>",
            "</item>",
        ]
    out += ["</channel>", "</rss>"]
    (SITE / "substack.xml").write_text("\n".join(x for x in out if x), encoding="utf-8")
    print(f"substack.xml: {len(itens)} matérias")


if __name__ == "__main__":
    main()
