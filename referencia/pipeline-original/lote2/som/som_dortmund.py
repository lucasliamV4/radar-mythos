import json, os, sys
TL = json.load(open("/home/claude/fm/lote/dortmund/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb"):
    x = crowd((f1 - f0) / FPS, att=0.4, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
# 0 · festa ao longe (o mesmo leito volta no fim para o loop)
put(fx, lp(crowd((S[1] + 6) / FPS, att=0.02, rel=0.5, kind="amb", off=3.0), 700), 0, 0.32); put(mus, pad(S[1] / FPS + 0.3, CH[0], 0.02, 0.6), 0, 0.12)
# 1 · canto da torcida, cortes a cada 1,5 s
amb(S[1] - 4, S[2] + 4, 0.55, None, off=11.0); beat_bed(S[1] // 12 + 1, S[2] // 12, full=True, g=0.55)
for f in range(S[1], S[2], 40): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.12)
# 2 · lesionado: a música abafa
amb(S[2], S[3] + 6, 0.35, 450, off=20.0); put(mus, pad((S[3] - S[2]) / FPS, CH[3], 0.1, 0.4), S[2], 0.14)
# 3 · virada: a trilha começa a crescer aqui (fala "Minute 15. The visitors score.")
swell(S[3], S[7] - 12, [73.4, 110.0, 146.8, 174.6], 0.02, 0.32)
amb(S[3], S[5] + 30, 0.3, 900, off=30.0)
put(fx, thud(90, 0.3, 0.7), S[3] + 29, 0.5); put(fx, net(), S[3] + 36, 0.45); put(fx, lp(crowd(1.4, att=0.05, rel=0.9, kind="yell", off=0.3), 700), S[3] + 37, 0.3)
for k in range(6): put(fx, kick(46, 0.4), S[3] + 76 + k * 7, 0.35)          # coração na cobrança
# 4 · defendido; 0–2
put(fx, thud(65, 0.4, 0.8), S[4] + 6, 0.65); put(fx, lp(crowd(1.6, att=0.05, rel=1.2, kind="amb", off=5.0), 500), S[4] + 8, 0.45)
put(fx, thud(70, 0.4, 0.8), S[4] + 48, 0.5); put(fx, net(), S[4] + 55, 0.45); put(fx, whistle(0.25), S[4] + 60, 0.15)
# 5 · placar vira; empate aos 96'; rugido curto que morre
put(fx, tick(), S[5] + 2, 0.4); put(fx, tick(), S[5] + 15, 0.4)
put(fx, thud(80, 0.3, 0.7), S[5] + 33, 0.6); put(fx, net(), S[5] + 37, 0.5)
x = crowd(2.6, att=0.03, rel=1.8, kind="cheer", off=2.0); put(fx, x, S[5] + 38, 0.75)
# 6 · apito final; lá longe a festa vermelha; aqui silêncio
put(fx, whistle(0.9), S[6] + 81, 0.35); amb(S[6] + 10, S[6] + 80, 0.22, 600, off=8.0, kind="cheer")
put(fx, kick(40, 0.3), S[7] - 20, 0.5)                                       # batida grave no freeze
# 7 · revelação depois de 12 quadros de silêncio: canto lento
amb(S[7], TL["qOn"] + 6, 0.4, 500, off=40.0); put(mus, pad((TL["qOn"] - S[7]) / FPS + 0.5, [110.0, 164.8, 220.0], 0.4, 1.0), S[7], 0.22)
put(fx, chime(659.3, 1.6), S[7] + 2, 0.12)
# 8 · pergunta; volta para a festa ao longe (leito do quadro 0)
amb(TL["qOn"] - 4, N, 0.32, 700, off=3.0); put(mus, pad((N - TL["qOn"]) / FPS, CH[0], 0.3, 0.2), TL["qOn"], 0.12)
lines("dortmund", S)
finish2("/home/claude/fm/lote/dortmund/som.wav", silence=TL["silence"], loopN=12)
