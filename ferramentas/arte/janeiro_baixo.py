"""Garagem #3 (09/01/2027): Baixo para começar. Capa tipográfica e carrossel (Ademir, 29/12/2026).

Sem foto de produto (as fotos das lojas ficam no cartão da matéria): o desenho são quatro cordas.
python3 ferramentas/arte/janeiro_baixo.py
"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

OUT = os.path.join(RAIZ, 'img/posts/janeiro/baixo'); TMP = '/tmp/baixo-cards'
K = 'GARAGEM #3'; N = 7
os.makedirs(TMP, exist_ok=True)


def cordas(d, x0, x1, y0, passo=34, cor=(150, 138, 118), grossa=7):
    """Quatro cordas horizontais, da mais grossa (embaixo, Mi) à mais fina."""
    for i in range(4):
        y = y0 + i * passo
        d.line((x0, y, x1, y), fill=cor, width=max(2, grossa - i * 2 + 1))


# capa do site, 1200x660
cv = Image.new('RGBA', (1200, 660), (10, 9, 9, 255))
lua(cv, 960, 150, 92)
d = ImageDraw.Draw(cv)
d.text((56, 92), 'GARAGEM #3', font=fonte('ops', 34), fill=SANGUE)
f = fonte('anton', 250)
d.text((50, 430), 'BAIXO', font=f, fill=OSSO, anchor='ls')
cordas(d, 0, 1200, 300, passo=40, cor=(205, 175, 125), grossa=8)
d.text((58, 520), 'PARA COMEÇAR', font=fonte('anton', 70), fill=SANGUE, anchor='ls')
d.text((58, 580), 'dois baixos, um cubo e o que ninguém conta', font=fonte('mono', 28), fill=SEPIA, anchor='ls')
os.makedirs(os.path.join(RAIZ, 'src/img/capas'), exist_ok=True)
cv.convert('RGB').save(os.path.join(RAIZ, 'src/img/capas/baixo-para-comecar.webp'), 'WEBP', quality=88)

# 1. capa do carrossel
im = base(); cabecalho(im, K, OSSO); lua(im, 820, 330, 120)
d = ImageDraw.Draw(im)
d.text((M - 6, 800), 'BAIXO', font=fonte('anton', 330), fill=OSSO, anchor='ls')
cordas(d, 0, W, 610, passo=50, cor=(205, 175, 125), grossa=9)
titulo(d, [('PARA COMEÇAR', SANGUE)], 860, 112, centro=False)
d.text((M, 1060), 'o instrumento que ninguém pede', font=fonte('mono', 30), fill=SEPIA)
d.text((M, 1102), 'e toda banda procura · ARRASTA →', font=fonte('mono', 30), fill=SEPIA)
rodape(im); salvar(im, TMP, '01.jpg')

# 2. as três regras
im, d, y = card_texto(K, 'ANTES DE TUDO', [('QUATRO CORDAS,', OSSO), ('E NÃO SE FALA', OSSO), ('MAIS NISSO', SANGUE)], f'2/{N}', tam=100)
lista(d, ['Quatro cordas. A quinta atrapalha quando a mão ainda procura as outras.',
          'Escala de 34 polegadas, a régua que a Fender fixou no Precision. Mão pequena ou criança: escala curta, de 30.',
          'Corpo fino e correia larga: baixo pesa no ombro.'], y + 50, fonte('mono', 30))
salvar(im, TMP, '02.jpg')

# 3. os dois baixos
im, d, y = card_texto(K, 'OS DOIS BAIXOS', [('UM BOTÃO A MENOS,', OSSO), ('UM MISTÉRIO A MENOS', SANGUE)], f'3/{N}', tam=92)
fn, ft = fonte('anton', 60), fonte('mono', 28)
y += 60
d.text((M, y + 50), 'SQUIER DEBUT PRECISION', font=fn, fill=OSSO, anchor='ls')
y = bloco(d, 'Um captador, volume e tom. O grave com soco de metade dos discos de rock. Resolve rock, punk e metal por anos.', ft, M, y + 72, MAXW, SEPIA, 1.22)
d.text((M, y + 80), 'YAMAHA TRBX174', font=fn, fill=OSSO, anchor='ls')
bloco(d, 'Dois captadores e 24 trastes: do punk ao funk sem trocar de instrumento. Para quem ainda não sabe que som quer.', ft, M, y + 102, MAXW, SEPIA, 1.22)
salvar(im, TMP, '03.jpg')

# 4. o cubo
im, d, y = card_texto(K, 'O CUBO', [('NUNCA NO CUBO', OSSO), ('DE GUITARRA', SANGUE)], f'4/{N}', tam=120)
y = bloco(d, 'Em volume alto, o grave empurra o cone além do que ele aguenta, e um dia ele rasga. Baixo pede cubo de baixo.', fonte('mono', 31), M, y + 50, MAXW, OSSO, 1.25)
bloco(d, 'Um de 18 watts dá para o quarto. Com baterista, some na primeira virada: aí é o estúdio. E leia a voltagem do anúncio antes de comprar.', fonte('mono', 31), M, y + 40, MAXW, SEPIA, 1.25)
salvar(im, TMP, '04.jpg')

# 5. usado
im, d, y = card_texto(K, 'E USADO, VALE?', [('VALE. LEVE CINCO', OSSO), ('PERGUNTAS', SANGUE)], f'5/{N}', tam=104)
lista(d, ['O braço está reto? Curva leve se regula; torção, não.',
          'Todas as casas falam, nas quatro cordas?',
          'Os botões chiam? Sujeira é barato. Som que some é fio solto.',
          'A tarraxa segura a afinação por cinco minutos?',
          'Por que está vendendo?'], y + 44, fonte('mono', 29))
salvar(im, TMP, '05.jpg')

# 6. o primeiro mês
im, d, y = card_texto(K, 'O PRIMEIRO MÊS', [('UMA NOTA', OSSO), ('POR TEMPO', SANGUE)], f'6/{N}', tam=120)
lista(d, ['Semana 1: uma nota por tempo, em cima de música lenta.',
          'Semana 2: duas notas por acorde.',
          'Semana 3: uma linha que se canta. Seven Nation Army nem é baixo: é guitarra num pedal, uma oitava abaixo.',
          'Semana 4: toque com outra pessoa. É para isso que o baixo existe.'], y + 44, fonte('mono', 29))
salvar(im, TMP, '06.jpg')

# 7. pergunta
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
cordas(d, 0, W, 380, passo=56, cor=(120, 108, 92), grossa=10)
y = titulo(d, [('QUAL LINHA DE BAIXO', OSSO), ('VOCÊ CANTA SEM', OSSO), ('PERCEBER?', SANGUE)], 660, 92)
s = 'O guia completo, com as lojas: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 50), s, font=fm, fill=SEPIA)
rodape(im, f'7/{N}'); salvar(im, TMP, '07.jpg')

os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/baixo-folha.jpg', 4)
print('ok')
