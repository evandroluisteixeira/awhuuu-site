"""Vídeo do podcast "Morto-Vivo Conta" com imagens que acompanham a fala.

Estrutura aprovada pelo Evandro em 17/12/2026 (awhuuu-cerebro: docs/ESTRUTURAS-DE-CONTEUDO.md, seção 3):
na tela está o que está sendo dito. Cada linha da decupagem liga um trecho do áudio a uma imagem.

Uso:
  python3 ferramentas/video/podcast_video.py DECUPAGEM.csv TRANSCRICAO.json AUDIO.mp3 SAIDA.mp4 [--vertical|--horizontal]

DECUPAGEM.csv (uma linha por imagem, em ordem):
  inicio,fim,bloco,fala,tipo,imagem,recorte,legenda,credito
  - inicio/fim: segundos do episódio (ou mm:ss). O vídeo começa no primeiro "inicio" e termina no último "fim".
  - tipo: foto | ilustracao | personagem | cartela
  - imagem: caminho no awhuuu-site (src/img/..., img/...) ou "cerebro:" + caminho no awhuuu-cerebro.
            Em "cartela", é o texto grande, com " / " separando as linhas.
  - recorte: opcional, "x0 y0 x1 y1" em frações da imagem (0 a 1), para usar um pedaço da ilustração.
  - legenda: linha curta que aparece sobre a imagem (o que é / onde). Em "cartela", é o subtítulo.
  - credito: obrigatório em foto de terceiros; aparece pequeno no canto.
TRANSCRICAO.json: saída de transcreve.py (segmentos com palavras e tempos), para a legenda queimada.

Travas (seção 3.4): pessoa real nunca é gerada por IA; sem letra de música; sem preço.
"""
import csv, json, os, re, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, '..', 'arte'))
import arte  # noqa: E402
from arte import fonte, OSSO, SANGUE, SEPIA, CINZA  # noqa: E402

RAIZ = arte.RAIZ
CEREBRO = os.environ.get('AWHUUU_CEREBRO', os.path.join(os.path.dirname(RAIZ), 'awhuuu-cerebro'))
FPS = 30

# Correções da transcrição automática (nomes próprios e palavras que o reconhecedor erra).
CORRIGE = {
    'ravem': 'lá vem', 'Roque': 'rock', 'roque': 'rock', "Hermann's": "Herman's", 'continental': 'Continental',
    'Honcos': "Ronko's", 'arrum': 'Awhuuu!', 'Morto Vivo': 'Morto-Vivo', 'morto vivo': 'Morto-Vivo',
    'Sibidibi': 'CBGB', 'Patty': 'Patti', 'Rabones': 'Ramones', 'Healy Crystal': 'Hilly Kristal', 'Healy': 'Hilly',
    'Morte vivo': 'Morto-Vivo', 'Morte Vivo': 'Morto-Vivo', 'Ed': 'Eddie', 'Burt': 'Birch', 'concerto': 'conserto', 'Aluguel': 'aluguel',
}


def seg(t):
    t = str(t).strip()
    if ':' in t:
        m, s = t.split(':')
        return int(m) * 60 + float(s)
    return float(t)


def caminho(rel):
    if rel.startswith('cerebro:'):
        return os.path.join(CEREBRO, rel[len('cerebro:'):])
    return os.path.join(RAIZ, rel.lstrip('/'))


# ---------- quadros ----------

def fundo(W, H):
    y = np.linspace(0, 1, H)[:, None]
    calor = (np.clip(1 - y / 0.5, 0, 1) * 22).astype('uint8')
    a = np.zeros((H, W, 3), dtype='uint8')
    a[..., 0] = 11 + calor[:, :1].repeat(W, 1)
    a[..., 1] = 11 + (calor[:, :1] * 0.5).astype('uint8').repeat(W, 1)
    a[..., 2] = 11
    return Image.fromarray(a).convert('RGBA')


def moldura(W, H, rotulo, ep):
    """Camada fixa: cabeçalho e rodapé. A imagem entra numa janela no meio."""
    im = fundo(W, H)
    d = ImageDraw.Draw(im)
    d.text((64, 70), 'MORTO-VIVO CONTA', font=fonte('ops', 44), fill=SEPIA)
    d.text((64, 128), f'EP. {ep} · {rotulo}'.upper(), font=fonte('mono', 26), fill=CINZA)
    arte.emblema(im, x=W - 64 - 96, y=60, tam=96)
    d.line((64, H - 150, W - 64, H - 150), fill=(48, 44, 38), width=2)
    d.text((64, H - 120), 'Episódio inteiro e a matéria: awhuuu.com.br', font=fonte('mono', 26), fill=CINZA)
    return im


def ajusta(im, w, h, recorte=None, ampliar=False):
    """Recorta (frações) e cobre w x h; foto que não cobre ganha fundo desfocado dela mesma."""
    if recorte:
        x0, y0, x1, y1 = recorte
        im = im.crop((int(x0 * im.width), int(y0 * im.height), int(x1 * im.width), int(y1 * im.height)))
    esc = max(w / im.width, h / im.height)
    if esc > 1.6 and not ampliar:  # foto pequena: encaixa inteira sobre fundo escuro  # imagem pequena demais para cobrir sem estourar: encaixa e desfoca o fundo
        f = Image.new('RGBA', (w, h), (14, 12, 11, 255))
        e = min(w / im.width, h / im.height)
        p = im.resize((int(im.width * e), int(im.height * e)), Image.LANCZOS).convert('RGBA')
        f.alpha_composite(p, ((w - p.width) // 2, (h - p.height) // 2))
        return f
    im = im.resize((int(im.width * esc + 0.5), int(im.height * esc + 0.5)), Image.LANCZOS)
    l, t = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((l, t, l + w, t + h)).convert('RGBA')


def cartela(w, h, texto, sub):
    im = Image.new('RGBA', (w, h), (18, 15, 13, 255))
    d = ImageDraw.Draw(im)
    linhas = [x.strip() for x in texto.split(' / ')]
    tam = 170
    while tam > 70 and max(d.textlength(l.upper(), font=fonte('anton', tam)) for l in linhas) > w - 140:
        tam -= 6
    f = fonte('anton', tam)
    asc, desc = f.getmetrics()
    alt = int((asc + desc) * 0.98)
    total = alt * len(linhas) + (90 if sub else 0)
    y = (h - total) // 2
    for i, l in enumerate(linhas):
        tw = d.textlength(l.upper(), font=f)
        d.text(((w - tw) / 2, y), l.upper(), font=f, fill=SANGUE if (i == len(linhas) - 1 and len(linhas) > 1) else OSSO)
        y += alt
    if sub:
        fs = fonte('mono', 34)
        y += 30
        for l in arte.quebra(d, sub, fs, w - 160):
            tw = d.textlength(l, font=fs)
            d.text(((w - tw) / 2, y), l, font=fs, fill=CINZA)
            y += 46
    return im


def legenda_sobre(im, texto, credito):
    """Faixa escura embaixo da imagem com a legenda; crédito pequeno à direita."""
    w, h = im.size
    d = ImageDraw.Draw(im)
    if texto:
        g = np.zeros((h, w, 4), dtype='uint8')
        g[..., 3] = (np.clip((np.linspace(0, 1, h) - 0.62) / 0.38, 0, 1) * 220)[:, None].astype('uint8')
        im.alpha_composite(Image.fromarray(g))
        d = ImageDraw.Draw(im)
        f = fonte('anton', 52)
        ls = arte.quebra(d, texto.upper(), f, w - 120)
        y = h - 60 - 62 * len(ls) - (30 if credito else 0)
        for l in ls:
            d.text((60, y), l, font=f, fill=OSSO)
            y += 62
    if credito:
        fc = fonte('mono', 23)
        tw = d.textlength(credito, font=fc)
        d.text((w - 36 - tw, h - 44), credito, font=fc, fill=(214, 202, 182))
    return im


# ---------- legenda queimada (ASS) ----------

def corrige(t):
    for a, b in CORRIGE.items():
        t = re.sub(r'\b' + re.escape(a) + r'\b', b, t)
    return t


def ass_legendas(trans, ini, fim, W, H, y):
    palavras = []
    for s in trans:
        for p in s.get('palavras', []):
            if p['ini'] >= ini - 0.05 and p['fim'] <= fim + 0.3:
                palavras.append(p)
    grupos, atual = [], []
    for p in palavras:
        atual.append(p)
        txt = ''.join(x['p'] for x in atual).strip()
        fim_frase = p['p'].strip()[-1:] in '.?!,'
        if len(atual) >= 4 or len(txt) > 24 or fim_frase:
            grupos.append(atual)
            atual = []
    if atual:
        grupos.append(atual)

    def ts(t):
        t = max(0, t - ini)
        return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"
    linhas = [
        '[Script Info]', 'ScriptType: v4.00+', f'PlayResX: {W}', f'PlayResY: {H}', '',
        '[V4+ Styles]',
        'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, '
        'Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
        # cor ASS é &HAABBGGRR: osso (244,212,154) -> &H009AD4F4
        f'Style: Fala,Anton,104,&H009AD4F4,&H009AD4F4,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,5,0,2,70,70,{H - y},1',
        '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
    ]
    for i, g in enumerate(grupos):
        a = g[0]['ini']
        b = grupos[i + 1][0]['ini'] if i + 1 < len(grupos) else min(g[-1]['fim'] + 0.4, fim)
        b = min(b, g[-1]['fim'] + 0.6)
        txt = corrige(''.join(x['p'] for x in g).strip()).upper()
        linhas.append(f'Dialogue: 0,{ts(a)},{ts(b)},Fala,,0,0,0,,{txt}')
    return '\n'.join(linhas) + '\n'


# ---------- montagem ----------

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    decup, transcricao, audio, saida = args[:4]
    vertical = '--horizontal' not in sys.argv
    W, H = (1080, 1920) if vertical else (1920, 1080)
    JW, JH, JY = (1080, 1180, 210) if vertical else (1240, 830, 110)  # janela da imagem
    JX = 0 if vertical else 60
    linhas = list(csv.DictReader(open(decup, encoding='utf-8')))
    meta = linhas[0]
    ep = re.search(r'ep0?(\d+)', os.path.basename(os.path.dirname(os.path.abspath(decup))) + decup)
    ep = ep.group(1) if ep else '?'
    rotulo = os.environ.get('ROTULO', '')
    trans = json.load(open(transcricao, encoding='utf-8'))
    ini0, fim0 = seg(linhas[0]['inicio']), seg(linhas[-1]['fim'])
    tmp = tempfile.mkdtemp(prefix='podvid-')
    moldura(W, H, rotulo, ep).convert('RGB').save(f'{tmp}/moldura.png')

    clipes = []
    for i, r in enumerate(linhas):
        a, b = seg(r['inicio']), seg(r['fim'])
        dur = b - a
        rec = [float(x) for x in r['recorte'].split()] if r.get('recorte', '').strip() else None
        PW, PH = int(JW * 1.08), int(JH * 1.08)  # 8% de folga para o movimento lento
        topo = Image.new('RGBA', (JW, JH), (0, 0, 0, 0))  # legenda e crédito ficam parados sobre a imagem que anda
        if r['tipo'] == 'cartela':
            camada = cartela(PW, PH, r['imagem'], r.get('legenda', ''))
        else:
            base = Image.open(caminho(r['imagem'])).convert('RGB')
            camada = ajusta(base, PW, PH, rec, ampliar=r['tipo'] != 'foto')
            topo = legenda_sobre(topo, r.get('legenda', ''), r.get('credito', ''))
        camada.convert('RGB').save(f'{tmp}/c{i:02d}.png')
        topo.save(f'{tmp}/t{i:02d}.png')
        # movimento lento alternado: desce, sobe, vai à direita, à esquerda
        dx, dy = PW - JW, PH - JH
        mov = [(f'{dx}/2', f'{dy}*t/{dur:.3f}'), (f'{dx}/2', f'{dy}*(1-t/{dur:.3f})'),
               (f'{dx}*t/{dur:.3f}', f'{dy}/2'), (f'{dx}*(1-t/{dur:.3f})', f'{dy}/2')][i % 4]
        out = f'{tmp}/v{i:02d}.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', f'{tmp}/moldura.png',
                        '-loop', '1', '-framerate', str(FPS), '-i', f'{tmp}/c{i:02d}.png',
                        '-loop', '1', '-framerate', str(FPS), '-i', f'{tmp}/t{i:02d}.png',
                        '-filter_complex', f'[1:v]crop={JW}:{JH}:x=\'{mov[0]}\':y=\'{mov[1]}\'[j];[0:v][j]overlay={JX}:{JY}:shortest=1[k];[k][2:v]overlay={JX}:{JY}:shortest=1,format=yuv420p',
                        '-t', f'{dur:.3f}', '-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', out], check=True)
        clipes.append(out)

    with open(f'{tmp}/lista.txt', 'w') as f:
        for c in clipes:
            f.write(f"file '{c}'\n")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/lista.txt', '-c', 'copy', f'{tmp}/imagem.mp4'], check=True)
    leg_y = JY + JH + (150 if vertical else -40)
    open(f'{tmp}/fala.ass', 'w', encoding='utf-8').write(ass_legendas(trans, ini0, fim0, W, H, leg_y + 60))
    fontes_dir = os.path.join(AQUI, '..', 'arte', 'fontes')
    dur = fim0 - ini0
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/imagem.mp4', '-ss', f'{ini0:.3f}', '-t', f'{dur:.3f}', '-i', audio,
                    '-filter_complex', f"[0:v]ass={tmp}/fala.ass:fontsdir={fontes_dir}[v];"
                                       f"[1:a]afade=t=in:d=0.3,afade=t=out:st={max(0, dur - 1.2):.3f}:d=1.2[a]",
                    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k',
                    '-movflags', '+faststart', '-shortest', saida], check=True)
    print('ok', saida, f'{dur:.1f}s', len(linhas), 'imagens')


if __name__ == '__main__':
    main()
