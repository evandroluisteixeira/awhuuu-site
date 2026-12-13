"""Vídeos de presente do Natal (13/12, pedido do Evandro).

Lê src/_data/videos_presentes.json, baixa as fotos de cada ficha, junta numa colagem
(2 ou 3 produtos) e usa a mesma fábrica dos achados (ferramentas/video/produto.py).
Grava img/posts/presentes/<id>.mp4, <id>-capa.jpg e a colagem em img/posts/presentes/fotos/<id>.jpg.

Uso: python3 ferramentas/video/presentes.py [id ...]
Roda no GitHub Actions (workflow Vídeos de presente), que consegue baixar as fotos das lojas.
"""
import io
import json
import os
import sys
import urllib.request

from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
sys.path.insert(0, AQUI)
import produto  # noqa: E402

SAIDA = os.path.join(RAIZ, 'img', 'posts', 'presentes')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      'Accept': 'image/avif,image/webp,image/*,*/*'}


def baixar(ref):
    if not ref.startswith('http'):
        return Image.open(os.path.join(RAIZ, ref)).convert('RGBA')
    dados = urllib.request.urlopen(urllib.request.Request(ref, headers=UA), timeout=40).read()
    return Image.open(io.BytesIO(dados)).convert('RGBA')


def caber(im, w, h):
    branco = Image.new('RGBA', im.size, (255, 255, 255, 255))
    branco.alpha_composite(im)
    im = branco.convert('RGB')
    esc = min(w / im.width, h / im.height)
    return im.resize((int(im.width * esc), int(im.height * esc)), Image.LANCZOS)


def recortar(im, frac):
    """frac = [x0, y0, x1, y1] em fração da foto (tira selo de vendedor, por exemplo)."""
    if not frac:
        return im
    w, h = im.size
    return im.crop((int(frac[0] * w), int(frac[1] * h), int(frac[2] * w), int(frac[3] * h)))


def colagem(fotos, recortes=None):
    """2 fotos: lado a lado. 3 fotos: duas em cima, uma embaixo no meio. Fundo branco.
    recortes: {"<posição da foto, de 0>": [x0, y0, x1, y1]}."""
    recortes = recortes or {}
    ims = [recortar(baixar(f), recortes.get(str(i))) for i, f in enumerate(fotos)]
    if len(ims) == 1:
        return caber(ims[0], 1000, 1000)
    if len(ims) == 2:
        tela = Image.new('RGB', (1000, 640), 'white')
        for i, im in enumerate(ims):
            c = caber(im, 480, 620)
            tela.paste(c, (10 + i * 500 + (480 - c.width) // 2, 10 + (620 - c.height) // 2))
        return tela
    tela = Image.new('RGB', (1000, 1000), 'white')
    lugares = [(10, 10), (510, 10), (260, 510)]
    for (x, y), im in zip(lugares, ims[:3]):
        c = caber(im, 480, 480)
        tela.paste(c, (x + (480 - c.width) // 2, y + (480 - c.height) // 2))
    return tela


def main(ids):
    fichas = json.load(open(os.path.join(RAIZ, 'src', '_data', 'videos_presentes.json'), encoding='utf-8'))['fichas']
    os.makedirs(os.path.join(SAIDA, 'fotos'), exist_ok=True)
    feitos = 0
    for f in fichas:
        if ids and f['id'] not in ids:
            continue
        print('vídeo', f['id'])
        try:
            col = colagem(f['fotos'], f.get('recortes'))
        except Exception as e:
            print('  foto falhou:', e)
            continue
        rel = f"img/posts/presentes/fotos/{f['id']}.jpg"
        col.save(os.path.join(RAIZ, rel), quality=90)
        ficha = {**f, 'foto': rel, 'crf': 30}
        produto.render(ficha, SAIDA)
        feitos += 1
    print(f'{feitos} vídeo(s) feitos')
    if ids and feitos < len(ids):
        sys.exit(1)


if __name__ == '__main__':
    main(sys.argv[1:])
