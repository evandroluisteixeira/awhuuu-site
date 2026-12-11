"""Cena da Semana #1: Célula Showcase. Gera img/posts/dezembro/celula (IG) e tiktok/."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

OUT = os.path.join(RAIZ, 'img/posts/dezembro/celula')
TMP = '/tmp/celula-cards'
K = 'CENA DA SEMANA #1'
N = 8

def fundo_num(im, txt):
    d = ImageDraw.Draw(im)
    d.text((W - 40, 1180), txt, font=fonte('anton', 560), fill=(24, 22, 20), anchor='rs')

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
im = card_capa('src/img/capas/celula-showcase.webp', K, [('CÉLULA', OSSO), ('SHOWCASE', OSSO)],
               'JOÃO PAULO · FLORIPA · ARRASTA →', tam=150, foco_y=0.5)
salvar(im, TMP, '01.jpg')
salvar(texto('13 DE JUNHO, 21H', ['FOGO NO JOGO', 'DO BRASIL'],
             'O telão passava Brasil e Marrocos pela Copa. No mezanino, uma fritadeira pegou fogo, e as chamas subiram para o forro e o telhado. O público saiu a tempo; só o dono se machucou.',
             'Fontes: ND+, Hora Hiper e NSC Total, junho de 2026', 2, '13'), TMP, '02.jpg')
salvar(texto('ANTES DISSO', ['O ENDEREÇO DO', 'ROCK DA ILHA'],
             'No fim dos anos 2000 a casa do João Paulo já era a Célula Cultural. Em 2011 reabriu com Lúcio Maia, da Nação Zumbi, no palco e espaço para 700 pessoas.',
             'Fontes: Guia da Semana e Deolhonailha', 3, '11'), TMP, '03.jpg')
salvar(texto('PALCO CÉLULA', ['A CASA FEZ O', 'PRÓPRIO PROGRAMA'],
             'De 2016 a 2018, a Célula gravou bandas ao vivo para o YouTube: Dazaranha, Eutha, Khrophus, Bonde do Metaleiro. O lema: se não existe ou não nos querem, fazemos igual ou melhor.',
             'Fonte: canal Palco Célula no YouTube', 4, '16'), TMP, '04.jpg')
salvar(texto('2019 E 2020', ['QUASE FECHOU,', 'DUAS VEZES'],
             'Em 2019 anunciou o fim e, em menos de um mês, Geraldo Borges e Caio Jory assumiram. Na pandemia ficou nove meses fechada e voltou com uma vaquinha de R$ 25 mil.',
             'Fonte: ND+, 2019 e 2021', 5, '20'), TMP, '05.jpg')
salvar(texto('JUNHO DE 2026', ['A CENA SEGUROU', 'O PALCO'],
             'Vaquinha, rifa, bingo, uma turnê por outros bares e um show beneficente no Moochacho com Indieska, Miles Away e Do Your Jumps. Outras casas e bandas emprestaram a noite.',
             'Fontes: Linktree da Célula e Acontecendo Aqui', 6, '26'), TMP, '06.jpg')
salvar(texto('AGOSTO', ['A AGENDA', 'VOLTOU'],
             'Em agosto já tinha ingresso à venda no endereço do João Paulo: tributo ao System of a Down, Mahmundi, Festival Célula. Em outubro, Papangu, Tran e Lupino.',
             'Fontes: Shotgun, Rifferama e Linktree da Célula', 7, '8'), TMP, '07.jpg')
im = base(); cabecalho(im, K)
d = ImageDraw.Draw(im)
lua(im, W // 2, 430, 210)
y = titulo(d, [('QUAL FOI O MELHOR', OSSO), ('SHOW QUE VOCÊ VIU', OSSO), ('NA CÉLULA?', SANGUE)], 760, 84)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}')
salvar(im, TMP, '08.jpg')

os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/celula-folha.jpg', 4)
print('ok')
