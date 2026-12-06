import json, os
TL = json.load(open("/home/claude/fm/lote/ronaldo28/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4):
    x = crowd((f1 - f0) / FPS, att=att, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · placa: zumbido de LED e o risco
amb(0, S[1], 0.18, 900, off=2.0, att=0.02); put(fx, thud(120, 0.18, 0.5), 2, 0.3); put(mus, pad(S[1] / FPS, [73.4, 110.0], 0.02, 0.2), 0, 0.12)
# 1 · Lisboa: festa, cortes a cada 1,5 s
L1 = S[2] - S[1]; amb(S[1], S[2] + 4, 0.34, None, off=6.0, kind="cheer")
for k in range(1, 3): put(fx, whoosh(0.35, 500, 3000), S[1] + round(k * L1 / 3) - 3, 0.14)
put(mus, pad(L1 / FPS, [98.0, 146.8, 196.0], 0.2, 0.3), S[1], 0.12)
# 2 · dribles: whoosh em cada um
L2 = S[3] - S[2]; amb(S[2], S[3], 0.28, None, off=12.0, kind="cheer")
for p in (14, 28, 44): put(fx, whoosh(0.4, 400, 3200), S[2] + round(p * (L2 - 1) / 71) - 2, 0.3)
put(fx, thud(80, 0.25, 0.5), S[2] + round(47 * (L2 - 1) / 71), 0.3)
for k in range(0, L2, 12): put(mus, kick(50, 0.4), S[2] + k, 0.3)
# 3 · caneta e giro
L3 = S[4] - S[3]; half = round(L3 * 0.45)
for k in range(2, half - 4, 3): put(fx, tick(), S[3] + k, 0.06)
put(fx, whoosh(0.6, 300, 2600, rise=True), S[3] + half + 2, 0.22)
# 4 · vestiário: uma nota grave
put(mus, pad((S[4] - S[3]) / FPS + 0.3, [55.0, 82.4], 0.3, 0.3), S[3], 0.08); put(fx, chime(110.0, 2.6), S[4] + 4, 0.25); swell(S[4], S[5], [55.0, 82.4, 110.0], 0.05, 0.35)
# 5 · uma nota por nome; o congelamento cai no silêncio
for k, hz in ((4, 392.0), (26, 440.0), (44, 523.3)): put(fx, chime(hz, 1.4), S[5] + k, 0.22)
put(mus, pad((S[6] - S[5]) / FPS, [65.4, 98.0], 0.5, 0.3), S[5], 0.12)
# 6 · revelação: rugido e pico da trilha
amb(S[6], Q + 6, 0.5, None, off=20.0, kind="cheer", att=0.05); swell(S[6], Q, [73.4, 110.0, 146.8], 0.2, 0.7); put(fx, kick(40, 0.8), S[6], 0.5)
# 7 · pergunta: volta à placa (zumbido) e o risco no fim emenda com o começo
amb(Q, N, 0.16, 900, off=2.0); put(fx, whoosh(0.4, 400, 2800), N - 10, 0.15)
lines("ronaldo28", S)
finish2("/home/claude/fm/lote/ronaldo28/som.wav", silence=[TL["silence"]], loopN=12)
