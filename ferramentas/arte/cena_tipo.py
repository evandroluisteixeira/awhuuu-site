"""Base dos carrosséis da Cena da Semana e dos guias: capa do site (1200x660), cards e versão TikTok.
montar(slug, kicker, capa=(linhas[(texto, tamanho)], rodapé), desenho(im, d, x0, y0, x1, y1), abre=(linhas, sub, arraste), cards, pergunta)
cards: (kicker, [linhas do título], corpo, fonte, número de fundo, tamanho do título). Título e corpo encolhem até caber.
Foto (Diretor, 02/01/2027: a Cena precisa mostrar a banda ou o lugar): um sétimo item no card, ou foto_abre na capa,
com (arquivo no site, legenda com crédito, centro_x 0..1, centro_y 0..1). Toda Cena leva pelo menos duas."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

def tam_que_cabe(d, linhas, nome, tam, larg):
    while tam > 14 and max(d.textlength(l, font=fonte(nome, tam)) for l in linhas) > larg: tam -= 1
    return tam

def no_centro(d, txt, f, y, cor):
    d.text(((W - d.textlength(txt, font=f)) / 2, y), txt, font=f, fill=cor)

def foto_no_topo(im, foto, alt):
    """Foto de ponta a ponta no alto do card, que escurece até sumir no fundo. Legenda e crédito embaixo dela."""
    arq, legenda, cx, cy = foto
    f = Image.open(os.path.join(RAIZ, arq)).convert('RGB')
    e = max(W / f.width, alt / f.height); f = f.resize((round(f.width * e), round(f.height * e)), Image.LANCZOS)
    x, y = int((f.width - W) * cx), int((f.height - alt) * cy); f = f.crop((x, y, x + W, y + alt))
    m = Image.new('L', (1, alt))
    for j in range(alt):
        topo = 0.28 + 0.72 * min(1, max(0, j - 60) / 170)                      # sombra para o cabeçalho
        pe = 1 - max(0, (j - alt * 0.72) / (alt * 0.28)) ** 1.4   # some no fundo
        m.putpixel((0, j), int(255 * 0.94 * topo * pe))
    im.paste(f, (0, 0), m.resize((W, alt)))
    d = ImageDraw.Draw(im)
    for j, l in enumerate(quebra(d, legenda, fonte('mono', 20), MAXW)):
        d.text((M, alt + 2 + j * 27), l, font=fonte('mono', 20), fill=CINZA)

def montar(slug, kicker, capa, desenho, abre, cards, pergunta, foto_abre=None):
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
    im = base()
    if foto_abre: foto_no_topo(im, foto_abre, 690)
    cabecalho(im, kicker, OSSO); d = ImageDraw.Draw(im)
    if not foto_abre: desenho(im, d, 270, 190, 810, 690)
    linhas, sub, arraste = abre
    y = titulo(d, [(l, OSSO) for l in linhas], 800 if foto_abre else 730, tam_que_cabe(d, linhas, 'anton', 210 if len(linhas) < 2 else 150, MAXW))
    no_centro(d, sub, fonte('ops', tam_que_cabe(d, [sub], 'ops', 44, MAXW)), min(y + 26, 1092), SANGUE)
    no_centro(d, arraste, fonte('mono', 27), 1160, SEPIA)
    salvar(im, TMP, '01.jpg')
    for i, (k, linhas, corpo, fnt, n, tam, *foto) in enumerate(cards, start=2):
        im = base(); d = ImageDraw.Draw(im)
        if foto: foto_no_topo(im, foto[0], 560)
        else: d.text((W - 40, 1180), n, font=fonte('anton', 560 if len(n) < 4 else 400), fill=(24, 22, 20), anchor='rs')
        cabecalho(im, kicker, OSSO if foto else SEPIA); ky = 640 if foto else 226
        if foto: tam = min(tam, 96)
        d.text((M, ky), k, font=fonte('ops', 46), fill=SANGUE)
        y = titulo(d, [(l, OSSO) for l in linhas], ky + (72 if foto else 86), tam_que_cabe(d, linhas, 'anton', tam, MAXW), centro=False)
        bloco(d, corpo, fonte('mono', 31 if foto else 37), M, y + (24 if foto else 38), MAXW - 20, OSSO, 1.2)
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
