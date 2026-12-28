"""Carrosséis de janeiro/2027: Bowie 80 anos (8/1), Pink Floyd Animals 50 anos (21/1) e a estreia da Legião (30/1).
Usa os mesmos moldes de janeiro_doors_steele.py. Gera img/posts/janeiro/{bowie,animals,legiao}."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from janeiro_doors_steele import *

ENT = os.path.join(CEREBRO, 'muse/entregas')


def estrela(im, d):
    import math
    cx, cy, R, r = W // 2, 430, 220, 88
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = R if i % 2 == 0 else r
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    brilho = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(brilho).polygon(pts, fill=SEPIA + (90,))
    im.alpha_composite(brilho.filter(ImageFilter.GaussianBlur(30)))
    d.polygon(pts, fill=(8, 8, 8), outline=OSSO, width=6)


def usina(im, d):
    """Usina de quatro chaminés com um porco rosa no céu."""
    base_y = 660
    d.rectangle((250, 470, 830, base_y), fill=(34, 30, 26))
    for x in (270, 380, 700, 790):
        d.rectangle((x - 22, 210, x + 22, 480), fill=(44, 40, 34))
    d.ellipse((470, 250, 610, 320), fill=(222, 150, 160))
    d.ellipse((590, 262, 630, 300), fill=(222, 150, 160))
    for x in (500, 530, 560, 585):
        d.rectangle((x, 305, x + 9, 334), fill=(222, 150, 160))
    d.line((540, 320, 540, 470), fill=(90, 80, 70), width=2)
    d.line((140, base_y, 940, base_y), fill=(60, 52, 44), width=4)


def disco_centro(im, d):
    vinil(im, W // 2, 430, 230)


# ---------------- Bowie, 80 anos (Hora do Lobo #6, 8/1/2027, 23h58) ----------------
K = 'HORA DO LOBO #6'; N = 10
bw = os.path.join(ENT, 'imagens-bowie-80-anos')
bowie = [
    card_capa('src/img/capas/bowie-80-anos.webp', K, [('DAVID', OSSO), ('BOWIE', OSSO)],
              '80 ANOS · BLACKSTAR · ARRASTA →', tam=150, foco_y=0.4),
    texto(K, N, '8 DE JANEIRO DE 1947', ['NASCE EM', 'BRIXTON'],
          'David Robert Jones nasce na casa da família, na Stansfield Road, no sul de Londres. Pouco depois, a família se muda para Bromley, nos subúrbios.',
          'Fonte: Britannica', 2, '', foto=os.path.join(bw, 'casa-stansfield-road.jpg'),
          credito='Foto: Eden, Janine and Jim, CC BY 2.0'),
    texto(K, N, 'O IRMÃO TERRY', ['JAZZ E', 'ROCK AMERICANO'],
          'O meio-irmão mais velho apresenta ao menino o jazz e o rock\'n\'roll dos Estados Unidos. O garoto de Bromley queria ser saxofonista de jazz.',
          'Fonte: Britannica', 3, ''),
    texto(K, N, '8 DE JANEIRO DE 2013', ['DEZ ANOS', 'DE SILÊNCIO'],
          'No dia do 66º aniversário, sem aviso nenhum, ele anuncia The Next Day. O mundo aprende que, com Bowie, o silêncio era método.',
          'Fonte: Rolling Stone India', 4, '13'),
    texto(K, N, '2014', ['O QUARTETO', 'DO 55 BAR'],
          'Bowie vai a um bar de jazz do West Village ouvir o quarteto de Donny McCaslin e sai sem se apresentar. Dias depois, chega o convite.',
          'Fontes: Wikipédia (EN) · uDiscover', 5, '', foto=os.path.join(bw, 'bar-55-greenwich-village.jpg'),
          credito='Foto: Danny-w, CC BY-SA 3.0'),
    texto(K, N, 'JANEIRO A MARÇO DE 2015', ['DAS ONZE', 'ÀS QUATRO'],
          'No estúdio Magic Shop, em Nova York, o quarteto grava Blackstar todos os dias nesse horário. Para os músicos, ele nunca pareceu doente.',
          'Fontes: uDiscover · Wikipédia (EN)', 6, '15'),
    texto(K, N, '8 DE JANEIRO DE 2016', ['BLACKSTAR'],
          'Sete faixas, 41 minutos, uma estrela negra na capa e nenhuma foto dele. O disco sai no dia em que ele faz 69 anos.',
          'Fonte: Wikipédia (EN)', 7, '69'),
    card_disco(K, N, 8, 'blackstar.webp', 'Uma estrela preta, os pedaços dela embaixo e nenhuma foto dele. O homem que passou a vida trocando de rosto saiu de cena sem mostrar nenhum.', None),
    texto(K, N, '10 DE JANEIRO DE 2016', ['A ÚLTIMA', 'OBRA'],
          'Dois dias depois, ele morre em casa, em Nova York. O produtor Tony Visconti conta que o disco foi pensado como despedida. É o único nº 1 de Bowie nos EUA.',
          'Fontes: Complete Music Update · Wikipédia (EN)', 9, '10'),
    pergunta(K, N, [('ONDE VOCÊ ESTAVA', OSSO), ('QUANDO O BOWIE', OSSO), ('SE FOI?', SANGUE)], estrela),
]
gerar(os.path.join(RAIZ, 'img/posts/janeiro/bowie'), '/tmp/bowie-cards', bowie)

# ---------------- Pink Floyd, Animals 50 anos (Rota 666 #6, 21/1/2027) ----------------
K = 'ROTA 666 #6'; N = 9
pf = os.path.join(ENT, 'imagens-pink-floyd-animals-50-anos')
animals = [
    card_capa('src/img/capas/pink-floyd-animals-50-anos.webp', K, [('CACHORROS,', OSSO), ('PORCOS E', OSSO), ('OVELHAS', OSSO)],
              'PINK FLOYD · ANIMALS · 50 ANOS · ARRASTA →', tam=124, foco_y=0.35),
    card_disco(K, N, 2, 'animals.webp', 'A usina de Battersea, em Londres, e o porco entre as chaminés. É uma colagem: o céu do dia em que ele posou saiu limpo demais, e a banda juntou o porco de um dia com as nuvens de outro.', None),
    texto(K, N, '3 DE DEZEMBRO DE 1976', ['O PORCO', 'FUGIU'],
          'Na sessão de fotos da capa, o vento arranca Algie, um porco inflável de 12 metros. Os voos de Heathrow atrasam e ele pousa num pasto em Kent.',
          'Fonte: site oficial do Pink Floyd', 3, '', foto=os.path.join(pf, 'battersea-power-station.jpg'),
          credito='Foto: Aurelien Guichard, CC BY-SA 2.0'),
    texto(K, N, 'A IDEIA', ['A REVOLUÇÃO', 'DOS BICHOS'],
          'Roger Waters troca a fazenda de Orwell pela Inglaterra de 1976: cachorros que mordem para subir, porcos que mandam de cima e ovelhas que seguem o rebanho.',
          'Fonte: Wikipédia (EN)', 4, ''),
    texto(K, N, 'BRITANNIA ROW', ['UM ESTÚDIO', 'DA CASA'],
          'O disco é gravado em 1976 no estúdio que a própria banda montou em Islington. "Dogs" e "Sheep" já eram tocadas ao vivo desde 1974.',
          'Fonte: Wikipédia (EN)', 5, '', foto=os.path.join(pf, 'britannia-row-islington.jpg'),
          credito='Foto: Stephen McKay, CC BY-SA 2.0'),
    texto(K, N, '17 MINUTOS', ['DOGS'],
          'A faixa mais longa do disco e a que David Gilmour mais toca. É a única em que ele divide o vocal principal com Waters de igual para igual.',
          'Fonte: Wikipédia (EN)', 6, '17'),
    texto(K, N, '21 DE JANEIRO DE 1977', ['SEM SINGLE,', 'SEM RÁDIO'],
          'Cinco faixas em cerca de 41 minutos, uma delas com 17. Mesmo assim, chega ao 2º lugar no Reino Unido e ao 3º nos Estados Unidos.',
          'Fonte: Wikipédia (EN)', 7, '77'),
    texto(K, N, 'O COMEÇO DO FIM', ['WRIGHT', 'SOME'],
          'Richard Wright não assina nenhuma música do disco. Dois anos depois, nas sessões de The Wall, Waters tira o tecladista da banda.',
          'Fonte: Wikipédia (EN)', 8, ''),
    pergunta(K, N, [('NO SEU TRABALHO,', OSSO), ('VOCÊ É CACHORRO,', OSSO), ('PORCO OU OVELHA?', SANGUE)], usina),
]
gerar(os.path.join(RAIZ, 'img/posts/janeiro/animals'), '/tmp/animals-cards', animals)

# ---------------- Legião Urbana, estreia de 1985 (Rota 666 #7, 30/1/2027) ----------------
K = 'ROTA 666 #7'; N = 10
lg = os.path.join(RAIZ, 'src/img/materias/legiao-urbana-estreia-1985')
legiao = [
    card_capa('src/img/capas/legiao-urbana-estreia-1985.webp', K, [('LEGIÃO', OSSO), ('URBANA', OSSO)],
              '1985 · O PRIMEIRO DISCO · ARRASTA →', tam=150, foco_y=0.4),
    card_disco(K, N, 2, 'legiao-urbana.webp', 'Fundo branco, nome em vermelho e a banda numa foto pequena, em preto e branco. O selo do vinil diz 1984, mas o disco só chegou às lojas em janeiro de 1985.', None, 600),
    texto(K, N, 'AGOSTO DE 1982', ['DO FIM DO', 'ABORTO ELÉTRICO'],
          'Renato Russo sai da banda punk que tinha com Fê e Flávio Lemos, futuros Capital Inicial, e se junta ao baterista Marcelo Bonfá. Dado Villa-Lobos chega em 1983.',
          'Fonte: Wikipédia', 3, '82'),
    texto(K, N, 'A TURMA DA COLINA', ['BRASÍLIA', 'DE PRETO'],
          'Os blocos de moradia do campus da UnB eram o ponto de encontro de uma geração que fez rock na capital do poder.',
          'Fonte: Wikipédia', 4, '', foto=os.path.join(lg, 'colina-unb.webp'), credito='Foto: Willemarcel, CC BY-SA 4.0'),
    texto(K, N, 'A FITA', ['OS PARALAMAS', 'LEVAM A DEMO'],
          'Herbert Vianna e Bi Ribeiro, ex-aluno de inglês de Renato, mostram a fita da banda à EMI-Odeon. O contrato sai em 1984.',
          'Fontes: Portal do Rock · Letras', 5, '84'),
    texto(K, N, 'NO ESTÚDIO', ['TRÊS', 'PRODUTORES'],
          'A EMI tinha aprovado um Renato de voz e violão. A banda chegou tocando alto, rápido e distorcido, e brigou até o disco soar como ela.',
          'Fonte: Célula Pop', 6, '3'),
    texto(K, N, 'JANEIRO DE 1985', ['NA SOMBRA DO', 'ROCK IN RIO'],
          'O disco sai no começo do mês, com 1984 no selo. No dia 11 começa o Rock in Rio; no dia 15, o Colégio Eleitoral encerra a ditadura.',
          'Fontes: Célula Pop · Wikipédia', 7, '85'),
    texto(K, N, '10 MIL', ['O QUE A EMI', 'ESPERAVA'],
          'A gravadora não esperava vender mais de 10 mil LPs. Até o fim de 1985 foram cerca de 80 mil, com "Será", "Geração Coca-Cola" e "Ainda é Cedo" nas rádios.',
          'Fonte: Célula Pop', 8, '80'),
    texto(K, N, 'REVISTA BIZZ, 1985', ['A BANDA', 'DO ANO'],
          'Na primeira eleição de melhores do ano da Bizz, a Legião vence como grupo, vocalista e LP. Os leitores elegem "Será" a música do ano.',
          'Fonte: Célula Pop', 9, '1'),
    pergunta(K, N, [('QUAL FOI O PRIMEIRO', OSSO), ('DISCO DE ROCK BR QUE', OSSO), ('VOCÊ OUVIU INTEIRO?', SANGUE)], disco_centro),
]
gerar(os.path.join(RAIZ, 'img/posts/janeiro/legiao'), '/tmp/legiao-cards', legiao)

for n in ('bowie', 'animals', 'legiao'):
    folha(os.path.join(RAIZ, f'img/posts/janeiro/{n}'), f'/tmp/cc/carrossel-{n}.jpg', 5)
print('ok')
