"""Riffs de guitarra do Awhuuu!, sintetizados aqui (sem samples nem direitos de terceiros).

Guitarra: corda dedilhada por Karplus-Strong, acordes de quinta (power chords),
abafado com a palma, distorção suave e um filtro de caixa de amplificador.
Bateria: bumbo, caixa e chimbal sintetizados.

Uso:
    python3 ferramentas/video/riffs.py ferramentas/video/trilhas/
Grava um mp3 por riff (12 s cada).
"""
import os, subprocess, sys
import numpy as np

SR = 44100
rng = np.random.default_rng(666)


def nota(n):  # n em semitons a partir do Mi grave (E2 = 82,41 Hz)
    return 82.41 * 2 ** (n / 12)


def corda(freq, dur, abafada=False, brilho=0.5):
    """Karplus-Strong com ruído inicial filtrado."""
    n = int(SR * dur)
    p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p)
    # ataque mais escuro quando abafada
    k = 0.2 if abafada else brilho
    for _ in range(2):
        buf = k * buf + (1 - k) * np.roll(buf, 1)
    out = np.empty(n)
    decai = 0.985 if abafada else 0.9985
    idx = 0
    b = buf.copy()
    for i in range(n):
        out[i] = b[idx]
        nxt = (idx + 1) % p
        b[idx] = decai * 0.5 * (b[idx] + b[nxt])
        idx = nxt
    env = np.ones(n)
    if abafada:
        env *= np.exp(-np.arange(n) / (SR * 0.09))
    rel = min(n, int(SR * 0.012))
    env[-rel:] *= np.linspace(1, 0, rel)
    return out * env


def acorde(raiz, dur, abafada=False):
    """Power chord: tônica, quinta e oitava, com leve defasagem de palhetada."""
    s = np.zeros(int(SR * dur))
    for j, iv in enumerate((0, 7, 12)):
        c = corda(nota(raiz + iv), dur, abafada) * (1.0, 0.8, 0.6)[j]
        atraso = int(SR * 0.006 * j)
        s[atraso:] += c[: len(s) - atraso]
    return s


def biquad_lp(x, fc, q=0.707):
    w = 2 * np.pi * fc / SR
    a = np.sin(w) / (2 * q)
    b0 = (1 - np.cos(w)) / 2; b1 = 1 - np.cos(w); b2 = b0
    a0 = 1 + a; a1 = -2 * np.cos(w); a2 = 1 - a
    return _filtra(x, b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0)


def biquad_hp(x, fc, q=0.707):
    w = 2 * np.pi * fc / SR
    a = np.sin(w) / (2 * q)
    b0 = (1 + np.cos(w)) / 2; b1 = -(1 + np.cos(w)); b2 = b0
    a0 = 1 + a; a1 = -2 * np.cos(w); a2 = 1 - a
    return _filtra(x, b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0)


def pico(x, fc, ganho_db, q=1.0):
    A = 10 ** (ganho_db / 40); w = 2 * np.pi * fc / SR; a = np.sin(w) / (2 * q)
    b0 = 1 + a * A; b1 = -2 * np.cos(w); b2 = 1 - a * A
    a0 = 1 + a / A; a1 = -2 * np.cos(w); a2 = 1 - a / A
    return _filtra(x, b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0)


def _filtra(x, b0, b1, b2, a1, a2):
    y = np.zeros_like(x); x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        xi = x[i]
        yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1, y2, y1 = x1, xi, y1, yi
        y[i] = yi
    return y


def amp(x, ganho=9.0):
    """Pedal de overdrive (médios empurrados) + amplificador saturado + caixa 4x12."""
    x = biquad_hp(x, 110)
    # pedal: realça médios e corta graves antes de clipar (deixa a distorção definida)
    x = pico(x, 900, 9, 0.7)
    x = x * ganho * 3.0
    x = np.where(x > 0, np.tanh(x), np.tanh(0.6 * x) / 0.6)  # clipagem assimétrica, mais "valvulada"
    x = biquad_lp(x, 6500, 0.7)
    # amplificador: segundo estágio de saturação
    x = np.tanh(4.0 * x) * 0.7
    x = biquad_hp(x, 80)
    # caixa 4x12: graves cheios, presença, corte de chiado
    x = pico(x, 110, 4, 0.7)
    x = pico(x, 2500, 3, 1.0)
    x = biquad_lp(x, 5000, 0.8)
    x = biquad_lp(x, 6500, 0.6)
    return x


def bumbo(dur=0.4):
    t = np.arange(int(SR * dur)) / SR
    f = 50 + 90 * np.exp(-t * 35)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def caixa(dur=0.3):
    t = np.arange(int(SR * dur)) / SR
    ruido = biquad_hp(rng.uniform(-1, 1, len(t)), 1500) * np.exp(-t * 18)
    tom = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25)
    return 0.7 * ruido + 0.5 * tom


def chimbal(dur=0.08):
    t = np.arange(int(SR * dur)) / SR
    return biquad_hp(rng.uniform(-1, 1, len(t)), 7000) * np.exp(-t * 60) * 0.35


def poe(trilha, som, t):
    i = int(t * SR)
    f = min(len(trilha), i + len(som))
    if i < len(trilha):
        trilha[i:f] += som[: f - i]


def riff(seq, bpm, bateria, dur_total=12.0, ganho=9.0):
    """seq: lista de (raiz, duração em colcheias, abafada) repetida até encher."""
    colch = 60 / bpm / 2
    gtr = np.zeros(int(SR * dur_total) + SR)
    t = 0.0
    while t < dur_total:
        for raiz, n, ab in seq:
            if raiz is not None:
                poe(gtr, acorde(raiz, n * colch * 1.02, ab), t)
            t += n * colch
            if t >= dur_total:
                break
    gtr = amp(gtr * 0.5, ganho)
    # guitarra dobrada levemente defasada (som mais largo)
    esq = gtr
    dir_ = np.roll(gtr, int(SR * 0.011)) * 0.9
    bat = np.zeros_like(gtr)
    b, c, h = bumbo(), caixa(), chimbal()
    compasso = 8 * colch
    nc = int(dur_total / compasso) + 1
    for k in range(nc):
        base = k * compasso
        for pos, peca in bateria:
            som = {'b': b, 'c': c, 'h': h}[peca]
            poe(bat, som, base + pos * colch)
    mix_e = esq * 0.75 + bat * 0.55
    mix_d = dir_ * 0.75 + bat * 0.55
    st = np.stack([mix_e, mix_d], 1)[: int(SR * dur_total)]
    st /= np.max(np.abs(st)) + 1e-9
    return (st * 0.89).astype(np.float32)


H8 = [(i, 'h') for i in range(8)]
ROCK = H8 + [(0, 'b'), (3, 'b'), (4, 'b'), (2, 'c'), (6, 'c')]
PUNK = H8 + [(0, 'b'), (1, 'c'), (2, 'b'), (3, 'c'), (4, 'b'), (5, 'c'), (6, 'b'), (7, 'c')]
LENTO = [(0, 'h'), (2, 'h'), (4, 'h'), (6, 'h'), (0, 'b'), (5, 'b'), (4, 'c')]
GALOPE = H8 + [(0, 'b'), (1.5, 'b'), (2, 'c'), (4, 'b'), (5.5, 'b'), (6, 'c')]

# notas: 0=E, 3=G, 5=A, 7=B, 8=C, 10=D, 12=E (oitava)
RIFFS = {
    # hard rock de estrada: A5 com resposta em D5 e E5
    'estrada': dict(bpm=126, bateria=ROCK, seq=[(5, 1, True), (5, 1, True), (5, 2, False), (10, 1, False), (10, 1, True), (12, 2, False),
                                               (5, 1, True), (5, 1, True), (5, 2, False), (3, 1, False), (5, 3, False)]),
    # punk rápido: E5 G5 A5 C5
    'punk': dict(bpm=168, bateria=PUNK, seq=[(0, 1, False)] * 4 + [(3, 1, False)] * 4 + [(5, 1, False)] * 4 + [(8, 1, False)] * 2 + [(7, 1, False)] * 2),
    # pesado e arrastado, afinação grave
    'lama': dict(bpm=84, bateria=LENTO, ganho=12.0, seq=[(-2, 2, False), (-2, 1, True), (-2, 1, True), (1, 2, False), (3, 1, False), (1, 1, False),
                                                       (-2, 2, False), (-2, 1, True), (-2, 1, True), (5, 1, False), (3, 1, False), (1, 2, False)]),
    # metal com galope de palhetada abafada em E
    'galope': dict(bpm=150, bateria=GALOPE, ganho=11.0, seq=[(0, 0.5, True), (0, 0.5, True), (0, 1, True)] * 3 + [(3, 1, False), (5, 1, False)]
                                                          + [(0, 0.5, True), (0, 0.5, True), (0, 1, True)] * 2 + [(8, 2, False), (7, 2, False)]),
}


if __name__ == '__main__':
    saida = sys.argv[1] if len(sys.argv) > 1 else 'ferramentas/video/trilhas'
    os.makedirs(saida, exist_ok=True)
    so = set(sys.argv[2:])
    for nome, cfg in RIFFS.items():
        if so and nome not in so:
            continue
        cfg = dict(cfg)
        st = riff(cfg.pop('seq'), cfg.pop('bpm'), cfg.pop('bateria'), **cfg)
        raw = os.path.join(saida, nome + '.f32')
        st.tofile(raw)
        mp3 = os.path.join(saida, nome + '.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw,
                        '-af', 'loudnorm=I=-14:TP=-1.5', '-b:a', '160k', mp3], check=True)
        os.remove(raw)
        print(mp3)
