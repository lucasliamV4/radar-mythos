import json, os
TL = json.load(open("/work/animador/lote3/milla/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# ilha: mar, violão; o telefone toca
put(fx, lp(crowd(q(15.5) / 24, kind="amb", off=40.0), 500), 0, 0.05)
guitar(0, q(20.6), [196.0, 246.9, 293.7, 392.0, 293.7, 246.9], 0.10, 14)
for i in range(4): put(fx, pluck(1318.5, 0.25) * 0.6 + pluck(1568.0, 0.25) * 0.4, q(4.9) + i * 12, 0.12)
put(mus, pad((q(20.6) - q(15.5)) / 24, [98.0, 146.8, 196.0], 0.8, 1.0), q(15.5), 0.12)
# cartela → Itália: estádio, makossa (pulsos e violão rápido)
put(mus, pad(1.2, [110.0, 164.8, 220.0], 0.2, 1.0), q(20.6), 0.16); put(fx, whoosh(0.9, 300, 2000, rise=True), q(20.6), 0.10)
put(fx, crowd((q(41.3) - q(21.4)) / 24, kind="amb", off=10.0), q(21.4), 0.18)
for t0 in (24.7, 29.8):
    put(fx, kick(85, 0.45), q(t0) + 10, 0.5); put(fx, net(), q(t0) + 20, 0.4)
    put(fx, crowd(3.0, kind="cheer", att=0.05, off=4.0), q(t0) + 20, 0.42)
guitar(q(25.8), q(41.3), [220.0, 277.2, 329.6, 440.0, 329.6, 277.2], 0.13, 6)
for i in range(q(25.8), q(41.3), 12): put(fx, kick(60, 0.12) * 0.4, i, 0.2)
# 1994: cartela, gol, e o fecho
put(mus, pad(1.0, [110.0, 164.8, 220.0], 0.2, 1.0), q(41.3), 0.16)
put(fx, kick(85, 0.45), q(42.3) + 16, 0.5); put(fx, net(), q(42.3) + 26, 0.4); put(fx, crowd(3.0, kind="cheer", att=0.05, off=8.0), q(42.3) + 26, 0.38)
put(mus, pad((q(47.6) - q(44.6)) / 24, [146.8, 220.0, 293.7], 0.6, 1.0), q(44.6), 0.14)
put(mus, pad((N - q(48.3)) / 24, [146.8, 220.0, 293.7, 370.0], 0.6, 1.2), q(48.3), 0.12)
narr("/work/animador/lote3/narr/narr_milla.wav", [[0, 50.9, D0, 1.0]])
finish2("/work/animador/lote3/milla/som.wav", silence=[TL["silence"]], loopN=1)
