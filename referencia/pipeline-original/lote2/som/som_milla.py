import json, os
TL = json.load(open("/home/claude/fm/lote/milla/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
R = np.random.default_rng(1990)
def ring(dur):
    """toque de telefone antigo: 440+480 Hz com trêmulo de 20 Hz, 0,5 s ligado / 0,5 s desligado"""
    m = int(SR * dur); t = np.arange(m) / SR
    x = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 20 * t)))
    gate = ((t % 1.0) < 0.5).astype(float); gate = np.convolve(gate, np.ones(200) / 200, "same")
    return bp(x * gate, 300, 3000) * 0.5
def waves(dur):
    m = int(SR * dur); t = np.arange(m) / SR; x = lp(R.standard_normal(m), 900)
    return x / (np.abs(x).max() + 1e-9) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4.0) ** 2)
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4, rel=0.5):
    x = crowd((f1 - f0) / FPS, att=att, rel=rel, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def drums(f0, f1, g=0.4):
    """percussão de dança: bumbo grave + tambor agudo em síncope, na grade de 12 quadros"""
    for q in range(f0, f1, 12):
        put(mus, kick(70, 0.3), q, g); put(mus, thud(220, 0.12, 0.5), q + 6, g * 0.6); put(mus, thud(330, 0.08, 0.6), q + 9, g * 0.4); put(mus, hat(), q + 3, 0.12)
# 0 · gancho: o telefone tocando, ondas
put(fx, ring(S[1] / FPS + 0.5), 0, 0.35); put(fx, waves(S[2] / FPS), 0, 0.12)
put(mus, pad(S[1] / FPS, [73.4, 110.0, 146.8], 0.2, 0.4), 0, 0.07)
# 1 · Reunião: trilha leve
L1 = S[2] - S[1]; put(mus, pad(L1 / FPS, [87.3, 130.8, 174.6], 0.4, 0.4), S[1], 0.12); put(fx, whoosh(0.3, 500, 3000), S[1] + 45 - 3, 0.12)
for q in range(S[1], S[2], 12): put(mus, pluck(349.2 if (q // 12) % 2 else 261.6, 0.4), q, 0.08)
# 2 · lista: papel, silêncio
put(fx, bp(R.standard_normal(int(SR * 0.4)), 1500, 6000) * np.linspace(1, 0, int(SR * 0.4)), S[2] + 2, 0.12); put(fx, whoosh(0.4, 800, 3000), S[2] + 38 + 4, 0.1)
put(mus, pad((S[3] - S[2]) / FPS, [58.3, 87.3], 0.5, 0.5), S[2], 0.08)
# 3 · o toque para, ele atende; nota grave
put(fx, ring(0.4), S[3], 0.3); put(fx, thud(90, 0.15, 0.3), S[3] + 10, 0.25); put(fx, waves((S[4] - S[3]) / FPS), S[3], 0.1)
put(fx, chime(110.0, 2.5), S[3] + 48, 0.2); swell(S[3] + 30, S[4], [55.0, 82.4, 110.0], 0.04, 0.3)
# 4 · Itália 90: entra, chute, rede, explosão de torcida
amb(S[4], S[5], 0.3, None, off=10.0); put(fx, kick(85, 0.45), S[4] + 36, 0.5); put(fx, net(), S[4] + 66, 0.4)
put(fx, crowd((S[5] + 20 - S[4] - 66) / FPS, kind="cheer", att=0.05, off=2.0), S[4] + 66, 0.55); beat_bed(S[4] // 12 + 1, S[5] // 12, g=0.4)
# 5–6 · dança e montagem: percussão; cortes com whoosh
drums(S[5] - S[5] % 12, S[7] - 12, 0.4); amb(S[5], S[7] - 12, 0.35, None, off=24.0, kind="cheer")
for k in range(1, 3): put(fx, whoosh(0.3, 600, 3200), S[6] + 42 * k - 3, 0.16)
# 7 · revelação: silêncio total antes (tl.silence), depois o pico
put(fx, crowd((Q - S[7]) / FPS, kind="cheer", att=0.4, off=5.0), S[7], 0.5); put(mus, pad((Q - S[7]) / FPS, [73.4, 110.0, 146.8, 220.0], 0.6, 0.6), S[7], 0.18)
drums(S[7] + 12 - S[7] % 12, Q, 0.35)
# 8 · pergunta: o telefone volta a tocar (emenda o loop)
put(fx, ring((N - Q) / FPS + 0.1), Q, 0.3); put(fx, waves((N - Q) / FPS + 0.1), Q, 0.1)
lines("milla", S)
finish2("/home/claude/fm/lote/milla/som.wav", silence=[TL["silence"]], loopN=12)
