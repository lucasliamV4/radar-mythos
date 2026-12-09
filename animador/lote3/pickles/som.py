# som do #79 Pickles: farejar na sebe, sirene de época na exposição vazia, passos e lanternas, coleira tilintando no passeio,
# 0,5 s de silêncio antes do "the World Cup" e acorde dourado no brilho, festa com trilha alegre, volta ao farejo (loop)
import json, os
TL = json.load(open("/work/animador/lote3/pickles/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1966)
q = lambda s: round(s * 24) + 2
STOL, SRCH, WALK, REV, PARTY, END = (q(x) for x in (3.2, 9.6, 11.66, 15.42, 20.02, 23.75))
kR = q(18.96)
def sniff(): n = int(SR * 0.12); return bp(R.standard_normal(n), 2500, 7000) * env(n, 0.01, 0.04)
def siren(dur): n = int(SR * dur); t = np.arange(n) / SR; f = np.where((t % 1.0) < 0.5, 950, 750); return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 * env(n, 0.2, dur)
def jingle(): n = int(SR * 0.15); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 3100 * t) + 0.6 * np.sin(2 * np.pi * 4500 * t)) * np.exp(-t * 30)
def sniffs(f0, k=3, gap=5):
    for i in range(k): put(fx, sniff(), f0 + i * gap, 0.4)
# 0 · gancho: rua à noite, farejadas
put(fx, lp(crowd(STOL / 24 + 0.3, kind="amb", off=1.0), 500), 0, 0.06); sniffs(3); sniffs(30); put(mus, pad(STOL / 24 + 0.3, [73.4, 110.0, 146.8], 0.5, 0.8), 0, 0.12)
# 1 · exposição vazia: sirene de época ao longe, acorde menor no STOLEN
put(fx, lp(siren((SRCH - STOL) / 24), 3000), STOL + 6, 0.12); put(mus, chime(220.0, 1.0), STOL + 60, 0.16); put(mus, pad((SRCH - STOL) / 24, [55.0, 65.4, 82.4], 0.3, 0.8), STOL, 0.14)
# 2 · busca: passos e o "nothing"
for f in range(SRCH + 2, WALK, 7): put(fx, thud(140, 0.06, 0.3), f, 0.12)
put(mus, pluck(196.0, 0.6), SRCH + 22, 0.18)
# 3 · o passeio: coleira tilintando no passo, batida leve (grade de 12)
for f in range(WALK, REV, 8): put(fx, jingle(), f, 0.1)
beat_bed(WALK // 12 + 1, kR // 12 - 1, False, 0.22)
# 4 · farejo, o jornal (papel), silêncio (finish2) e acorde dourado no brilho
sniffs(REV + 4, 4, 5); sniffs(REV + 40, 3, 5); put(fx, bp(R.standard_normal(int(SR * 0.4)), 1500, 6000) * env(int(SR * 0.4), 0.02, 0.12), kR - 2, 0.35)
put(mus, pad(1.8, [261.6, 329.6, 392.0, 523.3], 0.02, 1.2), kR, 0.3); put(mus, chime(1046.5, 1.2), kR + 1, 0.14)
# 5 · festa: trilha alegre e torcida leve
put(fx, crowd((END - PARTY) / 24, kind="cheer", att=0.3, off=10.0), PARTY, 0.25); swell(PARTY, END, [196.0, 246.9, 293.7, 392.0], 0.1, 0.22); beat_bed(PARTY // 12 + 1, END // 12, False, 0.28)
# fim: volta ao farejo do quadro 0 (loop)
sniffs(END + 4); put(mus, pad((N - END) / 24, [73.4, 110.0, 146.8], 0.5, 0.8), END, 0.12); put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 500), END, 0.06)
narr("/work/animador/lote3/narr/narr_pickles.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/pickles/som.wav", silence=[TL["silence"]], loopN=1)
