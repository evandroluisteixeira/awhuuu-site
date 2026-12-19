"""Zakk Wylde 60 anos (Hora do Lobo #7, 14/1/2027): capa tipográfica do site + carrossel img/posts/janeiro/zakk."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from janeiro_doors_steele import *

CREME = (232, 218, 186)


def alvo(img, cx, cy, r, aneis=7):
    """Alvo de círculos concêntricos, creme e preto (o desenho que virou marca do Zakk)."""
    d = ImageDraw.Draw(img)
    passo = r / aneis
    for i in range(aneis):
        rr = r - i * passo
        d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=CREME if i % 2 == 0 else (12, 11, 10))
    d.ellipse((cx - passo * 0.45, cy - passo * 0.45, cx + passo * 0.45, cy + passo * 0.45), fill=SANGUE)


# --- capa do site (1200x660) ---
cw, ch = 1200, 660
cv = Image.new('RGB', (cw, ch), (10, 9, 9))
alvo(cv, 930, 330, 300)
sombra = Image.new('L', (cw, ch), 0)
ImageDraw.Draw(sombra).rectangle((0, 0, 700, ch), fill=255)
cv = Image.composite(Image.new('RGB', (cw, ch), (10, 9, 9)), cv, sombra.filter(ImageFilter.GaussianBlur(60)))
d = ImageDraw.Draw(cv)
f = fonte('anton', 190)
d.text((70, 300), 'ZAKK', font=f, fill=OSSO, anchor='ls')
d.text((70, 500), 'WYLDE', font=f, fill=OSSO, anchor='ls')
d.text((74, 572), '14 · 1 · 1967  —  60 ANOS', font=fonte('ops', 44), fill=SANGUE, anchor='ls')
d.text((74, 620), 'a fita demo e as duas tochas', font=fonte('mono', 28), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/zakk-wylde-60-anos.webp'), 'WEBP', quality=88)

# --- carrossel ---
K = 'HORA DO LOBO #7'; N = 10


def capa_card():
    im = base(); cabecalho(im, K, OSSO)
    alvo(im, W // 2, 470, 300)
    d = ImageDraw.Draw(im)
    titulo(d, [('ZAKK WYLDE', OSSO)], 860, 150)
    t = '60 ANOS · 14 DE JANEIRO'; fm = fonte('ops', 40)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1060), t, font=fm, fill=SANGUE)
    t = 'a fita demo e as duas tochas · arrasta →'; fm = fonte('mono', 28)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1180), t, font=fm, fill=SEPIA)
    return im


vp = os.path.join(RAIZ, 'src/img/bandas/ozzy-osbourne/turne-back-to-the-beginning-villa-park-2025.webp')
cards = [
    capa_card(),
    texto(K, N, '1987', ['A FITA', 'DEMO'],
          'Um rapaz de Nova Jersey que trabalha num posto de gasolina grava uma fita. Um fotógrafo leva a fita até Sharon Osbourne. A vaga: a guitarra do Ozzy.',
          'Fonte: Guitar World', 2, '87'),
    texto(K, N, 'A FOTO', ['MAIS UM CLONE', 'DO RANDY?'],
          'O Ozzy viu a foto que veio com a fita, um loiro de Les Paul creme, e quase descartou o rapaz. Quem insistiu foi o baterista Randy Castillo.',
          'Fonte: Guitar World (entrevista de 1990)', 3, ''),
    texto(K, N, '28 DE JULHO DE 1987', ['ESTREIA', 'NA PRISÃO'],
          'O primeiro show com o Ozzy foi na prisão de Wormwood Scrubs, em Londres. Antes do fim do ano, Jeffrey Wielandt já assinava Zakk Wylde.',
          'Fontes: Ultimate Classic Rock · Rolling Stone', 4, '28'),
    texto(K, N, 'A GRAIL', ['ERA PARA SER', 'UMA ESPIRAL'],
          'Para não parecer o Randy, ele pediu a espiral do cartaz de Vertigo, de Hitchcock. A Les Paul voltou com um alvo pintado. Virou a marca dele.',
          'Fonte: Guitar World', 5, ''),
    texto(K, N, '17 DE SETEMBRO DE 1991', ['NO MORE TEARS'],
          'Coescrito por ele, o disco ganhou quatro discos de platina nos EUA. Lemmy, do Motörhead, escreveu as letras de quatro faixas.',
          'Fontes: Wikipédia (EN) · Loudwire', 6, '91'),
    texto(K, N, '1998', ['A BANDA', 'DELE'],
          'Funda o Black Label Society, em que canta, compõe e manda. Volta ao Ozzy em 2001 e em 2017, sempre com a banda esperando em casa.',
          'Fonte: Wikipédia (EN)', 7, '98'),
    texto(K, N, '2022', ['A SEGUNDA', 'TOCHA'],
          'Entra no Pantera no lugar do amigo Dimebag Darrell, com o aval da família Abbott. Em dezembro, toca duas vezes em São Paulo.',
          'Fonte: Blabbermouth', 8, '22'),
    texto(K, N, '5 DE JULHO DE 2025', ['DUAS VEZES', 'NO MESMO DIA'],
          'No último show do Ozzy, no Villa Park, ele toca com o Pantera e depois com o chefe. O Ozzy morre 17 dias depois.',
          'Fonte: Blabbermouth', 9, '', foto=vp, credito='Foto: ImprovedWikiImprovment, CC0'),
    pergunta(K, N, [('QUAL RIFF DO ZAKK', OSSO), ('VOCÊ TENTOU TIRAR', OSSO), ('PRIMEIRO?', SANGUE)],
             lambda im, d: alvo(im, W // 2, 430, 220)),
]
gerar(os.path.join(RAIZ, 'img/posts/janeiro/zakk'), '/tmp/zakk-cards', cards)
folha(os.path.join(RAIZ, 'img/posts/janeiro/zakk'), '/tmp/cc/carrossel-zakk.jpg', 5)
print('ok')
