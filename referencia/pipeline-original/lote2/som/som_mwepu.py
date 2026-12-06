import json, os
TL = json.load(open("/home/claude/fm/lote/mwepu/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
R = np.random.default_rng(74)
def laugh(dur, n=34, att=0.2, rel=0.3):
    """risada de plateia sintetizada: vozes em 'ha-ha' (rajadas de ~5 Hz, vogal 'a')"""
    m = int(SR * dur); t = np.arange(m) / SR; x = np.zeros(m)
    for _ in range(n):
        f = R.uniform(170, 320); rate = R.uniform(4.2, 6.0); on = R.uniform(0, dur * 0.4); ln = R.uniform(0.8, dur)
        gate = ((np.sin(2 * np.pi * rate * (t - on)) > 0.15) & (t > on) & (t < on + ln)).astype(float)
        gate = np.convolve(gate, np.ones(int(SR * 0.012)) / int(SR * 0.012), "same") * np.exp(-np.clip(t - on, 0, None) / (ln * 1.2))
        ph = np.cumsum(2 * np.pi * f * (1 - 0.15 * np.clip((t - on) / max(ln, 0.1), 0, 1)) / SR); w = 2 * ((ph / (2 * np.pi)) % 1) - 1
        x += (0.6 * w + 0.4 * R.standard_normal(m)) * gate * R.uniform(0.5, 1)
    x = bp(x, 400, 2600)
    return x / (np.abs(x).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4, rel=0.5):
    x = crowd((f1 - f0) / FPS, att=att, rel=rel, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · risadas cortadas de repente no freeze (q26)
put(fx, laugh(26 / FPS, att=0.001, rel=0.01), 0, 0.5); amb(0, 26, 0.2, None, off=3.0, att=0.001, rel=0.01); put(fx, thud(60, 0.25, 0.3), 26, 0.25)
put(mus, pad((S[1] - 28) / FPS, [55.0, 82.4], 0.6, 0.3), 28, 0.08)
# 1 · 1974: trilha leve, cortes a cada 1,5 s
L1 = S[2] - S[1]; put(mus, pad(L1 / FPS, [98.0, 146.8, 196.0], 0.3, 0.3), S[1], 0.12); amb(S[1], S[2], 0.18, None, off=8.0)
for k in range(1, 3): put(fx, whoosh(0.35, 500, 3000), S[1] + round(k * L1 / 3) - 3, 0.14)
for k in range(0, L1, 12): put(mus, kick(58, 0.25), S[1] + k, 0.18)
# 2 · as chaves caindo (tilintar)
L2 = S[3] - S[2]; put(mus, pad(L2 / FPS, [98.0, 146.8, 196.0], 0.3, 0.3), S[2], 0.12)
for i in range(3): put(fx, chime(1760.0 + 220 * i, 0.4), S[2] + 28 + i * 16, 0.16); put(fx, chime(2637.0, 0.25), S[2] + 31 + i * 16, 0.1)
# 3 · envelope vazio e 0–9: batida grave, a trilha some
put(fx, thud(50, 0.5, 0.8), S[3] + 50, 0.55); put(mus, pad(50 / FPS, [98.0, 146.8], 0.2, 0.6), S[3], 0.1)
# 4 · a ameaça: drone grave; 0,5 s de silêncio no fim
L4 = S[5] - S[4]; put(mus, pad((L4 - 12) / FPS, [41.2, 61.7], 0.8, 0.2), S[4], 0.2); put(fx, thud(70, 0.3, 0.4), S[4] + 88, 0.4)
# 5 · a falta: apito e murmúrio
L5 = S[6] - S[5]; put(fx, whistle(0.5), S[5] + 4, 0.25); amb(S[5], S[6], 0.3, None, off=20.0)
# 6 · a corrida e o chute (virada: trilha cresce); freeze; o amarelo; a arquibancada ri
swell(S[6], S[6] + 45, [55.0, 82.4, 110.0], 0.05, 0.4); put(fx, kick(80, 0.5), S[6] + 45, 0.5); put(fx, whistle(0.7), S[6] + 72, 0.3)
put(fx, laugh((S[7] - 12 - S[6] - 66) / FPS, n=44, att=0.3, rel=0.05), S[6] + 66, 0.6); amb(S[6], S[7] - 12, 0.3, None, off=26.0)
# 7 · revelação: silêncio (tl.silence), uma nota grave
put(mus, pad((Q - S[7]) / FPS, [55.0, 82.4], 0.3, 0.6), S[7], 0.16); put(fx, chime(110.0, 2.5), S[7], 0.25)
# 8 · pergunta: as risadas do começo voltam (emenda o loop)
put(fx, laugh((N - Q) / FPS + 0.1, att=1.5, rel=0.001), Q, 0.5)
lines("mwepu", S)
finish2("/home/claude/fm/lote/mwepu/som.wav", silence=[TL["silence"], [S[5] - 12, S[5]]], loopN=12)
