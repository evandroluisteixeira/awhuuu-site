"""Post de aniversário, 20/1/2027: 45 anos do morcego de Des Moines. Leva para a matéria publicada em 1/12."""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arte import *
OUT = os.path.join(RAIZ, 'img/posts/janeiro/ozzy-45'); TMP = '/tmp/ozzy45'
os.makedirs(TMP, exist_ok=True)
im = card_capa('src/img/capas/ozzy-des-moines-45-anos.webp', 'HÁ 45 ANOS · MONDO BIZARRO',
               [('20 DE JANEIRO', OSSO), ('DE 1982', OSSO)], 'DES MOINES · OZZY E O MORCEGO', tam=120, foco_y=0.4)
salvar(im, TMP, '01.jpg')
os.makedirs(os.path.join(OUT, 'tiktok'), exist_ok=True)
shutil.copy(os.path.join(TMP, '01.jpg'), os.path.join(OUT, '01.jpg'))
shutil.copy(os.path.join(TMP, 'tiktok', '01.jpg'), os.path.join(OUT, 'tiktok', '01.jpg'))
print('ok')
