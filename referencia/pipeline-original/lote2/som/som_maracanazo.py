import json, os
TL = json.load(open("/home/claude/fm/lote/maracanazo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4, rel=0.5):
    x = crowd((f1 - f0) / FPS, att=att, rel=rel, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def heart(f, g=0.5): put(fx, thud(48, 0.18, 0.2), f, g); put(fx, thud(44, 0.16, 0.2), f + 6, g * 0.7)
# 0 · rugido com lenços; corta seco para silêncio em "silent" (q60)
amb(0, 60, 0.5, None, off=4.0, kind="cheer", att=0.02, rel=0.03); put(fx, thud(60, 0.3, 0.3), 60, 0.25)
put(mus, pad((S[1] - 62) / FPS, [55.0, 82.4], 0.6, 0.4), 62, 0.08)
# 1 · Rio: batucada (surdo, tamborim, pandeiro) e rua em festa
L1 = S[2] - S[1]; amb(S[1], S[2] + 4, 0.25, None, off=10.0, kind="cheer")
for k in range(0, L1, 12): put(mus, kick(60, 0.3), S[1] + k, 0.35)
for k in range(0, L1, 3): put(mus, hat(0.05), S[1] + k, 0.12 if k % 6 else 0.2)
for k in range(1, 3): put(fx, whoosh(0.35, 500, 3000), S[1] + round(k * L1 / 3) - 3, 0.14)
# 2 · entrada em campo: tambores crescendo
L2 = S[3] - S[2]; amb(S[2], S[3], 0.3, None, off=16.0, kind="cheer")
for k in range(0, L2, 6): put(mus, kick(55, 0.3), S[2] + k, 0.15 + 0.3 * k / L2)
# 3 · 47': chute, rede, explosão (virada: trilha cresce)
put(fx, kick(70, 0.25), S[3] + 31, 0.35); put(fx, net(), S[3] + 36, 0.45); amb(S[3] + 36, S[4], 0.65, None, off=22.0, kind="cheer", att=0.05)
swell(S[3], S[4], [73.4, 110.0, 146.8], 0.05, 0.45); amb(S[3], S[3] + 36, 0.3, None, off=20.0)
# 4 · 66': tensão, empate, o barulho cai pela metade
L4 = S[5] - S[4]; amb(S[4], S[4] + 53, 0.35, None, off=30.0)
put(fx, kick(70, 0.25), S[4] + 45, 0.3); put(fx, net(), S[4] + 53, 0.4); amb(S[4] + 53, S[5], 0.16, 1200, off=34.0)
put(mus, pad(L4 / FPS, [65.4, 98.0], 0.3, 0.3), S[4], 0.1)
# 5 · 79': corrida, câmera lenta, batida de coração; silêncio total antes da bola cruzar (tl.silence)
L5 = S[6] - S[5]; amb(S[5], S[5] + 80, 0.22, 1400, off=40.0)
for k in range(0, 80, 8): put(fx, thud(90, 0.08, 0.3), S[5] + k, 0.1)
for k in range(84, L5 - 12, 16): heart(S[5] + k, 0.45)
put(fx, kick(65, 0.3), S[5] + 117, 0.4); put(mus, pad((L5 - 80) / FPS, [55.0, 77.8], 0.4, 0.2), S[5] + 80, 0.12)
# 6 · ninguém faz som: só o coração
L6 = S[7] - S[6]; put(fx, net(), S[6], 0.25)
for k in range(10, L6, 20): heart(S[6] + k, 0.55)
# 7 · a camisa aposentada; a trilha volta contida; entrada de amarelo
L7 = Q - S[7]; put(mus, pad(L7 / FPS + 0.3, [73.4, 110.0, 138.6], 0.8, 0.5), S[7], 0.16); put(fx, chime(220.0, 2.0), S[7] + 50, 0.2)
amb(S[7] + 50, Q + 4, 0.3, None, off=50.0, kind="cheer", att=0.6)
# 8 · pergunta: estádio congelado em silêncio; o rugido volta no fim para emendar com o começo
amb(N - 30, N, 0.5, None, off=4.0, kind="cheer", att=0.9, rel=0.02)
lines("maracanazo", S)
finish2("/home/claude/fm/lote/maracanazo/som.wav", silence=[TL["silence"]], loopN=12)
