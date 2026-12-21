"""Letreiro da HQ: põe legendas e balões nos quadros (sem texto) entregues pelo Muse.

Uso: python3 ferramentas/hq/letreiro.py ORIGEM DESTINO
  ORIGEM  pasta com q1.png ... qN.png (1080x1350), ex.: ~/awhuuu-cerebro/muse/entregas/hq-capitulo-01-v2
  DESTINO pasta de saída (q01.webp ...), ex.: src/img/hq/cap01

O texto de cada quadro vem de CAPITULO (abaixo), copiado do roteiro aprovado
(cérebro hq/capitulo-01-roteiro-v2.md). Regras da casa:
- legenda = caixa retangular creme com Space Mono, no terço de baixo (ou no alto, se pedir);
- balão = branco com contorno preto, Patrick Hand SC, rabicho apontando para quem fala;
- a Criatura não fala nunca: nenhum balão dela;
- balão "tremido" (Lobo rosnando) tem contorno serrilhado;
- balão "baixo" (fala baixinha) sai menor.
Coordenadas do rabicho em fração da largura e da altura do quadro.
"""
import math, os, sys
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
FONTES = os.path.join(AQUI, '..', 'arte', 'fontes')
F_BALAO = os.path.join(FONTES, 'PatrickHandSC-Regular.ttf')
F_LEG = os.path.join(FONTES, 'SpaceMono-Bold.ttf')
CREME = (240, 226, 192)
TINTA = (18, 14, 12)
PAPEL = (250, 248, 242)

# q: {"legenda": str, "leg_alto": bool, "balao": str, "rabo": (x, y), "lado": "esq"|"dir"|"centro", "tremido": bool, "baixo": bool}
CAPITULO = {
    1: {"legenda": "Todo mundo acha que enterro é um fim."},
    2: {"legenda": "É um intervalo."},
    4: {"balao": "Então é assim que se volta.", "rabo": (0.42, 0.30), "lado": "esq"},
    5: {"legenda": "Cemitério Municipal. Terça-feira, 2h da manhã."},
    7: {"balao": "Eu ouvi. Já vou.", "rabo": (0.66, 0.14), "lado": "centro"},
    8: {"legenda": "Ninguém aplaudiu. Ninguém precisava."},
    9: {"legenda": "Jantar beneficente. Ela é patrona das artes."},
    12: {"balao": "Toda festa acaba. É por isso que eu vou a todas.", "rabo": (0.50, 0.14), "lado": "esq"},
    13: {"legenda": "Funerária Boa Esperança. Faz 22 anos que ele enterra a cidade."},
    14: {"balao": "Sepultura 114... conferida em março. Conferida.", "rabo": (0.50, 0.23), "lado": "centro"},
    16: {"balao": "Defunto não levanta. Levanta não.", "rabo": (0.47, 0.36), "lado": "esq", "baixo": True},
    17: {"legenda": "Ele só queria tocar uma música."},
    19: {"balao": "Tira... a mão...", "rabo": (0.77, 0.35), "lado": "esq", "tremido": True},
    21: {"legenda": "Universidade. Departamento de Física. 3h47 da manhã."},
    22: {"balao": "Isto não é um erro de impressão. Erro de impressão não se repete em espiral.", "rabo": (0.80, 0.13), "lado": "esq"},
    24: {"balao": "Eu não espero ninguém. Há três anos eu não espero ninguém.", "rabo": (0.33, 0.34), "lado": "esq"},
    26: {"legenda": "Iowa. Janeiro."},
    28: {"balao": "Achou. Ela achou a primeira.", "rabo": (0.40, 0.31), "lado": "esq",
         "legenda": "Des Moines. 20 de janeiro de 1982."},
}


def quebra(d, txt, f, maxw):
    linhas, atual = [], ''
    for p in txt.split():
        t = (atual + ' ' + p).strip()
        if d.textlength(t, font=f) <= maxw or not atual:
            atual = t
        else:
            linhas.append(atual); atual = p
    if atual:
        linhas.append(atual)
    return linhas


def legenda(im, txt, alto=False):
    d = ImageDraw.Draw(im)
    W, H = im.size
    f = ImageFont.truetype(F_LEG, 41)
    linhas = quebra(d, txt, f, W - 150)
    lh = 56
    tw = max(d.textlength(l, font=f) for l in linhas)
    bw, bh = int(tw + 56), int(len(linhas) * lh + 34)
    x0 = 48
    y0 = 56 if alto else H - bh - 60
    d.rectangle((x0 + 6, y0 + 6, x0 + bw + 6, y0 + bh + 6), fill=(0, 0, 0))
    d.rectangle((x0, y0, x0 + bw, y0 + bh), fill=CREME, outline=TINTA, width=3)
    for i, l in enumerate(linhas):
        d.text((x0 + 28, y0 + 17 + i * lh), l, font=f, fill=TINTA)


def contorno_balao(cx, cy, rx, ry, tremido):
    pts = []
    n = 72 if tremido else 160
    for i in range(n):
        a = 2 * math.pi * i / n
        k = (1.0 if i % 2 == 0 else 0.90) if tremido else 1.0
        # superelipse: mais retangular que a elipse, cabe mais texto
        c, s = math.cos(a), math.sin(a)
        e = 2.6
        x = math.copysign(abs(c) ** (2 / e), c) * rx * k
        y = math.copysign(abs(s) ** (2 / e), s) * ry * k
        pts.append((cx + x, cy + y))
    return pts


def balao(im, txt, rabo, lado='esq', tremido=False, baixo=False):
    d = ImageDraw.Draw(im)
    W, H = im.size
    tam = 46 if baixo else 56
    f = ImageFont.truetype(F_BALAO, tam)
    maxw = 520 if baixo else 640
    linhas = quebra(d, txt, f, maxw)
    lh = int(tam * 1.08)
    tw = max(d.textlength(l, font=f) for l in linhas)
    th = len(linhas) * lh
    rx, ry = tw / 2 + (70 if tremido else 58), th / 2 + (56 if tremido else 44)
    cy = 52 + ry
    if lado == 'esq':
        cx = 48 + rx
    elif lado == 'dir':
        cx = W - 48 - rx
    else:
        cx = W / 2
    tx, ty = rabo[0] * W, rabo[1] * H
    # rabicho: triângulo da base do balão até perto da cabeça de quem fala (para antes, sem encostar)
    dx, dy = tx - cx, ty - cy
    dist = math.hypot(dx, dy) or 1
    ponta = (cx + dx * (1 - 60 / dist), cy + dy * (1 - 60 / dist)) if dist > ry + 80 else (cx + dx * 0.9, cy + ry + 70)
    base_y = cy + ry * 0.6
    bx = cx + max(-rx * 0.5, min(rx * 0.5, dx * 0.35))
    tri = [(bx - 26, base_y), (bx + 26, base_y), ponta]
    corpo = contorno_balao(cx, cy, rx, ry, tremido)
    # sombra, contorno, miolo
    d.polygon([(x + 6, y + 6) for x, y in corpo], fill=(0, 0, 0))
    d.polygon(tri, fill=TINTA)
    d.polygon(corpo, fill=TINTA)
    grosso = 5
    d.polygon([(bx - 26 + grosso, base_y), (bx + 26 - grosso, base_y),
               (ponta[0] + (bx - ponta[0]) * 0.07, ponta[1] + (base_y - ponta[1]) * 0.07)], fill=PAPEL)
    miolo = contorno_balao(cx, cy, rx - grosso, ry - grosso, tremido)
    d.polygon(miolo, fill=PAPEL)
    y = cy - th / 2 - tam * 0.08
    for l in linhas:
        w = d.textlength(l, font=f)
        d.text((cx - w / 2, y), l, font=f, fill=TINTA)
        y += lh


def letrar(origem, destino):
    os.makedirs(destino, exist_ok=True)
    n = 0
    while os.path.exists(os.path.join(origem, f'q{n + 1}.png')):
        n += 1
    for q in range(1, n + 1):
        im = Image.open(os.path.join(origem, f'q{q}.png')).convert('RGB')
        c = CAPITULO.get(q, {})
        if c.get('balao'):
            balao(im, c['balao'], c['rabo'], c.get('lado', 'esq'), c.get('tremido', False), c.get('baixo', False))
        if c.get('legenda'):
            legenda(im, c['legenda'], c.get('leg_alto', False))
        im.save(os.path.join(destino, f'q{q:02d}.webp'), 'WEBP', quality=78)
    return n


if __name__ == '__main__':
    print(letrar(sys.argv[1], sys.argv[2]), 'quadros')
