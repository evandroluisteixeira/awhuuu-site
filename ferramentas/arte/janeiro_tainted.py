"""Remendo #2 (16/01/2027): Tainted Love. Carrossel no padrão do Remendo #1 (Hound Dog). Ademir, 29/12/2026.
python3 ferramentas/arte/janeiro_tainted.py ; depois python3 ferramentas/arte/stories.py materias
"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

OUT = os.path.join(RAIZ, 'img/posts/janeiro/tainted-love'); TMP = '/tmp/tainted-cards'
K = 'REMENDO #2'
CARDS = [
    ('1964, LOS ANGELES', ['GRAVADA', 'NUM LADO B'],
     'Gloria Jones, aos 18 ou 19 anos, canta Tainted Love para Ed Cobb, que escreveu e produziu. Glen Campbell na guitarra. Sai em 1965, atrás de outra música. Não toca em lugar nenhum.',
     'Fontes: Wikipedia (EN)', '64'),
    ('1973, NORTE DA INGLATERRA', ['O FRACASSO', 'VIRA RARIDADE'],
     'O DJ Richard Searling volta dos EUA com o compacto. No Va Va\'s, em Bolton, e no Wigan Casino, a pista do northern soul endoidece.',
     'Fonte: Wikipedia (EN)', '73'),
    ('A OUTRA VERSÃO', ['TROCADA POR', 'CIGARRO'],
     'Gloria conta que marinheiros americanos trocavam compactos por cigarro nos portos ingleses. Ela só soube do sucesso quando Marc Bolan perguntou: "Você é a Gloria Jones?".',
     'Fonte: Metro Times, Detroit', '45'),
    ('1981, LONDRES', ['UM DIA E MEIO,', 'PRIMEIRO TAKE'],
     'O Soft Cell grava mais lento, de sintetizador. A voz de Marc Almond é a do primeiro take. Mais de um milhão de cópias só na Inglaterra, em 1981.',
     'Fonte: Wikipedia (EN), com Mike Thorne', '81'),
    ('O BOLSO', ['QUEM FICOU', 'COM O DINHEIRO'],
     'Ed Cobb, que escreveu. Gloria, que inventou a interpretação, nada. E o Soft Cell pôs uma música das Supremes no lado B: segundo Dave Ball, perderam cerca de um milhão de libras.',
     'Fonte: Dave Ball, Electronic Boy (2020), via The Telegraph', '£'),
    ('UMA MÚSICA, SEIS ROUPAS', ['DE 1964', 'A 2001'],
     'Gloria (1964), Ruth Swann (1975), Gloria de novo (1976), Soft Cell (1981), Coil (1985, pelo combate à aids), Marilyn Manson (2001).',
     'Fontes: Wikipedia (EN)', '6'),
]
N = len(CARDS) + 2
shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP, exist_ok=True)

salvar(card_capa('src/img/capas/remendo.webp', K, [('TAINTED', OSSO), ('LOVE', OSSO)],
                 'QUEM GRAVOU PRIMEIRO? · ARRASTA →', tam=150, foco_y=0.3), TMP, '01.jpg')
for i, (kicker, linhas, corpo, fonte_txt, num) in enumerate(CARDS, start=2):
    im = base(); d = ImageDraw.Draw(im)
    d.text((W - 40, 1180), num, font=fonte('anton', 620), fill=(24, 22, 20), anchor='rs')
    vinil(im, W + 10, 1060, 250)
    cabecalho(im, K); d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, 104, centro=False)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{i}/{N}')
    salvar(im, TMP, f'{i:02d}.jpg')
im = base(); vinil(im, W // 2, 430, 250); cabecalho(im, K); d = ImageDraw.Draw(im)
y = titulo(d, [('QUAL MÚSICA VOCÊ', OSSO), ('DESCOBRIU TARDE QUE', OSSO), ('ERA REGRAVAÇÃO?', SANGUE)], 760, 84)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'{N}/{N}'); salvar(im, TMP, f'{N:02d}.jpg')

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/tainted-folha.jpg', 4)
print('ok')
