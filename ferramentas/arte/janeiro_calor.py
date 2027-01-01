"""Trapos e Bugigangas #3 (23/01/2027): Preto no calor. Capa do site e carrossel."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cena_tipo import *

def sol_regata(im, d, x0, y0, x1, y1):
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; r = (y1 - y0) * 0.33
    for k in range(20):
        a = math.tau * k / 20
        d.line([cx + math.cos(a) * r * 1.1, cy + math.sin(a) * r * 1.1, cx + math.cos(a) * r * 1.42, cy + math.sin(a) * r * 1.42], fill=SANGUE, width=10)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=SANGUE)
    e = r / 170
    p = [(-62, -110), (-38, -110), (-30, -62), (0, -46), (30, -62), (38, -110), (62, -110), (66, -40), (92, 0), (98, 120), (-98, 120), (-92, 0), (-66, -40)]
    pts = [(cx + a * e, cy + b * e) for a, b in p]
    d.polygon(pts, fill=(12, 11, 11)); d.line(pts + [pts[0]], fill=OSSO, width=6, joint='curve')

montar('preto-no-calor', 'TRAPOS E BUGIGANGAS #3', ([('PRETO', 210), ('NO CALOR', 150)], 'COMO NÃO DERRETER'), sol_regata,
  (['PRETO', 'NO CALOR'], 'COMO NÃO DERRETER EM JANEIRO', 'o que o beduíno sabe e você não · arrasta →'), [
  ('NATURE, 1980', ['POR QUE BEDUÍNO', 'USA PRETO?'], 'Cientistas mediram o calor no corpo com túnica preta e com túnica branca, no deserto. Empate. O calor a mais do pano preto ia embora antes de chegar à pele.', 'Fonte: Shkolnik e outros, Nature, janeiro de 1980', '80', 104),
  ('A REGRA', ['FOLGA VALE MAIS', 'DO QUE COR'], 'O segredo é a túnica ser larga: passa ar. O que cozinha você na fila é a camiseta justa de poliéster.', 'Guia do lobo', '+1', 104),
  ('EM CIMA', ['REGATA E CAMISA', 'ABERTA'], 'Regata de algodão, um número maior. Por cima, camisa de viscose de manga curta, desabotoada. É a túnica possível.', 'Guia do lobo', '1', 104),
  ('EMBAIXO', ['BERMUDA CARGO', 'SEM CULPA'], 'Preta, solta, com bolso de fecho. Saia e vestido soltos ganham de todo mundo. No pé, cano alto e meia de algodão.', 'Guia do lobo', '2', 104),
  ('NO BOLSO', ['LEQUE.', 'PODE RIR'], 'Custa menos que cerveja de festival e faz de você a pessoa mais querida do bar. Óculos, só com proteção UV400.', 'Guia do lobo', '3', 130),
  ('EM CASA', ['A JAQUETA', 'VAI ENTENDER'], 'Couro volta em junho. E beba água: se alguém do lado ficar tonto ou falar enrolado, sombra e posto médico na hora.', 'Guia do lobo', '!', 120)],
  ['QUAL FOI O SHOW', 'MAIS QUENTE', 'DA SUA VIDA?'])
