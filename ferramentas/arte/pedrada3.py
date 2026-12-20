"""Pedrada do Dia #3: Acabou Chorare (Novos Baianos). Gera img/posts/pedrada3/ (cards e tiktok/). Depois: stories.py materias."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pedrada_tipo import montar
montar('pedrada3', 3, ['ACABOU', 'CHORARE'], 'NOVOS BAIANOS · 1972 · ARRASTA →', [
    ('A FICHA', ['O Nº 1 DA', 'ROLLING STONE'],
     'Segundo disco dos Novos Baianos, Som Livre, 1972. Dez faixas, uns 39 minutos. Em 2007, uma votação da Rolling Stone Brasil pôs no topo dos maiores discos da música brasileira.',
     'Fontes: Rolling Stone Brasil; Wikipedia (EN)', '72', 104),
    ('O PADRINHO', ['JOÃO NÃO TOCAVA', 'A CAMPAINHA'],
     'João Gilberto aparecia sem avisar no apartamento da banda em Botafogo. Mostrou o samba antigo e Assis Valente. Foi dele a ideia de Brasil Pandeiro, a faixa que abre o disco.',
     'Fontes: Rolling Stone Brasil; Wikipedia (EN)', 'JG', 96),
    ('A CASA', ['VIDA COMO', 'ENSAIO'],
     'O lado A foi pensado no apartamento, o lado B no sítio de Jacarepaguá. Gravaram todo mundo junto: se um errava, todos voltavam para o começo do take.',
     'Fonte: Rolling Stone Brasil', 'B', 104),
    ('O TRUQUE', ['A GUITARRA', 'E A TELEVISÃO'],
     'Sem dinheiro para equipamento, o técnico Paulo César Salomão abriu a guitarra de Pepeu Gomes e ligou nela capacitores da televisão da família. Ouça no solo de Mistério do Planeta.',
     'Fonte: Wikipedia (EN)', 'TV', 100),
    ('O NOME', ['ACABOU', 'CHORARE'],
     'Bebel Gilberto, filha de João, caiu, chorou e acalmou o pai dizendo que o choro tinha acabado, na língua de criança: acabou chorare. Virou canção e título.',
     'Fontes: Rolling Stone Brasil; Wikipedia (EN)', '!', 104),
    ('A MESA', ['UMA CAPA', 'PARA COMER'],
     'A mesa da capa foi construída por Pepeu, coberta de pratos e panelas. A arte de Lula Martins ganhou o prêmio de melhor produção gráfica de 1972. O disco vendeu cerca de 150 mil.',
     'Fonte: Wikipedia (EN)', '150', 104),
], ['BRASIL PANDEIRO', 'OU PRETA PRETINHA?'])
