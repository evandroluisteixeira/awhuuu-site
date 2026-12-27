#!/usr/bin/env python3
"""Vídeo da matéria para Reels do Facebook e story do Instagram (pedido do Diretor, 27/12/2026).

Pega os cartões verticais do carrossel (img/posts/<pasta>/tiktok/), apaga o "ARRASTA" da capa, fecha com um
cartão da newsletter grátis (Mapa do Draugr) e põe uma trilha da casa (riffs.py).
Saída: img/posts/video-materia/<slug>.mp4. O scripts/fila_buffer.py agenda o vídeo quando ele existe.
Uso: python3 ferramentas/video/materia_video.py <slug> <pasta> <trilha> <x do ' · ARRASTA'> [largura]
"""
import glob, os, subprocess, sys, tempfile
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F = os.path.join(R, "ferramentas", "arte", "fontes")
SEG, FIM = 3.5, 5.0


def capa(arq, x0, y0=1455, y1=1520, w=300):
    im = cv2.imread(arq)
    reg = im[y0:y1, x0:x0 + w].astype(int)
    b, g, r = reg[..., 0], reg[..., 1], reg[..., 2]
    m = ((r > 110) & (g > 70) & (r - b > 35)).astype(np.uint8) * 255
    masc = np.zeros(im.shape[:2], np.uint8)
    masc[y0:y1, x0:x0 + w] = cv2.dilate(m, np.ones((7, 7), np.uint8))
    return cv2.inpaint(im, masc, 4, cv2.INPAINT_TELEA)


def fonte(nome, t):
    return ImageFont.truetype(glob.glob(os.path.join(F, nome))[0], t)


def convite(saida):
    im = Image.new("RGB", (1080, 1920), "#0A0A0A")
    p = Image.open(os.path.join(R, "src/img/personagens/draugr.webp")).convert("RGB")
    e = 1080 / p.width
    p = p.resize((1080, round(p.height * e))).crop((0, 0, 1080, min(1080, round(p.height * e))))
    im.paste(p, (0, 170))
    base = 170 + p.height
    g = Image.linear_gradient("L").resize((1080, 520))
    im.paste(Image.new("RGB", (1080, 520), "#0A0A0A"), (0, base - 520), g)
    d = ImageDraw.Draw(im)
    a, m = fonte("Anton*", 104), fonte("SpaceMono-R*", 38)
    y = base - 130
    for t, c in (("ASSINE DE GRAÇA", "#F4D49A"), ("E GANHE O MAPA", "#F4D49A"), ("DO DRAUGR", "#D5060C")):
        d.text((540, y), t, font=a, fill=c, anchor="mt"); y += 128
    d.text((540, y + 14), "Um bilhete do lobo toda sexta", font=m, fill="#D99E62", anchor="mt")
    d.text((540, y + 80), "awhuuu.com.br/links", font=fonte("SpaceMono-B*", 50), fill="#F4D49A", anchor="mt")
    im.save(saida, quality=95)


def main():
    slug, pasta, trilha, x0 = sys.argv[1:4] + [int(sys.argv[4])]
    w = int(sys.argv[5]) if len(sys.argv) > 5 else 300
    fotos = sorted(glob.glob(os.path.join(R, "img/posts", pasta, "tiktok", "*.jpg")))
    t = tempfile.mkdtemp()
    cv2.imwrite(f"{t}/00.png", capa(fotos[0], x0, w=w))
    convite(f"{t}/99.jpg")
    seq = [(f"{t}/00.png", SEG)] + [(f, SEG) for f in fotos[1:]] + [(f"{t}/99.jpg", FIM)]
    total = sum(s for _, s in seq)
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for f, s in seq:
        cmd += ["-loop", "1", "-framerate", "30", "-t", str(s), "-i", f]
    cmd += ["-stream_loop", "-1", "-i", os.path.join(R, "ferramentas/video/trilhas", trilha + ".mp3")]
    n = len(seq)
    fil = "".join(f"[{i}:v]scale=1080:1920,setsar=1,fps=30,format=yuv420p[v{i}];" for i in range(n))
    fil += "".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0[v];"
    fil += f"[{n}:a]atrim=0:{total},loudnorm=I=-16:TP=-1.5,afade=t=out:st={total - 1.5}:d=1.5[a]"
    sai = os.path.join(R, "img/posts/video-materia"); os.makedirs(sai, exist_ok=True)
    cmd += ["-filter_complex", fil, "-map", "[v]", "-map", "[a]", "-t", str(total), "-c:v", "libx264", "-preset", "veryfast", "-crf", "23",
            "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "44100", "-b:a", "128k", "-movflags", "+faststart", f"{sai}/{slug}.mp4"]
    subprocess.run(cmd, check=True)
    print(slug, total, "s")


main()
