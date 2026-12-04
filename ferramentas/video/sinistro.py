"""Trilhas sombrias do Awhuuu!, geradas aqui (sem samples, sem direitos de terceiros).

Mais orgânico que riffs.py: afinação baixa (Dó grave), duas guitarras gravadas em dobro
(uma em cada lado, com tempo e afinação levemente diferentes), distorção em dois estágios
(válvula + fuzz), caixa de amplificador, sala de reverb, microfonia, chiado de fita e
bateria humanizada. Escalas com semitom e trítono.

Uso: python3 ferramentas/video/sinistro.py pasta_saida/ [nome ...]
Grava <nome>.mp3 (30 s, estéreo, -14 LUFS).
"""
import os, subprocess, sys
import numpy as np
from scipy import signal

SR = 44100
rng = np.random.default_rng(1313)
C2 = 65.41  # corda mais grave afinada em Dó


def hz(semi, oit=0):
    return C2 * 2 ** ((semi + 12 * oit) / 12)


# ---------- guitarra ----------
def corda(freq, dur, abafada=False, vel=1.0):
    """Karplus-Strong vetorizado (lfilter), com posição da palheta e leve desafinação."""
    n = int(SR * dur)
    freq *= 2 ** (rng.normal(0, 4) / 1200)  # ±4 cents: duas pessoas nunca afinam igual
    N = SR / freq
    Ni = int(N)
    frac = N - Ni
    exc = rng.uniform(-1, 1, int(N) + 2) * vel
    pos = max(1, int(N * 0.13))  # palheta perto da ponte
    exc = exc - np.roll(exc, pos)
    if abafada:
        exc = signal.lfilter([0.3], [1, -0.7], exc)
    x = np.zeros(n)
    x[: len(exc)] = exc
    g = 0.9935 if abafada else 0.99965
    # y[n] = x[n] + g * média(y[n-N], y[n-N-1]): a média de dois pontos é o passa-baixa da corda.
    # O meio atraso extra da média é compensado tirando meia amostra do comprimento.
    Ni = max(2, int(round(N - 0.5)))
    a = np.zeros(Ni + 2)
    a[0] = 1
    a[Ni] = -g * 0.5
    a[Ni + 1] = -g * 0.5
    y = signal.lfilter([1], a, x)
    if abafada:
        y *= np.exp(-np.arange(n) / (SR * 0.09))
    fade = min(n, int(SR * 0.012))
    y[-fade:] *= np.linspace(1, 0, fade)
    return y


def acorde(semi, dur, tipo="5", abafada=False, vel=1.0, oit=0):
    notas = {"5": [0, 7, 12], "1": [0, 12], "b5": [0, 6, 12], "m": [0, 7, 12, 15]}[tipo]
    out = np.zeros(int(SR * dur))
    for k, iv in enumerate(notas):
        atraso = int(SR * 0.006 * k)  # palhetada de cima pra baixo
        c = corda(hz(semi + iv, oit), dur, abafada, vel * (1 - 0.12 * k))
        out[atraso:] += c[: len(out) - atraso]
    return out


def amp(x, ganho=28, fuzz=0.6):
    """Pré-EQ, válvula assimétrica, fuzz, caixa 4x12."""
    b, a = signal.butter(2, 90 / (SR / 2), "high")
    x = signal.lfilter(b, a, x)
    x = x + 0.6 * signal.lfilter(*signal.butter(2, [600 / (SR / 2), 1600 / (SR / 2)], "band"), x)
    x = np.tanh(ganho * x + 0.15) - np.tanh(0.15)  # válvula: assimétrica
    x = (1 - fuzz) * x + fuzz * np.clip(3 * x, -1, 1)  # fuzz por cima
    # caixa: corta agudo cedo, ressonância grave, vale em 2,7 kHz
    x = signal.lfilter(*signal.butter(6, 3400 / (SR / 2), "low"), x)
    x = signal.lfilter(*signal.butter(2, 75 / (SR / 2), "high"), x)
    w0 = 2 * np.pi * 115 / SR
    al = np.sin(w0) / 2 / 2.5
    A = 10 ** (5 / 40)
    bb = [1 + al * A, -2 * np.cos(w0), 1 - al * A]
    aa = [1 + al / A, -2 * np.cos(w0), 1 - al / A]
    x = signal.lfilter(bb, aa, x)
    bn, an = signal.iirnotch(2700 / (SR / 2), 1.2)
    return signal.lfilter(bn, an, x)


# ---------- bateria ----------
def bumbo(vel=1.0):
    t = np.arange(int(SR * 0.6)) / SR
    f = 48 + 110 * np.exp(-t * 35)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    s += 0.3 * rng.normal(0, 1, len(t)) * np.exp(-t * 180)
    return np.tanh(2 * s) * vel


def caixa(vel=1.0):
    t = np.arange(int(SR * 0.5)) / SR
    tom = np.sin(2 * np.pi * 185 * t) * np.exp(-t * 22)
    ruido = signal.lfilter(*signal.butter(2, [1200 / (SR / 2), 6000 / (SR / 2)], "band"), rng.normal(0, 1, len(t))) * np.exp(-t * 11)
    return np.tanh(1.6 * (0.6 * tom + 0.9 * ruido)) * vel


def prato(vel=1.0, dur=3.0):
    t = np.arange(int(SR * dur)) / SR
    r = signal.lfilter(*signal.butter(2, 5000 / (SR / 2), "high"), rng.normal(0, 1, len(t)))
    r = signal.lfilter(*signal.butter(2, 9000 / (SR / 2), "low"), r)
    return r * np.exp(-t * 1.6) * 0.22 * vel


def chimbal(vel=1.0, aberto=False):
    t = np.arange(int(SR * (0.35 if aberto else 0.08))) / SR
    r = signal.lfilter(*signal.butter(2, 7000 / (SR / 2), "high"), rng.normal(0, 1, len(t)))
    return r * np.exp(-t * (8 if aberto else 60)) * 0.18 * vel


def tom(freq, vel=1.0):
    t = np.arange(int(SR * 0.8)) / SR
    f = freq * (1 + 0.4 * np.exp(-t * 20))
    return np.tanh(1.5 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5)) * vel


# ---------- sala e acabamento ----------
def sala(dur=2.4, brilho=3500):
    n = int(SR * dur)
    t = np.arange(n) / SR
    ir = []
    for _ in range(2):
        r = rng.normal(0, 1, n) * np.exp(-t * 6.9 / dur)
        r = signal.lfilter(*signal.butter(1, brilho / (SR / 2), "low"), r)
        r[: int(SR * 0.012)] = 0  # pré-atraso
        ir.append(r / np.sqrt(np.sum(r ** 2)))
    return ir


def reverb(st, mix=0.25, dur=2.4):
    irL, irR = sala(dur)
    L = signal.fftconvolve(st[0], irL)[: st.shape[1]]
    R = signal.fftconvolve(st[1], irR)[: st.shape[1]]
    return (1 - mix) * st + mix * np.vstack([L, R]) * 3


def coloca(trilha, som, t, pan=0.0):
    i = max(0, int(t * SR))
    if i >= trilha.shape[1]:
        return
    s = som[: trilha.shape[1] - i]
    trilha[0, i: i + len(s)] += s * np.sqrt((1 - pan) / 2)
    trilha[1, i: i + len(s)] += s * np.sqrt((1 + pan) / 2)


def humano(t, ms=12):
    return t + rng.normal(0, ms / 1000)


def fita(st, chiado=0.0012, wow=0.0015):
    n = st.shape[1]
    hiss = signal.lfilter(*signal.butter(1, 3000 / (SR / 2), "high"), rng.normal(0, 1, (2, n))) * chiado
    hum = 0.0025 * np.sin(2 * np.pi * 60 * np.arange(n) / SR)
    # wow: desliza a leitura de leve, como fita velha
    idx = np.arange(n) + wow * SR * np.sin(2 * np.pi * 0.55 * np.arange(n) / SR) / (2 * np.pi * 0.55)
    idx = np.clip(idx, 0, n - 1)
    out = np.vstack([np.interp(idx, np.arange(n), st[c]) for c in range(2)])
    return out + hiss + hum


def microfonia(semi, dur, oit=2):
    t = np.arange(int(SR * dur)) / SR
    env = np.clip(t / (dur * 0.7), 0, 1) ** 2
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t) * env
    s = np.sin(2 * np.pi * np.cumsum(hz(semi, oit) * vib) / SR) * env
    return s * 0.08


def guitarras(trilha, eventos, ganho=28, fuzz=0.6, vol=0.5):
    """eventos: (tempo, semi, dur, tipo, abafada, vel). Duas tomadas, uma em cada lado."""
    for lado, pan in ((0, -0.85), (1, 0.85)):
        seca = np.zeros(trilha.shape[1])
        for (t, semi, dur, tipo, abaf, vel) in eventos:
            s = acorde(semi, dur + (0.02 if abaf else 0.25), tipo, abaf, vel * rng.uniform(0.85, 1.0))
            i = max(0, int(humano(t, 9) * SR))
            if 0 <= i < len(seca):
                s = s[: len(seca) - i]
                seca[i: i + len(s)] += s
        sinal = amp(seca * 0.35, ganho, fuzz)
        coloca(trilha, sinal * vol, 0, pan)


def baixo(trilha, eventos, vol=0.6):
    seco = np.zeros(trilha.shape[1])
    for (t, semi, dur, tipo, abaf, vel) in eventos:
        s = corda(hz(semi, -1), dur + 0.1, abaf, vel)
        i = max(0, int(humano(t, 6) * SR))
        if 0 <= i < len(seco):
            s = s[: len(seco) - i]
            seco[i: i + len(s)] += s
    seco = np.tanh(6 * seco) * 0.6
    seco = signal.lfilter(*signal.butter(3, 900 / (SR / 2), "low"), seco)
    coloca(trilha, seco * vol, 0, 0)


def bateria(trilha, hits, vol=0.55, pan_prato=0.4):
    for (t, peca, vel) in hits:
        som = {"k": lambda: bumbo(vel), "s": lambda: caixa(vel), "c": lambda: prato(vel), "h": lambda: chimbal(vel),
               "ho": lambda: chimbal(vel, True), "t1": lambda: tom(140, vel), "t2": lambda: tom(95, vel)}[peca]()
        pan = {"c": pan_prato, "h": -0.3, "ho": -0.3, "t1": 0.25, "t2": -0.25}.get(peca, 0)
        coloca(trilha, som * vol, humano(t, 7), pan)


# ---------- as trilhas ----------
DUR = 30.0


def nova():
    return np.zeros((2, int(SR * DUR)))


def funeral():
    """Doom lento (60 bpm): Dó, Ré bemol, trítono. Para histórias bizarras e boatos."""
    tr = nova()
    b = 1.0  # segundos por tempo
    frase = [(0, 2, "5"), (1, 1, "5"), (0, 0.5, "5"), (6, 0.5, "b5"), (3, 2, "5"), (2, 1, "5"), (1, 1, "5")]
    ev, t = [], 0.0
    while t < DUR - 4:
        for semi, d, tp in frase:
            ev.append((t, semi, d * b, tp, False, 1.0))
            t += d * b
    ev.append((t, 0, 4, "5", False, 1.0))
    guitarras(tr, ev, ganho=34, fuzz=0.7)
    baixo(tr, ev)
    hits, k = [], 0.0
    while k < DUR - 2:
        hits += [(k, "k", 1.0), (k, "c", 0.9), (k + 2 * b, "s", 1.0), (k + 2.5 * b, "k", 0.8),
                 (k + 4 * b, "k", 1.0), (k + 6 * b, "s", 1.0), (k + 7 * b, "t1", 0.6), (k + 7.5 * b, "t2", 0.8)]
        k += 8 * b
    bateria(tr, hits)
    coloca(tr, microfonia(6, 6), 22, 0.6)
    return reverb(tr, 0.28, 2.8)


def matilha():
    """Hardcore sombrio (165 bpm, d-beat): para roda punk e caos."""
    tr = nova()
    b = 60 / 165
    ev, t = [], 0.12
    frase = [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 6, 6, 5, 5]
    while t < DUR - 2:
        for k, semi in enumerate(frase):
            abaf = k % 4 != 0 and semi == 0
            ev.append((t, semi, b / 2 * 0.95, "5", abaf, 1.0 if not abaf else 0.8))
            t += b / 2
    guitarras(tr, ev, ganho=40, fuzz=0.8, vol=0.45)
    baixo(tr, ev, 0.5)
    hits, k = [], 0.12
    while k < DUR - 1:
        hits += [(k, "c", 0.8)]
        for i in range(8):
            tt = k + i * b
            hits += [(tt, "k", 0.95), (tt + b / 2, "s", 0.9 if i % 2 else 0.7), (tt, "h", 0.5)]
        k += 8 * b
    bateria(tr, hits, 0.5)
    return reverb(tr, 0.18, 1.6)


def pantano():
    """Sludge arrastado (78 bpm, meio-tempo) com balanço: estrada, bonde, fita."""
    tr = nova()
    b = 60 / 78
    sw = 0.62  # swing
    frase = [(0, 1.0, "5", False), (0, sw * 0.5, "5", True), (3, (1 - sw) * 0.5 + 0.5, "5", False), (5, 0.5, "5", False),
             (6, 0.5, "b5", False), (5, 1.0, "5", False), (3, 0.5, "5", False), (0, 0.5, "5", True), (0, 0.5, "5", True)]
    ev, t = [], 0.0
    while t < DUR - 3:
        for semi, d, tp, ab in frase:
            ev.append((t, semi, d * b, tp, ab, 0.95))
            t += d * b
    guitarras(tr, ev, ganho=26, fuzz=0.5)
    baixo(tr, ev)
    hits, k = [], 0.0
    while k < DUR - 1:
        hits += [(k, "k", 1.0), (k, "c", 0.7), (k + b * 1.0, "s", 0.95), (k + b * 1.5, "k", 0.7), (k + b * 2, "k", 0.9),
                 (k + b * 3, "s", 1.0), (k + b * 3.62, "t2", 0.5)]
        for i in range(8):
            hits.append((k + i * b / 2 + (b / 2 * (sw - 0.5) if i % 2 else 0), "h", 0.35))
        k += 4 * b
    bateria(tr, hits)
    return reverb(tr, 0.24, 2.2)


def uivo():
    """Ambiente noturno (Rádio do Lobo): guitarra quase limpa em arpejo menor, drone e microfonia."""
    tr = nova()
    b = 60 / 64
    arp = [0, 7, 12, 15, 14, 12, 7, 3, 8, 15, 20, 15, 12, 8, 6, 3]
    seca = np.zeros(tr.shape[1])
    t = 0.3
    k = 0
    while t < DUR - 2:
        semi = arp[k % len(arp)]
        s = corda(hz(semi, 1), 3.0, False, 0.7)
        i = max(0, int(humano(t, 15) * SR))
        s = s[: len(seca) - i]
        seca[i: i + len(s)] += s
        t += b / 2
        k += 1
    g = amp(seca * 0.12, ganho=4, fuzz=0.05)
    trem = 1 - 0.35 * (0.5 + 0.5 * np.sin(2 * np.pi * 4.3 * np.arange(len(g)) / SR))
    coloca(tr, g * trem * 0.5, 0, -0.3)
    # drone grave e vento
    n = tr.shape[1]
    tt = np.arange(n) / SR
    drone = np.tanh(2 * np.sin(2 * np.pi * hz(0, -1) * tt)) * 0.06 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * tt))
    vento = signal.lfilter(*signal.butter(2, [200 / (SR / 2), 900 / (SR / 2)], "band"), np.cumsum(rng.normal(0, 1, n)) * 0.002)
    vento *= (0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * tt)) * 0.4
    coloca(tr, drone, 0, 0)
    coloca(tr, vento, 0, 0.5)
    coloca(tr, microfonia(3, 7, 2), 11, 0.5)
    coloca(tr, microfonia(6, 6, 2), 21, -0.5)
    return reverb(tr, 0.45, 4.0)


TRILHAS = {"funeral": funeral, "matilha": matilha, "pantano": pantano, "uivo": uivo}


def grava(st, caminho):
    st = fita(st)
    graves = signal.lfilter(*signal.butter(2, 140 / (SR / 2), "low"), st)
    st = st + 0.8 * graves
    st = st - 0.45 * signal.lfilter(*signal.butter(2, 5000 / (SR / 2), "high"), st)
    st = st / (np.max(np.abs(st)) + 1e-9) * 0.9
    wav = caminho.replace(".mp3", ".wav")
    from scipy.io import wavfile
    wavfile.write(wav, SR, (st.T * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af",
                    f"afade=t=in:d=0.03,afade=t=out:st={DUR-1.5}:d=1.5,loudnorm=I=-14:TP=-1.0:LRA=9",
                    "-ar", "44100", "-b:a", "192k", caminho], check=True)
    os.remove(wav)


if __name__ == "__main__":
    pasta = sys.argv[1]
    os.makedirs(pasta, exist_ok=True)
    for nome in (sys.argv[2:] or TRILHAS):
        grava(TRILHAS[nome](), os.path.join(pasta, nome + ".mp3"))
        print(nome)
