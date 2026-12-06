import json, os
TL = json.load(open("/home/claude/fm/lote/portugal2004/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]; FZ = TL["FREEZE"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb"):
    x = crowd((f1 - f0) / FPS, att=0.4, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def horn(f0, f=420, d=0.5): n = int(SR * d); t = np.arange(n) / SR; x = (np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * f * 1.26 * t) * 0.5) * env(n, 0.01, d * 0.5); put(fx, lp(x, 2500), f0, 0.12)
# 0 · quase silêncio diante do placar (volta no fim)
amb(0, S[1] + 4, 0.1, 500, off=2.0); put(mus, pad(S[1] / FPS, [65.4, 98.0], 0.02, 0.5), 0, 0.08)
# 1 · ruas: buzinas, festa
amb(S[1] - 2, S[2] + 4, 0.35, 2500, off=8.0)
for k in range(7): horn(S[1] + 8 + k * 13, 380 + 40 * (k % 3), 0.3 + 0.2 * (k % 2))
for f in range(S[1], S[2], 34): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.12)
beat_bed(S[1] // 12 + 1, S[2] // 12, full=True, g=0.45)
# 2 · estreia: vaias leves
amb(S[2], S[3] + 4, 0.4, 1200, off=16.0)
# 3 · a final: festa
amb(S[3], S[4] + 4, 0.6, None, off=3.0, kind="cheer"); beat_bed(S[3] // 12 + 1, S[4] // 12, full=True, g=0.5)
# 4 · 150/1: batida grave
for k in range(4): put(mus, kick(44, 0.6), S[4] + 20 + k * 24, 0.7)
amb(S[4], S[5] + 4, 0.3, 700, off=25.0)
# 5 · virada (57'): a trilha cresce; câmera lenta; o estádio emudece
swell(S[5], TL["silence"][0], [61.7, 92.5, 123.5, 155.6], 0.02, 0.32)
amb(S[5], S[5] + 90, 0.35, 600, off=30.0)
put(fx, thud(80, 0.25, 0.6), S[5] + 12, 0.35); put(fx, thud(120, 0.2, 0.7), S[5] + 58, 0.5); put(fx, net(), FZ[0] - 1, 0.4)
put(fx, kick(40, 0.8), FZ[0], 0.6)
# 6 · revelação: uma nota de piano
put(fx, chime(523.3, 2.0), S[6] + 2, 0.18); put(mus, pad((S[7] - S[6]) / FPS, [87.3, 130.8, 174.6], 0.4, 0.6), S[6], 0.18)
# 7 · 2016: a trilha volta forte
beat_bed(S[7] // 12 + 1, Q // 12, full=True, g=0.7); amb(S[7], Q + 4, 0.55, None, off=10.0, kind="cheer")
# 8 · pergunta: quase silêncio (leito do quadro 0)
amb(Q - 4, N, 0.1, 500, off=2.0); put(mus, pad((N - Q) / FPS, [65.4, 98.0], 0.3, 0.2), Q, 0.08)
lines("portugal2004", S)
finish2("/home/claude/fm/lote/portugal2004/som.wav", silence=TL["silence"], loopN=12)
