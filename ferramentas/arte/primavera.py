"""Cena da Semana #4: Primavera nos Dentes. Capa tipográfica + carrossel (mesmo desenho da #2, eutha.py)."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *
from cena_tipo import foto_no_topo

cw, ch = 1200, 660
cv = Image.new('RGB', (cw, ch), (10, 9, 9)); d = ImageDraw.Draw(cv)
for i in range(0, ch, 6):  # riscos de xerox
    d.line([(0, i), (cw, i + 3)], fill=(16, 14, 13), width=1)
for t, tam, y in (('PRIMAVERA', 230, 270), ('NOS DENTES', 230, 500)):
    f = fonte('anton', tam)
    d.text(((cw - d.textlength(t, font=f)) / 2, y), t, font=f, fill=OSSO, anchor='ls')
f2 = fonte('ops', 46); t2 = 'BIGUAÇU · 1989'
d.text(((cw - d.textlength(t2, font=f2)) / 2, 575), t2, font=f2, fill=SANGUE, anchor='ls')
f3 = fonte('mono', 26); t3 = 'doze anos de hibernação'
d.text(((cw - d.textlength(t3, font=f3)) / 2, 622), t3, font=f3, fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/primavera-nos-dentes.webp'), 'WEBP', quality=88)

OUT = os.path.join(RAIZ, 'img/posts/janeiro/primavera'); TMP = '/tmp/primavera-cards'
K = 'CENA DA SEMANA #4'; N = 8
def num(im, txt):
    ImageDraw.Draw(im).text((W - 40, 1180), txt, font=fonte('anton', 560), fill=(24, 22, 20), anchor='rs')
def texto(kicker, linhas, corpo, fonte_txt, pag, n, tam=104, foto=None):
    im = base()
    if foto: foto_no_topo(im, foto, 560); tam = min(tam, 96)
    else: num(im, n)
    cabecalho(im, K, OSSO if foto else SEPIA); ky = 640 if foto else 226
    d = ImageDraw.Draw(im)
    d.text((M, ky), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], ky + 74, tam, centro=False)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}'); return im
shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP)
im = base(); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
num(im, '89')
titulo(d, [('PRIMAVERA', OSSO), ('NOS DENTES', OSSO)], 430, 210)
t = 'BIGUAÇU · DESDE 1989'; fm = fonte('ops', 44)
d.text(((W - d.textlength(t, font=fm)) / 2, 940), t, font=fm, fill=SANGUE)
t = 'a banda que hibernou doze anos · arrasta →'; fm = fonte('mono', 28)
d.text(((W - d.textlength(t, font=fm)) / 2, 1150), t, font=fm, fill=SEPIA)
salvar(im, TMP, '01.jpg')
salvar(texto('PRAIA DE PALMAS, 1989', ['O PRIMEIRO SHOW', 'FOI NO MOTOCROSS'],
   'Etapa do Campeonato Catarinense, em Governador Celso Ramos. No mesmo evento, uma banda de Biguaçu toca em público pela primeira vez.',
   'Fonte: Rapadura Rock Web, 2025', 2, '89',
   foto=('src/img/materias/primavera-nos-dentes/praia-de-palmas.webp', 'A Praia de Palmas, hoje. Foto: Otávio Nogueira, CC BY 2.0', 0.5, 0.5)), TMP, '02.jpg')
salvar(texto('O SOM', ['ROCK COM GAITA,', 'BAIÃO E TAMBOR'],
   'Blues, samba e baião dentro do rock, com a percussão na frente e a gaita respondendo à voz. No centro, o trio Joe Ramos, Nei da Berta e Marcio Pacher.',
   'Fontes: Rifferama e Camerata Florianópolis', 3, '3'), TMP, '03.jpg')
salvar(texto('1995 A 1999', ['DE BIGUAÇU', 'PARA A MTV'],
   'A música "Psicomato" entra numa coletânea da Sony. O clipe de "Capitão do Barco" passa na MTV. Em 1999, a banda vence o concurso do programa Ultrasom.',
   'Fontes: Palco MP3 e Rapadura Rock Web', 4, '99'), TMP, '04.jpg')
salvar(texto('2001', ['O DISCO QUE', 'QUASE NINGUÉM OUVIU'],
   'A banda grava "Bola Azul" e para no mesmo ano. O disco fica sem divulgação. Começam doze anos de hibernação, até um documentário juntar todo mundo de novo.',
   'Fontes: Rapadura Rock Web e Fundação Cultural Badesc', 5, '01', tam=96), TMP, '05.jpg')
salvar(texto('2013', ['O PÚBLICO', 'PAGOU A VOLTA'],
   'Cerca de R$ 10 mil no Catarse, cinco músicas inéditas e o EP "Olhos da Rua". Nove anos depois, o palco do CIC com a Camerata Florianópolis.',
   'Fontes: Rifferama e Fundação Catarinense de Cultura', 6, '13'), TMP, '06.jpg')
salvar(texto('"CERVEJA", 2022', ['PARECE FESTA,', 'É SAUDADE'],
   'Johnny Duluti, da Eutha, aparecia no estúdio com umas latas e perguntava se podia deixar na geladeira. Morreu em 2021. A música nasceu dessa lembrança.',
   'Fonte: Nei da Berta ao Rifferama, 2022', 7, '22',
   foto=('src/img/casas/bro-cave-pub.webp', 'O Bro Cave Pub, onde o clipe foi filmado. Foto: Bro Cave Pub / Google Maps', 0.5, 0.5)), TMP, '07.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
lua(im, W // 2, 430, 210)
y = titulo(d, [('QUAL BANDA DA SUA', OSSO), ('CIDADE PAROU E VOCÊ', OSSO), ('ESPERA QUE VOLTE?', SANGUE)], 740, 88)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}'); salvar(im, TMP, '08.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/primavera-folha.jpg', 4)
