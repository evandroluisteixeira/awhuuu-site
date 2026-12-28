"""Base dos carrosséis da Pedrada do Dia. O card 2 é sempre a capa original do disco.
Uso: montar(pasta, numero, titulo_capa, sub_capa, cards, pergunta, disco=(arquivo em src/img/discos, texto, fonte))
Sem `disco`, o script para: Pedrada sem capa não sai (28/12/2026)."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *


def montar(pasta, numero, titulo_capa, sub_capa, cards, pergunta, tam_capa=132, disco=None):
    assert disco, 'Pedrada sem a capa do disco: passe disco=(arquivo, texto, fonte)'
    OUT = os.path.join(RAIZ, 'img/posts', pasta)
    TMP = '/tmp/' + pasta
    K = f'PEDRADA DO DIA #{numero}'
    N = len(cards) + 3
    shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP, exist_ok=True)

    def fundo_num(im, txt):
        d = ImageDraw.Draw(im)
        d.text((W - 40, 1180), txt, font=fonte('anton', 620), fill=(24, 22, 20), anchor='rs')
        vinil(im, W + 10, 1060, 250)

    im = card_capa('src/img/capas/pedrada-do-dia.webp', K, [(l, OSSO) for l in titulo_capa], sub_capa, tam=tam_capa, foco_y=0.35)
    salvar(im, TMP, '01.jpg')
    salvar(card_disco(K, N, 2, *disco), TMP, '02.jpg')
    for i, (kicker, linhas, corpo, fonte_txt, num, tam) in enumerate(cards, start=3):
        im = base(); fundo_num(im, num); cabecalho(im, K)
        d = ImageDraw.Draw(im)
        d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
        y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False)
        bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
        if fonte_txt:
            d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
        rodape(im, f'{i}/{N}')
        salvar(im, TMP, f'{i:02d}.jpg')
    im = base(); vinil(im, W // 2, 430, 250); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    s = 'NOTA'; f = fonte('anton', 64)
    d.text(((W - d.textlength(s, font=f)) / 2, 720), s, font=f, fill=SANGUE)
    for i in range(5):
        emblema(im, x=W // 2 - 5 * 98 // 2 + i * 98 + 6, y=810, tam=86)
    y = titulo(d, [(l, OSSO) for l in pergunta], 950, 86)
    s = 'A história completa: link na bio'; fm = fonte('mono', 26)
    d.text(((W - d.textlength(s, font=fm)) / 2, y + 30), s, font=fm, fill=SEPIA)
    rodape(im, f'{N}/{N}')
    salvar(im, TMP, f'{N:02d}.jpg')

    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
    for n in sorted(os.listdir(TMP)):
        if n.endswith('.jpg'):
            shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
            shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
    folha(OUT, f'/tmp/{pasta}-folha.jpg', 4)
    print('ok', OUT)
