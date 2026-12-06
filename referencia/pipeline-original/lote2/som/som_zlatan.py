import json, os
TL = json.load(open("/home/claude/fm/lote/zlatan/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
R = np.random.default_rng(33)
def boo(dur, n=36, lo=105, hi=190, att=0.35, rel=0.5):
    """vaia sintetizada: muitas vozes em 'uuu' (dente de serra filtrado), vibrato lento e respiração"""
    m = int(SR * dur); t = np.arange(m) / SR; x = np.zeros(m)
    for _ in range(n):
        f = R.uniform(lo, hi); v = 1 + 0.012 * np.sin(2 * np.pi * R.uniform(4, 6) * t + R.uniform(0, 6)); ph = np.cumsum(2 * np.pi * f * v / SR)
        w = 2 * ((ph / (2 * np.pi)) % 1) - 1; a0 = R.uniform(0, 0.6); g = np.clip((t - a0) / 0.4, 0, 1) * (0.6 + 0.4 * np.sin(2 * np.pi * R.uniform(0.2, 0.5) * t + R.uniform(0, 6)))
        x += w * g
    x = bp(x, 180, 900) + 0.15 * bp(R.standard_normal(m), 300, 1500)
    return x / (np.abs(x).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def ooh(dur, n=30):
    m = int(SR * dur); t = np.arange(m) / SR; x = np.zeros(m); u = t / dur
    for _ in range(n):
        f = R.uniform(150, 260) * (1 + 0.35 * np.sin(np.pi * np.clip(u * 1.3, 0, 1))); ph = np.cumsum(2 * np.pi * f / SR); x += np.sin(ph) + 0.3 * np.sin(2 * ph)
    x = bp(x, 200, 1200); return x / (np.abs(x).max() + 1e-9) * np.sin(np.pi * u) ** 0.6
def applause(dur, rate=260, att=0.8, rel=0.6):
    m = int(SR * dur); x = np.zeros(m); k = int(SR * 0.03); c = bp(R.standard_normal(k), 700, 4200) * env(k, 0.0005, 0.006)
    for i in R.integers(0, m - k, int(rate * dur)): x[i:i + k] += c * R.uniform(0.3, 1.0)
    t = np.arange(m) / SR; return x / (np.abs(x).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4):
    x = crowd((f1 - f0) / FPS, att=att, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · vaia alta no gancho
put(fx, boo(S[1] / FPS + 0.3, att=0.05), 0, 0.5); amb(0, S[1], 0.15, 1200, off=3.0, att=0.05)
put(mus, pad(S[1] / FPS, [73.4, 110.0], 0.02, 0.3), 0, 0.10)
# 1 · Bruxelas: ambiente noturno, cortes com whoosh
L1 = S[2] - S[1]; amb(S[1], S[2] + 4, 0.3, None, off=8.0)
for k in range(1, 3): put(fx, whoosh(0.35, 500, 3000), S[1] + round(k * L1 / 3) - 3, 0.14)
put(mus, pad(L1 / FPS, [73.4, 110.0, 146.8], 0.2, 0.3), S[1], 0.12)
# 2 · dois gols rápidos; a vaia cresce
amb(S[2], S[3], 0.24, None, off=14.0)
for p, nt in ((24, 34), (61, 58)): put(fx, kick(70, 0.25), S[2] + p, 0.35); put(fx, net(), S[2] + nt, 0.4)
put(fx, boo((S[3] - S[2] - 40) / FPS + 0.4, n=44, att=1.0), S[2] + 40, 0.55)
for k in range(0, S[3] - S[2], 12): put(mus, kick(50, 0.4), S[2] + k, 0.25)
# 3 · o afastamento, a bola caindo (assobio descendo), o quique e o voleio; câmera lenta = silêncio
L3 = S[4] - S[3]; amb(S[3], S[3] + 34, 0.22, None, off=20.0)
put(fx, thud(90, 0.2, 0.6), S[3] + 5, 0.3); put(fx, whoosh(2.0, 300, 2400), S[3] + 24, 0.18)
put(fx, thud(70, 0.25, 0.4), S[3] + 72 + 7, 0.3)                       # quique (sim 50)
put(fx, thud(60, 0.35, 0.9), S[3] + 115, 0.6); put(fx, kick(45, 0.5), S[3] + 115, 0.45)   # contato no voleio
swell(S[3] + 30, S[3] + 112, [55.0, 82.4, 110.0], 0.03, 0.3)
# 4 · ângulo, rede, "ooh" coletivo
put(fx, whoosh(1.2, 400, 3000, rise=True), S[4] - 8, 0.2); put(fx, net(), S[4] + 36, 0.55); put(fx, ooh(2.2), S[4] + 52, 0.5)
amb(S[4] + 40, S[5], 0.2, 1500, off=30.0)
# 5 · a torcida levanta e aplaude; ele aplaude de volta (aplauso crescendo)
L5 = S[6] - S[5]; put(fx, applause(L5 / FPS - 0.3, rate=180, att=1.2), S[5] + 4, 0.55); amb(S[5], S[6] - 12, 0.25, None, off=40.0, kind="cheer")
put(mus, pad(L5 / FPS, [87.3, 130.8, 174.6], 0.6, 0.4), S[5], 0.14); swell(S[5], S[6] - 12, [87.3, 130.8, 174.6], 0.05, 0.4)
# 6 · revelação: aplauso cheio e pico da trilha
put(fx, applause((Q - S[6]) / FPS + 0.2, rate=380, att=0.1), S[6], 0.6); amb(S[6], Q + 6, 0.4, None, off=50.0, kind="cheer", att=0.05)
swell(S[6], Q, [73.4, 110.0, 146.8], 0.2, 0.65); put(fx, kick(40, 0.8), S[6], 0.5)
# 7 · pergunta: volta à vaia do começo (emenda o loop)
put(fx, boo((N - Q) / FPS + 0.2, att=0.6, rel=0.05), Q, 0.45)
lines("zlatan", S)
finish2("/home/claude/fm/lote/zlatan/som.wav", silence=[TL["silence"], [S[3] + 119, S[4] - 2]], loopN=12)
