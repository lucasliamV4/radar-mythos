import json, os
TL = json.load(open("/work/animador/lote3/glass/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# infância: violão em Ré, torcida pequena ao fundo
guitar(0, q(15.0), [146.8, 220.0, 293.7, 370.0, 293.7, 220.0], 0.10, 12)
put(fx, lp(crowd(q(15.0) / 24, kind="amb", off=3.0), 1500), 0, 0.10)
put(mus, pad((q(15.0) - q(13.4)) / 24, [73.4, 110.0, 146.8], 0.6, 1.0), q(13.4), 0.10)
# cartela e o dia do jogo
put(mus, pad(1.3, [110.0, 164.8, 220.0], 0.2, 1.0), q(15.0), 0.16); put(fx, whoosh(0.9, 300, 2000, rise=True), q(15.0), 0.10)
put(fx, crowd((q(29.0) - q(16.0)) / 24, kind="amb", off=12.0), q(16.0), 0.18)
put(mus, pad((q(29.0) - q(16.0)) / 24, [55.0, 82.4, 110.0], 1.0, 1.0), q(16.0), 0.12)
for i in range(0, q(29.0) - q(24.9), 24): put(fx, kick(50, 0.12) * 0.4, q(24.9) + i, 0.2)   # o relógio batendo
# escanteio, o goleiro corre: tensão crescente
swell(q(29.0), q(39.4), [55.0, 82.4, 110.0, 164.8], 0.04, 0.26)
put(fx, crowd((q(39.4) - q(29.0)) / 24, kind="amb", off=24.0), q(29.0), 0.24)
# o lance: cabeceio, defesa, chute, rede, explosão
put(fx, thud(90, 0.2, 0.2), q(39.5), 0.3); put(fx, thud(70, 0.3, 0.2), q(40.7), 0.3)
put(fx, kick(85, 0.45), q(43.9), 0.5); put(fx, net(), q(43.9) + 10, 0.45)
put(fx, crowd((q(48.0) - q(44.0)) / 24, kind="cheer", att=0.05, off=4.0), q(44.0), 0.5)
# espelho: os dois de pé, abraçados; silêncio antes da última frase
guitar(q(48.0), q(50.2), [146.8, 220.0, 293.7, 370.0], 0.10, 10)
put(mus, pad((N - q(50.9)) / 24, [146.8, 220.0, 293.7, 370.0], 0.6, 1.2), q(50.9), 0.12)
narr("/work/animador/lote3/narr/narr_glass.wav", [[0, 54.0, D0, 1.0]])
finish2("/work/animador/lote3/glass/som.wav", silence=[TL["silence"]], loopN=1)
