import json, os
TL = json.load(open("/home/claude/fm/lote/united99/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]; FZ = TL["FREEZE"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb"):
    x = crowd((f1 - f0) / FPS, att=0.4, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · murmúrio do estádio (volta no fim)
amb(0, S[1] + 4, 0.3, 900, off=5.0); put(mus, pad(S[1] / FPS + 0.2, [65.4, 98.0], 0.02, 0.5), 0, 0.1)
# 1 · estádio gigante; canto alemão ao longe; cortes
amb(S[1] - 2, S[2] + 4, 0.45, 800, off=14.0)
for k in range(10): put(fx, lp(crowd(0.6, att=0.1, rel=0.3, kind="amb", off=30 + k), 500) * (1 + 0.5 * (k % 2)), S[1] + k * 13, 0.18)
for f in range(S[1], S[2], 44): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.12)
# 2 · fitas na taça: tique de relógio
for f in range(S[2], S[3], 12): put(fx, tick(), f, 0.35)
put(mus, pad((S[3] - S[2]) / FPS, [61.7, 92.5, 123.5], 0.3, 0.5), S[2], 0.14)
# 3 · elevador: porta fechando; a música do estádio vira abafada
put(fx, lp(whoosh(1.7, 200, 1200), 900), S[3] + 2, 0.35); put(fx, thud(60, 0.4, 0.5), S[3] + 44, 0.6); put(fx, chime(880, 0.6), S[3] + 50, 0.12)
amb(S[3], S[4] + 4, 0.25, 300, off=40.0)
# 4 · 91' — virada: a trilha cresce a partir daqui; rugido abafado pela parede
swell(S[4], TL["silence"][0], [65.4, 98.0, 130.8, 164.8], 0.02, 0.33)
put(fx, thud(90, 0.25, 0.6), S[4] + 2, 0.4); put(fx, thud(80, 0.25, 0.6), S[4] + 40, 0.5); put(fx, net(), S[4] + 46, 0.45)
x = lp(crowd(2.8, att=0.05, rel=1.5, kind="cheer", off=1.0), 380); put(fx, x, S[4] + 47, 0.9)
# 5 · 93': rugido abafado; batida grave no freeze
put(fx, thud(90, 0.25, 0.6), S[5] + 2, 0.4); put(fx, thud(110, 0.2, 0.6), S[5] + 28, 0.4); put(fx, net(), S[5] + 40, 0.45)
x = lp(crowd(3.0, att=0.05, rel=1.5, kind="cheer", off=6.0), 380); put(fx, x, FZ[1] - 2, 0.9); put(fx, kick(40, 0.8), FZ[0], 0.6)
# 6 · as portas abrem: explosão em cheio
amb(S[6] - 4, TL["silence"][0] + 2, 0.75, None, off=3.0, kind="cheer"); put(fx, whoosh(0.5, 300, 4000, rise=True), S[6] - 10, 0.3)
# 7 · revelação + pergunta: murmúrio do início
amb(S[7], N, 0.3, 900, off=5.0); put(mus, pad((N - S[7]) / FPS, [65.4, 98.0, 130.8], 0.4, 0.3), S[7], 0.12)
lines("united99", S)
finish2("/home/claude/fm/lote/united99/som.wav", silence=TL["silence"], loopN=12)
