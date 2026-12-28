"""Rumours, 50 anos (As Imortais #3, 4/2/2027): capa tipográfica + carrossel img/posts/fevereiro/rumours.
Sem rostos reais: só tipografia, lua crescente (Stevie) e pássaro (Christine, Songbird)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from janeiro_doors_steele import *


def crescente(img, cx, cy, r, cor=OSSO, fundo=(10, 9, 9)):
    d = ImageDraw.Draw(img)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=cor)
    d.ellipse((cx - r + r * 0.42, cy - r - r * 0.12, cx + r + r * 0.42, cy + r - r * 0.12), fill=fundo)


def passaro(img, cx, cy, s, cor=SANGUE):
    """Pássaro estilizado em silhueta, voando para a direita."""
    d = ImageDraw.Draw(img)
    P = lambda pts: [(cx + x * s, cy + y * s) for x, y in pts]
    d.ellipse((cx - 34 * s, cy - 14 * s, cx + 30 * s, cy + 16 * s), fill=cor)               # corpo
    d.ellipse((cx + 18 * s, cy - 22 * s, cx + 42 * s, cy + 2 * s), fill=cor)                # cabeça
    d.polygon(P([(40, -12), (58, -8), (40, -4)]), fill=cor)                                 # bico
    d.polygon(P([(-6, -6), (-40, -62), (-2, -42), (14, -8)]), fill=cor)                     # asa
    d.polygon(P([(-30, 0), (-66, -14), (-60, 10), (-30, 8)]), fill=cor)                     # cauda


# --- capa do site (1200x660) ---
cw, ch = 1200, 660
FD = (10, 9, 9)
cv = Image.new('RGB', (cw, ch), FD)
crescente(cv, 1010, 250, 140, fundo=FD)
passaro(cv, 1020, 500, 1.5)
d = ImageDraw.Draw(cv)
d.text((70, 330), 'RUMOURS', font=fonte('anton', 170), fill=OSSO, anchor='ls')
d.text((74, 430), '50 ANOS · 4 DE FEVEREIRO DE 1977', font=fonte('ops', 40), fill=SANGUE, anchor='ls')
d.text((74, 490), 'Christine McVie e Stevie Nicks', font=fonte('mono', 30), fill=SEPIA, anchor='ls')
d.text((74, 532), 'escrevem o fim do amor', font=fonte('mono', 30), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/rumours-50-anos.webp'), 'WEBP', quality=88)

K = 'AS IMORTAIS #3'; N = 10


def capa_card():
    im = base(); cabecalho(im, K, OSSO)
    fd = im.getpixel((W // 2, 420))
    crescente(im, W // 2 - 120, 420, 170, fundo=fd)
    passaro(im, W // 2 + 170, 470, 1.7)
    d = ImageDraw.Draw(im)
    titulo(d, [('RUMOURS', OSSO)], 880, 170)
    t = '50 ANOS · 4/2/1977'; fm = fonte('ops', 42)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1070), t, font=fm, fill=SANGUE)
    t = 'as duas mulheres do disco · arrasta →'; fm = fonte('mono', 28)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1180), t, font=fm, fill=SEPIA)
    return im


cards = [
    capa_card(),
    card_disco(K, N, 2, 'rumours.webp', 'Mick Fleetwood com o pé no banquinho e Stevie Nicks enrolada no pano preto. Dos cinco que se desentendiam no estúdio, só dois estão na capa.', None, 600),
    texto(K, N, 'SAUSALITO, 1976', ['UMA BANDA', 'SE DESFAZENDO'],
          'Christine e John McVie, casados, se separam. Stevie Nicks e Lindsey Buckingham também. Mick Fleetwood se divorcia. E os cinco entram juntos no estúdio.',
          'Fonte: Wikipédia (EN)', 3, '76'),
    texto(K, N, 'SETE DE ONZE', ['O DISCO', 'DELAS'],
          'Christine McVie assina sozinha quatro faixas; Stevie Nicks, três. The Chain é dos cinco.',
          'Fontes: Wikipédia (EN) · Far Out', 4, '7'),
    texto(K, N, 'STEVIE NICKS', ['A CAMA DE', 'VELUDO'],
          'Num dia de folga, ela entra no estúdio de Sly Stone, senta numa cama de veludo preto e escreve Dreams em uns dez minutos.',
          'Fontes: Rolling Stone · Ultimate Classic Rock', 5, ''),
    texto(K, N, 'JUNHO DE 1977', ['O ÚNICO', 'Nº 1'],
          'A banda achou Dreams monótona. Stevie insistiu. Virou o único 1º lugar do Fleetwood Mac na parada de singles dos EUA.',
          'Fontes: American Songwriter · Wikipédia (EN)', 6, '1'),
    texto(K, N, 'CHRISTINE McVIE', ['A CANÇÃO', 'DO CACHORRO'],
          'Ela escreveu You Make Loving Fun sobre o caso com o diretor de luz da banda. Ao marido, disse que era sobre o cachorro dela.',
          'Fonte: Wikipédia (EN)', 7, ''),
    texto(K, N, '3 DE MARÇO DE 1976', ['SONGBIRD'],
          'Um auditório vazio em Berkeley, um piano de cauda, rosas iluminadas por três holofotes. Christine grava sozinha.',
          'Fontes: Wikipédia (EN) · Louder', 8, ''),
    texto(K, N, 'O LADO B', ['SILVER', 'SPRINGS'],
          'A canção de Stevie sobre o fim com Lindsey foi cortada do disco e foi parar no verso de Go Your Own Way, a canção de Lindsey sobre o fim com Stevie.',
          'Fonte: Wikipédia (EN)', 9, ''),
    pergunta(K, N, [('A DA CHRISTINE', OSSO), ('OU A DA', OSSO), ('STEVIE?', SANGUE)],
             lambda im, d: (crescente(im, W // 2 - 70, 470, 110, fundo=im.getpixel((W // 2, 470))), passaro(im, W // 2 + 120, 500, 1.1))),
]
gerar(os.path.join(RAIZ, 'img/posts/fevereiro/rumours'), '/tmp/rumours-cards', cards)
folha(os.path.join(RAIZ, 'img/posts/fevereiro/rumours'), '/tmp/cc/rumours-carrossel.jpg', 5)
print('ok')
