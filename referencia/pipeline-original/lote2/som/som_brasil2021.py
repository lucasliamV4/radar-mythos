import json, os
TL = json.load(open("/home/claude/fm/lote/brasil2021/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]; FZ = TL["FREEZE"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb"):
    x = crowd((f1 - f0) / FPS, att=0.4, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def echo(sig, d=0.22, k=0.35, n=3):  # eco de estádio vazio
    out = np.copy(sig); D = int(SR * d)
    for i in range(1, n + 1): out = np.concatenate([out, np.zeros(D)]); out[i * D:i * D + len(sig)] += sig * (k ** i)
    return out
# 0 · o abraço: quase silêncio (volta no fim)
amb(0, S[1] + 4, 0.08, 500, off=2.0); put(mus, pad(S[1] / FPS, [73.4, 110.0], 0.02, 0.5), 0, 0.08)
# 1 · Maracanã quase vazio: eco, poucas vozes, corte a cada 1,5 s
amb(S[1] - 2, S[2] + 4, 0.12, 900, off=6.0)
for k, f in enumerate(range(S[1] + 10, S[2] - 10, 30)): put(fx, echo(lp(thud(180 + 40 * (k % 3), 0.12, 0.3), 1500)), f, 0.08)
for f in range(S[1] + 48, S[2], 48): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.1)
# 2 · túnel: passos e batida grave
for k in range(0, S[3] - S[2] - 6, 11): put(fx, echo(lp(thud(110, 0.08, 0.5), 1200), 0.12, 0.3, 2), S[2] + 4 + k, 0.18, pan=0.25 if (k // 11) % 2 else -0.25)
for k in range(4): put(mus, kick(44, 0.6), S[2] + 12 + k * 30, 0.3)
# 3 · 22': lançamento, domínio, cobertura (câmera lenta a partir do domínio), rede
swell(S[3], S[4] - 10, [61.7, 92.5, 123.5], 0.05, 0.6); put(fx, whoosh(2.2, 300, 3000, rise=True), S[3] + 48, 0.3)
amb(S[3], S[4] + 4, 0.18, 800, off=12.0)
put(fx, thud(90, 0.25, 0.6), S[3] + 2, 0.4); put(fx, whoosh(1.0, 300, 1800), S[3] + 4, 0.2)
put(fx, thud(130, 0.15, 0.5), S[3] + 28, 0.3); put(fx, thud(110, 0.2, 0.55), S[3] + 59, 0.35); put(fx, whoosh(1.2, 400, 2200, rise=True), S[3] + 70, 0.18)
put(fx, net(), S[3] + 112, 0.45); amb(S[3] + 113, S[4] + 6, 0.32, 1800, off=20.0, kind="cheer")
# 4 · 70 minutos: o relógio bate
for f in range(S[4] + 2, S[5] - 2, 12): put(fx, tick(), f, 0.22)
put(fx, thud(90, 0.25, 0.6), S[4] + 39, 0.35); put(fx, thud(120, 0.2, 0.6), S[4] + 47, 0.3); put(fx, thud(90, 0.25, 0.6), S[4] + 63, 0.35); put(fx, whoosh(0.8, 400, 2500), S[4] + 65, 0.2)
for k in range(3): put(mus, kick(48, 0.5), S[4] + 10 + k * 24, 0.45)
amb(S[4], S[5] + 4, 0.14, 700, off=30.0)
# 5 · apito final: rugido distante e pequeno; freeze
put(fx, whistle(0.9), S[5] + 2, 0.35); amb(S[5] + 8, FZ[0], 0.16, 1200, off=40.0, kind="cheer")
put(mus, pad((FZ[0] - S[5]) / FPS, [61.7, 92.5], 0.3, 0.5), S[5], 0.1); put(fx, kick(40, 0.8), FZ[0], 0.55)
# 6 · revelação: uma nota de piano
put(fx, chime(523.3, 2.2), S[6] + 2, 0.2); put(mus, pad((Q - S[6]) / FPS, [87.3, 130.8, 174.6], 0.4, 0.6), S[6], 0.16)
# 7 · pergunta: quase silêncio (leito do quadro 0)
amb(Q - 4, N, 0.08, 500, off=2.0); put(mus, pad((N - Q) / FPS, [73.4, 110.0], 0.3, 0.2), Q, 0.08)
lines("brasil2021", S)
finish2("/home/claude/fm/lote/brasil2021/som.wav", silence=TL["silence"], loopN=12)
