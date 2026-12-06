import json, os
TL = json.load(open("/work/animador/lote3/mwepu/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# gancho: risadas da arquibancada, que somem quando ele "estava com medo"
put(fx, crowd(q(3.7) / 24, kind="cheer", att=0.05, off=6.0), 0, 0.22)
put(mus, pad((q(7.4) - q(3.7)) / 24, [73.4, 110.0, 146.8], 0.6, 1.0), q(3.7), 0.12)
# 1974: violão em lá menor, contido
guitar(q(7.4), q(20.0), [220.0, 261.6, 329.6, 440.0, 329.6, 261.6], 0.10, 12)
put(fx, lp(crowd((q(16.0) - q(10.6)) / 24, kind="amb", off=10.0), 1500), q(10.6), 0.10)
for t in (16.2, 18.1): put(fx, thud(70, 0.3, 0.2), q(t), 0.25)
# hotel: grave, porta; o medo
put(mus, pad((q(29.2) - q(20.0)) / 24, [55.0, 65.4, 82.4], 1.0, 1.0), q(20.0), 0.16)
put(fx, thud(60, 0.4, 0.3), q(23.0), 0.3)
# a falta: tensão (pulso), torcida; apito; corrida e chute
put(fx, crowd((q(40.0) - q(29.2)) / 24, kind="amb", off=20.0), q(29.2), 0.18)
for i in range(0, q(38.0) - q(32.4), 12): put(fx, kick(55, 0.15) * 0.5, q(32.4) + i, 0.25)
put(fx, whoosh(0.5, 1800, 3200), q(34.4) + 60, 0.2)
put(fx, kick(85, 0.45), q(34.4) + 60 + 24, 0.5)
# o estádio ri, a TV ri
put(fx, crowd((q(45.8) - q(40.0)) / 24, kind="cheer", att=0.05, off=14.0), q(40.0), 0.35)
# cartela 1974 → 2002; a entrevista; o espelho sem risadas
put(mus, pad(1.2, [110.0, 164.8, 220.0], 0.2, 1.0), q(45.8), 0.16); put(fx, whoosh(0.9, 300, 2000, rise=True), q(45.8), 0.10)
guitar(q(46.6), q(52.2), [146.8, 220.0, 293.7, 220.0], 0.09, 18)
put(mus, pad((N - q(52.9)) / 24, [110.0, 164.8, 220.0, 277.2], 0.6, 1.2), q(52.9), 0.12)
narr("/work/animador/lote3/narr/narr_mwepu.wav", [[0, 55.3, D0, 1.0]])
finish2("/work/animador/lote3/mwepu/som.wav", silence=[TL["silence"]], loopN=1)
