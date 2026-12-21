#!/usr/bin/env python3
"""Carrosséis do TikTok viram vídeo (infra:tiktok-fotos-em-video, aprovado pelo Diretor; robô feito em 21/12/2026).

Desde ~19/12 o Buffer não publica fotos nem carrosséis no TikTok (vídeo sai normal). Este robô roda no
publicar.yml antes da fila: para cada post do TikTok da fila que ainda não foi para o Buffer e só tem fotos do
próprio site, monta um vídeo vertical (1080x1920, 30 fps, H.264, áudio mudo, 3,5 s por cartão) em
img/posts/tiktok-video/<nome>.mp4. O fila_buffer.py troca as fotos por esse vídeo quando ele existe.
Se o carrossel mudar, o vídeo é refeito (fontes.json guarda a impressão das fotos de cada vídeo).

Desligar: TIKTOK_FOTOS_EM_VIDEO = False em scripts/fila_buffer.py (as fotos voltam a ir como foto).
Uso local: python3 scripts/tiktok_video.py [--listar]
"""
import datetime as dt
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fila_buffer as fb  # noqa: E402

SEG_POR_CARTAO = 3.5
PASTA = os.path.join(fb.RAIZ, "img", "posts", "tiktok-video")
FONTES = os.path.join(PASTA, "fontes.json")


def local(url):
    """URL raw do próprio repositório -> caminho no disco; outra origem -> None."""
    return os.path.join(fb.RAIZ, url[len(fb.RAW):]) if url.startswith(fb.RAW) else None


def impressao(arquivos):
    h = hashlib.sha256()
    for a in arquivos:
        h.update(os.path.basename(a).encode())
        h.update(open(a, "rb").read())
    return h.hexdigest()[:16]


def ffmpeg():
    if shutil.which("ffmpeg"):
        return "ffmpeg"
    if os.environ.get("GITHUB_ACTIONS"):
        subprocess.run("sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg >/dev/null", shell=True, check=True)
        return "ffmpeg"
    sys.exit("ffmpeg não encontrado")


def montar(fotos, saida):
    cmd = [ffmpeg(), "-y", "-loglevel", "error"]
    for f in fotos:
        cmd += ["-loop", "1", "-framerate", "30", "-t", str(SEG_POR_CARTAO), "-i", f]
    cmd += ["-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100"]
    partes = "".join(f"[{n}:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v{n}];"
                     for n in range(len(fotos)))
    filtro = partes + "".join(f"[v{n}]" for n in range(len(fotos))) + f"concat=n={len(fotos)}:v=1:a=0[v]"
    tmp = os.path.join(tempfile.mkdtemp(), "v.mp4")
    cmd += ["-filter_complex", filtro, "-map", "[v]", "-map", f"{len(fotos)}:a", "-shortest",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-profile:v", "high", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", tmp]
    subprocess.run(cmd, check=True)
    shutil.move(tmp, saida)


def main():
    if not fb.TIKTOK_FOTOS_EM_VIDEO:
        print("TIKTOK_FOTOS_EM_VIDEO desligado: nada a fazer.")
        return 0
    estado = os.path.join(fb.DADOS, "fila_estado.json")
    feitos = json.load(open(estado, encoding="utf-8")).get("itens", {}) if os.path.exists(estado) else {}
    fontes = json.load(open(FONTES, encoding="utf-8")) if os.path.exists(FONTES) else {}
    agora = fb.agora()
    feitos_agora = []
    for i in fb.montar_fila(com_video=False):
        if i["rede"] != "tiktok" or i["id"] in feitos or dt.datetime.fromisoformat(i["quando"]) < agora:
            continue
        midias = i.get("midias") or []
        if not midias or any(m.lower().endswith(".mp4") for m in midias):
            continue
        fotos = [local(m) for m in midias]
        if not all(f and os.path.exists(f) for f in fotos):
            print(f"- pulei {i['id']}: fotos fora do site")
            continue
        nome = fb.nome_video_tiktok(i["id"])
        saida = os.path.join(PASTA, nome)
        marca = impressao(fotos)
        if os.path.exists(saida) and fontes.get(nome) == marca:
            continue
        if "--listar" in sys.argv:
            print(f"- faria {nome} ({len(fotos)} cartões, {i['quando'][:16]})")
            continue
        os.makedirs(PASTA, exist_ok=True)
        montar(fotos, saida)
        fontes[nome] = marca
        feitos_agora.append(nome)
        json.dump(dict(sorted(fontes.items())), open(FONTES, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        fb.resumo(f"- vídeo do TikTok: {nome} ({len(fotos)} cartões, sai {i['quando'][:16]})")
    if not feitos_agora:
        print("Nenhum carrossel do TikTok novo para virar vídeo.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
