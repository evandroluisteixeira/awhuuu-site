"""Capítulo 1 da HQ ("Retalhos"): capa do site, imagem social e o carrossel das redes.

Uso: python3 ferramentas/hq/capitulo01_redes.py ORIGEM_SEM_TEXTO
  ORIGEM_SEM_TEXTO = pasta do Muse com q1.png ... q28.png (cérebro muse/entregas/hq-capitulo-01-v2)
Precisa dos quadros letrados em src/img/hq/cap01/ (ferramentas/hq/letreiro.py roda antes).

Saídas:
  src/img/hq/cap01/capa.webp          capa vertical do capítulo (página /hq/ e leitor)
  src/img/hq/cap01/social.jpg         1200x630, og:image
  img/posts/janeiro/hq-cap01/01..10   carrossel IG/FB (capa, 8 quadros sem spoiler do fim, chamada)
  img/posts/janeiro/hq-cap01/tiktok/  as mesmas em 1080x1920
  img/posts/janeiro/hq-cap01/story.jpg
"""
import os, sys, shutil
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'arte'))
from arte import RAIZ, OSSO, SANGUE, SEPIA, fonte
from PIL import Image, ImageDraw, ImageFilter

ORIG = sys.argv[1]
CAP = os.path.join(RAIZ, 'src/img/hq/cap01')
REDES = os.path.join(RAIZ, 'img/posts/janeiro/hq-cap01')
# quadros do carrossel: um ou dois por retalho, sem mostrar o fim (Q25 a Q28 ficam para quem ler)
CARROSSEL = [1, 4, 6, 12, 15, 17, 22, 24]


def escurecer_base(im, frac=0.45):
    W, H = im.size
    g = Image.new('L', (1, 256))
    for y in range(256):
        t = max(0, (y / 255 - (1 - frac)) / frac)
        g.putpixel((0, y), int(235 * t ** 1.3))
    g = g.resize((W, H))
    preto = Image.new('RGB', (W, H), (8, 7, 7))
    return Image.composite(preto, im, g)


def capa_vertical():
    im = Image.open(os.path.join(ORIG, 'q7.png')).convert('RGB')
    im = escurecer_base(im, 0.55)
    d = ImageDraw.Draw(im)
    W, H = im.size
    d.text((64, 70), "O QUADRINHO DO AWHUUU!", font=fonte('ops', 40), fill=OSSO)
    d.text((64, H - 430), "CAPÍTULO 1", font=fonte('ops', 52), fill=SANGUE)
    d.text((58, H - 140), "RETALHOS", font=fonte('anton', 190), fill=OSSO, anchor='ls')
    d.text((66, H - 82), "28 quadros · leitura vertical", font=fonte('mono', 30), fill=SEPIA)
    return im


def social(capa):
    W, H = 1200, 630
    im = Image.open(os.path.join(ORIG, 'q7.png')).convert('RGB')
    im = im.resize((W, int(W * im.height / im.width))).crop((0, 330, W, 330 + H))
    im = escurecer_base(im, 0.6)
    d = ImageDraw.Draw(im)
    d.text((56, 52), "O QUADRINHO DO AWHUUU!", font=fonte('ops', 30), fill=OSSO)
    d.text((56, H - 250), "CAPÍTULO 1", font=fonte('ops', 40), fill=SANGUE)
    d.text((50, H - 50), "RETALHOS", font=fonte('anton', 140), fill=OSSO, anchor='ls')
    return im


def chamada():
    im = Image.new('RGB', (1080, 1350), (10, 9, 9))
    raso = Image.open(os.path.join(ORIG, 'q25.png')).convert('RGB')
    im.paste(raso.resize((1080, 1350)).point(lambda v: int(v * 0.55)))
    d = ImageDraw.Draw(im)
    lin = [("O CAPÍTULO", OSSO), ("INTEIRO TEM", OSSO), ("28 QUADROS", SANGUE)]
    y = 430
    for t, c in lin:
        f = fonte('anton', 120)
        d.text(((1080 - d.textlength(t, font=f)) / 2, y), t, font=f, fill=c)
        y += 140
    for i, t in enumerate(["O fim você só vê lá.", "awhuuu.com.br/hq · link na bio"]):
        f = fonte('mono', 34)
        d.text(((1080 - d.textlength(t, font=f)) / 2, 900 + i * 60), t, font=f, fill=SEPIA)
    return im


def vertical(im):
    out = Image.new('RGB', (1080, 1920), (10, 9, 9))
    out.paste(im.resize((1080, 1350)), (0, 285))
    return out


capa = capa_vertical()
capa.save(os.path.join(CAP, 'capa.webp'), 'WEBP', quality=84)
social(capa).save(os.path.join(CAP, 'social.jpg'), quality=86)

if os.path.isdir(REDES):
    shutil.rmtree(REDES)
os.makedirs(os.path.join(REDES, 'tiktok'))
cartas = [capa] + [Image.open(os.path.join(CAP, f'q{q:02d}.webp')).convert('RGB') for q in CARROSSEL] + [chamada()]
for i, c in enumerate(cartas, 1):
    c.save(os.path.join(REDES, f'{i:02d}.jpg'), quality=88)
    vertical(c).save(os.path.join(REDES, 'tiktok', f'{i:02d}.jpg'), quality=86)
vertical(capa).save(os.path.join(REDES, 'story.jpg'), quality=88)
print(len(cartas), 'cartas')
