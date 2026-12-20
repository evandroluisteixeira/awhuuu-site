"""Pedrada do Dia #4: Fruto Proibido (Rita Lee & Tutti Frutti). Gera img/posts/pedrada4/ (cards e tiktok/). Depois: stories.py materias."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pedrada_tipo import montar
montar('pedrada4', 4, ['FRUTO', 'PROIBIDO'], 'RITA LEE & TUTTI FRUTTI · 1975 · ARRASTA →', [
    ('A FICHA', ['A VIRADA', 'DA RAINHA'],
     'Som Livre, 30 de junho de 1975. Gravado em abril no Eldorado, em São Paulo, com produção de Andy Mills. Nove faixas, uns 37 minutos. 200 mil cópias até o fim de 1976.',
     'Fonte: Wikipedia (EN)', '75', 104),
    ('O COMEÇO', ['FORA DOS', 'MUTANTES'],
     'Rita saiu dos Mutantes em 1972, quando a banda foi para o progressivo virtuoso. Três anos depois estava no comando: escrevia, cantava, tocava violão e sintetizador.',
     'Fonte: Wikipedia (EN)', '72', 104),
    ('AS COBRAS', ['UM PRODUTOR', 'POR CAUSA DE JIBOIAS'],
     'No show do Alice Cooper em São Paulo, em 1974, sobraram duas jiboias. Rita foi atrás delas e conheceu Andy Mills, o técnico de som da turnê.',
     'Fonte: Wikipedia (EN)', 'AC', 92),
    ('A GAITA', ['GRAVADA NO', 'BANHEIRO'],
     'Luiz Carlini achou que o banheiro de azulejo do estúdio soava melhor. O cabo desceu a escada e a gaita da faixa-título foi gravada ali.',
     'Fonte: Luiz Carlini à Rolling Stone Brasil, 2025', 'WC', 104),
    ('O SOLO', ['OVELHA', 'NEGRA'],
     'Ninguém queria solo. Num intervalo, Mills pediu que Carlini tocasse. Ele quis regravar; Mills disse que já estava gravado e levou a fita. Carlini morreu em maio de 2026.',
     'Fonte: Rolling Stone Brasil, 2025 e 2026', '5:39', 110),
    ('A CENSURA', ['A CAPA', 'RECOLHIDA'],
     'A ditadura viu na foto de Rita ao teclado um clima de cabaré francês. O disco foi recolhido e a capa, modificada. Não adiantou: 20 mil cópias em agosto de 1975.',
     'Fonte: Wikipedia (EN)', '20', 104),
], ['OVELHA NEGRA OU', 'AGORA SÓ FALTA VOCÊ?'], tam_capa=140)
