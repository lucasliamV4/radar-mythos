# som do #49 Ronaldo no banco: Lusail à noite — murmúrio, papel, passos no túnel, três explosões, o coro "Ronaldo", o silêncio do impedimento
import json, os
TL = json.load(open("/work/animador/lote3/ronaldo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2
q = lambda s: int(round(s * 24)) + D0
R = np.random.default_rng(2022)
S = dict(sheet=q(4.2), tun=q(10.9), g1=q(15.1), g2=q(17.4), g3=q(19.7), benchR=q(22.2), crowd=q(23.2), on=q(25.8), off=q(27.6), win=q(31.1), out=q(33.2), end=q(35.7))
st = TL["starts"]; sil = TL["silence"]
def paper(dur=0.35):
    n = int(SR * dur); return bp(R.standard_normal(n), 1800, 7000) * env(n, 0.005, 0.09) * (0.6 + 0.4 * np.sin(np.arange(n) / SR * 2 * np.pi * 23))
def chant(dur, beats=3, bpm=100):
    n = int(SR * dur); base = crowd(dur, kind="cheer", off=6.0)[:n]; t = np.arange(n) / SR
    k = (t * bpm / 60) % 4; amp = np.where(k < beats, 0.55 + 0.45 * np.exp(-((k % 1) / 0.25)), 0.25)
    return base * amp
# 0 · gancho: murmúrio do estádio + nota grave
put(fx, crowd(S["sheet"] / 24 + 0.5, kind="amb", off=1.0), 0, 0.18)
put(mus, pad(S["tun"] / 24, [55.0, 82.4, 110.0], 0.8, 1.2), 0, 0.12)
# 1 · a escalação: papel; o estádio cai para quase silêncio quando "His name isn't on it"
put(fx, paper(0.4), S["sheet"] + 2, 0.22); put(fx, paper(0.3), S["sheet"] + 40, 0.12)
put(fx, lp(crowd((st[4] - S["sheet"]) / 24, kind="amb", off=3.0), 900), S["sheet"], 0.08)
put(mus, chime(220.0, 1.2), st[4] - 2, 0.06)
# 2 · túnel: passos e a torcida abafada lá fora
put(fx, lp(crowd((S["g1"] - S["tun"]) / 24, kind="amb", off=5.0), 500), S["tun"], 0.14)
for f in range(S["tun"] + 6, S["g1"] - 6, 12): put(fx, thud(90, 0.12, 0.3), f, 0.08)
swell(S["tun"], S["g1"], [65.4, 98.0, 130.8, 196.0], 0.04, 0.22)
# 3 · três gols: chute, rede, explosão; a trilha sobe a cada gol
for g0, kS, kN in ((S["g1"], 14, 24), (S["g2"], 16, 24), (S["g3"], 14, 30)):
    put(fx, crowd((kN + 6) / 24, kind="amb", off=9.0), g0, 0.16)
    put(fx, kick(85, 0.4), g0 + kS, 0.45); put(fx, net(), g0 + kN, 0.4)
    put(fx, crowd(2.0, kind="cheer", att=0.04, off=4.0 + g0 / 100), g0 + kN, 0.5)
    put(mus, pad(1.6, [98.0, 146.8, 196.0, 293.7], 0.05, 0.8), g0 + kN, 0.14)
beat_bed(S["g1"], S["benchR"], True, 0.5)
# 4 · banco: a festa fica longe
put(fx, lp(crowd((S["crowd"] - S["benchR"]) / 24, kind="cheer", off=7.0), 700), S["benchR"], 0.2)
# 5 · o coro chamando o nome dele (três batidas e pausa)
put(fx, chant((S["on"] - S["crowd"]) / 24 + 0.4), S["crowd"], 0.5)
# 6 · ele entra: ovação
put(fx, crowd((S["off"] - S["on"]) / 24, kind="cheer", att=0.1, off=12.0), S["on"], 0.45)
# 7 · gol… impedimento: chute, rede, grito cortado no silêncio; apito e nota grave na bandeira
put(fx, crowd((sil[0] - S["off"]) / 24, kind="amb", off=14.0), S["off"], 0.2)
kS = max(6, (st[11] + 0) - S["off"])
put(fx, kick(85, 0.4), sil[0] - 18, 0.4); put(fx, net(), sil[0] - 8, 0.35); put(fx, crowd(0.45, kind="cheer", att=0.02, off=16.0), sil[0] - 8, 0.5)
put(fx, whistle(0.45), sil[1] + 1, 0.22); put(mus, pad(1.8, [41.2, 61.7, 82.4], 0.05, 1.2), sil[1] + 1, 0.22)
# 8 · 6–1: festa
put(fx, crowd((S["out"] - S["win"]) / 24, kind="cheer", att=0.1, off=20.0), S["win"], 0.45)
swell(S["win"], S["out"], [65.4, 98.0, 130.8, 196.0], 0.2, 0.32)
# 9 · o jogo seguinte: túnel escuro, drone grave
put(mus, pad((S["end"] - S["out"]) / 24 + 0.5, [41.2, 55.0, 82.4], 0.6, 1.0), S["out"], 0.2)
put(fx, lp(crowd((S["end"] - S["out"]) / 24, kind="amb", off=25.0), 400), S["out"], 0.08)
# fim: volta ao murmúrio do quadro 0 (loop)
put(fx, crowd((N - S["end"]) / 24, kind="amb", off=1.0), S["end"], 0.16)
put(mus, pad((N - S["end"]) / 24, [55.0, 82.4, 110.0], 0.6, 1.0), S["end"], 0.12)
narr("/work/animador/lote3/narr/narr_ronaldo.wav", [[0, 42.0, D0, 1.0]])
finish2("/work/animador/lote3/ronaldo/som.wav", silence=[sil], loopN=1)
