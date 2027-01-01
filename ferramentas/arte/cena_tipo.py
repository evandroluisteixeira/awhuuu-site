"""Base dos carrosséis da Cena da Semana e dos guias: capa do site (1200x660), cards e versão TikTok.
montar(slug, kicker, capa=(linhas[(texto, tamanho)], rodapé), desenho(im, d, x0, y0, x1, y1), abre=(linhas, sub, arraste), cards, pergunta)
cards: (kicker, [linhas do título], corpo, fonte, número de fundo, tamanho do título). Título e corpo encolhem até caber."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

def tam_que_cabe(d, linhas, nome, tam, larg):
    while tam > 14 and max(d.textlength(l, font=fonte(nome, tam)) for l in linhas) > larg: tam -= 1
    return tam

def no_centro(d, txt, f, y, cor):
    d.text(((W - d.textlength(txt, font=f)) / 2, y), txt, font=f, fill=cor)

def montar(slug, kicker, capa, desenho, abre, cards, pergunta):
    cw, ch = 1200, 660
    cv = Image.new('RGB', (cw, ch), (10, 9, 9)); d = ImageDraw.Draw(cv)
    for i in range(0, ch, 6): d.line([(0, i), (cw, i + 3)], fill=(16, 14, 13), width=1)
    linhas, pe = capa
    linhas = [(x, tam_que_cabe(d, [x], 'anton', t, 590)) for x, t in linhas]
    y = 50 + max(0, (480 - sum(int(t * 1.08) for _, t in linhas)) // 2)
    for txt, t in linhas:
        y += int(t * 1.08); d.text((60, y), txt, font=fonte('anton', t), fill=OSSO, anchor='ls')
    d.text((62, 604), pe, font=fonte('ops', tam_que_cabe(d, [pe], 'ops', 36, 620)), fill=SANGUE, anchor='ls')
    desenho(cv, d, 720, 70, 1140, 590)
    cv.save(os.path.join(RAIZ, f'src/img/capas/{slug}.webp'), 'WEBP', quality=88)
    OUT = os.path.join(RAIZ, 'img/posts/janeiro', slug); TMP = '/tmp/cards-' + slug
    N = len(cards) + 2
    shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP)
    im = base(); cabecalho(im, kicker, OSSO); d = ImageDraw.Draw(im)
    desenho(im, d, 270, 190, 810, 690)
    linhas, sub, arraste = abre
    y = titulo(d, [(l, OSSO) for l in linhas], 730, tam_que_cabe(d, linhas, 'anton', 210 if len(linhas) < 2 else 150, MAXW))
    no_centro(d, sub, fonte('ops', tam_que_cabe(d, [sub], 'ops', 44, MAXW)), min(y + 26, 1085), SANGUE)
    no_centro(d, arraste, fonte('mono', 27), 1160, SEPIA)
    salvar(im, TMP, '01.jpg')
    for i, (k, linhas, corpo, fnt, n, tam) in enumerate(cards, start=2):
        im = base(); d = ImageDraw.Draw(im)
        d.text((W - 40, 1180), n, font=fonte('anton', 560 if len(n) < 4 else 400), fill=(24, 22, 20), anchor='rs')
        cabecalho(im, kicker)
        d.text((M, 226), k, font=fonte('ops', 46), fill=SANGUE)
        y = titulo(d, [(l, OSSO) for l in linhas], 312, tam_que_cabe(d, linhas, 'anton', tam, MAXW), centro=False)
        bloco(d, corpo, fonte('mono', 37), M, y + 38, MAXW - 20, OSSO, 1.25)
        d.text((M, 1168), fnt, font=fonte('mono', tam_que_cabe(d, [fnt], 'mono', 20, MAXW)), fill=CINZA)
        rodape(im, f'{i}/{N}'); salvar(im, TMP, f'{i:02d}.jpg')
    im = base(); cabecalho(im, kicker); d = ImageDraw.Draw(im)
    lua(im, W // 2, 430, 210)
    y = titulo(d, [(l, OSSO if j < len(pergunta) - 1 else SANGUE) for j, l in enumerate(pergunta)], 720, tam_que_cabe(d, pergunta, 'anton', 92, MAXW))
    no_centro(d, 'A história completa: link na bio', fonte('mono', 26), y + 40, SEPIA)
    rodape(im, f'{N}/{N}'); salvar(im, TMP, f'{N:02d}.jpg')
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(os.path.join(OUT, 'tiktok'))
    for n in sorted(os.listdir(TMP)):
        if n.endswith('.jpg'):
            shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n)); shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
    folha(OUT, f'/tmp/{slug}-folha.jpg', 4); print('ok', slug)
