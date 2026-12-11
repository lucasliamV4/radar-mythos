# som do #76 Futre: trilha leve de comédia (pizzicato na grade de 12 quadros), vestiário com eco, estádio de dia na chegada,
# pano estendido, "?" (corda que sobe), camisa batendo no chão, sininho no sonho da 10, o técnico (dois golpes graves),
# porta batendo e silêncio, festa na 10, ondas e pássaros na casa de veraneio
import json, os
TL = json.load(open("/work/animador/lote3/futre/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1996)
q = lambda s: round(s * 24) + 2
ARR, HAND, THR, BOSS, TEN = (q(x) for x in (3.1, 8.6, 12.6, 16.55, 20.5))
END = TL["qOn"] + 2   # = S.end do módulo (q(QA) - 4)
kStar, k16, kThrow, kMind, kWear, kLeave, kGo, kHush, kSwap = (q(x) for x in (5.0, 11.6, 13.4, 14.4, 17.64, 18.34, 19.16, 19.75, 22.28))
def room(dur): return lp(R.standard_normal(int(SR * dur)), 300) * 0.3
def slide_up(dur=0.35, f0=300, f1=900):
    n = int(SR * dur); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / dur; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.01, dur * 0.7)
def bounce_line(f0, f1, notes, g=0.11):
    for i, f in enumerate(range(f0, f1, 12)): put(mus, pluck(notes[i % len(notes)], 0.35), f, g)
# 0 · gancho: vestiário vazio (ruído grave), uma corda grave
put(fx, room(ARR / 24 + 0.3), 0, 0.1); put(mus, pluck(98.0, 0.8), 2, 0.16); put(mus, pluck(92.5, 0.8), 26, 0.14); put(mus, pluck(87.3, 0.9), 50, 0.14)
# trilha leve na grade (para no silêncio e volta na 10)
bounce_line(ARR, kHush - 6, [196.0, 246.9, 293.7, 246.9, 220.0, 261.6, 329.6, 261.6])
bounce_line(TEN, END, [261.6, 329.6, 392.0, 329.6, 293.7, 349.2, 440.0, 349.2], 0.12)
# 1 · chegada: torcida de dia, aplauso, o selo da estrela (brilho)
put(fx, crowd((HAND - ARR) / 24, kind="cheer", att=0.4, off=3.0), ARR, 0.3); put(mus, chime(1046.5, 0.8), kStar, 0.12); put(mus, chime(1318.5, 0.8), kStar + 4, 0.1)
# 2 · vestiário visitante: pano estendido (whoosh curto), o 16 vira (corda que sobe = "?")
put(fx, room((THR - HAND) / 24), HAND, 0.1); put(fx, whoosh(0.4, 600, 3000), HAND + 6, 0.12); put(fx, whoosh(0.25, 800, 3500), k16 - 8, 0.12); put(mus, slide_up(0.4, 330, 880), k16, 0.14)
# 3 · joga no chão (whoosh + pano batendo), sonho da 10 (sininhos)
put(fx, room((BOSS - THR) / 24), THR, 0.1); put(fx, whoosh(0.35, 400, 2500), kThrow, 0.18); put(fx, thud(140, 0.12, 0.3), kThrow + 10, 0.3)
put(fx, bp(R.standard_normal(int(SR * 0.2)), 500, 3000) * env(int(SR * 0.2), 0.005, 0.08), kThrow + 10, 0.14)
for i, f in enumerate((1046.5, 1318.5, 1568.0, 2093.0)): put(mus, chime(f, 0.7), kMind + 2 + i * 5, 0.1)
# 4 · o técnico: dois golpes graves (veste / ou sai), passos, porta batendo; silêncio
put(fx, room((kHush - BOSS) / 24), BOSS, 0.1); put(fx, thud(70, 0.3, 0.9), kWear, 0.32); put(fx, thud(60, 0.35, 0.9), kLeave, 0.36)
for f in range(kGo, kGo + 22, 7): put(fx, thud(150, 0.06, 0.4), f, 0.12)
put(fx, thud(55, 0.4, 1.0), kGo + 20, 0.4)
# 5 · a 10: festa no estádio · casa de veraneio: ondas, pássaros, "deal" (acorde)
put(fx, crowd((kSwap - TEN) / 24, kind="cheer", att=0.05, off=8.0), TEN, 0.42); put(mus, chime(523.3, 1.0), TEN + 2, 0.14)
put(fx, lp(R.standard_normal(int(SR * (END - kSwap) / 24)), 500) * 0.5 * (0.6 + 0.4 * np.sin(np.arange(int(SR * (END - kSwap) / 24)) / SR * 1.3)), kSwap, 0.12)
for i in range(4): put(fx, chime(2600 + 300 * (i % 2), 0.12), kSwap + 10 + i * 17, 0.05)
put(mus, pad(1.6, [261.6, 329.6, 392.0], 0.1, 0.8), kSwap + 30, 0.14)
# fim: volta ao vestiário (loop)
put(fx, room((N - END) / 24), END, 0.1); put(mus, pluck(98.0, 0.8), END + 2, 0.14)
narr("/work/animador/lote3/narr/narr_futre.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/futre/som.wav", silence=[TL["silence"]], loopN=1)
