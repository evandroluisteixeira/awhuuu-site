"""Cards da campanha do Clube da Lua Cheia (Bia, comercial:campanha-clube, 20/12/2026).

Versão tipográfica com as ilustrações que já estão na página /clube/ (nada de personagem novo, nada de rosto real).
O Estúdio pode trocar qualquer card por uma arte própria com o mesmo nome de arquivo.

python3 ferramentas/arte/clube.py   -> img/posts/clube/<pasta>/NN.jpg (feed 1080x1350) e tiktok/NN.jpg (1080x1920, usado como story)
"""
import os, sys
from PIL import ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

R = os.path.join(RAIZ, 'img', 'posts', 'clube')
K = 'CLUBE DA LUA CHEIA'
PROMESSAS = ['O disco do mês aberto faixa a faixa, com a playlist pronta.',
             'A HQ uma semana antes do site, com o making of.',
             'O podcast antes, com o bloco de bastidores inteiro.',
             'O pôster do mês em alta, para a parede ou a tela.',
             'Os shows do mês, separados por região.']


def lancamento():
    P = os.path.join(R, 'lancamento')
    im = card_capa('src/img/personagens/lobo-vinil-lua.webp', K, [('O ROCK VAI FUNDO', OSSO), ('UMA VEZ POR MÊS', SANGUE)],
                   'NA NOITE DE LUA CHEIA · ARRASTA →', tam=120, foco_y=0.3)
    salvar(im, P, '01.jpg')

    im, d, y = card_texto(K, 'NA SUA CAIXA DE E-MAIL', [('O QUE CHEGA', OSSO), ('NA LUA CHEIA', SANGUE)], '2/5', tam=104)
    lista(d, PROMESSAS, y + 56, f=fonte('mono', 34), gap=22)
    salvar(im, P, '02.jpg')

    im, d, y = card_texto(K, 'TODA SEMANA, DE GRAÇA', [('A PEDRADA ABRE', OSSO), ('O DISCO NO SITE.', OSSO)], '3/5', tam=96)
    y = titulo(d, [('NO CLUBE, ELE VAI', SANGUE), ('FAIXA A FAIXA.', SANGUE)], y + 60, 96, centro=False)
    bloco(d, 'Quem gravou, onde, o que estava em jogo e o que ouvir com atenção em cada faixa. '
             'Comprar o disco é opcional: o texto e a playlist chegam do mesmo jeito.', fonte('mono', 32), M, y + 60, MAXW, SEPIA, 1.22)
    salvar(im, P, '03.jpg')

    im, d, y = card_texto(K, 'ESCOLHA O SEU LUGAR', [('DA CALÇADA À', OSSO), ('PRIMEIRA FILA', SANGUE)], '4/5', tam=104)
    y += 60
    for nome, preco, txt, cor in [('MATILHA', 'GRÁTIS', 'O Bilhete do Lobo toda sexta, a Pedrada e as matérias.', OSSO),
                                  ('CLUBE', 'R$ 24,90/MÊS', 'Ou R$ 249 por ano. Tudo o que chega na lua cheia.', SANGUE),
                                  ('PRIMEIRA FILA', 'R$ 490/ANO', 'O clube, mais a camiseta do lobo, seu nome nos créditos da HQ e seu voto no disco do mês seguinte.', OSSO)]:
        d.text((M, y), nome, font=fonte('anton', 58), fill=cor)
        tw = d.textlength(preco, font=fonte('anton', 58))
        d.text((W - M - tw, y), preco, font=fonte('anton', 58), fill=cor)
        y = bloco(d, txt, fonte('mono', 28), M, y + 82, MAXW, SEPIA, 1.2) + 34
    salvar(im, P, '04.jpg')

    im = base(); lua(im, W // 2, 520, 250); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
    y = titulo(d, [('A PRIMEIRA LUA CHEIA', OSSO), ('É 22 DE JANEIRO', SANGUE)], 860, 92)
    bloco(d, 'Quem entra antes recebe desde o primeiro disco.', fonte('mono', 32), M, y + 46, MAXW, SEPIA, 1.2, centro=True)
    bloco(d, 'awhuuu.com.br/clube', fonte('monob', 40), M, y + 130, MAXW, OSSO, 1.2, centro=True)
    rodape(im, '5/5'); salvar(im, P, '05.jpg')


def primeira_fila():
    P = os.path.join(R, 'primeira-fila')
    im = card_capa('src/img/personagens/lobo-lapa-circo.webp', K, [('SENTE NA', OSSO), ('PRIMEIRA FILA', SANGUE)],
                   'O SÓCIO FUNDADOR · R$ 490 POR ANO', tam=140, foco_y=0.3)
    salvar(im, P, '01.jpg')
    im, d, y = card_texto(K, 'O QUE A PRIMEIRA FILA LEVA', [('TUDO DO CLUBE,', OSSO), ('E MAIS TRÊS', SANGUE)], '2/2', tam=104)
    y = lista(d, ['A camiseta do Awhuuu! na sua casa.',
                  'Seu nome nos créditos da HQ.',
                  'Seu voto no disco do mês seguinte.'], y + 60, f=fonte('mono', 36), gap=24)
    bloco(d, 'Assinatura anual no Substack. awhuuu.com.br/clube', fonte('mono', 30), M, y + 40, MAXW, SEPIA, 1.2)
    salvar(im, P, '02.jpg')


def hq_antes():
    P = os.path.join(R, 'hq-antes')
    im = card_capa('src/img/hq/doutora.webp', K, [('O CAPÍTULO 1', OSSO), ('CHEGOU AO CLUBE', SANGUE)],
                   'NO SITE SÓ NO DIA 19 · LINK NA BIO', tam=120, foco_y=0.3)
    salvar(im, P, '01.jpg')


def contagem():
    """Um card por marco. A versão 1080x1920 (pasta tiktok/) é o story."""
    for nome, numero, linha, nota in [('30', '30', 'NOITES', 'para a primeira lua cheia do clube'),
                                      ('22', '22', 'NOITES', 'a primeira lua cheia do ano é do clube'),
                                      ('15', '15', 'NOITES', 'para a primeira lua cheia do clube'),
                                      ('07', '7', 'NOITES', 'para a primeira lua cheia do clube'),
                                      ('03', '3', 'NOITES', 'para a primeira lua cheia do clube'),
                                      ('01', 'AMANHÃ', 'É LUA CHEIA', 'a primeira do clube, 22 de janeiro'),
                                      ('00', 'HOJE', 'É LUA CHEIA', 'o primeiro disco do clube chega à noite')]:
        P = os.path.join(R, 'contagem')
        im = base(semente=int(nome) + 2); lua(im, W // 2, 470, 230); cabecalho(im, K, OSSO); d = ImageDraw.Draw(im)
        if numero.isdigit():
            d.text((W // 2, 745), 'FALTAM', font=fonte('ops', 54), fill=SEPIA, anchor='mm')
            d.text((W // 2, 885), numero, font=fonte('anton', 230), fill=SANGUE, anchor='mm')
            d.text((W // 2, 1068), linha, font=fonte('anton', 96), fill=OSSO, anchor='mm')
        else:
            d.text((W // 2, 840), numero, font=fonte('anton', 200), fill=SANGUE, anchor='mm')
            d.text((W // 2, 1000), linha, font=fonte('anton', 96), fill=OSSO, anchor='mm')
        d.text((W // 2, 1135), nota, font=fonte('mono', 30), fill=SEPIA, anchor='mm')
        d.text((W // 2, 1185), 'awhuuu.com.br/clube · link na bio', font=fonte('mono', 26), fill=CINZA, anchor='mm')
        rodape(im)
        salvar(im, P, f'{nome}.jpg')


if __name__ == '__main__':
    lancamento(); primeira_fila(); hq_antes(); contagem()
    folha(os.path.join(R, 'lancamento'), '/tmp/clube-folha-lancamento.jpg')
    folha(os.path.join(R, 'contagem'), '/tmp/clube-folha-contagem.jpg', colunas=4)
    print('ok')
