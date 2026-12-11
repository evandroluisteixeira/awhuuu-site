"""Cena da Semana #3: lojas de discos do Centro, com o Draugr."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

# capa do site 1200x660: retrato do Draugr à direita sobre preto
cv = Image.new('RGB', (1200, 660), (10, 9, 9))
p = Image.open(os.path.join(RAIZ, 'src/img/personagens/draugr.webp')).convert('RGB')
esc = 660 / (p.height * 0.62); p = p.resize((int(p.width * esc), int(p.height * esc)), Image.LANCZOS)
p = p.crop((0, int(p.height * 0.05), p.width, int(p.height * 0.05) + 660))
cv.paste(p, (1200 - p.width - 40, 0))
d = ImageDraw.Draw(cv)
d.text((56, 250), 'O TESOURO', font=fonte('anton', 96), fill=OSSO, anchor='ls')
d.text((56, 350), 'DO DRAUGR', font=fonte('anton', 96), fill=OSSO, anchor='ls')
d.text((58, 420), 'as lojas de discos do Centro', font=fonte('mono', 28), fill=SEPIA, anchor='ls')
d.text((58, 462), 'CENA DA SEMANA #3', font=fonte('ops', 34), fill=SANGUE, anchor='ls')
cv.save(os.path.join(RAIZ, 'src/img/capas/lojas-de-discos-do-centro.webp'), 'WEBP', quality=88)

OUT = os.path.join(RAIZ, 'img/posts/dezembro/lojas-centro'); TMP = '/tmp/lojas-cards'
K = 'CENA DA SEMANA #3'; N = 8
os.makedirs(TMP, exist_ok=True)
salvar(card_capa('src/img/personagens/draugr.webp', K, [('O TESOURO', OSSO), ('DO DRAUGR', OSSO)],
                 'AS LOJAS DE DISCOS DO CENTRO · ARRASTA →', tam=140, foco_y=0.12), TMP, '01.jpg')
im, d, y = card_texto(K, 'QUEM FALA', [('EU ACORDEI', OSSO), ('NUM CAIXOTE', OSSO)], f'2/{N}', tam=104)
bloco(d, 'Vim no porão de um navio, entre discos de uma terra de gelo. Acordei no fundo de um sebo do Centro. Cada disco raro desta cidade é parte do meu tesouro, e eu sei onde cada um dorme.', fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
d.text((M, 1168), 'O Draugr, a criatura nova do Awhuuu!', font=fonte('mono', 20), fill=CINZA)
salvar(im, TMP, '02.jpg')
def loja(rel, nome, end, txt, pag, foco=0.5):
    im = capa(rel, foco_y=foco, escurecer=1.0)
    painel = Image.new('RGBA', (W, 400), (8, 8, 8, 225)); im.alpha_composite(painel, (0, 790))
    cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
    d.text((M, 905), nome, font=fonte('anton', 96), fill=OSSO, anchor='ls')
    d.text((M, 958), end, font=fonte('ops', 32), fill=SANGUE, anchor='ls')
    bloco(d, txt, fonte('mono', 28), M, 995, MAXW, OSSO, 1.22)
    rodape(im, f'{pag}/{N}'); return im
salvar(loja('src/img/cena/lojas/roots-records.webp', 'ROOTS RECORDS', 'FELIPE SCHMIDT, 249 · SALA 204', 'Vinil e CD novos e usados, rock e metal na frente, camisetas. Fica no segundo andar.', 3), TMP, '03.jpg')
salvar(loja('src/img/cena/lojas/tumba-do-farao-discos.webp', 'TUMBA DO FARAÓ', 'TENENTE SILVEIRA, 111', 'Rock e metal em vinil, CD e DVD, mais colecionáveis de terror. A preferida do Draugr.', 4), TMP, '04.jpg')
salvar(loja('src/img/cena/lojas/sebo-desterrados.webp', 'SEBO DESTERRADOS', 'TIRADENTES, 204', 'O nome vem de Desterro, como a cidade se chamava até 1894. Vinil usado entre os livros.', 5), TMP, '05.jpg')
salvar(loja('src/img/cena/lojas/sebo-elemental.webp', 'CALÇADÃO JOÃO PINTO', 'SEBO ELEMENTAL · SEBOS IVETE', 'Dois sebos no mesmo calçadão: o Elemental, no número 17, forte em vinil e CD usados, e o tradicional Ivete.', 6), TMP, '06.jpg')
im, d, y = card_texto(K, 'SEM PORTA', [('AS LOJAS', OSSO), ('DE FEIRA', OSSO)], f'7/{N}', tam=110)
lista(d, ['Mosca Branca Records: organiza e expõe em feiras', 'Ilha Vinil: um disco por post', 'Osso Records: leilões diários no Facebook', 'Black Sheep Vinil Store: de São José'], y + 40, fonte('mono', 30))
salvar(im, TMP, '07.jpg')
im = base(); cabecalho(im, K); d = ImageDraw.Draw(im)
vinil(im, W // 2, 430, 210)
y = titulo(d, [('QUAL O DISCO MAIS', OSSO), ('RARO QUE VOCÊ JÁ', OSSO), ('ACHOU NUM SEBO?', SANGUE)], 760, 84)
s = 'O roteiro completo: link na bio'; fm = fonte('mono', 26)
d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
rodape(im, f'8/{N}'); salvar(im, TMP, '08.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
for n in sorted(os.listdir(TMP)):
    if n.endswith('.jpg'):
        shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
        shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))
folha(OUT, '/tmp/lojas-folha.jpg', 4)
print('ok')
