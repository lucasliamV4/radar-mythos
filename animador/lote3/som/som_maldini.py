import json, os
TL = json.load(open("/work/animador/lote3/maldini/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# gancho: duas torcidas (uma abafada = 1963, outra cheia = 2003) + acorde
put(fx, lp(crowd(q(6.0) / 24, kind="cheer", off=3.0), 1200), 0, 0.14); put(fx, crowd(q(6.0) / 24, kind="cheer", off=9.0), 0, 0.12)
put(mus, pad(q(6.0) / 24, [98.0, 146.8, 196.0], 0.4, 1.0), 0, 0.10)
# Wembley 1963 (sépia): torcida abafada de rádio antigo, flashes, violão
put(fx, lp(crowd((q(19.4) - q(6.0)) / 24, kind="amb", off=12.0), 1400), q(6.0), 0.12)
put(fx, lp(crowd((q(15.6) - q(8.9)) / 24, kind="cheer", att=0.1, off=5.0), 1600), q(8.9), 0.22)
for t in (9.6, 10.9, 12.2, 13.4): put(fx, whoosh(0.15, 2500, 6000), q(t), 0.05)
guitar(q(6.0), q(19.4), [146.8, 196.0, 246.9, 293.7, 246.9, 196.0], 0.10, 12)
# cartela 1963 → 1968
put(mus, pad(1.5, [98.0, 146.8, 196.0], 0.2, 1.0), q(19.4), 0.16); put(fx, whoosh(0.9, 300, 2000, rise=True), q(19.4), 0.10)
# a casa: a história de toda noite (dedilhado lento, pad quente)
guitar(q(20.9), q(27.1), [130.8, 196.0, 261.6, 329.6, 261.6, 196.0], 0.10, 16)
put(mus, pad((q(27.1) - q(20.9)) / 24, [65.4, 98.0, 130.8], 1.0, 1.0), q(20.9), 0.11)
# ritual: mais vivo, um whoosh + chute por corte
guitar(q(27.1), q(34.3), [196.0, 246.9, 293.7, 392.0, 293.7, 246.9], 0.13, 8)
for t in (27.1, 28.5, 30.1, 31.6, 33.0): put(fx, whoosh(0.3, 600, 2800), q(t), 0.08)
for t0 in (27.1, 28.5): put(fx, kick(90, 0.2) * 0.4, q(t0) + 24, 0.3)
put(fx, crowd((q(34.3) - q(31.6)) / 24, kind="amb", off=30.0), q(31.6), 0.10)
# cartela 1963 → 2003
put(mus, pad(1.4, [110.0, 164.8, 220.0], 0.2, 1.0), q(34.3), 0.18); put(fx, whoosh(1.0, 300, 2000, rise=True), q(34.3), 0.12)
# Old Trafford 2003 (épico): torcida cheia, trilha sobe, explosão no erguer da taça
put(fx, crowd((q(45.2) - q(35.6)) / 24, kind="amb", off=20.0), q(35.6), 0.22)
swell(q(35.6), q(41.6), [65.4, 98.0, 130.8, 196.0], 0.06, 0.30)
put(fx, crowd((q(45.2) - q(38.3)) / 24, kind="cheer", att=0.05, off=4.0), q(38.3), 0.42)
# pai · filho · a mesma taça: três notas, uma por palavra
for t, n in ((45.4, 196.0), (46.5, 246.9), (47.6, 293.7)): put(mus, pl2(n, 1.6), q(t), 0.2)
put(mus, pad((q(49.3) - q(45.2)) / 24, [98.0, 146.8, 196.0, 246.9], 0.4, 1.2), q(45.2), 0.12)
put(fx, lp(crowd((q(49.3) - q(45.2)) / 24, kind="cheer", off=8.0), 900), q(45.2), 0.12)
# fecho: violão suave; silêncio antes da última frase; acorde final
guitar(q(49.3), q(50.6), [130.8, 196.0, 261.6], 0.09, 14)
put(mus, pad((N - q(51.4)) / 24, [130.8, 196.0, 261.6, 329.6], 0.6, 1.2), q(51.4), 0.12)
narr("/work/animador/lote3/narr/narr_maldini.wav", [[0, 52.74, D0, 1.0]])
finish2("/work/animador/lote3/maldini/som.wav", silence=[TL["silence"]], loopN=1)
