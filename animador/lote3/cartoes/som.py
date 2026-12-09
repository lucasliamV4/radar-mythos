# som do #77 cartões: clique do semáforo e chuva fina, Wembley de dia (apito, vaias), papel do jornal e carimbo,
# o carro parado (motor baixo, limpador), silêncio antes do "red", impacto no 1970 e clique de volta ao semáforo (loop)
import json, os
TL = json.load(open("/work/animador/lote3/cartoes/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
R = np.random.default_rng(1966)
q = lambda s: round(s * 24) + 2
SEND, LANG, PAPER, CAR, CARD, END = (q(x) for x in (3.28, 8.5, 10.6, 13.8, 19.35, 21.15))
kA, kR = q(17.56), q(18.22)
def click(): n = int(SR * 0.06); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1400 * t) * 0.6 + bp(R.standard_normal(n), 2000, 7000)) * np.exp(-t * 80)
def drizzle(dur): n = int(SR * dur); return bp(R.standard_normal(n), 3000, 9000) * 0.35 * env(n, 0.3, dur)
def paper(dur=0.4): n = int(SR * dur); return bp(R.standard_normal(n), 1500, 6000) * env(n, 0.02, 0.12)
def engine(dur): n = int(SR * dur); t = np.arange(n) / SR; return lp(np.sign(np.sin(2 * np.pi * 32 * t)) * 0.5 + 0.3 * R.standard_normal(n), 180) * env(n, 0.3, dur)
# 0 · gancho: rua molhada, clique do semáforo
put(fx, drizzle(SEND / 24 + 0.4), 0, 0.12); put(fx, click(), 2, 0.4); put(mus, pad(SEND / 24 + 0.3, [65.4, 98.0, 130.8], 0.5, 0.8), 0, 0.12)
# 1 · Wembley: estádio de dia, apito longo, vaias
put(fx, crowd((PAPER - SEND) / 24, kind="amb", off=3.0), SEND, 0.24); put(fx, whistle(0.7), SEND + 6, 0.2)
put(fx, lp(crowd(2.5, kind="cheer", att=0.1, off=5.0), 900), SEND + 40, 0.3)   # vaia (torcida abafada)
beat_bed(SEND // 12 + 1, PAPER // 12, False, 0.26)
# 2 · sem língua: dois "estalos" dos balões, vaias mais fortes
put(fx, pluck(392.0, 0.3), LANG + 4, 0.16); put(fx, pluck(330.0, 0.3), LANG + 12, 0.16); put(fx, lp(crowd(2.2, kind="cheer", att=0.1, off=8.0), 900), LANG, 0.32)
# 3 · o jornal: papel e o carimbo
put(fx, paper(0.5), PAPER + 2, 0.4); put(fx, paper(0.3), PAPER + 14, 0.25); put(fx, thud(90, 0.2, 0.9), PAPER + 26, 0.45); put(mus, chime(440.0, 0.8), PAPER + 26, 0.12)
# 4 · o carro: motor baixo, chuva no vidro, limpador; clique no amarelo; silêncio (finish2) antes do vermelho; acorde no vermelho
put(fx, engine((CARD - CAR) / 24), CAR, 0.2); put(fx, drizzle((CARD - CAR) / 24), CAR, 0.12)
for f in range(CAR + 6, kA - 12, 30): put(fx, whoosh(0.4, 300, 1200), f, 0.08)
swell(CAR, kA, [110.0, 146.8, 164.8], 0.05, 0.18); put(fx, click(), kA, 0.5); put(fx, click(), kR, 0.55); put(mus, pad(1.6, [55.0, 82.4, 110.0, 164.8], 0.02, 1.0), kR, 0.3)
# 5 · 1970: estádio colorido, o cartão sai do bolso (whoosh) e o impacto
put(fx, crowd((END - CARD) / 24, kind="cheer", att=0.4, off=12.0), CARD, 0.3); put(fx, whoosh(0.5, 400, 2500, rise=True), CARD + 4, 0.25); put(fx, kick(50, 0.3), CARD + 10, 0.4)
beat_bed(CARD // 12 + 1, END // 12, False, 0.3)
# fim: volta ao semáforo do quadro 0 (loop)
put(fx, drizzle((N - END) / 24), END, 0.12); put(fx, click(), END + 2, 0.4); put(mus, pad((N - END) / 24, [65.4, 98.0, 130.8], 0.5, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_cartoes.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/cartoes/som.wav", silence=[TL["silence"]], loopN=1)
