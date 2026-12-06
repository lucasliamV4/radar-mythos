import json, os
TL = json.load(open("/home/claude/fm/lote/glass/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/home/claude/fm/audio/sfx2.py").read())
S = TL["starts"]; N = TL["N"]; Q = TL["qOn"]
R = np.random.default_rng(1999)
def heart(f0, f1, g=0.4, per=18):
    """batida de coração: duas pancadas graves (lub-dub)"""
    for q in range(f0, f1, per): put(fx, thud(55, 0.12, 0.5), q, g); put(fx, thud(48, 0.1, 0.4), q + 5, g * 0.7)
def amb(f0, f1, g, lpf=None, off=0.0, kind="amb", att=0.4, rel=0.5):
    x = crowd((f1 - f0) / FPS, att=att, rel=rel, kind=kind, off=off); x = lp(x, lpf) if lpf else x; put(fx, x, f0, g)
def tick(f0, f1, g=0.25):
    for q in range(f0, f1, 24): put(fx, hat(), q, g); put(fx, thud(1800, 0.015, 0.2), q, g * 0.5)
# 0 · gancho: coração, torcida abafada, push-in
heart(0, S[1], 0.5); amb(0, S[1], 0.15, 900, off=2.0); put(mus, pad(S[1] / FPS, [55.0, 82.4], 0.3, 0.3), 0, 0.08)
# 1 · tensão
amb(S[1], S[2], 0.22, None, off=6.0); put(mus, pad((S[2] - S[1]) / FPS, [49.0, 73.4, 98.0], 0.5, 0.4), S[1], 0.12)
put(fx, thud(300, 0.05, 0.3), S[1] + 46 + 14, 0.3)
# 2 · caneta riscando e escrevendo
put(fx, bp(R.standard_normal(int(SR * 0.5)), 1500, 5000) * np.linspace(1, 0.3, int(SR * 0.5)), S[2] + 8, 0.14)
put(fx, bp(R.standard_normal(int(SR * 1.2)), 1200, 4500) * (0.5 + 0.5 * np.sin(np.arange(int(SR * 1.2)) / SR * 2 * np.pi * 6)), S[2] + 40, 0.1)
put(mus, pad((S[3] - S[2]) / FPS, [49.0, 73.4], 0.4, 0.4), S[2], 0.09)
# 3 · relógio batendo; torcida aflita
tick(S[3], S[4], 0.3); amb(S[3] + 38, S[4], 0.25, None, off=12.0, kind="yell"); heart(S[3], S[4], 0.3, 16)
# 4 · festa ao longe (abafada) contra a torcida parada
amb(S[4], S[5], 0.3, 1400, off=20.0, kind="cheer"); heart(S[4], S[5], 0.3, 14)
# 5 · escanteio: drone sobe; 0,5 s de silêncio no fim (finish2)
swell(S[5], S[6], [41.2, 61.7, 82.4], 0.05, 0.35); amb(S[5], S[6] - 12, 0.25, None, off=26.0); heart(S[5], S[6] - 12, 0.35, 12)
# 6 · o gol: cabeceio, defesa, chute, rede, explosão
put(fx, kick(80, 0.3), S[6] + 4, 0.3); put(fx, thud(140, 0.1, 0.4), S[6] + 27, 0.35); put(fx, thud(110, 0.1, 0.4), S[6] + 33, 0.3)
put(fx, kick(85, 0.5), S[6] + 55, 0.55); put(fx, whoosh(0.8, 300, 2200, rise=True), S[6] + 56, 0.2); put(fx, net(), S[6] + 76, 0.55)
put(fx, crowd((S[7] - S[6] - 76 - 12) / FPS, kind="cheer", att=0.05, off=3.0), S[6] + 76, 0.6); beat_bed((S[6] + 96) // 12 + 1, (S[7] - 12) // 12, g=0.4)
# 7 · revelação: explosão de um lado, silêncio do outro (a festa cai para um vento)
put(fx, crowd((Q - S[7]) / FPS, kind="cheer", att=0.3, off=8.0), S[7], 0.55); put(mus, pad((Q - S[7]) / FPS, [55.0, 82.4, 110.0, 164.8], 0.6, 0.6), S[7], 0.17)
put(fx, lp(R.standard_normal(int(SR * (Q - S[7]) / FPS)), 400) * 0.2, S[7], 0.1)
# 8 · pergunta: coração de volta (emenda o loop)
heart(Q, N + 18, 0.45); amb(Q, N, 0.12, 900, off=2.0)
lines("glass", S)
finish2("/home/claude/fm/lote/glass/som.wav", silence=[[S[6] - 12, S[6]], TL["silence"]], loopN=12)
