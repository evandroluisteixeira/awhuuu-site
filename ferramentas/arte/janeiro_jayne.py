"""Jayne County (As Imortais #2, 29/1/2027, Dia da Visibilidade Trans): capa tipográfica + carrossel img/posts/janeiro/jayne."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from janeiro_doors_steele import *

AZUL, ROSA, BRANCO = (91, 206, 250), (245, 169, 184), (240, 236, 228)
FAIXAS = [AZUL, ROSA, BRANCO, ROSA, AZUL]


def bandeira(img, x0, y0, x1, y1):
    d = ImageDraw.Draw(img)
    h = (y1 - y0) / 5
    for i, c in enumerate(FAIXAS):
        d.rectangle((x0, y0 + i * h, x1, y0 + (i + 1) * h), fill=c)


# --- capa do site (1200x660) ---
cw, ch = 1200, 660
cv = Image.new('RGB', (cw, ch), (10, 9, 9))
bandeira(cv, 820, 0, 1200, ch)
g = Image.new('L', (cw, ch), 0)
ImageDraw.Draw(g).rectangle((0, 0, 860, ch), fill=255)
cv = Image.composite(Image.new('RGB', (cw, ch), (10, 9, 9)), cv, g.filter(ImageFilter.GaussianBlur(40)))
d = ImageDraw.Draw(cv)
f = fonte('anton', 180)
d.text((70, 290), 'JAYNE', font=f, fill=OSSO, anchor='ls')
d.text((70, 480), 'COUNTY', font=f, fill=OSSO, anchor='ls')
d.text((74, 560), '29 DE JANEIRO', font=fonte('ops', 44), fill=SANGUE, anchor='ls')
d.text((74, 610), 'Dia da Visibilidade Trans', font=fonte('mono', 30), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/jayne-county.webp'), 'WEBP', quality=88)

K = 'AS IMORTAIS #2'; N = 9


def capa_card():
    im = base(); cabecalho(im, K, OSSO)
    bandeira(im, 0, 200, W, 640)
    d = ImageDraw.Draw(im)
    titulo(d, [('JAYNE', OSSO), ('COUNTY', OSSO)], 720, 150)
    t = '29 DE JANEIRO · VISIBILIDADE TRANS'; fm = fonte('ops', 38)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1070), t, font=fm, fill=SANGUE)
    t = 'a primeira a dizer, no rock, quem era · arrasta →'; fm = fonte('mono', 26)
    d.text(((W - d.textlength(t, font=fm)) / 2, 1180), t, font=fm, fill=SEPIA)
    return im


cards = [
    capa_card(),
    texto(K, N, '13 DE JULHO DE 1947', ['DA GEÓRGIA', 'A NOVA YORK'],
          'Nasce em Dallas, uma cidade pequena da Geórgia. Em 1968 sai de casa, passa por Atlanta e logo chega a Nova York.',
          'Fonte: Wikipédia (EN)', 2, '47'),
    texto(K, N, '1969', ['STONEWALL'],
          'Frequentadora do Stonewall Inn, ela está na revolta que virou o marco do movimento LGBT moderno. No mesmo ano, estreia no teatro, no La MaMa.',
          'Fonte: Wikipédia (EN)', 3, '69'),
    texto(K, N, 'WARHOL', ['ATRIZ DE', 'PORK'],
          'Andy Warhol a vê em cena e a escala para Pork. A peça vai parar em Londres com o elenco de Nova York.',
          'Fonte: Wikipédia (EN)', 4, ''),
    texto(K, N, '1974', ["MAX'S E", 'CBGB'],
          "DJ do Max's Kansas City, ela monta uma banda e toca nos dois palcos que dividiam o punk de Nova York ao meio.",
          'Fontes: Wikipédia (EN) · Rolling Stone', 5, '74'),
    texto(K, N, '1977', ['LONDRES E OS', 'ELECTRIC CHAIRS'],
          'Muda para Londres quando o punk inglês está nascendo. Nenhum dos álbuns da banda saiu nos Estados Unidos, o país dela.',
          'Fonte: Wikipédia (EN)', 6, '77'),
    texto(K, N, '1979', ['O NOME', 'CERTO'],
          'Em Berlim, passa a se chamar Jayne County e se apresenta em público como mulher: a primeira cantora de rock abertamente trans.',
          'Fonte: Wikipédia (EN)', 7, '79'),
    texto(K, N, '29 DE JANEIRO DE 2004', ['O DIA', 'BRASILEIRO'],
          'Vinte e sete travestis e transexuais entram no Congresso para lançar a campanha Travesti e Respeito. A data vira o Dia da Visibilidade Trans.',
          'Fontes: SciELO · Fundo Brasil', 8, '04'),
    pergunta(K, N, [('QUEM FOI A PRIMEIRA', OSSO), ('PESSOA TRANS QUE VOCÊ', OSSO), ('VIU NUM PALCO?', SANGUE)],
             lambda im, d: bandeira(im, 300, 240, 780, 620)),
]
gerar(os.path.join(RAIZ, 'img/posts/janeiro/jayne'), '/tmp/jayne-cards', cards)
folha(os.path.join(RAIZ, 'img/posts/janeiro/jayne'), '/tmp/cc/carrossel-jayne.jpg', 5)
print('ok')
