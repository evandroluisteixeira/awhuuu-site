"""Cena da Semana: 92 Graus (Curitiba). Capa tipográfica com o público do Fugazi + carrossel (desenho da #4, primavera.py)."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

PUB = [('25/8/94', 200), ('26/8/94', 300), ('27/8/94', 75), ('14/8/97', 600)]
def colunas(d, x, base_y, larg, vao, altura, tam_n, tam_d, pub=PUB):
    """Colunas do público; a noite dos 75 em vermelho."""
    for i, (dia, n) in enumerate(pub):
        x0 = x + i * (larg + vao); h = altura * n / max(p for _, p in pub); cor = SANGUE if n == 75 else OSSO
        d.rectangle([x0, base_y - h, x0 + larg, base_y], fill=cor)
        d.text((x0 + larg / 2, base_y - h - 10), str(n), font=fonte('anton', tam_n), fill=cor, anchor='ms')
        d.text((x0 + larg / 2, base_y + 14), dia, font=fonte('mono', tam_d), fill=SEPIA, anchor='mt')

cw, ch = 1200, 660
cv = Image.new('RGB', (cw, ch), (10, 9, 9)); d = ImageDraw.Draw(cv)
for i in range(0, ch, 6): d.line([(0, i), (cw, i + 3)], fill=(16, 14, 13), width=1)
d.text((60, 330), '92', font=fonte('anton', 300), fill=OSSO, anchor='ls')
d.text((60, 520), 'GRAUS', font=fonte('anton', 186), fill=OSSO, anchor='ls')
d.text((62, 590), 'CURITIBA · DESDE 1991', font=fonte('ops', 38), fill=SANGUE, anchor='ls')
colunas(d, 640, 540, 104, 28, 400, 54, 21)
d.text((640, 616), 'público do Fugazi no bar', font=fonte('mono', 22), fill=SEPIA, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/92-graus.webp'), 'WEBP', quality=88)

OUT = os.path.join(RAIZ, 'img/posts/janeiro/92-graus'); TMP = '/tmp/92-cards'
K = 'CENA DA SEMANA · CURITIBA'; N = 8
def num(im, txt):
    ImageDraw.Draw(im).text((W - 40, 1180), txt, font=fonte('anton', 560), fill=(24, 22, 20), anchor='rs')
def texto(kicker, linhas, corpo, fonte_txt, pag, n, tam=104):
    im = base(); num(im, n); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False)
    bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    d.text((M, 1168), fonte_txt, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}'); return im
shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP)
im = base(); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im); num(im, '91')
titulo(d, [('92 GRAUS', OSSO)], 480, 250)
t = 'O PORÃO QUE PARIA BANDAS'; fm = fonte('ops', 44)
d.text(((W - d.textlength(t, font=fm)) / 2, 850), t, font=fm, fill=SANGUE)
t = 'seis endereços e a porta aberta · arrasta →'; fm = fonte('mono', 28)
d.text(((W - d.textlength(t, font=fm)) / 2, 1150), t, font=fm, fill=SEPIA)
salvar(im, TMP, '01.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
d.text((M, 226), 'AGOSTO DE 1994', font=fonte('ops', 46), fill=SANGUE)
titulo(d, [('O FUGAZI TOCA', OSSO), ('TRÊS NOITES SEGUIDAS', OSSO)], 300, 92, centro=False)
colunas(d, M + 20, 1050, 240, 80, 390, 90, 30, PUB[:3])
d.text((M, 1168), 'Público de cada show. Fonte: Fugazi Live Series, Dischord', font=fonte('mono', 20), fill=CINZA)
rodape(im, f'2/{N}'); salvar(im, TMP, '02.jpg')
salvar(texto('DEZEMBRO DE 1991', ['UMA REGRA SÓ:', 'MÚSICA PRÓPRIA'],
   'J.R. Ferreira, músico, abre o bar na Visconde do Rio Branco. Cover não entra. Ele conta que, a cada show, três meninos da frente do palco montavam outra banda.',
   'Fonte: Gazeta do Povo, 2016', 3, '91'), TMP, '03.jpg')
salvar(texto('MR. X', ['O HERÓI DA CENA', 'ERA UMA XEROX'],
   'Marcio Roberto dos Santos trabalhava numa secretaria de Estado, com uma copiadora de última geração. Repunha papel e toner e imprimia cartaz de banda aos milhares.',
   'Fonte: Gazeta do Povo, 2016', 4, 'X'), TMP, '04.jpg')
salvar(texto('ANOS 90', ['A SEATTLE QUE', 'NÃO ESTOUROU'],
   'A Bizz chamou Curitiba de Seattle brasileira. Umas vinte bandas assinaram contrato ou pré-contrato. Nenhuma virou um Raimundos. O 92 seguiu com a porta aberta.',
   'Fonte: Gazeta do Povo, 2016', 5, '20'), TMP, '05.jpg')
salvar(texto('14 DE AGOSTO DE 1997', ['O FUGAZI VOLTA.', 'AGORA SÃO 600'],
   'Quase três anos depois da noite dos 75, a mesma banda toca no 92 Graus para oito vezes mais gente.',
   'Fonte: Fugazi Live Series, Dischord Records', 6, '600'), TMP, '06.jpg')
salvar(texto('2015', ['A VAQUINHA', 'DO PORÃO'],
   'Pediram pelo imóvel um preço que J.R. não tinha, e ele passou o chapéu na internet. O bar continua no mesmo número da Manoel Ribas. Em 2025, eram umas 50 bandas por mês.',
   'Fontes: Gazeta do Povo, 2015, e Bem Paraná, 2025', 7, '6'), TMP, '07.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
lua(im, W // 2, 430, 210)
y = titulo(d, [('QUAL O MENOR LUGAR', OSSO), ('ONDE VOCÊ VIU UMA', OSSO), ('BANDA GRANDE?', SANGUE)], 740, 88)
s = 'A história completa: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}'); salvar(im, TMP, '08.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n)); shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/92-folha.jpg', 4)
