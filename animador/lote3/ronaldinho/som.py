# som do #74 Ronaldinho, 5 coisas: batida seca + risada curta no gancho; caneta riscando e escrevendo; quique da bola de salão e onda do mar;
# whoosh do passe, 0,3 s de silêncio e a torcida no gol do Messi; quatro batidas nos troféus; contador rápido até 23
import json, os
TL = json.load(open("/work/animador/lote3/ronaldinho/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1980)
q = lambda s: round(s * 24) + 2
N1, N2, SAND, N3, N4, N5, N6, END = (q(x) for x in (3.05, 9.7, 14.3, 15.9, 20.4, 22.3, 30.2, 37.65))
kC, kG, kP, kCh, kN = q(6.1), q(7.3), q(17.2), q(18.6), q(19.3)
K = [q(23.28), q(24.1), q(25.1), q(27.28)]; kCount = q(33.32)
def pen(dur): n = int(SR * dur); return bp(R.standard_normal(n), 2500, 7000) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * np.arange(n) / SR)) * env(n, 0.02, dur)
def laugh(): n = int(SR * 0.5); t = np.arange(n) / SR; return bp(R.standard_normal(n), 400, 2500) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * t))) * env(n, 0.02, 0.25)
def wave_(dur): n = int(SR * dur); return lp(R.standard_normal(n), 700) * env(n, dur * 0.4, dur * 0.4)
def blip(f=880): n = int(SR * 0.05); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t * 60)
# 0 · gancho
put(fx, kick(55, 0.3), 2, 0.45); put(fx, laugh(), 8, 0.12); put(mus, pad(N1 / 24 + 0.3, [98.0, 123.5, 146.8], 0.4, 0.8), 0, 0.12); put(fx, lp(crowd(N1 / 24, kind="amb", off=1.0), 1200), 0, 0.12)
# 1/5 · crachás: blip do contador, caneta riscando, escrevendo GAÚCHO
put(fx, blip(), N1, 0.3); put(fx, pen(0.45), kC, 0.3); put(fx, pen(0.8), kG, 0.28); put(mus, chime(659.3, 0.8), kG + 18, 0.12)
beat_bed(N1 // 12 + 1, N3 // 12, False, 0.24)
# 2/5 · futsal: quiques da bola de salão, ginásio; areia: ondas
put(fx, blip(), N2, 0.3); put(fx, lp(crowd((SAND - N2) / 24, kind="amb", off=4.0), 1500), N2, 0.12)
for f in range(N2 + 4, SAND, 9): put(fx, thud(180, 0.07, 0.8), f, 0.2)
put(fx, wave_(1.6), SAND, 0.18); put(fx, wave_(1.4), SAND + 26, 0.14)
# 3/5 · o passe (whoosh lento), a cavadinha, 0,3 s de silêncio (finish2) e a rede com a torcida
put(fx, blip(), N3, 0.3); put(fx, crowd((kN - N3) / 24, kind="amb", off=8.0), N3, 0.2); put(fx, kick(60, 0.25), kP, 0.35); put(fx, whoosh(1.2, 300, 1800), kP + 1, 0.2)
put(fx, kick(70, 0.2), kCh, 0.3); put(fx, net(), kN, 0.5); put(fx, crowd((N5 - kN) / 24 + 0.5, kind="cheer", att=0.05, off=11.0), kN + 1, 0.5); put(mus, chime(523.3, 1.0), kN + 2, 0.14)
# 4/5 · quatro troféus: quatro batidas + acorde no "all four"
put(fx, blip(), N5, 0.3)
for i, k in enumerate(K): put(fx, kick(50 + i * 6, 0.3), k, 0.45); put(mus, chime([392.0, 493.9, 587.3, 784.0][i], 0.9), k, 0.12)
swell(N5, N6, [130.8, 164.8, 196.0, 261.6], 0.06, 0.2)
# 5/5 · placar de quadra subindo até 23 (um tique por gol) e o acorde no 23
put(fx, blip(), N6, 0.3); put(fx, lp(crowd((END - N6) / 24, kind="amb", off=14.0), 1500), N6, 0.14)
step = (END - N6 - (kCount - N6) - 10) / 23
for i in range(23): put(fx, tick(), round(kCount + i * step), 0.18)
put(mus, pad(1.4, [196.0, 246.9, 293.7, 392.0], 0.02, 1.0), round(kCount + 23 * step), 0.22)
# fim: volta ao sorriso do quadro 0 (loop)
put(fx, kick(55, 0.3), END + 2, 0.3); put(mus, pad((N - END) / 24, [98.0, 123.5, 146.8], 0.4, 0.8), END, 0.12); put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.0), 1200), END, 0.12)
narr("/work/animador/lote3/narr/narr_ronaldinho.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/ronaldinho/som.wav", silence=[TL["silence"]], loopN=1)
