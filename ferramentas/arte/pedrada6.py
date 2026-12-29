"""Pedrada do Dia #6: Cabeça Dinossauro (Titãs, 1986). Gera img/posts/pedrada6/ (cards e tiktok/). Depois: stories.py materias.
Ademir, 29/12/2026."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pedrada_tipo import montar
montar('pedrada6', 6, ['CABEÇA', 'DINOSSAURO'], 'TITÃS · 1986 · ARRASTA →', [
    ('A FICHA', ['O DISCO MAIS BRAVO', 'DO ROCK NACIONAL'],
     'Terceiro dos Titãs, WEA, 25 de junho de 1986. Treze faixas em uns 38 minutos. Produção de Liminha, com Vitor Farias e Pena Schmidt.',
     'Fonte: Wikipedia (EN); Jornal da Paraíba, 2012', '86', 92),
    ('A FITA', ['UMA DEMO DE', 'DOIS DIAS'],
     'Fevereiro de 1986, estúdio Mosh, São Paulo. Sete músicas foram para o disco com o arranjo da fita: Polícia, Estado Violência, AA UU e mais quatro.',
     'Fonte: Jornal da Paraíba, 2012', '2', 104),
    ('O PRODUTOR', ['LIMINHA MEXEU', 'EM DUAS'],
     'Família era um reggae arrastado e ganhou velocidade. O Quê era pop aguado e virou funk de bateria programada e scratch.',
     'Fonte: Jornal da Paraíba, 2012', 'L', 104),
    ('A IGREJA', ['UM PAI-NOSSO', 'CORTADO'],
     'Nando Reis escreveu Igreja contra a censura a Je Vous Salue, Marie. Arnaldo Antunes não queria gravá-la. Na gravação, cortaram o Pai-Nosso da demo.',
     'Fonte: Jornal da Paraíba, 2012; Wikipedia (EN)', '†', 100),
    ('A CENSURA', ['PROIBIDA POR', 'PESSIMISMO'],
     'Bichos Escrotos ficou fora do rádio e da TV. O parecer, no Arquivo Nacional, reclama de "um sentimento de pessimismo". Era 1986.',
     'Fonte: Estadão/Terra, março de 2026', '!', 104),
    ('A CAPA', ['NENHUM TITÃ', 'NA FOTO'],
     'A gravadora queria a banda na capa. Os Titãs queriam Leonardo da Vinci. O presidente da Warner olhou e disse só: "Vai ficar bonito".',
     'Fonte: Jornal da Paraíba, 2012', 'DV', 104),
], ['POLÍCIA OU', 'O QUÊ?'], tam_capa=150, disco=('cabeca-dinossauro.webp',
    'A Expressão de um Homem Urrando, desenho de Leonardo da Vinci. Na contracapa, Cabeça Grotesca, do mesmo autor.', None))
