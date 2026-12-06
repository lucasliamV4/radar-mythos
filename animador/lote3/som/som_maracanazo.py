import json, os
TL = json.load(open("/work/animador/lote3/maracanazo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
R = np.random.default_rng(1950)
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
def radio_hiss(dur, g=1.0):
    n = int(SR * dur); x = bp(R.standard_normal(n), 900, 4200) * 0.35 + bp(R.standard_normal(n), 200, 600) * 0.2
    return x * (0.85 + 0.15 * np.sin(np.arange(n) / SR * 2 * np.pi * 3.1)) * g
# festa pronta: violão alegre (samba leve em Dó), torcida distante
guitar(0, q(18.4), [261.6, 329.6, 392.0, 523.3, 392.0, 329.6], 0.11, 8)
put(fx, lp(crowd(q(18.4) / 24, kind="amb", off=5.0), 1400), 0, 0.10)
put(fx, lp(crowd((q(14.7) - q(10.8)) / 24, kind="cheer", att=0.1, off=12.0), 1600), q(10.8), 0.22)
# todo rádio ligado; rua vazia
put(fx, radio_hiss((q(23.9) - q(18.4)) / 24), q(18.4), 0.12); put(fx, lp(crowd((q(23.9) - q(18.4)) / 24, kind="amb", off=30.0), 1200), q(18.4), 0.06)
# o gol do Brasil e a festa
put(fx, kick(85, 0.45), q(23.9) - 3 + 20, 0.4); put(fx, net(), q(23.9) - 3 + 33, 0.4)
put(fx, lp(crowd((q(29.1) - q(23.9)) / 24, kind="cheer", att=0.05, off=4.0), 1800), q(23.9) - 3 + 33, 0.42)
guitar(q(26.1), q(29.1), [261.6, 329.6, 392.0, 523.3], 0.14, 6)
# o empate do Uruguai: a torcida baixa; acorde menor
put(fx, kick(85, 0.45), q(29.1) - 3 + 20, 0.4); put(fx, net(), q(29.1) - 3 + 33, 0.3)
put(mus, pad((q(32.6) - q(29.1)) / 24, [110.0, 130.8, 164.8], 0.6, 1.0), q(29.1), 0.12)
put(fx, lp(crowd((q(32.6) - q(29.1)) / 24, kind="amb", off=8.0), 900), q(29.1), 0.12)
# Ghiggia: o chute e o silêncio (só um zumbido)
put(fx, kick(85, 0.5), q(32.6) - 3 + 20, 0.5); put(fx, net(), q(32.6) - 3 + 33, 0.35)
put(mus, pad((q(39.3) - q(35.0)) / 24, [55.0, 82.4], 1.5, 1.5), q(35.0), 0.08)
# cartela Rio → Bauru; a sala: violão triste
put(mus, pad(1.5, [98.0, 146.8, 196.0], 0.2, 1.0), q(39.3) - 24, 0.16); put(fx, whoosh(1.0, 300, 2000, rise=True), q(39.3) - 24, 0.10)
put(fx, radio_hiss((q(48.8) - q(39.3)) / 24, 0.6), q(39.3), 0.06)
guitar(q(39.3), q(52.4), [110.0, 164.8, 220.0, 261.6, 164.8, 220.0], 0.10, 16)
put(mus, pad((q(52.4) - q(39.3)) / 24, [55.0, 82.4, 110.0, 130.8], 1.2, 1.0), q(39.3), 0.12)
# Part 2: um acorde; silêncio; final
put(mus, pad(1.2, [130.8, 196.0, 261.6], 0.1, 0.8), q(52.4), 0.18)
put(mus, pad((N - q(54.3)) / 24, [130.8, 196.0, 261.6, 329.6], 0.6, 1.2), q(54.3), 0.12)
narr("/work/animador/lote3/narr/narr_maracanazo.wav", [[0, 60.0, D0, 1.0]])
finish2("/work/animador/lote3/maracanazo/som.wav", silence=[TL["silence"]], loopN=1)
