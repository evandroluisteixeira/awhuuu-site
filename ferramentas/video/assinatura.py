"""Assinatura sonora do Awhuuu!: o uivo do lobo sobre um acorde seco de guitarra.

Tudo sintetizado aqui (sem samples, sem direitos de terceiros), com as peças de sinistro.py.
O desenho é sempre o mesmo: acorde de Mi (E5) com distorção, e o uivo entra logo depois,
sobe, segura com vibrato e cai. Muda só o que vem antes dele, conforme o formato
(especificação do Muse, muse/entregas/2026-12-10-plano-de-som.md):

  anuncio  4 s  só a assinatura, para o fechamento de anúncios
  reel    10 s  riff de 6 s (linha Clássica, ~112 BPM) e a assinatura no fim
  bumper   6 s  gancho de palhetadas abafadas desde o primeiro quadro e a assinatura

Uso: python3 ferramentas/video/assinatura.py pasta_saida/ [anuncio|reel|bumper ...]
Grava <nome>.mp3 (estéreo, -14 LUFS, sem fade-in: anúncio começa com gancho).
"""
import os, subprocess, sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sinistro as s  # noqa: E402

SR = s.SR
rng = np.random.default_rng(1666)
MI = 4  # semitons acima do Dó grave de sinistro.py: E2


def uivo_lobo(dur=2.7, base=330.0, pico=600.0):
    """Uivo: fundamental que sobe, segura com vibrato crescente e cai; vogal 'u' e sopro."""
    n = int(SR * dur)
    t = np.arange(n) / SR
    sobe, cai = 0.38, dur - 0.75
    f = np.where(t < sobe, base + (pico - base) * np.sin(np.pi / 2 * t / sobe) ** 2, pico)
    f = np.where(t > cai, pico - (pico - base * 0.72) * np.clip((t - cai) / (dur - cai), 0, 1) ** 1.6, f)
    f = f * (1 + 0.015 * np.sin(2 * np.pi * 0.9 * t))  # deriva lenta da afinação
    vib = 0.018 * np.clip((t - 0.5) / 0.8, 0, 1) * np.sin(2 * np.pi * 5.6 * t)
    f = f * (1 + vib)
    fase = 2 * np.pi * np.cumsum(f) / SR
    voz = sum(np.sin(k * fase) / k ** 1.3 for k in range(1, 9))
    # formantes de 'u' com um pouco de 'o' (boca do lobo se abre no meio)
    abre = np.clip(np.sin(np.pi * t / dur), 0, 1)
    f1 = signal.lfilter(*signal.butter(2, [300 / (SR / 2), 700 / (SR / 2)], "band"), voz)
    f2 = signal.lfilter(*signal.butter(2, [700 / (SR / 2), 1200 / (SR / 2)], "band"), voz)
    f3 = signal.lfilter(*signal.butter(2, [2300 / (SR / 2), 3000 / (SR / 2)], "band"), voz)
    v = f1 + (0.35 + 0.45 * abre) * f2 + 0.12 * f3
    sopro = signal.lfilter(*signal.butter(2, [900 / (SR / 2), 3200 / (SR / 2)], "band"), rng.normal(0, 1, n))
    v = v + 0.05 * sopro * (0.4 + abre)
    env = np.clip(t / 0.12, 0, 1) * np.clip((dur - t) / 0.55, 0, 1) ** 1.4
    v = v * env
    return v / (np.max(np.abs(v)) + 1e-9)


def assinatura(trilha, t0, vol_uivo=0.42):
    """Acorde E5 com prato e bumbo em t0; o uivo entra 0,2 s depois, com sala grande."""
    s.guitarras(trilha, [(t0, MI, 3.2, "5", False, 1.0)], ganho=24, fuzz=0.45, vol=0.55)
    s.baixo(trilha, [(t0, MI, 2.4, "5", False, 1.0)], vol=0.5)
    s.bateria(trilha, [(t0, "k", 1.0), (t0, "c", 1.0)], vol=0.6)
    u = uivo_lobo()
    lobo = np.zeros_like(trilha)
    s.coloca(lobo, u * vol_uivo, t0 + 0.2, 0.1)
    s.coloca(lobo, u * vol_uivo * 0.35, t0 + 0.34, -0.4)  # eco do vale
    trilha += s.reverb(lobo, 0.42, 3.2)


def anuncio():
    tr = np.zeros((2, int(SR * 4.0)))
    assinatura(tr, 0.0)
    return s.reverb(tr, 0.12, 1.6)


def bumper():
    tr = np.zeros((2, int(SR * 6.0)))
    b = 60 / 150 / 2  # colcheia a 150 BPM
    ev, hits = [], []
    for i in range(6):  # gancho: palhetadas abafadas desde o quadro zero
        ev.append((i * b, MI, b, "5", True, 0.95))
        hits.append((i * b, "k" if i % 2 == 0 else "s", 0.9))
    ev.append((6 * b, MI + 3, b * 1.6, "5", False, 1.0))  # G5 de passagem
    s.guitarras(tr, ev, ganho=26, fuzz=0.5, vol=0.5)
    s.bateria(tr, hits, vol=0.55)
    assinatura(tr, 8 * b + 0.05)
    return s.reverb(tr, 0.12, 1.6)


def reel():
    tr = np.zeros((2, int(SR * 10.0)))
    bpm = 112
    c = 60 / bpm / 2
    # linha Clássica: groove em Mi, resposta em Sol e Lá
    frase = [(0, MI, 1, True), (1, MI, 1, True), (2, MI + 3, 2, False), (4, MI, 1, True), (5, MI + 5, 1, False),
             (6, MI + 5, 1, True), (7, MI + 3, 1, False)]
    ev, bx, hits = [], [], []
    for comp in range(3):
        base = comp * 8 * c
        for (p, semi, d, ab) in frase:
            ev.append((base + p * c, semi, d * c, "5", ab, 1.0))
            bx.append((base + p * c, semi, d * c, "5", ab, 1.0))
        for i in range(8):
            hits.append((base + i * c, "h", 0.5))
        hits += [(base, "k", 1.0), (base + 3 * c, "k", 0.8), (base + 4 * c, "k", 1.0), (base + 2 * c, "s", 0.9), (base + 6 * c, "s", 0.9)]
    s.guitarras(tr, ev, ganho=24, fuzz=0.4, vol=0.45)
    s.baixo(tr, bx, vol=0.45)
    s.bateria(tr, hits, vol=0.5)
    assinatura(tr, 24 * c + 0.1)
    return s.reverb(tr, 0.14, 1.8)


FORMATOS = {"anuncio": anuncio, "reel": reel, "bumper": bumper}


def grava(st, caminho):
    dur = st.shape[1] / SR
    st = s.fita(st, chiado=0.0008)
    st = st + 0.6 * signal.lfilter(*signal.butter(2, 140 / (SR / 2), "low"), st)
    st = st / (np.max(np.abs(st)) + 1e-9) * 0.9
    wav = caminho.replace(".mp3", ".wav")
    wavfile.write(wav, SR, (st.T * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af",
                    f"afade=t=out:st={dur - 0.35}:d=0.35,loudnorm=I=-14:TP=-1.0:LRA=9",
                    "-ar", "44100", "-b:a", "192k", caminho], check=True)
    os.remove(wav)


if __name__ == "__main__":
    pasta = sys.argv[1]
    os.makedirs(pasta, exist_ok=True)
    for nome in (sys.argv[2:] or FORMATOS):
        grava(FORMATOS[nome](), os.path.join(pasta, f"assinatura-{nome}.mp3"))
        print(nome)
