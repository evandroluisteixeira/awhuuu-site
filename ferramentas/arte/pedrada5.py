"""Pedrada do Dia #5: Led Zeppelin (1969). Gera img/posts/pedrada5/ (cards e tiktok/). Depois: stories.py materias."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pedrada_tipo import montar
montar('pedrada5', 5, ['LED', 'ZEPPELIN'], 'LED ZEPPELIN · 1969 · ARRASTA →', [
    ('A FICHA', ['O PRIMEIRO', 'DIRIGÍVEL'],
     'Atlantic, janeiro de 1969 nos EUA. Gravado em setembro e outubro de 1968 no Olympic Studios, em Londres. Nove faixas, uns 44 minutos. 10º lugar nos EUA, 6º na Inglaterra.',
     'Fonte: Wikipedia (EN)', '69', 104),
    ('A CONTA', ['PAGO DO', 'PRÓPRIO BOLSO'],
     'Jimmy Page pagou as sessões com o que tinha guardado como músico de estúdio: 1.782 libras. Chegou à Atlantic com a fita pronta e nenhum executivo na sala.',
     'Fonte: Page em Light & Shade (Guitar World, 2012); Wikipedia (EN)', '£', 104),
    ('O RELÓGIO', ['UMAS 30 HORAS', 'DE ESTÚDIO'],
     'Page fala em 30 horas; o livro de Chris Welch chega a 36, com a mixagem. Quase sem sobregravação: a banda tocou junta, e ficou o que aconteceu na sala.',
     'Fonte: Guitar World, 2012; Rolling Stone, 2013', '30', 104),
    ('O SOM', ['MICROFONE', 'LONGE DO COURO'],
     'Page queria o som da sala, com um instrumento vazando no outro. O engenheiro Glyn Johns, sem crédito no disco, pôs a bateria de Bonham num tablado.',
     'Fonte: Guitar World, 2012; Rolling Stone, 2013', 'GJ', 104),
    ('O CONTRATO', ['UM LÍDER E', 'TRÊS SUBSTITUÍVEIS'],
     'Assinado em 11/11/1968 pela empresa de Page. Uma cláusula deixava trocar os outros três integrantes. Plant, Bonham e Jones não assinaram.',
     'Fonte: Louder, 2024', '11', 100),
    ('A CRÍTICA', ['A ROLLING STONE', 'TORCEU O NARIZ'],
     'Em março de 1969, a revista disse que o Jeff Beck Group já tinha feito igual ou melhor. Havia 50 mil pedidos antecipados nos EUA. Hoje são oito platinas.',
     'Fonte: NPR, 2019; Wikipedia (EN)', '8×', 96),
], ['GOOD TIMES BAD TIMES OU', 'DAZED AND CONFUSED?'], tam_capa=150, disco=('led-zeppelin-i.webp',
    'O dirigível Hindenburg em chamas, em 6 de maio de 1937. A foto é de Sam Shere, redesenhada por George Hardie. Quem escolheu foi Jimmy Page.', None))
