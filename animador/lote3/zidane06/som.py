# som do #18 Zidane 2006: murmúrio do estádio no gancho, tambores da final, a cavadinha (chute leve), travessão que ressoa e a rede,
# empate e prorrogação (trilha que cresce), cabeçada e defesa, puxão e vaia baixa, ele volta: estádio some, 1 s de silêncio, cartão (apito seco),
# passos ao lado da taça, Itália campeã nos pênaltis
import json, os
TL = json.load(open("/work/animador/lote3/zidane06/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(2006)
q = lambda s: round(s * 24) + 2
STAD, TUN, PEN, HEAD, PULL, TURN, RED, WALK, PENS = (q(x) for x in (3.5, 5.6, 10.05, 14.55, 18.95, 24.45, 27.0, 27.75, 31.0))
END = q(32.94) - 2
kKick, kBar, kIn, kEq, kH, kS, kP, kW, kA, kHush, kNever = (q(x) for x in (11.9, 12.7, 14.0, 16.3, 17.4, 18.06, 20.55, 22.38, 23.18, 25.96, 29.32))
def drum(f0=70): return thud(f0, 0.25, 0.7)
def ring(f=880, dur=1.2):   # travessão: metal que ressoa
    n = int(SR * dur); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.76 * t) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t * 4.5)
def steps(f0, f1, every=13, g=0.1):
    for f in range(f0, f1, every): put(fx, thud(130 + R.integers(0, 30), 0.07, 0.4), f, g)
# 0 · gancho: estádio ao longe, passos, nota baixa
put(fx, lp(crowd(STAD / 24 + 0.3, kind="amb", off=1.0), 1200), 0, 0.14); put(mus, pad(STAD / 24 + 0.3, [55.0, 82.4, 110.0], 0.6, 0.8), 0, 0.13); steps(4, STAD, 13, 0.08)
# 1 · Berlim: estádio cheio, tambores na grade de 12 quadros; túnel: estádio abafado, uma nota
put(fx, crowd((TUN - STAD) / 24, kind="cheer", att=0.5, off=3.0), STAD, 0.3)
for f in range(STAD, TUN, 12): put(fx, drum(66 if (f - STAD) % 24 else 58), f, 0.3)
put(fx, lp(crowd((PEN - TUN) / 24, kind="amb", off=5.0), 600), TUN, 0.2); put(mus, pad((PEN - TUN) / 24, [65.4, 98.0, 130.8], 0.4, 0.9), TUN, 0.16); put(mus, chime(392.0, 1.0), q(7.2), 0.12)
# 2 · pênalti: estádio tenso, corrida, chute leve (cavadinha), travessão, quique, a rede e o grito
put(fx, crowd((kIn - PEN) / 24, kind="amb", off=8.0), PEN, 0.2); steps(PEN + 4, kKick, 7, 0.1)
put(fx, kick(80, 0.18), kKick, 0.35); put(fx, whoosh(0.6, 500, 2200), kKick + 1, 0.14); put(fx, ring(), kBar, 0.3); put(fx, thud(170, 0.1, 0.4), kIn - 4, 0.2)
put(fx, net(), kIn, 0.4); put(fx, crowd((HEAD - kIn) / 24 + 0.5, kind="cheer", att=0.05, off=10.0), kIn + 1, 0.5); put(mus, chime(523.3, 1.0), kIn + 2, 0.14)
# 3 · empate (estádio azul) e prorrogação: trilha cresce na grade; cabeçada (thud), defesa (tapa), "oh" da torcida
put(fx, crowd((kEq - HEAD) / 24, kind="cheer", att=0.3, off=13.0), HEAD, 0.3); put(fx, whistle(0.35), kEq, 0.1)
swell(kEq, PULL, [98.0, 123.5, 146.8, 196.0], 0.05, 0.2); beat_bed(kEq // 12 + 1, kS // 12, False, 0.26)
put(fx, crowd((PULL - kEq) / 24, kind="amb", off=15.0), kEq, 0.22); put(fx, whoosh(0.5, 400, 2000), kH - 10, 0.12)
put(fx, thud(110, 0.2, 0.9), kH, 0.4); put(fx, thud(220, 0.08, 1.0), kS, 0.35); put(fx, crowd(1.5, kind="cheer", att=0.05, off=17.0), kS + 1, 0.3)
# 4 · puxão de camisa (pano esticando), palavras (dois murmúrios), ele se afasta; vaia baixa
put(fx, lp(crowd((TURN - PULL) / 24, kind="amb", off=19.0), 1000), PULL, 0.2); steps(PULL + 2, kP, 8, 0.08)
put(fx, bp(R.standard_normal(int(SR * 0.4)), 700, 3500) * env(int(SR * 0.4), 0.05, 0.2), kP, 0.14)
put(mus, pad((TURN - PULL) / 24, [41.2, 61.7, 82.4], 0.4, 0.9), PULL, 0.15); put(mus, pluck(220.0, 0.4), kW, 0.12); put(mus, pluck(207.7, 0.4), kW + 8, 0.12); steps(kA, TURN, 12, 0.08)
# 5 · ele volta: o estádio vai sumindo, coração baixo; silêncio de 1 s (finish2 zera) antes do cartão
put(fx, lp(crowd((kHush - TURN) / 24, kind="amb", off=22.0), 500), TURN, 0.16)
for f in range(TURN, kHush, 14): put(fx, thud(48, 0.25, 0.4), f, 0.25)
put(mus, pad((kHush - TURN) / 24 + 0.2, [36.7, 55.0, 73.4], 0.2, 0.4), TURN, 0.18)
# 6 · cartão vermelho: apito seco, estádio em choque; passos ao lado da taça, nota longa
put(fx, whistle(0.5), RED, 0.3); put(fx, thud(55, 0.5, 1.0), RED, 0.45); put(fx, crowd((PENS - RED) / 24, kind="cheer", att=0.3, off=25.0), RED + 2, 0.24)
steps(WALK + 4, PENS, 13, 0.1); put(mus, pad((PENS - WALK) / 24, [55.0, 65.4, 82.4], 0.5, 1.0), WALK, 0.18); put(mus, chime(329.6, 1.4), kNever, 0.14)
# 7 · pênaltis: rede e festa italiana, acorde maior
put(fx, net(), PENS, 0.35); put(fx, crowd((END - PENS) / 24 + 0.3, kind="cheer", att=0.05, off=28.0), PENS, 0.45); swell(PENS, END, [130.8, 164.8, 196.0, 261.6], 0.1, 0.24)
# fim: volta ao gancho (loop)
put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 1200), END, 0.14); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.6, 0.8), END, 0.13); steps(END + 4, N, 13, 0.08)
narr("/work/animador/lote3/narr/narr_zidane06.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/zidane06/som.wav", silence=[TL["silence"]], loopN=1)
