"""Fábrica de vídeos de produto do Awhuuu! (sem IA na hora de rodar).

Monta um vídeo vertical 1080x1920 de ~9 s a partir de uma ficha:
foto do produto, nome, preço, loja e um personagem do Awhuuu! no fundo.

Uso:
    python3 ferramentas/video/produto.py fichas.json pasta_de_saida/

fichas.json é uma lista de objetos:
    {
      "id": "queen-ii",                 # nome do arquivo
      "gancho": "ACHADO DO LOBO",       # faixa do alto (curta)
      "nome": "Queen II",               # nome do produto (Anton, até 3 linhas)
      "detalhe": "CD duplo remasterizado",
      "preco": "R$ 133",
      "loja": "na Amazon",
      "foto": "https://... ou caminho no repositório",
      "personagem": "src/img/personagens/vampira-loja-de-discos.webp",
      "chamada": "LINK NA BIO"          # opcional
    }

Grava <id>.mp4 e <id>-capa.jpg (quadro para capa do Reels/TikTok).
Precisa de: Pillow, numpy, ffmpeg e as fontes de ferramentas/arte/fontes.
"""
import io, json, os, subprocess, sys, urllib.request

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
sys.path.insert(0, os.path.join(RAIZ, 'ferramentas', 'arte'))
from arte import fonte, OSSO, SANGUE, SEPIA, CINZA  # noqa: E402

W, H, FPS, DUR = 1080, 1920, 30, 9.0
M = 72


def abrir(ref):
    if ref.startswith('http'):
        req = urllib.request.Request(ref, headers={'User-Agent': 'Mozilla/5.0'})
        dados = urllib.request.urlopen(req, timeout=30).read()
        return Image.open(io.BytesIO(dados)).convert('RGBA')
    return Image.open(os.path.join(RAIZ, ref)).convert('RGBA')


def cobrir(im, w, h, foco_y=0.35):
    esc = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * esc + .5), int(im.height * esc + .5)), Image.LANCZOS)
    l = (im.width - w) // 2
    t = int((im.height - h) * foco_y)
    return im.crop((l, t, l + w, t + h))


def conter(im, w, h):
    esc = min(w / im.width, h / im.height)
    return im.resize((int(im.width * esc + .5), int(im.height * esc + .5)), Image.LANCZOS)


def ease(t):
    t = min(max(t, 0.0), 1.0)
    return 1 - (1 - t) ** 3


def quebra(d, txt, f, maxw):
    linhas, atual = [], ''
    for p in txt.split():
        t = (atual + ' ' + p).strip()
        if d.textlength(t, font=f) <= maxw or not atual:
            atual = t
        else:
            linhas.append(atual)
            atual = p
    if atual:
        linhas.append(atual)
    return linhas


class Video:
    def __init__(self, ficha):
        self.f = ficha
        # fundo: personagem um pouco maior que a tela, para o zoom lento
        p = abrir(ficha['personagem']).convert('RGB')
        self.fundo = cobrir(p, int(W * 1.12), int(H * 1.12), ficha.get('foco_y', 0.3))
        g = np.zeros((H, W, 4), 'uint8')
        y = np.linspace(0, 1, H)[:, None]
        g[..., 3] = (np.clip(0.30 + 0.55 * y ** 1.4, 0, 0.9) * 255).astype('uint8')
        self.veu = Image.fromarray(np.repeat(g, 1, axis=0))
        # foto do produto num quadro de papel
        foto = abrir(ficha['foto'])
        if foto.mode == 'RGBA':
            branco = Image.new('RGBA', foto.size, (255, 255, 255, 255))
            branco.alpha_composite(foto)
            foto = branco
        self.foto = conter(foto, 600, 600).convert('RGB')
        fw, fh = self.foto.size
        quadro = Image.new('RGB', (fw + 36, fh + 36), OSSO)
        quadro.paste(self.foto, (18, 18))
        sombra = Image.new('RGBA', (quadro.width + 80, quadro.height + 80), (0, 0, 0, 0))
        ImageDraw.Draw(sombra).rectangle((40, 52, 40 + quadro.width, 52 + quadro.height), fill=(0, 0, 0, 200))
        sombra = sombra.filter(ImageFilter.GaussianBlur(22))
        sombra.alpha_composite(quadro.convert('RGBA'), (40, 40))
        self.quadro = sombra
        rng = np.random.default_rng(7)
        self.grao = rng.normal(0, 6, (H, W, 1)).astype(np.int16)

    def quadro_em(self, t):
        f = self.f
        # fundo com zoom lento
        z = 1.0 + 0.06 * (t / DUR)
        bw, bh = int(W * z), int(H * z)
        fundo = self.fundo.resize((bw, bh), Image.BILINEAR)
        l, tp = (bw - W) // 2, (bh - H) // 2
        im = fundo.crop((l, tp, l + W, tp + H)).convert('RGBA')
        im.alpha_composite(self.veu)
        d = ImageDraw.Draw(im)

        # faixa do alto
        a = ease(t / 0.4)
        fk = fonte('ops', 46)
        txt = f.get('gancho', 'ACHADO DO LOBO').upper()
        tw = d.textlength(txt, font=fk)
        x = (W - tw) / 2
        y = 150 - int(40 * (1 - a))
        d.rectangle((x - 26, y - 14, x + tw + 26, y + 66), fill=SANGUE + (int(255 * a),))
        d.text((x, y), txt, font=fk, fill=OSSO + (int(255 * a),))

        # foto: entra subindo e crescendo, depois respira
        a = ease((t - 0.15) / 0.6)
        if a > 0:
            esc = (0.82 + 0.18 * a) * (1 + 0.025 * np.sin(max(t - 0.75, 0) * 1.6))
            q = self.quadro.resize((int(self.quadro.width * esc), int(self.quadro.height * esc)), Image.BILINEAR)
            if a < 1:
                q.putalpha(q.getchannel('A').point(lambda v: int(v * a)))
            cx, cy = W // 2, 590 + int(80 * (1 - a))
            im.alpha_composite(q, (cx - q.width // 2, cy - q.height // 2))

        # nome do produto
        a = ease((t - 0.7) / 0.5)
        if a > 0:
            fn = fonte('anton', 100)
            linhas = quebra(d, f['nome'].upper(), fn, W - 2 * M)[:3]
            y = 940 + int(30 * (1 - a))
            for ln in linhas:
                lw = d.textlength(ln, font=fn)
                d.text(((W - lw) / 2, y), ln, font=fn, fill=OSSO + (int(255 * a),))
                y += 108
            if f.get('detalhe'):
                fd = fonte('mono', 36)
                for ln in quebra(d, f['detalhe'], fd, W - 2 * M)[:2]:
                    lw = d.textlength(ln, font=fd)
                    d.text(((W - lw) / 2, y + 10), ln, font=fd, fill=SEPIA + (int(255 * a),))
                    y += 46
            self.y_preco = y + 40

        # preço: carimbo
        a = ease((t - 1.4) / 0.35)
        if a > 0 and hasattr(self, 'y_preco'):
            fp = fonte('anton', 140)
            txt = f['preco']
            tw = d.textlength(txt, font=fp)
            etq = Image.new('RGBA', (int(tw + 90), 196), (0, 0, 0, 0))
            de = ImageDraw.Draw(etq)
            de.rectangle((0, 0, etq.width, etq.height), fill=SANGUE + (255,))
            de.text((45, 2), txt, font=fp, fill=OSSO)
            esc = 1.5 - 0.5 * a
            etq = etq.rotate(-4, expand=True, resample=Image.BICUBIC)
            etq = etq.resize((int(etq.width * esc), int(etq.height * esc)), Image.BILINEAR)
            if a < 1:
                etq.putalpha(etq.getchannel('A').point(lambda v: int(v * a)))
            im.alpha_composite(etq, (W // 2 - etq.width // 2, self.y_preco))
            fl = fonte('mono', 34)
            loja = f.get('loja', '')
            if loja:
                lw = d.textlength(loja, font=fl)
                d.text(((W - lw) / 2, self.y_preco + etq.height + 10), loja, font=fl, fill=OSSO + (int(255 * a),))

        # chamada final, pulsando (fica acima da área dos botões do TikTok/Reels)
        a = ease((t - 2.4) / 0.5)
        if a > 0:
            pul = 1 + 0.04 * np.sin(t * 6)
            fc = fonte('anton', int(76 * pul))
            txt = f.get('chamada', 'LINK NA BIO')
            tw = d.textlength(txt, font=fc)
            y = 1545 - int(76 * pul) // 2
            d.text(((W - tw) / 2, y), txt, font=fc, fill=OSSO + (int(255 * a),))
            fu = fonte('mono', 30)
            u = '@awhuuu.rock · awhuuu.com.br/links'
            uw = d.textlength(u, font=fu)
            d.text(((W - uw) / 2, 1640), u, font=fu, fill=CINZA + (int(255 * a),))

        arr = np.asarray(im.convert('RGB')).astype(np.int16)
        arr = np.clip(arr + self.grao, 0, 255).astype('uint8')
        return arr


def render(ficha, saida):
    os.makedirs(saida, exist_ok=True)
    v = Video(ficha)
    mp4 = os.path.join(saida, ficha['id'] + '.mp4')
    cmd = ['ffmpeg', '-y', '-loglevel', 'error',
           '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
           '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
           '-shortest', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24',
           '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', mp4]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n = int(DUR * FPS)
    capa = None
    for i in range(n):
        q = v.quadro_em(i / FPS)
        if i == int(3.5 * FPS):
            capa = q
        p.stdin.write(q.tobytes())
    p.stdin.close()
    p.wait()
    Image.fromarray(capa).save(os.path.join(saida, ficha['id'] + '-capa.jpg'), quality=90)
    return mp4


if __name__ == '__main__':
    fichas = json.load(open(sys.argv[1]))
    for fi in fichas:
        print(render(fi, sys.argv[2]))
