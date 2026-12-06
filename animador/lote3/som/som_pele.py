import json, os
TL = json.load(open("/work/animador/lote3/pele/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
R = np.random.default_rng(1950)
def radio_hiss(dur, g=1.0):
    n = int(SR * dur); x = bp(R.standard_normal(n), 900, 4200) * 0.35 + bp(R.standard_normal(n), 200, 600) * 0.2
    return x * (0.85 + 0.15 * np.sin(np.arange(n) / SR * 2 * np.pi * 3.1)) * g
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# trilha íntima: violão dedilhado (Dó maior / Lá menor) nas memórias
guitar(0, q(10.6), [130.8, 196.0, 261.6, 329.6, 196.0, 261.6], 0.10)
put(mus, pad(q(15.6) / 24, [65.4, 98.0, 130.8], 1.5, 1.0), 0, 0.10)
# rádio de 1950: chiado sob a sala; corte seco no "Uruguay score"
put(fx, radio_hiss((q(10.9) - q(4.0)) / 24), q(4.0), 0.10); put(fx, crowd((q(10.9) - q(7.8)) / 24, kind="amb", off=2.0), q(7.8), 0.06)
put(fx, thud(70, 0.3, 0.2), q(10.9), 0.25)
put(fx, lp(crowd((q(15.6) - q(12.6)) / 24, kind="amb", off=10.0), 600), q(12.6), 0.05)  # Maracanã mudo
# o pai chora / a promessa: piano grave + violão lento
guitar(q(15.6), q(29.6), [110.0, 164.8, 220.0, 261.6, 164.8, 220.0], 0.11, 16)
put(mus, pad((q(29.6) - q(15.6)) / 24, [55.0, 82.4, 110.0, 130.8], 1.2, 1.0), q(15.6), 0.12)
# ritual ×3: dedilhado mais vivo, um corte por frase (whoosh leve)
guitar(q(29.6), q(38.4), [196.0, 246.9, 293.7, 392.0, 293.7, 246.9], 0.13, 8)
for t in (31.6, 33.5, 35.4, 37.5): put(fx, whoosh(0.3, 600, 2800), q(t), 0.08)
put(fx, kick(90, 0.2) * 0.3, q(34.6), 0.25)
# cartela 1950 → 1958: um acorde só, longo
put(mus, pad(1.6, [98.0, 146.8, 196.0], 0.2, 1.0), q(38.4), 0.18); put(fx, whoosh(1.0, 300, 2000, rise=True), q(38.4), 0.12)
# Suécia 1958 (épico): torcida, chute, rede, explosão; trilha sobe
put(fx, crowd((q(48.4) - q(39.6)) / 24, kind="amb", off=20.0), q(39.6), 0.22)
swell(q(39.6), q(48.4), [65.4, 98.0, 130.8, 196.0], 0.06, 0.32)
put(fx, kick(85, 0.45), q(39.6) + 50 + 22, 0.5); put(fx, net(), q(39.6) + 50 + 40, 0.45)
put(fx, crowd((q(48.4) - (q(39.6) + 90)) / 24, kind="cheer", att=0.05, off=4.0), q(39.6) + 90, 0.45)
# espelho B: torcida baixa, piano volta (o garoto chora)
put(fx, lp(crowd((q(51.4) - q(48.4)) / 24, kind="cheer", off=8.0), 900), q(48.4), 0.2)
put(mus, pad((q(55.6) - q(48.4)) / 24, [65.4, 98.0, 130.8, 164.8], 0.8, 1.2), q(48.4), 0.16)
guitar(q(51.4), q(55.6), [130.8, 196.0, 261.6, 196.0], 0.10, 20)
# fim: silêncio de 0,5 s antes da última frase, depois um acorde suave até o fim
put(mus, pad((N - q(56.8)) / 24, [130.8, 196.0, 261.6, 329.6], 0.6, 1.2), q(56.8), 0.12)
narr("/work/animador/lote3/narr/narr_pele.wav", [[0, 63.3, D0, 1.0]])
finish2("/work/animador/lote3/pele/som.wav", silence=[TL["silence"]], loopN=1)
