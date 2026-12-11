# som do #75 ranking de comemorações: batida de contagem regressiva (grade de 12 quadros) e um "slam" a cada selo,
# robô = bipes e servos travados, mergulho = whoosh e deslizada na grama, ninar = caixinha de música, Tardelli = torcida explodindo,
# 0,55 s de silêncio antes do #1, Milla = percussão alegre e torcida de dia
import json, os
TL = json.load(open("/work/animador/lote3/comemora/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1990)
q = lambda s: round(s * 24) + 2
C5, C4, C3, C2, GAP, C1, END = (q(x) for x in (3.6, 8.9, 15.9, 23.0, 27.75, 28.55, 36.8))
kRob, kG4, kDive, kG3, kRock, kG2, kScr, kG1, kFlag, kDance = (q(x) for x in (7.78, 13.76, 14.52, 20.3, 21.52, 26.16, 26.6, 31.0, 32.22, 33.2))
def slam(): return thud(60, 0.35, 1.0)
def servo(dur=0.12):
    n = int(SR * dur); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * (180 + 300 * t / dur) * t)) * env(n, 0.005, dur * 0.5)
def beep(f=1200, dur=0.08): n = int(SR * dur); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f * t)) * env(n, 0.002, dur * 0.6)
# 0 · gancho: pad baixo e vento no estádio vazio
put(mus, pad(C5 / 24 + 0.2, [55.0, 82.4, 110.0], 0.4, 0.8), 0, 0.14); put(fx, lp(crowd(C5 / 24 + 0.2, kind="amb", off=1.0), 800), 0, 0.12); put(fx, whoosh(0.6, 200, 900), 30, 0.08)
# trilha de contagem na grade (para no silêncio antes do #1 e volta com o Milla)
beat_bed(C5 // 12, GAP // 12, True, 0.24)
for k0 in (C5, C4, C3, C2): put(fx, slam(), k0, 0.42); put(fx, whoosh(0.3, 600, 3000, rise=True), k0 - 6, 0.14)
# #5 Crouch: estádio inglês, gol, robô (servo a cada pose de 5 quadros + bipes)
put(fx, crowd((C4 - C5) / 24, kind="amb", off=3.0), C5, 0.2); put(fx, kick(60, 0.25), kRob - 20, 0.3); put(fx, net(), kRob - 8, 0.35); put(fx, crowd((C4 - kRob) / 24 + 0.3, kind="cheer", att=0.05, off=5.0), kRob - 7, 0.4)
for f in range(kRob, C4, 5): put(fx, servo(), f, 0.07)
for f in range(kRob + 2, C4, 15): put(fx, beep(1400 if (f // 15) % 2 else 1000), f, 0.06)
# #4 Klinsmann: torcida zoando, gol, mergulho (whoosh e deslizada)
put(fx, crowd((kG4 - C4) / 24, kind="amb", off=8.0), C4, 0.22); put(fx, kick(60, 0.25), kG4 - 12, 0.3); put(fx, net(), kG4, 0.35)
put(fx, crowd((C3 - kG4) / 24 + 0.3, kind="cheer", att=0.05, off=10.0), kG4 + 1, 0.42); put(fx, whoosh(0.5, 300, 2000), kDive - 2, 0.2); put(fx, thud(90, 0.2, 0.6), kDive + 8, 0.3)
put(fx, bp(R.standard_normal(int(SR * 0.9)), 1500, 6000) * env(int(SR * 0.9), 0.02, 0.4), kDive + 8, 0.12)
# #3 Bebeto: estádio brasileiro com batucada leve, gol, caixinha de música no ninar
put(fx, crowd((C2 - C3) / 24, kind="cheer", att=0.6, off=13.0), C3, 0.22); put(fx, kick(60, 0.25), kG3 - 16, 0.3); put(fx, net(), kG3 - 4, 0.35)
for i in range(8): put(mus, chime([523.3, 659.3, 784.0, 1046.5, 784.0, 659.3][i % 6], 0.6), kRock + i * 10, 0.11)
# #2 Tardelli: gol na final, o grito vira explosão da torcida e pad grande
put(fx, crowd((GAP - C2) / 24, kind="amb", off=17.0), C2, 0.22); put(fx, kick(60, 0.25), kG2 - 12, 0.3); put(fx, net(), kG2, 0.4)
put(fx, crowd((GAP - kScr) / 24, kind="cheer", att=0.05, off=19.0), kScr, 0.55); swell(kScr, GAP, [110.0, 138.6, 164.8, 220.0], 0.1, 0.24)
# silêncio antes do #1 (finish2 zera)
# #1 Milla: percussão alegre (grade de 12), gol, corrida, dança; torcida de dia
put(fx, slam(), C1, 0.45); put(mus, chime(784.0, 1.2), C1 + 2, 0.12)
put(fx, crowd((kG1 - C1) / 24, kind="amb", off=22.0), C1, 0.2); put(fx, kick(60, 0.25), kG1 - 12, 0.3); put(fx, net(), kG1, 0.4)
put(fx, crowd((END - kG1) / 24 + 0.3, kind="cheer", att=0.05, off=24.0), kG1 + 1, 0.42); beat_bed(kFlag // 12, END // 12, True, 0.26)
for f in range(kDance, END, 6): put(fx, thud(200 + 60 * ((f // 6) % 3), 0.06, 0.8), f, 0.08)
# fim: volta à bandeirinha (loop)
put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.14); put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 800), END, 0.12)
narr("/work/animador/lote3/narr/narr_comemora.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/comemora/som.wav", silence=[TL["silence"]], loopN=1)
