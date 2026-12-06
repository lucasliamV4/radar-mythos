import json, os
TL = json.load(open("/home/claude/fm/lote/delpiero/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
R = np.random.default_rng(2008)
def applause(dur, rate=900, att=0.6, rel=0.6):
    """aplauso sintetizado: milhares de palmas curtas (ruído em rajada de 8 ms, 1–3 kHz)"""
    m = int(SR * dur); t = np.arange(m) / SR; x = np.zeros(m); k = int(SR * 0.008); w = np.exp(-np.arange(k) / (k / 4))
    for _ in range(int(rate * dur)):
        i = R.integers(0, max(1, m - k)); x[i:i + k] += R.standard_normal(k) * w * R.uniform(0.3, 1)
    x = bp(x, 900, 4200)
    return x / (np.abs(x).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def boo(dur, n=40, att=0.5, rel=0.4):
    """vaia: vozes graves em 'uuu' com leve queda de tom"""
    m = int(SR * dur); t = np.arange(m) / SR; x = np.zeros(m)
    for _ in range(n):
        f = R.uniform(95, 170); on = R.uniform(0, dur * 0.3); ln = R.uniform(dur * 0.5, dur)
        g = np.clip((t - on) / 0.3, 0, 1) * np.clip((on + ln - t) / 0.4, 0, 1)
        ph = np.cumsum(2 * np.pi * f * (1 - 0.08 * np.clip((t - on) / ln, 0, 1)) / SR); x += np.sin(ph) * g * R.uniform(0.4, 1) + 0.3 * np.sin(2 * ph) * g
    x = lp(x, 700) + 0.15 * bp(R.standard_normal(m), 200, 900)
    return x / (np.abs(x).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4, rel=0.5):
    x = crowd((f1 - f0) / FPS, att=att, rel=rel, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · gancho: o estádio inteiro aplaudindo
put(fx, applause((S[1] + 4) / FPS, att=0.05, rel=0.3), 0, 0.45); amb(0, S[1], 0.22, None, off=4.0, att=0.05)
put(mus, pad((S[1]) / FPS, [73.4, 110.0, 146.8], 0.2, 0.4), 0, 0.08)
# 1 · 2006: chuva, estádio meio vazio, trilha baixa
L1 = S[2] - S[1]; rn = bp(R.standard_normal(int(SR * L1 / FPS)), 2500, 9000); put(fx, rn / np.abs(rn).max(), S[1], 0.12)
put(mus, pad(L1 / FPS, [58.3, 87.3, 116.5], 0.4, 0.4), S[1], 0.12); put(fx, whoosh(0.35, 500, 3000), S[1] + L1 // 2 - 3, 0.12)
# 2 · vestiário: bolsas saem (passos), a porta fecha (thud); ele fica
L2 = S[3] - S[2]; put(mus, pad(L2 / FPS, [87.3, 130.8, 174.6], 0.3, 0.4), S[2], 0.12)
for i in range(3):
    for k in range(0, 30, 7): put(fx, thud(140, 0.06, 0.2), S[2] + i * 18 + k, 0.07)
put(fx, thud(60, 0.4, 0.9), S[2] + 82, 0.45)
# 3 · Madri: ambiente enorme, depois vaia
L3 = S[4] - S[3]; amb(S[3], S[4], 0.3, None, off=12.0); put(fx, boo((L3 - 66) / FPS), S[3] + 66, 0.4)
put(mus, pad(L3 / FPS, [41.2, 61.7, 82.4], 0.6, 0.3), S[3], 0.14)
# 4 · 17': chute, rede, a torcida cala
put(fx, kick(80, 0.4), S[4] + 33, 0.45); put(fx, net(), S[4] + 40, 0.35); amb(S[4], S[5], 0.25, None, off=30.0); put(fx, whistle(0.4), S[4] + 48, 0.18)
beat_bed(S[4] // 12 + 1, S[5] // 12, g=0.45)
# 5 · 67': falta, virada (trilha cresce), silêncio no voo, rede no fim do silêncio
amb(S[5], S[5] + 110, 0.28, None, off=40.0); swell(S[4], S[5] + 56, [55.0, 82.4, 110.0], 0.05, 0.35)
put(fx, kick(85, 0.5), S[5] + 61, 0.55); put(fx, whoosh(1.4, 300, 2200, rise=True), S[5] + 64, 0.2)
put(fx, net(), S[5] + 140, 0.55); put(fx, thud(55, 0.5, 0.8), S[5] + 140, 0.4); amb(S[5] + 142, S[6] - 12, 0.3, None, off=44.0, kind="yell", att=0.05, rel=0.3)
# 6 · revelação: aplauso cresce, nota grave longa
put(fx, applause((Q - S[6]) / FPS, rate=1100, att=1.2, rel=0.6), S[6], 0.55); amb(S[6], Q, 0.25, None, off=50.0, kind="cheer", att=1.0)
put(mus, pad((Q - S[6]) / FPS, [73.4, 110.0, 146.8, 220.0], 0.8, 0.6), S[6], 0.16); put(fx, chime(146.8, 2.5), S[6], 0.2)
# 7 · pergunta: aplauso continua e emenda no gancho
put(fx, applause((N - Q) / FPS + 0.1, att=0.4, rel=0.001), Q, 0.45)
lines("delpiero", S)
finish2("/home/claude/fm/lote/delpiero/som.wav", silence=[[S[5] + 128, S[5] + 140], TL["silence"]], loopN=12)
