"""Chico Science, 30 anos (Rota 666 #8, 2/2/2027): capa tipográfica + carrossel img/posts/fevereiro/chico."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from janeiro_doors_steele import *

LAMA = (58, 44, 30)


def antena(img, cx, base_y, escala=1.0, largura_lama=None, x0=None, x1=None):
    """Antena parabólica fincada numa faixa de lama."""
    d = ImageDraw.Draw(img)
    s = escala
    x0 = x0 if x0 is not None else cx - int(320 * s)
    x1 = x1 if x1 is not None else cx + int(320 * s)
    # lama ondulada
    pts = [(x0, base_y)]
    for x in range(x0, x1 + 1, 8):
        pts.append((x, base_y + 10 * s * math.sin((x - x0) / (38 * s))))
    pts += [(x1, base_y + 120 * s), (x0, base_y + 120 * s)]
    d.polygon(pts, fill=LAMA)
    # mastro até o centro do prato
    r = 170 * s
    C = (cx - 40 * s, base_y - 300 * s)
    d.line((cx, base_y + 10 * s, C[0], C[1]), fill=OSSO, width=max(4, int(12 * s)))
    # prato: meia-lua com a boca virada para cima e para a esquerda
    d.chord((C[0] - r, C[1] - r, C[0] + r, C[1] + r), 20, 200, fill=OSSO)
    # braço e receptor
    ang = math.radians(250)
    fx, fy = C[0] + 0.75 * r * math.cos(ang), C[1] + 0.75 * r * math.sin(ang)
    d.line((C[0], C[1], fx, fy), fill=OSSO, width=max(3, int(7 * s)))
    d.ellipse((fx - 16 * s, fy - 16 * s, fx + 16 * s, fy + 16 * s), fill=SANGUE)


# --- capa do site (1200x660) ---
cw, ch = 1200, 660
cv = Image.new('RGBA', (cw, ch), (10, 9, 9, 255))
antena(cv, 960, 520, escala=0.95, x0=740, x1=1200)
cv = cv.convert('RGB')
d = ImageDraw.Draw(cv)
f = fonte('anton', 170)
d.text((70, 280), 'CHICO', font=f, fill=OSSO, anchor='ls')
d.text((70, 460), 'SCIENCE', font=f, fill=OSSO, anchor='ls')
d.text((74, 545), '1966 – 1997  ·  30 ANOS', font=fonte('ops', 44), fill=SANGUE, anchor='ls')
d.text((74, 600), 'a antena que ficou fincada na lama', font=fonte('mono', 28), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/chico-science-30-anos.webp'), 'WEBP', quality=88)

K = 'ROTA 666 #8'; N = 10


def capa_card():
    im = base(); cabecalho(im, K, OSSO)
    antena(im, W // 2 + 40, 700, escala=1.0, x0=0, x1=W)
    d = ImageDraw.Draw(im)
    titulo(d, [('CHICO SCIENCE', OSSO)], 880, 140)
    t = '30 ANOS SEM O MANGUEBOY'; fm = fonte('ops', 40)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1070), t, font=fm, fill=SANGUE)
    t = 'da lama ao mundo · arrasta →'; fm = fonte('mono', 28)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1180), t, font=fm, fill=SEPIA)
    return im


cards = [
    capa_card(),
    texto(K, N, 'OLINDA', ['O MENINO', 'DO MANGUE'],
          'Francisco de Assis França nasce em 1966 e cresce no bairro de Rio Doce. Quando menino, vende os caranguejos que ele mesmo pega no mangue.',
          'Fonte: Wikipédia (EN)', 2, '66'),
    texto(K, N, '1991', ['GUITARRA', 'E TAMBOR'],
          'O Loustal, a banda de rock de Chico, se junta ao bloco de samba-reggae Lamento Negro. Daí nasce Chico Science & Nação Zumbi.',
          'Fonte: cadastro da banda no Awhuuu!', 3, '91'),
    texto(K, N, 'O MANIFESTO', ['UMA ANTENA', 'NA LAMA'],
          'O texto Caranguejos com Cérebro, de Fred Zero Quatro, dá nome à cena. O símbolo: uma antena parabólica fincada no mangue.',
          'Fonte: Folha de Pernambuco', 4, ''),
    texto(K, N, 'JOSUÉ DE CASTRO', ['HOMENS E', 'CARANGUEJOS'],
          'O caranguejo vem do livro do médico e geógrafo recifense sobre a fome. O mangue pegou a imagem da miséria e deu a ela antena e guitarra.',
          'Fonte: Revista Caboré (UFRPE)', 5, ''),
    texto(K, N, 'ABRIL DE 1994', ['DA LAMA', 'AO CAOS'],
          'O disco de estreia demora a pegar. Uma novela ajuda: "Rios, Pontes & Overdrives" entra na trilha de Tropicaliente. Em 1995, vira disco de ouro.',
          'Fontes: Last.fm · Diário do Nordeste', 6, '94'),
    card_disco(K, N, 7, 'da-lama-ao-caos.webp', 'O caranguejo do manifesto virou capa: colorido, recortado, saindo do preto. É o bicho do mangue com cara de máquina.', None),
    texto(K, N, 'JULHO DE 1995', ['FROM MUD', 'TO CHAOS'],
          'A turnê, montada na raça, leva a banda ao Central Park, em Nova York, ao lado de Gilberto Gil, e aos festivais da Europa.',
          'Fonte: Folha de Pernambuco', 8, '95'),
    texto(K, N, '2 DE FEVEREIRO DE 1997', ['A NAÇÃO', 'CONTINUA'],
          'Chico morre aos 30 anos, dias antes do Carnaval. Jorge Du Peixe assume o microfone, e em 2026 a Nação lança o primeiro disco de inéditas em 12 anos.',
          'Fontes: Folha de Pernambuco · cadastro da banda', 9, '30'),
    pergunta(K, N, [('QUAL FOI A PRIMEIRA', OSSO), ('MÚSICA DO MANGUE', OSSO), ('QUE VOCÊ OUVIU?', SANGUE)],
             lambda im, d: antena(im, W // 2 + 40, 620, escala=0.8, x0=240, x1=840)),
]
gerar(os.path.join(RAIZ, 'img/posts/fevereiro/chico'), '/tmp/chico-cards', cards)
folha(os.path.join(RAIZ, 'img/posts/fevereiro/chico'), '/tmp/cc/carrossel-chico.jpg', 5)
print('ok')
