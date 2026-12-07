# som do Pelé v5 (narração cortada "pele5"): mesma trilha do v4 (violão, rádio de 1950, estádio de 1958) nos tempos novos
import json, os
TL = json.load(open("/work/animador/lote3/pele5/tl.json")); os.environ["FM_N"] = str(TL["N"])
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
S = dict(radio=q(3.3), uru=q(6.25), mara=q(7.95), mirA=q(10.0), walk=q(15.5), rit=q(18.9), card=q(23.7), swe=q(24.95), mirB=q(32.0), room=q(34.0), end=q(37.9))
# memória: violão dedilhado (Dó maior / Lá menor)
guitar(0, S["uru"], [130.8, 196.0, 261.6, 329.6, 196.0, 261.6], 0.10)
put(mus, pad(S["mirA"] / 24, [65.4, 98.0, 130.8], 1.5, 1.0), 0, 0.10)
# rádio de 1950: chiado sob a sala; corte seco no "Uruguay score"
put(fx, radio_hiss((q(6.4) - S["radio"]) / 24), S["radio"], 0.10); put(fx, crowd((q(6.4) - q(4.6)) / 24, kind="amb", off=2.0), q(4.6), 0.06)
put(fx, thud(70, 0.3, 0.2), q(6.4), 0.25)
put(fx, lp(crowd((S["mirA"] - S["mara"]) / 24, kind="amb", off=10.0), 600), S["mara"], 0.05)  # Maracanã mudo
# o pai chora / a promessa: piano grave + violão lento
guitar(S["mirA"], S["rit"], [110.0, 164.8, 220.0, 261.6, 164.8, 220.0], 0.11, 16)
put(mus, pad((S["rit"] - S["mirA"]) / 24, [55.0, 82.4, 110.0, 130.8], 1.2, 1.0), S["mirA"], 0.12)
# ritual: dedilhado mais vivo, whoosh leve em cada corte, o chute na bola de meia
guitar(S["rit"], S["card"], [196.0, 246.9, 293.7, 392.0, 293.7, 246.9], 0.13, 8)
for f in (S["rit"] + 54, S["rit"] + 92): put(fx, whoosh(0.3, 600, 2800), f - 4, 0.08)
put(fx, kick(90, 0.2) * 0.3, S["rit"] + 54 + 26, 0.25)
# cartela 1950 → 1958: um acorde só, longo
put(mus, pad(1.6, [98.0, 146.8, 196.0], 0.2, 1.0), S["card"], 0.18); put(fx, whoosh(1.0, 300, 2000, rise=True), S["card"], 0.12)
# Suécia 1958: torcida, chuva fina, chute, rede, explosão; trilha sobe
put(fx, crowd((S["mirB"] - S["swe"]) / 24, kind="amb", off=20.0), S["swe"], 0.22)
put(fx, hp(R.standard_normal(int(SR * (S["room"] - S["swe"]) / 24)) * 0.05, 2500), S["swe"], 0.12)
swell(S["swe"], S["mirB"], [65.4, 98.0, 130.8, 196.0], 0.06, 0.32)
put(fx, kick(85, 0.45), S["swe"] + 62 + 22, 0.5); put(fx, net(), S["swe"] + 62 + 35, 0.45)
put(fx, crowd((S["mirB"] - (S["swe"] + 62 + 37)) / 24, kind="cheer", att=0.05, off=4.0), S["swe"] + 62 + 37, 0.45)
# espelho B: torcida baixa, piano volta (o garoto chora)
put(fx, lp(crowd((S["room"] - S["mirB"]) / 24, kind="cheer", off=8.0), 900), S["mirB"], 0.2)
put(mus, pad((q(37.5) - S["mirB"]) / 24, [65.4, 98.0, 130.8, 164.8], 0.8, 1.2), S["mirB"], 0.16)
guitar(S["room"], q(37.5), [130.8, 196.0, 261.6, 196.0], 0.10, 20)
# fim: silêncio antes da pergunta, depois um acorde suave até o fim
put(mus, pad((N - S["end"]) / 24, [130.8, 196.0, 261.6, 329.6], 0.6, 1.2), S["end"], 0.12)
narr("/work/animador/lote3/narr/narr_pele5.wav", [[0, 43.5, D0, 1.0]])
finish2("/work/animador/lote3/pele5/som.wav", silence=[TL["silence"]], loopN=1)
