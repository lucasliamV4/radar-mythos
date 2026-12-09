# som do #17 Euro 2016: estádio à noite (mariposas = estalos leves), tambores da final, choque seco no joelho, silêncio com asas na mariposa,
# aplauso abafado na maca, trilha que cresce na prorrogação, 0,5 s de silêncio antes da rede aos 109', explosão e torcida de campeão
import json, os
TL = json.load(open("/work/animador/lote3/euro16/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
R = np.random.default_rng(2016)
q = lambda s: round(s * 24) + 2
STAD, CAPT, HIT, KNEE, SIT, BAND, MOTH, STR, TOUCH, GOAL, EDER, CHAMP, END = (q(x) for x in (3.0, 6.05, 9.0, 11.3, 13.0, 15.0, 16.9, 18.8, 21.75, 26.3, 31.0, 33.0, 35.3))
kHit = HIT + round((KNEE - HIT) * 0.52); kLand = BAND + 12; kShot = q(28.7); kNet = q(30.42)
def wings(dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; return bp(R.standard_normal(n), 900, 4000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * t))) * env(n, 0.05, dur * 0.6)
def drum(f0=70): return thud(f0, 0.25, 0.7)
# 0 · gancho: murmúrio do estádio ao longe, nota baixa
put(fx, lp(crowd(STAD / 24 + 0.3, kind="amb", off=1.0), 1200), 0, 0.14); put(mus, pad(STAD / 24 + 0.3, [55.0, 82.4, 110.0], 0.6, 0.8), 0, 0.12); put(fx, wings(0.4), 20, 0.12)
# 1 · Paris: estádio cheio, tambores no tempo (grade de 12 quadros)
put(fx, crowd((HIT - STAD) / 24, kind="cheer", att=0.5, off=3.0), STAD, 0.28)
for f in range(STAD, HIT, 12): put(fx, drum(66 if (f - STAD) % 24 else 58), f, 0.32)
put(mus, chime(392.0, 1.0), CAPT, 0.1)
# 2 · o choque: passos, impacto seco no joelho; o joelho sendo enfaixado
put(fx, crowd((SIT - HIT) / 24, kind="amb", off=6.0), HIT, 0.2)
for f in range(HIT + 2, kHit, 6): put(fx, thud(120, 0.07, 0.4), f, 0.1)
put(fx, thud(62, 0.4, 1.0), kHit, 0.55); put(fx, crowd(1.2, kind="cheer", att=0.02, off=7.0), kHit + 2, 0.18)
for i in range(6): put(fx, bp(R.standard_normal(int(SR * 0.22)), 600, 4000) * env(int(SR * 0.22), 0.02, 0.1), KNEE + 4 + i * 5, 0.12)
put(mus, pad((SIT - kHit) / 24, [41.2, 61.7, 82.4], 0.2, 0.9), kHit, 0.16)
# 3 · minuto 25: estádio baixo; a braçadeira bate no gramado; na mariposa, silêncio com asas
put(fx, lp(crowd((MOTH - SIT) / 24, kind="amb", off=9.0), 900), SIT, 0.14); put(fx, whoosh(0.4, 300, 1500), BAND + 2, 0.14); put(fx, thud(140, 0.12, 0.3), kLand, 0.3)
put(mus, pad((STR - SIT) / 24 + 0.3, [41.2, 55.0, 82.4], 0.3, 1.0), SIT, 0.18)
put(fx, wings(1.4), MOTH + 2, 0.22)
# 4 · a maca: aplauso abafado
put(fx, lp(crowd((TOUCH - STR) / 24, kind="cheer", att=0.6, off=12.0), 700), STR, 0.24)
# 5 · prorrogação: a trilha cresce (batida na grade) e ele grita
swell(TOUCH, kShot, [110.0, 138.6, 164.8, 220.0], 0.05, 0.22); put(fx, crowd((GOAL - TOUCH) / 24, kind="amb", off=15.0), TOUCH, 0.22); put(fx, whistle(0.35), TOUCH + 4, 0.1)
beat_bed(TOUCH // 12 + 1, kShot // 12, False, 0.28)
# 6 · 109': chute (whoosh longo), 0,5 s de silêncio (finish2 zera) e a rede; explosão e torcida
put(fx, crowd((kNet - GOAL) / 24, kind="amb", off=18.0), GOAL, 0.2); put(fx, kick(48, 0.3), kShot, 0.55); put(fx, whoosh(1.2, 300, 3000, rise=True), kShot + 1, 0.22)
put(fx, net(), kNet, 0.6); put(fx, thud(50, 0.5, 1.0), kNet, 0.5); put(fx, crowd((CHAMP - kNet) / 24 + 1.0, kind="cheer", att=0.05, off=20.0), kNet + 1, 0.55)
put(mus, chime(523.3, 1.2), kNet + 2, 0.16)
# 7 · campeões: torcida e acorde maior
put(fx, crowd((END - CHAMP) / 24, kind="cheer", att=0.2, off=24.0), CHAMP, 0.45); swell(CHAMP, END, [130.8, 164.8, 196.0, 261.6], 0.1, 0.26)
# fim: volta ao close do quadro 0 (loop)
put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 1200), END, 0.14); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.6, 0.8), END, 0.12); put(fx, wings(0.4), END + 6, 0.1)
narr("/work/animador/lote3/narr/narr_euro16.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/euro16/som.wav", silence=[TL["silence"]], loopN=1)
