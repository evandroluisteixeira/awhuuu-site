"""Vídeos nativos para o TikTok (e Reels): animação + texto na tela + trilha própria.

Uso:
    python3 ferramentas/video/nativo.py roteiro.json pasta_saida/

roteiro.json é uma lista de vídeos:
[
 {
  "id": "mosh-pit",
  "clipes": [{"arquivo": "a.mp4", "inicio": 0, "duracao": 3}, {"arquivo": "b.mp4"}],
  "repetir": 1,                     # quantas vezes a sequência de clipes se repete (loop)
  "textos": [                       # cada texto aparece entre "de" e "ate" (segundos)
    {"texto": "Todo show tem esses quatro", "de": 0, "ate": 3, "pos": "topo", "tamanho": 78},
    {"texto": "Qual é você? 👇", "de": 8, "ate": 99, "pos": "base"}
  ],
  "trilha": "ferramentas/video/trilhas/punk.mp3",
  "som_original": 0.25               # volume do som da própria animação (0 = mudo)
 }
]
Saída: 1080x1920, 30 fps, H.264 + AAC. Vídeo deitado é cortado no centro (ou em "corte_x": 0..1).
"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONTES = os.path.join(RAIZ, "ferramentas/arte/fontes")
W, H = 1080, 1920


def fonte(nome, tam):
    return ImageFont.truetype(os.path.join(FONTES, nome), tam)


def quebra(txt, f, largura, d):
    linhas = []
    for par in txt.split("\n"):
        atual = ""
        for p in par.split():
            teste = (atual + " " + p).strip()
            if d.textlength(teste, font=f) <= largura:
                atual = teste
            else:
                if atual:
                    linhas.append(atual)
                atual = p
        linhas.append(atual)
    return linhas


def placa(t, caminho):
    """PNG transparente do tamanho do vídeo com o texto numa tarja."""
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    tam = t.get("tamanho", 72 if t.get("pos", "topo") == "topo" else 56)
    f = fonte("Anton-Regular.ttf", tam)
    linhas = quebra(t["texto"].upper() if t.get("caixa_alta", True) else t["texto"], f, W - 260, d)
    alt_linha = int(tam * 1.18)
    bloco = alt_linha * len(linhas) + 40
    pos = t.get("pos", "topo")
    y0 = {"topo": 230, "meio": (H - bloco) // 2, "base": H - bloco - 520}[pos]
    larg = max(d.textlength(l, font=f) for l in linhas) + 70
    x0 = (W - larg) // 2
    cor_fundo = (12, 8, 8, 215) if t.get("estilo") != "vermelho" else (170, 22, 22, 235)
    d.rounded_rectangle([x0, y0, x0 + larg, y0 + bloco], radius=18, fill=cor_fundo)
    y = y0 + 20
    for l in linhas:
        lw = d.textlength(l, font=f)
        d.text(((W - lw) / 2, y), l, font=f, fill=(244, 232, 214, 255))
        y += alt_linha
    if t.get("assinatura", True) and pos == "base":
        f2 = fonte("SpaceMono-Regular.ttf", 30)
        s = "@awhuuu.rock · awhuuu.com.br"
        d.text(((W - d.textlength(s, font=f2)) / 2, y0 + bloco + 18), s, font=f2, fill=(244, 232, 214, 230))
    img.save(caminho)


def duracao(arq):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", arq]).decode())


def tem_audio(arq):
    return bool(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", arq]).strip())


def monta(v, saida, tmp):
    partes = []
    for k, c in enumerate(v["clipes"] * v.get("repetir", 1)):
        arq = c["arquivo"]
        ini = c.get("inicio", 0)
        dur = c.get("duracao", duracao(arq) - ini)
        cx = c.get("corte_x", 0.5)
        vf = (f"scale=-2:{H},crop={W}:{H}:(iw-{W})*{cx}:0,setsar=1,fps=30" if c.get("deitado")
              else f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps=30")
        if c.get("zoom"):  # empurrão lento de câmera para imagem parada
            vf = f"scale={W*2}:-2,zoompan=z='min(zoom+0.0012,1.25)':d={int(dur*30)}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s={W}x{H}:fps=30,setsar=1"
        p = os.path.join(tmp, f"p{k}.mp4")
        entrada = ["-loop", "1", "-t", str(dur), "-i", arq] if arq.lower().endswith((".png", ".jpg", ".jpeg", ".webp")) else ["-ss", str(ini), "-t", str(dur), "-i", arq]
        audio = tem_audio(arq) if not arq.lower().endswith((".png", ".jpg", ".jpeg", ".webp")) else False
        cmd = ["ffmpeg", "-loglevel", "error", "-y", *entrada]
        if not audio:
            cmd += ["-f", "lavfi", "-t", str(dur), "-i", "anullsrc=r=44100:cl=stereo"]
        cmd += ["-vf", vf, "-map", "0:v", "-map", "0:a" if audio else "1:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-ar", "44100", "-ac", "2", "-shortest", p]
        subprocess.run(cmd, check=True)
        partes.append(p)
    lista = os.path.join(tmp, "lista.txt")
    open(lista, "w").write("".join(f"file '{p}'\n" for p in partes))
    base = os.path.join(tmp, "base.mp4")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", base], check=True)
    total = duracao(base)
    # textos
    entradas, filtros, ultimo = ["-i", base], [], "0:v"
    for k, t in enumerate(v.get("textos", [])):
        png = os.path.join(tmp, f"t{k}.png")
        placa(t, png)
        entradas += ["-i", png]
        fim = min(t.get("ate", total), total)
        filtros.append(f"[{ultimo}][{k+1}:v]overlay=0:0:enable='between(t,{t.get('de',0)},{fim})'[v{k}]")
        ultimo = f"v{k}"
    n = len(v.get("textos", [])) + 1
    trilha = os.path.join(RAIZ, v["trilha"]) if v.get("trilha") else None
    if trilha:
        entradas += ["-stream_loop", "-1", "-i", trilha]
        vol = v.get("som_original", 0.25)
        filtros.append(f"[0:a]volume={vol}[a0];[{n}:a]volume={v.get('volume_trilha', 0.9)},afade=t=out:st={max(0,total-1.2)}:d=1.2[a1];[a0][a1]amix=inputs=2:duration=first:normalize=0[a]")
        amap = "[a]"
    else:
        amap = "0:a"
    vmap = f"[{ultimo}]" if v.get("textos") else "0:v"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *entradas, "-filter_complex", ";".join(filtros) if filtros else "null",
                    "-map", vmap, "-map", amap, "-t", str(total), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", saida], check=True)
    # capa (quadro com o gancho)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", "1.2", "-i", saida, "-frames:v", "1", saida.replace(".mp4", "-capa.jpg")], check=True)


def main():
    roteiro, pasta = sys.argv[1], sys.argv[2]
    os.makedirs(pasta, exist_ok=True)
    so = set(sys.argv[3:])
    for v in json.load(open(roteiro, encoding="utf-8")):
        if so and v["id"] not in so:
            continue
        with tempfile.TemporaryDirectory() as tmp:
            out = os.path.join(pasta, v["id"] + ".mp4")
            monta(v, out, tmp)
            print(out, round(duracao(out), 1), "s")


if __name__ == "__main__":
    main()
