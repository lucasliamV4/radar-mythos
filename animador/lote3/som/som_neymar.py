import json, os
TL = json.load(open("/work/animador/lote3/neymar/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
def anthem(f0, f1, g=0.12, cut=900):
    # hino abafado: acordes maiores lentos, filtrados (como ouvido de dentro do túnel)
    ch = [[146.8, 185.0, 220.0], [110.0, 138.6, 164.8], [123.5, 146.8, 185.0], [146.8, 185.0, 220.0, 293.7]]
    step = 36
    for i, qq in enumerate(range(f0, f1, step)):
        d = min(step, f1 - qq) / 24 + 0.6
        put(mus, lp(pad(d, ch[i % len(ch)], 0.25, 0.6), cut), qq, g)
# camisa: hino abafado
anthem(0, q(3.1), 0.14, 700)
# Copa em casa: tambores e festa
put(fx, crowd((q(9.6) - q(3.1)) / 24, kind="cheer", att=0.2, off=4.0), q(3.1), 0.30)
for qq in range(q(3.1), q(9.6), 12): put(fx, kick(62, 0.3), qq, 0.32 if (qq // 12) % 2 == 0 else 0.22)
# 88': tensão → a joelhada (impacto seco) → 0,5 s de silêncio
put(fx, crowd((q(12.3) - q(9.6)) / 24, kind="amb", off=11.0), q(9.6), 0.22)
swell(q(9.6), q(12.3), [55.0, 82.4, 110.0], 0.03, 0.18)
put(fx, thud(70, 0.45, 0.9), q(12.3), 0.75)
# maca, a vértebra, o capitão: drone grave
put(mus, pad((q(20.85) - q(13.3)) / 24, [41.2, 61.7, 82.4], 1.2, 1.0), q(13.3), 0.16)
put(fx, whoosh(0.8, 300, 1800, rise=True), q(16.9) - 10, 0.10)
# semifinal: o hino (estádio inteiro)
anthem(q(20.85), q(26.85), 0.16, 1600)
put(fx, crowd((q(26.85) - q(20.85)) / 24, kind="amb", off=20.0), q(20.85), 0.18)
# Alemanha: um impacto por gol; a torcida some
for t in [27.0, 28.6, 29.6, 31.6]:
    put(fx, thud(58, 0.35, 0.7), q(t), 0.6); put(fx, net(), q(t) + 2, 0.25)
put(fx, lp(crowd((q(33.8) - q(26.85)) / 24, kind="amb", off=40.0), 800), q(26.85), 0.10)
# em casa, a TV: uma nota grave
put(mus, pad((q(38.95) - q(33.8)) / 24, [55.0, 82.4], 0.6, 1.2), q(33.8), 0.16)
# volta à camisa (loop): hino abafado
anthem(q(38.95), N, 0.13, 700)
narr("/work/animador/lote3/narr/narr_neymar.wav", [[0.0, 43.0, D0, 1.0]])
finish2("/work/animador/lote3/neymar/som.wav", silence=[TL["silence"]], loopN=1)
