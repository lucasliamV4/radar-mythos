# som do #39 Zidane 2002: gelo no banco, fanfarra contida dos campeões, o amistoso (passos, freada, impacto seco), drone da lesão,
# três jogos (torcida adversária, apito, o 0–1, 0–0, 0–2), 0,5 s de silêncio e nota grave no "0 goals"
import json, os
TL = json.load(open("/work/animador/lote3/zidane/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; en = TL["ends"]
R = np.random.default_rng(2002)
champs, warm, thigh, g1, g2, g3, face, end = st[1] - 4, st[3] - 4, st[4] - 3, st[5] - 3, st[6] - 3, st[7] - 3, st[8] - 3, st[9] - 4
def ice(dur=0.5):
    n = int(SR * dur); x = np.zeros(n)
    for i in range(6): k = int(R.random() * (n - 2000)); m = int(SR * 0.03); x[k:k + m] += bp(R.standard_normal(m), 2500, 8000) * env(m, 0.001, 0.01)
    return x
# 0 · gancho: banco, gelo, nota baixa
put(fx, lp(crowd(champs / 24 + 0.3, kind="amb", off=1.0), 1200), 0, 0.14); put(fx, ice(), 4, 0.35); put(fx, ice(0.4), 30, 0.25)
put(mus, pad(champs / 24 + 0.3, [55.0, 82.4, 110.0], 0.6, 0.8), 0, 0.12)
# 1 · campeões: estádio, fanfarra contida (acorde maior que cresce)
put(fx, crowd((warm - champs) / 24, kind="cheer", att=0.4, off=3.0), champs, 0.3)
swell(champs, warm, [130.8, 164.8, 196.0, 261.6], 0.06, 0.24); put(mus, chime(523.3, 1.0), st[2], 0.12)
# 2 · amistoso: passos, freada e impacto seco
put(fx, crowd((thigh - warm) / 24, kind="amb", off=6.0), warm, 0.2)
kStop = warm + round((thigh - warm) * 0.62)
for f in range(warm + 4, kStop, 6): put(fx, thud(110, 0.08, 0.4), f, 0.1)
put(fx, thud(70, 0.35, 0.9), kStop, 0.45); put(mus, pad(1.2, [41.2, 61.7], 0.02, 0.9), kStop, 0.2)
# 3 · a coxa: drone grave, faixa sendo passada
put(mus, pad((g1 - thigh) / 24 + 0.3, [41.2, 55.0, 82.4], 0.3, 0.8), thigh, 0.2)
for i in range(6): put(fx, bp(R.standard_normal(int(SR * 0.25)), 600, 4000) * env(int(SR * 0.25), 0.02, 0.1), thigh + 4 + i * 5, 0.12)
# 4/5/6 · os três jogos
for g0, g9, off in ((g1, g2, 9.0), (g2, g3, 12.0), (g3, face, 15.0)):
    L = g9 - g0; kB = g0 + round(L * (0.62 if g0 == g3 else 0.55))
    put(fx, crowd(L / 24, kind="amb", off=off), g0, 0.2); put(fx, whistle(0.35), g0 + 4, 0.12)
    if g0 != g2: put(fx, crowd(1.6, kind="cheer", att=0.03, off=off + 1), kB, 0.45)   # o adversário comemora (0–1, 0–2)
    put(mus, chime(110.0, 1.2), kB, 0.14)
beat_bed(g1 // 12 + 1, face // 12, False, 0.3)
# 7 · silêncio curto antes do rosto, nota grave no "0 goals"
put(mus, pad((end - face) / 24 + 0.3, [41.2, 55.0, 82.4], 0.2, 1.0), face, 0.24); put(fx, lp(crowd((end - face) / 24, kind="amb", off=20.0), 500), face, 0.08)
# fim: volta ao banco e ao gelo do quadro 0 (loop)
put(fx, lp(crowd((N - end) / 24, kind="amb", off=1.0), 1200), end, 0.14); put(fx, ice(0.4), end + 6, 0.25)
put(mus, pad((N - end) / 24, [55.0, 82.4, 110.0], 0.6, 0.8), end, 0.12)
narr("/work/animador/lote3/narr/narr_zidane.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/zidane/som.wav", silence=[TL["silence"]], loopN=1)
