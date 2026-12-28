"""Carrosséis de janeiro/2027: The Doors 60 anos (2/1) e Peter Steele 65 anos (4/1).
Gera img/posts/janeiro/doors e img/posts/janeiro/steele (IG 1080x1350 + tiktok/)."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *

CEREBRO = os.path.abspath(os.path.join(RAIZ, '..', 'awhuuu-cerebro'))


def num(im, txt):
    if txt:
        ImageDraw.Draw(im).text((W - 40, 1180), txt, font=fonte('anton', 560), fill=(24, 22, 20), anchor='rs')


def disco_borda(im):
    vinil(im, W + 10, 1000, 210)


def texto(K, N, kicker, linhas, corpo, fonte_txt, pag, n, tam=104, foto=None, credito=None):
    im = base(); num(im, n)
    if not foto:
        disco_borda(im)
    cabecalho(im, K)
    d = ImageDraw.Draw(im)
    d.text((M, 226), kicker, font=fonte('ops', 46), fill=SANGUE)
    y = titulo(d, [(l, OSSO) for l in linhas], 300, tam, centro=False)
    y = bloco(d, corpo, fonte('mono', 31), M, y + 34, MAXW - 40, OSSO, 1.25)
    if foto:
        topo = y + 30
        foto_quadro(im, Image.open(foto).convert('RGBA'), M + 6, topo, W - 2 * M - 12, 1120 - topo)
    rod = ' · '.join(x for x in (fonte_txt, credito) if x)
    if rod:
        d.text((M, 1168), rod, font=fonte('mono', 20), fill=CINZA)
    rodape(im, f'{pag}/{N}')
    return im


def pergunta(K, N, linhas, simbolo):
    im = base(); cabecalho(im, K)
    d = ImageDraw.Draw(im)
    simbolo(im, d)
    y = titulo(d, linhas, 760, 84)
    s = 'A história completa: link na bio'; fm = fonte('mono', 26)
    d.text(((W - d.textlength(s, font=fm)) / 2, y + 40), s, font=fm, fill=SEPIA)
    rodape(im, f'{N}/{N}')
    return im


def porta(im, d):
    """Porta entreaberta com luz âmbar na fresta."""
    x0, y0, x1, y1 = 380, 200, 700, 680
    luz = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(luz).polygon([(600, y0), (640, y0), (900, y1 + 60), (520, y1 + 60)], fill=SEPIA + (60,))
    im.alpha_composite(luz.filter(ImageFilter.GaussianBlur(18)))
    d.rectangle((x0 - 14, y0 - 14, x1 + 14, y1), outline=(60, 52, 44), width=10)
    d.rectangle((x0, y0, 600, y1), fill=(30, 26, 22))
    d.polygon([(600, y0), (640, y0 + 10), (640, y1 - 10), (600, y1)], fill=(244, 196, 120))
    d.ellipse((560, 430, 578, 448), fill=SANGUE)


def gerar(OUT, TMP, cards):
    shutil.rmtree(TMP, ignore_errors=True); os.makedirs(TMP)
    for i, im in enumerate(cards, 1):
        salvar(im, TMP, f'{i:02d}.jpg')
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, 'tiktok'))
    for n in sorted(os.listdir(TMP)):
        if n.endswith('.jpg'):
            shutil.copy(os.path.join(TMP, n), os.path.join(OUT, n))
            shutil.copy(os.path.join(TMP, 'tiktok', n), os.path.join(OUT, 'tiktok', n))


if __name__ == '__main__':
    # ---------------- The Doors, 60 anos (Rota 666 #5, 2/1/2027) ----------------
    K = 'ROTA 666 #5'; N = 10
    fd = os.path.join(RAIZ, 'src/img/bandas/the-doors/whisky-a-go-go.webp')
    doors = [
        card_capa('src/img/capas/the-doors-60-anos.webp', K, [('A PORTA', OSSO), ('ESCURA', OSSO)],
                  'THE DOORS · 1967 · 60 ANOS · ARRASTA →', tam=150, foco_y=0.45),
        card_disco(K, N, 2, 'the-doors.webp', 'Morrison ocupa metade da capa e os outros três ficam no escuro. Foto de Guy Webster, direção de arte de William S. Harvey. Virou outdoor na Sunset Strip.', None, 600),
        texto(K, N, 'JULHO DE 1965', ['UM ENCONTRO', 'NA PRAIA'],
              'Em Venice, Ray Manzarek reencontra Jim Morrison, colega do curso de cinema da UCLA. Morrison canta uma música dele, "Moonlight Drive". Dali sai a banda.',
              'Fonte: Wikipédia (EN)', 3, '65'),
        texto(K, N, 'O NOME', ['TIRADO DE', 'UM LIVRO'],
              'The Doors of Perception, de Aldous Huxley, que pegou o título de um verso de William Blake: se as portas da percepção fossem limpas, tudo apareceria como é, infinito.',
              'Fonte: Wikipédia (EN)', 4, ''),
        texto(K, N, 'SEM BAIXISTA', ['UMA MÃO PARA', 'CADA FUNÇÃO'],
              'Ninguém tocava baixo. A mão esquerda de Manzarek fazia as linhas graves num Rhodes Piano Bass; a direita tocava o órgão Vox Continental.',
              'Fonte: Wikipédia (EN)', 5, '2'),
        texto(K, N, '21 DE AGOSTO DE 1966', ['DEMITIDOS', 'DO WHISKY'],
              'No meio de "The End", Morrison canta a história de Édipo. O clube demite a banda naquela noite. Três dias antes, ela tinha assinado com a Elektra.',
              'Fonte: Wikipédia (EN)', 6, '', foto=fd, credito='Foto: Ken Lund, CC BY-SA 2.0'),
        texto(K, N, 'FIM DE AGOSTO DE 1966', ['UM DISCO EM', 'QUATRO CANAIS'],
              'No Sunset Sound, as bases saem em cerca de uma semana, com a banda tocando junta, quase ao vivo. Paul Rothchild produz e Bruce Botnick grava.',
              'Fontes: Goldmine · Parade', 7, '4'),
        texto(K, N, '4 DE JANEIRO DE 1967', ['A PORTA ABRE'],
              'O disco chega às lojas. Abre com "Break On Through" e fecha com os 11:41 de "The End". Na parada, sobe até o nº 2. O nº 1 era Sgt. Pepper\'s.',
              'Fontes: Wikipédia (EN) · Grammy.com', 8, '67'),
        texto(K, N, '29 DE JULHO DE 1967', ['O PRIMEIRO Nº 1', 'DA ELEKTRA'],
              '"Light My Fire", a primeira música que Robby Krieger terminou na vida, chega ao topo na versão de 2:52. No disco, ela tem 7:06.',
              'Fonte: Wikipédia (EN)', 9, '1'),
        pergunta(K, N, [('VOCÊ ENTROU NOS DOORS', OSSO), ('POR LIGHT MY FIRE', OSSO), ('OU POR THE END?', SANGUE)], porta),
    ]
    gerar(os.path.join(RAIZ, 'img/posts/janeiro/doors'), '/tmp/doors-cards', doors)

    # ---------------- Peter Steele, 65 anos (Hora do Lobo #5, 4/1/2027) ----------------
    K = 'HORA DO LOBO #5'; N = 10
    ps = os.path.join(CEREBRO, 'muse/entregas/imagens-peter-steele-65-anos')
    steele = [
        card_capa('src/img/capas/peter-steele-65-anos.webp', K, [('PETER', OSSO), ('STEELE', OSSO)],
                  'TYPE O NEGATIVE · 65 ANOS · ARRASTA →', tam=150, foco_y=0.4),
        texto(K, N, '4 DE JANEIRO DE 1962', ['NASCE EM', 'RED HOOK'],
              'Brooklyn, Nova York, 3h45 da manhã, segundo ele mesmo. Cresceria até 2,03 metros e uma voz que parecia subir do fundo de um poço.',
              'Fonte: Metal Hammer', 2, '', foto=os.path.join(ps, 'red-hook-van-brunt-street.jpg'),
              credito='Foto: Bjoertvedt, CC BY-SA 4.0'),
        texto(K, N, 'DE DIA', ['FUNCIONÁRIO DA', 'PREFEITURA'],
              'Limpava parques e dirigia limpa-neve e caminhão de lixo para a cidade de Nova York. Mesmo com a banda tocando à noite, ficou anos no emprego.',
              'Fontes: Metal Hammer · Classic Rock', 3, ''),
        texto(K, N, '1989', ['O DOADOR', 'UNIVERSAL'],
              'Nasce o Type O Negative, com Josh Silver, Kenny Hickey e Sal Abruscato. O nome vem do sangue tipo O negativo. As cores, em tudo: verde e preto.',
              'Fonte: Wikipédia (EN)', 4, '89'),
        texto(K, N, 'NA FILA DO LIXO', ['BLACK NO. 1'],
              'A música da garota gótica nasceu com o caminhão parado na fila da estação de transferência. O nome é o de uma tintura de cabelo preta.',
              'Fonte: Louder', 5, '1'),
        texto(K, N, 'PYRAMID E LIMELIGHT', ['OS CLUBES', 'DE PRETO'],
              'Segundo o baterista Sal Abruscato, a letra saiu de observar as frequentadoras dos clubes góticos de Nova York.',
              'Fonte: Louder', 6, '', foto=os.path.join(ps, 'pyramid-club.jpg'), credito='Foto: Beyond My Ken, CC BY-SA 4.0'),
        texto(K, N, '17 DE AGOSTO DE 1993', ['BLOODY KISSES'],
              'Lento, romântico e cheio de órgão de igreja. Em 1995 virou o primeiro disco de ouro da Roadrunner, a gravadora do metal extremo.',
              'Fonte: Wikipédia (EN)', 7, '93'),
        texto(K, N, '1996', ['LOVE YOU', 'TO DEATH'],
              'Em October Rust, a canção de amor sem a armadura da sátira. Steele morreu em 14 de abril de 2010, aos 48 anos, e o Type O acabou com ele.',
              'Fonte: Wikipédia (EN)', 8, '96'),
        card_disco(K, N, 9, 'october-rust.webp', 'October Rust, 1996: espinhos verdes no fundo preto, as duas cores que a banda usava em tudo, da roupa à luz do palco.', None),
        pergunta(K, N, [('QUAL MÚSICA DO', OSSO), ('TYPE O VOCÊ TOCA', OSSO), ('QUANDO ESCURECE?', SANGUE)],
                 lambda im, d: lua(im, W // 2, 430, 210)),
    ]
    gerar(os.path.join(RAIZ, 'img/posts/janeiro/steele'), '/tmp/steele-cards', steele)
    folha(os.path.join(RAIZ, 'img/posts/janeiro/doors'), '/tmp/doors-folha.jpg', 5)
    folha(os.path.join(RAIZ, 'img/posts/janeiro/steele'), '/tmp/steele-folha.jpg', 5)
    print('ok')
