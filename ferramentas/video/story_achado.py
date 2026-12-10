"""Versão story dos vídeos do achado do lobo (10/12, pedido do Evandro: link e mensagem no story).

No story não há comentário: a chamada vira "RESPONDE LOBO" (o Beacons responde a resposta do story,
regra "Story & DM" com a palavra LOBO, mandando o link /ir/hoje/ no direct) e o preço sai do vídeo
(carimbo com o tipo do produto). Grava img/posts/achados/story/<id>.mp4.

Uso: python3 ferramentas/video/story_achado.py            -> achados de hoje em diante que ainda não têm story
     python3 ferramentas/video/story_achado.py <id> [...]  -> só esses (refaz)
"""
import datetime as dt, json, os, re, subprocess, sys, tempfile

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SAIDA = os.path.join(RAIZ, 'img', 'posts', 'achados', 'story')
BRT = dt.timezone(dt.timedelta(hours=-3))


def selo(a):
    if a.get('selo'):
        return a['selo']
    n = (a.get('nome', '') + ' ' + a.get('detalhe', '')).lower()
    if re.search(r'\bvinil\b|\blp\b', n):
        return 'VINIL'
    if re.search(r'\bcd\b', n):
        return 'CD'
    return 'ACHADO'


def ficha_story(a):
    f = dict(a)
    f['chamada'] = 'RESPONDE LOBO'
    f['linha_cta'] = 'o link chega no seu direct'
    f['selo'] = selo(a)
    f.pop('preco', None)
    return f


def main():
    ids = set(sys.argv[1:])
    dados = json.load(open(os.path.join(RAIZ, 'src', '_data', 'achadosDoLobo.json'), encoding='utf-8'))
    agora = dt.datetime.now(BRT)
    os.makedirs(SAIDA, exist_ok=True)
    fazer = []
    for a in dados['achados']:
        if ids and a['id'] not in ids:
            continue
        if not ids:
            if dt.datetime.fromisoformat(a['data']) + dt.timedelta(hours=5) < agora:
                continue
            if os.path.exists(os.path.join(SAIDA, a['id'] + '.mp4')):
                continue
        fazer.append(ficha_story(a))
    if not fazer:
        print('nada a fazer'); return
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as t:
        json.dump(fazer, t, ensure_ascii=False)
    try:
        subprocess.run([sys.executable, os.path.join(RAIZ, 'ferramentas', 'video', 'produto.py'), t.name, SAIDA], check=True, cwd=RAIZ)
    finally:
        os.remove(t.name)
    for f in fazer:
        capa = os.path.join(SAIDA, f['id'] + '-capa.jpg')
        if os.path.exists(capa):
            os.remove(capa)
        print('story', f['id'])


if __name__ == '__main__':
    main()
