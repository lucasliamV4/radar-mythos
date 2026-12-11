# som do #83 regra do recuo: estádio entediado (murmúrio baixo, bocejo), trilha de relógio (tique na grade de 12 quadros),
# toque curto, luvas agarrando (tapa abafado), "repeat" com o loop acelerando, telão (bipes) da média de 1990,
# apito e carimbo da regra nova, o chutão do goleiro, e a torcida acordando
import json, os
TL = json.load(open("/work/animador/lote3/recuo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1992)
q = lambda s: round(s * 24) + 2
BEF, LOOP, NINETY, RULE = (q(x) for x in (3.2, 7.85, 10.85, 15.4))
END = TL["qOn"] + 2
kPick, kPass, kHold, kRep, kKeep, kNo = (q(x) for x in (6.4, 8.88, 9.7, 10.22, 18.14, 18.72))
def glove(): return thud(180, 0.08, 0.9)
def yawn(dur=0.9):
    n = int(SR * dur); t = np.arange(n) / SR; f = 260 - 120 * t / dur; return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 900) * env(n, 0.2, dur * 0.5)
def stamp(): return thud(90, 0.25, 1.0)
def beep(f=1200, dur=0.07): n = int(SR * dur); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f * t)) * env(n, 0.002, dur * 0.6)
# 0 · gancho: estádio murmurando, um bocejo, nota grave
put(fx, lp(crowd(BEF / 24 + 0.3, kind="amb", off=1.0), 900), 0, 0.14); put(mus, pad(BEF / 24 + 0.3, [55.0, 82.4, 110.0], 0.4, 0.8), 0, 0.12); put(fx, yawn(), 20, 0.1)
# trilha de relógio: tique-taque na grade até a regra nova
for f in range(BEF - BEF % 12, RULE, 12): put(fx, tick(), f, 0.1 if (f // 12) % 2 else 0.07)
put(mus, pad((RULE - BEF) / 24, [65.4, 98.0, 130.8], 0.4, 0.9), BEF, 0.12)
# 1 · antes de 1992: toque curto e as luvas agarrando
put(fx, crowd((LOOP - BEF) / 24, kind="amb", off=4.0), BEF, 0.16); put(fx, kick(90, 0.15), kPick - 16, 0.25); put(fx, glove(), kPick, 0.32)
# 2 · 1–0: recua (toque), segura (luvas), repete (o loop acelerando com um pluck que sobe); bocejos
put(fx, crowd((NINETY - LOOP) / 24, kind="amb", off=7.0), LOOP, 0.14)
put(fx, kick(90, 0.15), kPass - 2, 0.25); put(fx, glove(), kHold, 0.3); put(fx, yawn(0.8), kHold + 4, 0.1)
for i, f in enumerate(range(kRep, NINETY + 6, 22)): put(fx, kick(90, 0.12), f - 18 + 4, 0.18); put(fx, glove(), f + 4, 0.22); put(mus, pluck(220.0 * (1.12 ** i), 0.3), f, 0.12)
# 3 · Itália 90: telão contando (bipes), torcida dormindo, "fewest ever" (nota grave)
for i, f in enumerate(range(NINETY + 8, NINETY + 22, 2)): put(fx, beep(900 + 40 * i), f, 0.05)
put(fx, beep(1600, 0.15), NINETY + 22, 0.08); put(fx, yawn(1.1), NINETY + 30, 0.12); put(mus, pluck(82.4, 1.0), NINETY + 40, 0.16)
# 4 · 1992: apito, a regra nova (acorde), o recuo, carimbo do X, o chutão e a torcida acordando
put(fx, whistle(0.45), RULE + 2, 0.24); put(mus, chime(523.3, 1.0), RULE + 6, 0.14); swell(RULE, END, [130.8, 164.8, 196.0, 261.6], 0.06, 0.2)
put(fx, kick(90, 0.15), kKeep - 24 + 4, 0.25); put(fx, stamp(), kNo, 0.45); put(fx, whoosh(0.35, 600, 3000), kNo - 3, 0.12)
put(fx, kick(50, 0.35), kNo + 8, 0.5); put(fx, whoosh(0.8, 300, 2500, rise=True), kNo + 9, 0.16); put(fx, crowd((END - kNo) / 24 + 0.3, kind="cheer", att=0.1, off=12.0), kNo + 10, 0.35)
beat_bed(RULE // 12 + 1, END // 12, False, 0.24)
# fim: volta às luvas (loop)
put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 900), END, 0.14); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_recuo.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/recuo/som.wav", silence=[TL["silence"]], loopN=1)
