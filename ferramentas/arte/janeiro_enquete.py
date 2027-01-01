"""Enquete da matilha (redes:enquete-matilha, sim do Diretor 20/12/2026): carrossel de perguntas no feed, 04/01/2027.

Marcão, 29/12/2026. python3 ferramentas/arte/janeiro_enquete.py
"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

OUT = os.path.join(RAIZ, 'img/posts/janeiro/enquete'); TMP = '/tmp/enquete-cards'
K = 'O LOBO QUER SABER'; N = 4
os.makedirs(TMP, exist_ok=True)

# 1. capa
im = base(); cabecalho(im, K, OSSO); lua(im, W // 2, 400, 170)
d = ImageDraw.Draw(im)
y = titulo(d, [('O QUE FARIA VOCÊ', OSSO), ('VOLTAR AQUI', OSSO), ('EM 2027?', SANGUE)], 680, 100)
s = 'três perguntas · ARRASTA →'; fm = fonte('mono', 30)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 50), s, font=fm, fill=SEPIA)
rodape(im); salvar(im, TMP, '01.jpg')

# 2. o que abre
im, d, y = card_texto(K, 'PERGUNTA 1', [('O QUE TE FAZ', OSSO), ('ABRIR UM POST', OSSO), ('DO AWHUUU!?', SANGUE)], f'2/{N}', tam=100)
lista(d, ['A · a história por trás de um disco ou de um show',
          'B · o achado do dia, disco ou camiseta com link',
          'C · a cena daqui: banda, casa, loja, agenda',
          'D · as criaturas da casa'], y + 56, fonte('mono', 32), gap=22)
salvar(im, TMP, '02.jpg')

# 3. o que falta
im, d, y = card_texto(K, 'PERGUNTA 2', [('QUE BANDA, DISCO', OSSO), ('OU HISTÓRIA', OSSO), ('FALTA AQUI?', SANGUE)], f'3/{N}', tam=100)
bloco(d, 'Pode ser a banda do seu bairro. Pode ser o disco que ninguém lembra. Escreve o nome nos comentários.', fonte('mono', 32), M, y + 56, MAXW, OSSO, 1.25)
salvar(im, TMP, '03.jpg')

# 4. onde
im, d, y = card_texto(K, 'PERGUNTA 3', [('ONDE VOCÊ', OSSO), ('LÊ A GENTE?', SANGUE)], f'4/{N}', tam=120)
lista(d, ['1 · no Instagram', '2 · no Facebook', '3 · no TikTok', '4 · no site ou na newsletter'], y + 56, fonte('mono', 32), gap=22)
d.text((M, 1130), 'Responde nos comentários: A, B, C ou D, o nome e o número.', font=fonte('mono', 24), fill=SEPIA)
salvar(im, TMP, '04.jpg')

os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/enquete-folha.jpg', 4)
print('ok')
