"""Anima uma ilustração parada da casa para o nativo.py: câmera lenta, luz que oscila, fumaça e brasas.

Uso: python3 ferramentas/video/anima_capa.py IMAGEM SAIDA.mp4 [segundos] [centro_x 0..1] [zoom_x 0..1] [zoom_y 0..1]
  centro_x: onde recortar o 9:16; zoom_x/zoom_y: ponto para onde a câmera caminha.
"""
import subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

W, H, FPS = 1080, 1920, 30
arq, saida = sys.argv[1:3]
v = [float(x) for x in sys.argv[3:]] + [None] * 4
seg, cx, zx, zy = v[0] or 8.0, 0.5 if v[1] is None else v[1], 0.5 if v[2] is None else v[2], 0.5 if v[3] is None else v[3]
im = Image.open(arq).convert("RGB")
e = max(W / im.width, H / im.height)
im = im.resize((round(im.width * e), round(im.height * e)), Image.LANCZOS)
x = int((im.width - W) * cx)
im = im.crop((x, 0, x + W, H))
n = int(seg * FPS)
rng = np.random.default_rng(13)


def nuvem(w, h):
    a = np.zeros((h, w))
    for k, p in ((6, 1.0), (14, 0.5), (34, 0.25)):
        r = Image.fromarray((rng.random((k * 2, k)) * 255).astype("uint8")).resize((w, h), Image.BICUBIC)
        a += np.asarray(r, float) / 255 * p
    return np.clip((a - a.mean()) / a.std() * 0.35, 0, 1)


f1, f2 = nuvem(W // 2, H), nuvem(W // 2, H)  # meia resolução, anda para cima e dá a volta
f1 = np.minimum(f1, f1[::-1]) + 0.5 * f1
luz = np.convolve(rng.random(n + 20), np.ones(7) / 7, "same")[10:10 + n]
luz = 0.92 + 0.22 * (luz - luz.min()) / (luz.max() - luz.min())
brasas = np.stack([rng.random(46) * W, rng.random(46) * H, 90 + rng.random(46) * 190, rng.random(46) * 6.28, 2 + rng.random(46) * 4], 1)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p", saida], stdin=subprocess.PIPE)
for i in range(n):
    t = i / FPS
    z = 1 + 0.20 * (i / (n - 1)) ** 0.85
    lw, lh = W / z, H / z
    x0, y0 = (W - lw) * zx, (H - lh) * zy
    q = np.asarray(im.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + lw, y0 + lh)), float) * luz[i]
    fum = np.roll(f1, -int(t * 70), 0) * 0.6 + np.roll(f2, (-int(t * 120), int(t * 14)), (0, 1)) * 0.6
    fum = np.asarray(Image.fromarray((np.clip(fum, 0, 1) * 255).astype("uint8")).resize((W, H)), float)[..., None] / 255
    fum = fum * 0.34 * np.linspace(0.35, 1, H)[:, None, None]
    q = q * (1 - fum) + np.array([226, 200, 160.0]) * fum
    b = Image.new("L", (W, H), 0)
    px = np.zeros((H, W), "uint8")
    for bx, by, vel, fase, r in brasas:
        yy, xx, r = int((by - vel * t) % H), int((bx + 26 * np.sin(t * 2 + fase)) % W), int(r)
        px[max(0, yy - r):yy + r, max(0, xx - r):xx + r] = 255
    g = np.asarray(Image.fromarray(px).filter(ImageFilter.GaussianBlur(3)), float)[..., None] / 255
    q = q + g * np.array([255, 120, 40.0])
    p.stdin.write(np.clip(q, 0, 255).astype("uint8").tobytes())
p.stdin.close()
p.wait()
print(saida, seg, "s")
