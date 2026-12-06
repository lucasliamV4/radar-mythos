import json, os
TL = json.load(open("/home/claude/fm/lote/maradona/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb"):
    x = crowd((f1 - f0) / FPS, att=0.4, rel=0.5, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def applause(f0, f1, g, dens=900):
    n = fr(f1) - fr(f0); x = np.zeros(n); r = np.random.default_rng(7)
    for i in r.integers(0, n - 800, int(dens * (f1 - f0) / FPS)): x[i:i + 600] += bp(r.standard_normal(600), 1200, 6000) * np.exp(-np.arange(600) / 90)
    t = np.arange(n) / SR; put(fx, x * np.clip(t / 0.8, 0, 1) * np.clip((t[-1] - t) / 0.6, 0, 1), f0, g)
# 0 · freeze: quase silêncio (vento e murmúrio bem baixo) — o mesmo leito volta no fim
amb(0, S[1] + 4, 0.08, 400, off=7.0); put(mus, pad(S[1] / FPS, [73.4, 110.0], 0.02, 0.4), 0, 0.06)
# 1 · vaias e assobios; cortes
amb(S[1] - 2, S[2] + 4, 0.55, 1500, off=12.0)
for k in range(9): put(fx, whistle(0.5 + 0.3 * (k % 3)) * 0.6, S[1] + 6 + k * 13, 0.08, pan=(-0.6 + 0.15 * k))
for f in range(S[1], S[2], 42): put(fx, whoosh(0.3, 500, 3000), f - 3, 0.12)
# 2 · passe longo e arrancada: batida acelerando
f = S[2]; step = 14.0
while f < S[3] - 4: put(mus, kick(52, 0.3), f, 0.5); put(mus, hat(), f + step / 2, 0.12); f += step; step = max(6.0, step * 0.93)
put(fx, thud(90, 0.25, 0.6), S[2] + 14, 0.4); amb(S[2], S[3] + 6, 0.3, 1200, off=22.0)
# 3 · câmera lenta: drone e coração, torcida abafada
put(mus, pad((S[4] - S[3]) / FPS, [55.0, 82.4], 0.2, 0.4), S[3], 0.3); amb(S[3], S[4], 0.25, 350, off=30.0)
for k in range(4): put(fx, kick(42, 0.5), S[3] + 8 + k * 18, 0.45)
# 4 · virada ("But..."): 0,5 s de silêncio antes; passos rápidos chegando; a trilha cresce a partir daqui
swell(S[4], S[6] - 12, [73.4, 110.0, 138.6, 164.8], 0.02, 0.34)
for k in range(14): put(fx, thud(110 + k * 3, 0.12, 0.5), S[4] + 18 + k * (6 - k * 0.2), 0.12 + 0.03 * k)
# 5 · carrinho, trave, rede; batida grave no freeze
put(fx, lp(whoosh(1.2, 200, 1500), 1200), S[5] + 18, 0.5)
x = thud(160, 0.5, 1.0) + 0.6 * chime(1180, 0.9)[: int(SR * 0.5)]; put(fx, x, S[5] + 46, 0.9)
amb(S[5] + 48, S[5] + 92, 0.35, 900, off=4.0, kind="yell")
put(fx, thud(70, 0.25, 0.5), S[5] + 81, 0.45)
put(fx, kick(40, 0.8), TL["FREEZE"][0], 0.6)
# 6 · revelação depois do silêncio: aplauso crescendo
applause(S[6], Q + 8, 0.5); amb(S[6] + 6, Q + 8, 0.35, None, off=50.0, kind="cheer")
put(mus, pad((Q - S[6]) / FPS + 0.4, [110.0, 138.6, 164.8, 220.0], 0.6, 0.8), S[6], 0.2)
# 7 · pergunta; volta ao quase silêncio do quadro 0
amb(Q - 4, N, 0.08, 400, off=7.0); put(mus, pad((N - Q) / FPS, [73.4, 110.0], 0.4, 0.2), Q, 0.06)
lines("maradona", S)
finish2("/home/claude/fm/lote/maradona/som.wav", silence=[[S[4] - 12, S[4]], TL["silence"]], loopN=12)
