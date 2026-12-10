"""Stories e capas de destaques do Instagram (1080x1920).

python3 ferramentas/arte/stories.py capas      -> img/destaques/<nome>.jpg (capas dos destaques)
python3 ferramentas/arte/stories.py materias   -> img/posts/<carrossel>/story.jpg para cada matéria com carrossel que ainda não tem
O robô de publicação (scripts/fila_buffer.py) agenda o story da matéria se o story.jpg existir.
"""
import os, sys, glob, re, textwrap
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arte as A

SW, SH = 1080, 1920
EDS = {"rota-666": "Rota 666", "hora-do-lobo": "Hora do Lobo", "mondo-bizarro": "Mondo Bizarro", "as-imortais": "As Imortais",
       "remendo": "Remendo", "fita-gasta": "Fita Gasta", "pedrada-do-dia": "Pedrada do Dia", "garagem": "Garagem",
       "trapos-e-bugigangas": "Trapos e Bugigangas"}

CAPAS = {  # nome do destaque: (ilustração, foco vertical 0-1)
    "comece-aqui": ("lobo-uivo-telhado-2", 0.28),
    "materias": ("lobo-vinil-lua", 0.25),
    "achados": ("vampira-loja-de-discos-2", 0.33),
    "cena": ("lobo-lapa-circo", 0.30),
    "agenda": ("lobo-guitarra-quarto", 0.30),
    "videos": ("criatura-fitas", 0.25),
}

def fundo():
    return Image.new("RGB", (SW, SH), A.FUNDO)

def capa_destaque(nome, ilus, fy):
    im = Image.open(os.path.join(A.RAIZ, "src/img/personagens", ilus + ".webp")).convert("RGB")
    lado = min(im.width, im.height)
    top = int((im.height - lado) * fy / 1.0) if im.height > lado else 0
    left = (im.width - lado) // 2
    q = im.crop((left, top, left + lado, top + lado)).resize((900, 900), Image.LANCZOS)
    out = fundo()
    mask = Image.new("L", (900, 900), 0); ImageDraw.Draw(mask).ellipse((0, 0, 899, 899), fill=255)
    out.paste(q, (90, 510), mask)
    d = ImageDraw.Draw(out)
    d.ellipse((90, 510, 989, 1409), outline=A.SANGUE, width=16)
    os.makedirs(os.path.join(A.RAIZ, "img/destaques"), exist_ok=True)
    out.save(os.path.join(A.RAIZ, "img/destaques", nome + ".jpg"), quality=90)

def frente(txt):
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    c = {}
    for l in (m.group(1).splitlines() if m else []):
        k = re.match(r'^([a-z_]+):\s*"?(.*?)"?\s*$', l)
        if k: c[k.group(1)] = k.group(2)
    return c

def story_materia(c):
    pasta = os.path.join(A.RAIZ, "img/posts", c["carrossel"])
    card = os.path.join(pasta, "01.jpg")
    if not os.path.exists(card):
        return None
    out = fundo(); d = ImageDraw.Draw(out)
    ed = EDS.get(c.get("editoria", ""), "")
    kicker = ("NOVA NO AWHUUU!" + (f" · {ed.upper()}" if ed else ""))
    d.text((SW // 2, 170), kicker, font=A.fonte("monob", 34), fill=A.SANGUE, anchor="mm")
    im = Image.open(card).convert("RGB").resize((840, 1050), Image.LANCZOS)
    out.paste(im, (120, 230))
    d.rectangle((120, 230, 959, 1279), outline=A.OSSO, width=3)
    tit = c.get("title", "")
    f = A.fonte("anton", 60)
    linhas = textwrap.wrap(tit, 30)
    if len(linhas) > 3:
        linhas = textwrap.wrap(tit.split(":")[0], 30)[:3]
    y = 1350
    for l in linhas:
        d.text((SW // 2, y), l, font=f, fill=A.OSSO, anchor="mm"); y += 72
    y = max(y + 30, 1590)
    d.text((SW // 2, y), "RESPONDE UIVO", font=A.fonte("anton", 64), fill=A.SANGUE, anchor="mm")
    d.text((SW // 2, y + 66), "o link da história chega no seu direct", font=A.fonte("mono", 32), fill=A.SEPIA, anchor="mm")
    saida = os.path.join(pasta, "story.jpg")
    out.save(saida, quality=88)
    return saida

if __name__ == "__main__":
    modo = sys.argv[1] if len(sys.argv) > 1 else "materias"
    if modo == "capas":
        for n, (i, fy) in CAPAS.items():
            capa_destaque(n, i, fy); print("capa", n)
    else:
        for f in sorted(glob.glob(os.path.join(A.RAIZ, "src/materias/*.md"))):  # --refazer: refaz todos
            c = frente(open(f, encoding="utf-8").read())
            if c.get("carrossel") and ("--refazer" in sys.argv or not os.path.exists(os.path.join(A.RAIZ, "img/posts", c["carrossel"], "story.jpg"))):
                s = story_materia(c)
                if s: print("story", s)

def story_comece_aqui():
    out = fundo(); d = ImageDraw.Draw(out)
    logo = Image.open(os.path.join(A.RAIZ, "src/img/awhuuu-palavra.webp")).convert("RGBA")
    logo.thumbnail((820, 520)); out.paste(logo, ((SW - logo.width) // 2, 180), logo)
    d.text((SW // 2, 790), "ROCK, NOITE E ESTRADA", font=A.fonte("monob", 40), fill=A.SANGUE, anchor="mm")
    itens = ["Histórias do rock", "Agenda de shows", "Mapa das casas", "Bandas e a cena local", "Achados e a loja", "Jogos e o Clube da Lua Cheia"]
    y = 920
    for t in itens:
        d.text((SW // 2, y), t, font=A.fonte("anton", 66), fill=A.OSSO, anchor="mm"); y += 112
    d.text((SW // 2, 1700), "awhuuu.com.br · link na bio", font=A.fonte("mono", 40), fill=A.SEPIA, anchor="mm")
    out.save(os.path.join(A.RAIZ, "img/destaques/story-comece-aqui.jpg"), quality=90)
