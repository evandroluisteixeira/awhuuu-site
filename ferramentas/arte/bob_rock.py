"""Cena da Semana: Casa do Bob Rock (Dona Emma). Capa com 4.482 pontos, um por habitante, e a casa em vermelho + carrossel."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

HAB = 4482
def pontos(d, x0, y0, larg, passo, raio, n=HAB, casa=None):
    """n pontos em grade; a casinha vermelha abre um vão em volta de si. Devolve o y do fim."""
    col = larg // passo; i = k = 0
    while k < n:
        x = x0 + (i % col) * passo; y = y0 + (i // col) * passo; i += 1
        if casa and abs(x - casa[0]) < casa[2] * 1.25 and abs(y - casa[1]) < casa[2] * 1.2: continue
        d.ellipse([x - raio, y - raio, x + raio, y + raio], fill=(150, 131, 98)); k += 1
    if casa:
        cx, cy, t = casa
        d.polygon([(cx - t, cy - t * .1), (cx, cy - t), (cx + t, cy - t * .1)], fill=SANGUE)
        d.rectangle([cx - t * .72, cy - t * .1, cx + t * .72, cy + t], fill=SANGUE)
        d.rectangle([cx - t * .2, cy + t * .3, cx + t * .2, cy + t], fill=(10, 9, 9))
    return y

cw, ch = 1200, 660
cv = Image.new('RGB', (cw * 2, ch * 2), (10, 9, 9)); d = ImageDraw.Draw(cv)
pontos(d, 1190, 110, 1100, 15, 4, casa=(1740, 590, 105))
cv = cv.resize((cw, ch), Image.LANCZOS); d = ImageDraw.Draw(cv)
d.text((56, 250), 'A CASA', font=fonte('anton', 176), fill=OSSO, anchor='ls')
d.text((56, 440), 'DO BOB', font=fonte('anton', 176), fill=OSSO, anchor='ls')
d.text((58, 512), 'DONA EMMA, SC', font=fonte('ops', 38), fill=SANGUE, anchor='ls')
d.text((58, 580), 'cada ponto, um habitante: 4.482', font=fonte('mono', 23), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/casa-do-bob-rock.webp'), 'WEBP', quality=88)

OUT = os.path.join(RAIZ, 'img/posts/janeiro/bob-rock'); TMP = '/tmp/bob-cards'
K = 'CENA DA SEMANA · DONA EMMA'; N = 8
def num(im, txt, tam=560):
    ImageDraw.Draw(im).text((W - 40, 1180), txt, font=fonte('anton', tam), fill=(24, 22, 20), anchor='rs')
def texto(kicker, linhas, corpo, fonte_txt, pag, n, tam=104):
    im = base(); num(im, n); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False, entre=1.14)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}'); return im
shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP)
im = base(); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
titulo(d, [('A CASA DO BOB', OSSO)], 200, 158)
pontos(d, M + 4, 420, MAXW, 11, 3, casa=(W // 2, 720, 78))
t = 'cada ponto é um habitante · arrasta →'; fm = fonte('mono', 28)
d.text(((W - d.textlength(t, font=fm)) / 2, 1160), t, font=fm, fill=SEPIA)
salvar(im, TMP, '01.jpg')
salvar(texto('DEZEMBRO DE 2026', ['PORTO ALEGRE,', 'FLORIANÓPOLIS,', 'DONA EMMA'],
   'Uma banda da Noruega e uma da Suécia marcam dez cidades no Brasil. A terceira tem 4.482 habitantes. O underground não segue a capital. Segue quem abre a porta.',
   'Fontes: Whiplash, 2026, e IBGE', 2, '10'), TMP, '02.jpg')
salvar(texto('9 DE NOVEMBRO DE 2024', ['ELE CHAMA', 'PELO NOME'],
   'A repórter chega pela primeira vez e vai se apresentar. O dono, Bob Kuter, a cumprimenta antes. Naquela noite, seis bandas estreiam o palco novo do quintal.',
   'Fonte: O SubSolo, 2024', 3, 'OI'), TMP, '03.jpg')
salvar(texto('ABRIL DE 2009', ['O NONO, E', 'DEPOIS 14 ANOS'],
   'O Bob Rock Festival chega à nona edição com o Violator, de Brasília. Dona Emma só volta a receber o festival em julho de 2023, com onze bandas.',
   'Fontes: Whiplash, 2009, e Agenda Metal, 2023', 4, '14'), TMP, '04.jpg')
salvar(texto('O BALCÃO', ['METAL EXTREMO', 'E ROLLMOPS'],
   'Pastel, espetinho, ovo cozido e peixe em conserva. O barril de chope fica pronto desde a véspera. À meia-noite de um festival, o show parou para cantar parabéns ao Bob.',
   'Fonte: O SubSolo, 2025', 5, '0h'), TMP, '05.jpg')
salvar(texto('SETEMBRO DE 2025', ['A NOITE EM QUE', 'VEIO POUCA GENTE'],
   'Cinco bandas, frio, público menor do que se esperava. O vocalista do Necrotério desceu do palco e entrou na roda. A última banda tocou de madrugada.',
   'Fonte: Cultura em Peso, 2025', 6, '5'), TMP, '06.jpg')
salvar(texto('JANEIRO DE 2026', ['O BOB ABRIU', 'DE NOVO'],
   'Quatro meses depois da noite fria, mais seis bandas e camping até domingo à tarde. Uma casa dessas não fecha com estrondo. Fecha quando todo mundo acha que os outros vão.',
   'Fonte: Underground Extremo, 2026', 7, '6'), TMP, '07.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
lua(im, W // 2, 430, 210)
y = titulo(d, [('QUAL O LUGAR MAIS', OSSO), ('IMPROVÁVEL ONDE VOCÊ', OSSO), ('JÁ VIU UM SHOW?', SANGUE)], 735, 88, entre=1.16)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}'); salvar(im, TMP, '08.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n)); shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/bob-folha.jpg', 4)
