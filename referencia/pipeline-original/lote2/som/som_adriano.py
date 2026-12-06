import json, os
TL = json.load(open("/home/claude/fm/lote/adriano/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]; FZ = TL["FREEZE"]; NET = FZ[0] - S[2]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4):
    x = crowd((f1 - f0) / FPS, att=att, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def buzz(dur=0.55):
    t = np.arange(int(SR * dur)) / SR; e = np.clip(np.sin(np.pi * t / dur) * 3, 0, 1)
    return (np.sign(np.sin(2 * np.pi * 150 * t)) * 0.5 + np.sin(2 * np.pi * 300 * t) * 0.3) * e * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 18 * t)))
FZ0 = S[1] - 16
# 0 · gancho: rugido de festa que corta seco no congelamento
amb(0, FZ0, 0.42, None, off=3.0, kind="cheer", att=0.02); put(mus, pad(FZ0 / FPS, [98.0, 146.8, 196.0], 0.02, 0.1), 0, 0.12)
# 1 · Lima: drone de tensão, cortes a cada 1,5 s, relógio
put(mus, pad((S[2] - S[1]) / FPS + 0.3, [55.0, 82.4], 0.3, 0.4), S[1], 0.16); amb(S[1], S[2] + 4, 0.2, 900, off=8.0)
for f in range(S[1] + 36, S[2], 36): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.12)
for f in range(S[1] + 6, S[2] - 2, 12): put(fx, tick(), f, 0.16)
# 2 · 93': câmera lenta, chute, 0,5 s de silêncio, explosão na rede
swell(S[2], S[2] + 43, [61.7, 92.5, 123.5], 0.05, 0.6); amb(S[2], S[2] + 43, 0.22, 800, off=14.0)
put(fx, thud(130, 0.15, 0.5), S[2] + 8, 0.3); put(fx, thud(90, 0.3, 0.6), S[2] + 32, 0.5); put(fx, whoosh(1.2, 300, 2500, rise=True), S[2] + 33, 0.25)
put(fx, net(), S[2] + NET, 0.55); put(fx, kick(40, 0.8), S[2] + NET, 0.55); amb(S[2] + NET, S[3] + 6, 0.5, None, off=20.0, kind="cheer", att=0.03)
# 3 · disputa: chute, rede, campeões (grito de torcida)
amb(S[3], S[3] + 27, 0.16, 900, off=30.0); put(fx, thud(90, 0.3, 0.6), S[3] + 14, 0.45); put(fx, net(), S[3] + 27, 0.45)
amb(S[3] + 27, S[4] + 8, 0.5, None, off=36.0, kind="cheer", att=0.05); put(fx, whistle(0.9), S[3] + 52, 0.25)
for k in range(3): put(mus, kick(48, 0.5), S[3] + 56 + k * 12, 0.4)
# 4 · "este título é do meu pai": a trilha baixa, uma nota de piano
amb(S[4], S[5], 0.14, 600, off=44.0, kind="cheer"); put(fx, chime(523.3, 2.4), S[4] + 6, 0.22); put(mus, pad((S[5] - S[4]) / FPS, [87.3, 130.8, 174.6], 0.5, 0.6), S[4], 0.12)
# 5 · vestiário: o celular vibra em rajadas; silêncio antes da revelação
L5 = S[6] - S[5]
for l in range(0, L5 - 26, 30): put(fx, buzz(20 / FPS), S[5] + l, 0.3)
amb(S[5], S[6] - 14, 0.04, 400, off=50.0)
# 6 · revelação: vento e nota grave
put(fx, lp(crowd((Q - S[6]) / FPS, att=0.5, rel=0.6, kind="amb", off=60.0), 300), S[6], 0.22); put(mus, pad((Q - S[6]) / FPS, [55.0, 82.4], 0.6, 0.8), S[6], 0.2); put(fx, chime(196.0, 2.6), S[6] + 2, 0.18)
# 7 · pergunta: o rugido do início volta para emendar o loop
amb(Q, N, 0.3, None, off=3.0, kind="cheer", att=0.6)
lines("adriano", S)
finish2("/home/claude/fm/lote/adriano/som.wav", silence=[TL["silence"], [S[2] + 43, S[2] + NET]], loopN=12)
