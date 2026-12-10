"""Pedrada do Dia #2: The Number of the Beast (Iron Maiden). Gera img/posts/pedrada2/ig e tiktok."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

OUT = os.path.join(RAIZ, 'img/posts/pedrada2')
TMP = '/tmp/pedrada2'
CAPA_DISCO = os.path.join(RAIZ, 'img/posts/pedrada2/capa-disco.jpg')
K = 'PEDRADA DO DIA #2'
N = 8

def fundo_num(im, txt):
    d = ImageDraw.Draw(im)
    f = fonte('anton', 620)
    d.text((W - 40, 1180), txt, font=f, fill=(24, 22, 20), anchor='rs')
    vinil(im, W + 10, 1060, 250)

def texto(kicker, linhas, corpo, fonte_txt, pag, num, tam=104):
    im = base(); fundo_num(im, num); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    if fonte_txt:
        d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}')
    return im

os.makedirs(TMP, exist_ok=True)

# 1. capa
im = card_capa('src/img/capas/pedrada-do-dia.webp', K, [('THE NUMBER', OSSO), ('OF THE BEAST', OSSO)],
               'IRON MAIDEN · 1982 · ARRASTA →', tam=132, foco_y=0.35)
salvar(im, TMP, '01.jpg')

# 2. a capa real
im = base(); cabecalho(im, 'A CAPA DE VERDADE')
foto_quadro(im, Image.open(CAPA_DISCO).convert('RGBA'), 150, 190, 780, 780)
d = ImageDraw.Draw(im)
bloco(d, 'Derek Riggs pintou o Eddie manipulando o diabo, que manipula um Eddie menor. Em 1982 o céu saiu azul, por erro de impressão; a remasterização de 1998 voltou ao preto.',
      fonte('mono', 27), M, 1004, MAXW, OSSO, 1.22)
rodape(im, f'2/{N}')
salvar(im, TMP, '02.jpg')

# 3. ficha
salvar(texto('A FICHA', ['O PRIMEIRO COM', 'BRUCE DICKINSON'],
             'Saiu em março de 1982 pela EMI. Produção de Martin Birch, no Battery Studios, em Londres. Oito faixas, uns 39 minutos, gravados e mixados em cinco semanas. Primeiro nº 1 da banda no Reino Unido.',
             'Fonte: Wikipedia (EN)', 3, '82'), TMP, '03.jpg')

# 4. troca de voz
salvar(texto('A TROCA', ['ENTRA BRUCE,', 'SAI DI\'ANNO'],
             'Bruce veio do Samson e entrou na hora, num teste em Hackney, em setembro de 1981. Ajudou a compor três músicas do disco, mas o contrato antigo não deixou o nome dele entrar nos créditos. Foi também o último disco do baterista Clive Burr.',
             'Fontes: Wikipedia (EN), verbetes do disco e de Bruce Dickinson', 4, '81'), TMP, '04.jpg')

# 5. Run to the Hills
salvar(texto('O SINGLE', ['RUN TO', 'THE HILLS'],
             'Saiu em fevereiro de 1982, sete semanas antes do disco, e foi o primeiro top 10 da banda no Reino Unido. A letra começa pelo lado dos povos indígenas da América do Norte e depois troca para o dos colonos.',
             'Fonte: Wikipedia (EN)', 5, '7'), TMP, '05.jpg')

# 6. 666
salvar(texto('A POLÊMICA', ['666 E UM', 'PESADELO'],
             'A faixa-título nasceu de um pesadelo de Steve Harris depois de ver A Profecia II. Nos EUA, grupos religiosos queimaram discos da banda. A voz da abertura é de Barry Clayton: Vincent Price pediu 25 mil libras.',
             'Fonte: Wikipedia (EN)', 6, '666', tam=110), TMP, '06.jpg')

# 7. Hallowed
salvar(texto('O FIM DO DISCO', ['HALLOWED', 'BE THY NAME'],
             'Sete minutos de um homem na cela, esperando a forca. Nunca foi single e está em quase todos os shows do Iron Maiden desde 1982. Bruce diz que cantá-la é como narrar um filme.',
             'Fonte: Wikipedia (EN)', 7, '7:08'), TMP, '07.jpg')

# 8. nota + pergunta
im = base(); vinil(im, W // 2, 430, 250); cabecalho(im, K)
d = ImageDraw.Draw(im)
s = 'NOTA'; f = fonte('anton', 64)
d.text(((W - d.textlength(s, font=f)) / 2, 720), s, font=f, fill=SANGUE)
for i in range(5):
    emblema(im, x=W // 2 - 5 * 98 // 2 + i * 98 + 6, y=810, tam=86)
y = titulo(d, [('QUAL FAIXA VOCÊ', OSSO), ('TOCA PRIMEIRO?', OSSO)], 950, 86)
s = 'A história completa e o disco: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 30), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}')
salvar(im, TMP, '08.jpg')

# organiza em ig/ e tiktok/
os.makedirs(os.path.join(OUT, 'ig'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, 'ig', n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(os.path.join(OUT, 'ig'), '/tmp/pedrada2-folha.jpg', 4)
print('ok')
