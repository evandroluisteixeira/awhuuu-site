"""Cena da Semana #2: Eutha. Capa tipográfica provisória (até o Muse mandar foto ou capa de disco) + carrossel."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

# --- capa do site (1200x660), tipográfica ---
cw, ch = 1200, 660
cv = Image.new('RGB', (cw, ch), (10, 9, 9)); d = ImageDraw.Draw(cv)
for i in range(0, ch, 6):  # riscos de xerox
    d.line([(0, i), (cw, i + 3)], fill=(16, 14, 13), width=1)
f = fonte('anton', 330)
t = 'EUTHA'; tw = d.textlength(t, font=f)
d.text(((cw - tw) / 2, 470), t, font=f, fill=OSSO, anchor='ls')
f2 = fonte('ops', 54); t2 = 'KOBRASOL · 1992'
d.text(((cw - d.textlength(t2, font=f2)) / 2, 560), t2, font=f2, fill=SANGUE, anchor='ls')
f3 = fonte('mono', 28); t3 = 'nunca termina'
d.text(((cw - d.textlength(t3, font=f3)) / 2, 612), t3, font=f3, fill=SEPIA, anchor='ls')
os.makedirs(os.path.join(RAIZ, 'src/img/capas'), exist_ok=True)
cv.save(os.path.join(RAIZ, 'src/img/capas/eutha.webp'), 'WEBP', quality=88)

OUT = os.path.join(RAIZ, 'img/posts/dezembro/eutha'); TMP = '/tmp/eutha-cards'
K = 'CENA DA SEMANA #2'; N = 8
def num(im, txt):
    ImageDraw.Draw(im).text((W - 40, 1180), txt, font=fonte('anton', 560), fill=(24, 22, 20), anchor='rs')
def texto(kicker, linhas, corpo, fonte_txt, pag, n, tam=104):
    im = base(); num(im, n); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    if fonte_txt: d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}'); return im
os.makedirs(TMP, exist_ok=True)
# card 1: capa tipográfica vertical
im = base(); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
num(im, '92')
titulo(d, [('EUTHA', OSSO)], 520, 300)
t = 'KOBRASOL · SÃO JOSÉ · DESDE 1992'; fm = fonte('ops', 40)
d.text(((W - d.textlength(t, font=fm)) / 2, 860), t, font=fm, fill=SANGUE)
t = 'a banda que nunca termina · arrasta →'; fm = fonte('mono', 28)
d.text(((W - d.textlength(t, font=fm)) / 2, 1180), t, font=fm, fill=SEPIA)
salvar(im, TMP, '01.jpg')
salvar(texto('CARNAVAL DE 1992', ['PRIMEIRO ENSAIO', 'NO KOBRASOL'],
   'Uns garotos que quase ninguém levava a sério ensaiam em São José. A banda se chamava Euthanásia. Trinta e quatro anos depois, ainda está na estrada.',
   'Fontes: Rifferama, 2019 e 2022', 2, '92'), TMP, '02.jpg')
salvar(texto('O SOM', ['HARDCORE QUE', 'NÃO CABE NUMA GAVETA'],
   'Hardcore da velha escola com metal, punk e rap, mais percussão e sampler. Letras em português sobre a rua. O trio do começo, Mancha, Jean e Herax, segue junto.',
   'Fontes: Rifferama e O SubSolo', 3, '3', tam=92), TMP, '03.jpg')
salvar(texto('1999', ['O DISCO', 'DA ENCHENTE'],
   'O primeiro álbum, Estileira Core Music Tarja Preta, foi gravado no AML Estúdio e interrompido por uma enchente. Saiu pela Tamborete, do Rio, com 22 faixas.',
   'Fonte: Rifferama, 2022', 4, '99'), TMP, '04.jpg')
salvar(texto('2003', ['DO KOBRASOL', 'PARA O RIO'],
   'BNegão e os Seletores de Frequência regravam "Qual é o seu nome?". No palco, a Eutha já dividiu noite com Sepultura, Ratos de Porão e Cólera.',
   'Fonte: Rifferama', 5, '03'), TMP, '05.jpg')
salvar(texto('2019', ['KOBRASOL', 'RULEZZZ'],
   'O disco mais pesado da banda, com violino do Dazaranha numa faixa e regravações de bandas de Joinville e de Floripa. Fecha ao vivo na Célula Showcase.',
   'Fontes: Rifferama e Discogs', 6, '19'), TMP, '06.jpg')
salvar(texto('JOHNNY DULUTI', ['O QUE NÃO', 'SAIU DE CENA'],
   'O ex-baterista morreu em 2021. A banda relançou o primeiro disco em homenagem a ele, e em 2024 saiu o clipe de "O Escolhido", com a participação dele.',
   'Fontes: Rifferama e Fundação Catarinense de Cultura', 7, '21'), TMP, '07.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
lua(im, W // 2, 430, 210)
y = titulo(d, [('QUAL MÚSICA DA', OSSO), ('EUTHA VOCÊ GRITOU', OSSO), ('PRIMEIRO?', SANGUE)], 760, 84)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}'); salvar(im, TMP, '08.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/eutha-folha.jpg', 4)
print('ok')
