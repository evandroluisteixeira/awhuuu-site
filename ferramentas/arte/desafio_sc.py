"""Carrossel do Desafio da Copa: 16 discos de Santa Catarina (redacao:desafio-semanal, 22/12/2026, Ademir).
Cards tipográficos, sem capa de disco. Saída: img/posts/desafio-sc-01/ (01-04.jpg e tiktok/).
Uso: python3 ferramentas/arte/desafio_sc.py"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

PASTA = 'desafio-sc-01'
OUT = os.path.join(RAIZ, 'img/posts', PASTA)
TMP = '/tmp/' + PASTA
K = 'DESAFIOS DA COPA'
DISCOS = [
    ('Dazaranha', 'Tribo da Lua', 1998),
    ('Aerocirco', 'Aerocirco', 2003),
    ('John Bala Jones', 'Vida de Luxo', 2006),
    ('Khrophus', 'Presages', 2009),
    ('Eutha', 'Estileira Core Music Tarja Preta', 2022),
    ('Grillo e os Mosquitos', 'Baga Elétrica', 2022),
    ('Mudness', 'Mudness', 2023),
    ('Dirty Grills', 'Dirty Grills', 2024),
    ('Parafuso Silvestre', 'Guarda Volumes', 2025),
    ('Muñoz', 'Twins', 2025),
    ('Tapete Tapete', 'Premiada Tapeçaria Borges', 2025),
    ('Jeremias Sem Cão', 'Volta da Brisa', 2025),
    ('Demorantes', 'Rua dos Coitados Nº9', 2025),
    ('Akanoá', 'Entre Quedas e Calmarias', 2025),
    ('Outros Bárbaros', 'Pelas Ruas das Américas', 2026),
    ('Vokhira', 'The Beginning', 2026),
]
N = 4

shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP, exist_ok=True)

# 1. capa
im = base(); vinil(im, W + 30, 1010, 300); cabecalho(im, K)
d = ImageDraw.Draw(im)
d.text((M, 226), 'DESAFIO NOVO', font=fonte('ops', 46), fill=SANGUE)
y = titulo(d, [('16 DISCOS', OSSO), ('DE SANTA', OSSO), ('CATARINA', SANGUE)], 310, 150, centro=False)
bloco(d, 'Dezesseis bandas da Grande Florianópolis, de 1998 a 2026, num mata-mata de discos. No fim sobra um: o seu favorito.',
      fonte('mono', 32), M, y + 46, MAXW - 120, OSSO, 1.25)
rodape(im, f'1/{N}')
salvar(im, TMP, '01.jpg')

# 2 e 3. a chave
for pag, (ini, rot) in enumerate([(0, 'A CHAVE, 1 A 8'), (8, 'A CHAVE, 9 A 16')], start=2):
    im = base(); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), rot, font=fonte('ops', 46), fill=SANGUE)
    y = 304
    for banda, disco, ano in DISCOS[ini:ini + 8]:
        d.text((M, y), banda.upper(), font=fonte('anton', 42), fill=OSSO)
        y += 52
        y = bloco(d, f'{disco} ({ano})', fonte('mono', 25), M, y, MAXW, SEPIA, 1.1) + 12
    rodape(im, f'{pag}/{N}')
    salvar(im, TMP, f'{pag:02d}.jpg')

# 4. como joga
im = base(); lua(im, W // 2, 380, 150); cabecalho(im, K)
d = ImageDraw.Draw(im)
y = titulo(d, [('QUAL SOBRA', OSSO), ('NA SUA MÃO?', SANGUE)], 600, 104)
y = bloco(d, 'Dois discos por duelo, um voto. Dá pra ouvir cada um no Spotify antes de escolher. Quinze duelos depois, sobra o seu favorito, com um cartão pra compartilhar.',
          fonte('mono', 30), M + 20, y + 44, MAXW - 40, OSSO, 1.25, centro=True)
s = 'awhuuu.com.br/jogos/copa-do-rock'; fm = fonte('monob', 30)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 36), s, font=fm, fill=SEPIA)
rodape(im, f'{N}/{N}')
salvar(im, TMP, f'{N:02d}.jpg')

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, f'/tmp/{PASTA}-folha.jpg', 4)
print('ok', OUT)
