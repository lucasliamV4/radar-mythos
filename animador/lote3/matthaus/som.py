# som do #24 Matthäus (Part 2 de 1999): bipe da placa, Camp Nou, a bola na trave e no travessão (metal), os dois gols do United ouvidos do banco
import json, os
TL = json.load(open("/work/animador/lote3/matthaus/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
lead = st[1] - 26; post = st[2] - 3; bar = (st[2] + TL["ends"][2]) // 2; sig = st[3] - 3; bench = st[4] - 3; end = st[5] - 4
def beep(f=1320, dur=0.18):
    n = int(SR * dur); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * env(n, 0.003, dur * 0.5)
def clang(dur=0.9):
    n = int(SR * dur); t = np.arange(n) / SR; return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((880, 1, 5), (1640, 0.6, 7), (2710, 0.4, 9), (3900, 0.25, 12))) / 2.2
# 0 · gancho: estádio + bipe da placa
put(fx, crowd(lead / 24 + 0.4, kind="amb", off=1.0), 0, 0.2); put(fx, beep(), 2, 0.25); put(fx, beep(1560), 8, 0.2)
put(mus, pad(lead / 24 + 0.3, [55.0, 82.4, 110.0], 0.6, 0.8), 0, 0.12)
# 1 · Camp Nou
put(fx, crowd((post - lead) / 24, kind="amb", off=4.0), lead, 0.24)
swell(lead, post, [73.4, 110.0, 146.8], 0.05, 0.16)
# 2 · trave e travessão (chute aos 6 quadros, metal aos 16)
for g0 in (post, bar):
    put(fx, crowd(1.6, kind="amb", off=7.0 + g0 / 100), g0, 0.22); put(fx, kick(85, 0.4), g0 + 6, 0.4); put(fx, clang(), g0 + 16, 0.42)
    put(fx, crowd(1.2, kind="yell", att=0.05, off=3.0 + g0 / 50), g0 + 16, 0.35)
# 3 · minuto 80: murmúrio, bipe da placa subindo
put(fx, crowd((bench - sig) / 24, kind="amb", off=11.0), sig, 0.2); put(fx, beep(), sig + 36, 0.22); put(fx, beep(1560), sig + 42, 0.18)
put(mus, pad((bench - sig) / 24, [55.0, 65.4, 82.4], 0.3, 0.8), sig, 0.12)
# 4 · do banco: abafado; dois gols = explosão (rede + grito) e a trilha cai
L4 = end - bench; g1 = bench + round(L4 * 0.3); g2 = bench + round(L4 * 0.62)
put(fx, lp(crowd(L4 / 24, kind="amb", off=14.0), 900), bench, 0.2)
for g in (g1, g2): put(fx, net(), g, 0.35); put(fx, crowd(1.6, kind="cheer", att=0.03, off=5.0 + g / 100), g, 0.55)
put(mus, pad((g2 - g1) / 24, [65.4, 98.0, 130.8], 0.1, 0.6), g1, 0.14); put(mus, pad((end - g2) / 24 + 0.3, [41.2, 55.0, 82.4], 0.1, 1.0), g2, 0.2)
# fim: volta ao leito do quadro 0 (loop)
put(fx, crowd((N - end) / 24, kind="amb", off=1.0), end, 0.2); put(fx, beep(), end + 2, 0.18)
put(mus, pad((N - end) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), end, 0.12)
narr("/work/animador/lote3/narr/narr_matthaus.wav", [[0, 25.0, 2, 1.0]])
finish2("/work/animador/lote3/matthaus/som.wav", loopN=1)
