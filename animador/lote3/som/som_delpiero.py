import json, os
TL = json.load(open("/work/animador/lote3/delpiero/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2; GAPS = TL["gaps"]
V = lambda t: t + sum(g for t0, g in GAPS if t >= t0 - 0.05)
q = lambda s: int(round(V(s) * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# gancho: aplauso de pé
put(fx, crowd(q(5.0) / 24, kind="cheer", att=0.05, off=3.0), 0, 0.32)
put(mus, pad(q(5.0) / 24, [98.0, 146.8, 196.0, 246.9], 0.4, 1.0), 0, 0.12)
# Madrid: vaias; os gols
put(fx, crowd((q(12.2) - q(5.0)) / 24, kind="amb", off=9.0), q(5.0), 0.2)
put(fx, lp(crowd((q(12.2) - q(8.6)) / 24, kind="boo", off=2.0) if False else crowd((q(12.2) - q(8.6)) / 24, kind="amb", off=30.0), 700), q(8.6), 0.3)
swell(q(8.6), q(15.6), [55.0, 82.4, 110.0, 164.8], 0.04, 0.22)
put(fx, kick(85, 0.45), q(12.2) + 18, 0.5); put(fx, net(), q(12.2) + 30, 0.4)
put(fx, kick(85, 0.45), q(14.0) + 14, 0.5); put(fx, net(), q(14.0) + 28, 0.4)
# silêncio estranho → o aplauso
put(mus, pad((q(21.6) - q(17.2)) / 24, [73.4, 110.0, 146.8], 1.0, 1.0), q(17.2), 0.12)
put(fx, crowd((q(23.5) - q(21.6)) / 24 + 0.5, kind="cheer", att=0.3, off=6.0), q(21.6), 0.38)
# 2006 (doodle): violão menor, chuva
guitar(q(24.6), q(35.4), [110.0, 130.8, 164.8, 220.0, 164.8, 130.8], 0.10, 14)
put(mus, pad(1.0, [110.0, 164.8, 220.0], 0.2, 1.0), q(24.6), 0.14); put(fx, whoosh(0.9, 300, 2000, rise=True), q(24.6), 0.10)
# o nome, os anos, o fim (de pé)
put(mus, pad((q(43.0) - q(35.4)) / 24, [98.0, 146.8, 196.0, 246.9], 0.6, 1.2), q(35.4), 0.14)
guitar(q(38.0), q(43.0), [196.0, 246.9, 293.7, 392.0], 0.12, 8)
put(fx, crowd((q(43.0) - q(41.0)) / 24, kind="cheer", att=0.2, off=12.0), q(41.0), 0.25)
put(mus, pad((N - q(43.7)) / 24, [146.8, 220.0, 293.7, 370.0], 0.6, 1.2), q(43.7), 0.12)
cuts = [0.0] + [t0 - 0.05 for t0, _ in GAPS] + [47.2]
narr("/work/animador/lote3/narr/narr_delpiero.wav", [[a, b, q(a) if a > 0 else D0, 1.0] for a, b in zip(cuts[:-1], cuts[1:])])
finish2("/work/animador/lote3/delpiero/som.wav", silence=[TL["silence"]], loopN=1)
