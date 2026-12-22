"""Tirinha Bastidor nº 1, "O tesouro do Draugr" (tirinha:draugr, letreiro em 22/12/2026, Ademir).

Roteiro aprovado pelo Evandro em 17/12 (cérebro hq/tirinhas/2026-12-27-draugr-lojas-do-centro.md);
quadros do Muse em muse/entregas/hq-tirinha-01/ (q1.png a q4.png, sem texto).

Uso: python3 ferramentas/hq/tirinha_draugr.py ORIGEM
  grava src/img/hq/tirinhas/draugr/q01.webp ... (página /hq/tirinhas/o-tesouro-do-draugr/)
  e img/posts/tirinha-draugr/01.jpg ... + tiktok/ (carrossel da fila)
"""
import os, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from letreiro import balao, legenda  # noqa: E402

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
FUNDO = (11, 11, 11)

TIRA = {
    1: {"legenda": "Centro de Florianópolis, hoje à noite."},
    2: {"balao": "Esse dorme na terceira caixa há trinta anos. Ninguém mereceu ainda.", "rabo": (0.45, 0.44), "lado": "esq"},
    3: {"balao": "Tira da capa. Olha contra a luz.", "rabo": (0.60, 0.30), "lado": "esq", "baixo": True},
    4: {"legenda": "Cinco portas no Centro, quatro bancas de feira. O mapa do Draugr está na matéria."},
}


def main(origem):
    site = os.path.join(RAIZ, 'src/img/hq/tirinhas/draugr')
    posts = os.path.join(RAIZ, 'img/posts/tirinha-draugr')
    for p in (site, posts, os.path.join(posts, 'tiktok')):
        os.makedirs(p, exist_ok=True)
    for q, c in TIRA.items():
        im = Image.open(os.path.join(origem, f'q{q}.png')).convert('RGB')
        if c.get('balao'):
            balao(im, c['balao'], c['rabo'], c.get('lado', 'esq'), c.get('tremido', False), c.get('baixo', False))
        if c.get('legenda'):
            legenda(im, c['legenda'], c.get('leg_alto', False))
        im.save(os.path.join(site, f'q{q:02d}.webp'), 'WEBP', quality=78)
        im.save(os.path.join(posts, f'{q:02d}.jpg'), quality=88)
        tt = Image.new('RGB', (1080, 1920), FUNDO)
        tt.paste(im, (0, 285))
        tt.save(os.path.join(posts, 'tiktok', f'{q:02d}.jpg'), quality=88)
    return len(TIRA)


if __name__ == '__main__':
    print(main(sys.argv[1]), 'quadros')
