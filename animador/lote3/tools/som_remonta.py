# som de um vídeo remontado (brief 05/12): roda o som.py antigo na linha do tempo antiga, recorta o leito nos mesmos
# trechos (KEEP) que o vídeo, põe a fala nova de abertura sobre a capa e a pergunta no fim, e mixa como o finish2.
# uso: python3 som_remonta.py <v>   (config em lote3/<v>/remonta.json: {"abertura": wav, "pergunta": wav, "trocas": [[ini_s, fim_s, wav], ...]})
import sys, json, os, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
v = sys.argv[1]; D = f"/work/animador/lote3/{v}"; NAR = "/work/animador/lote3/narr"
info = json.loads(subprocess.check_output(["node", "-e", f"import('/work/animador/rig/v3_{v}.mjs').then(m=>console.log(JSON.stringify({{N:m.N,R:m.REMIX,TL:m.TL}})))"]))
cfg = json.load(open(f"{D}/remonta.json")); R = info["R"]; T0 = R["TL0"]; NN, CF, QF = info["N"], R["CF"], R["QF"]
json.dump(T0, open(f"{D}/tl_old.json", "w"))
src = open(f"/work/animador/lote3/som/som_{v}.py").read().replace(f"/work/animador/lote3/{v}/tl.json", f"{D}/tl_old.json")
src = src.replace("/work/animador/lote3/narr/narr_", "/work/animador/lote3/narr/antigas/narr_")
src = "\n".join(l for l in src.split("\n") if not l.startswith("finish2("))
G = {}; exec(src, G)                                    # mus, fx, voice na linha do tempo antiga
SR, fr, q, D0 = G["SR"], G["fr"], G["q"], 2
mus, fx, voice = G["mus"], G["fx"], G["voice"]
def wav(p):
    x, sr = sf.read(p); x = x.mean(1) if x.ndim > 1 else x; return resample_poly(x, SR, sr) if sr != SR else x
for a, b, p in cfg.get("trocas", []):                  # fala antiga trocada por fala nova, no mesmo lugar
    i0, i1 = fr(q(a) - 1), fr(q(b) - 1); voice[i0:i1] = 0; x = wav(p); x = x[: i1 - i0]; voice[i0:i0 + len(x)] += x
L = fr(NN); M, F, VV = np.zeros((L, 2)), np.zeros((L, 2)), np.zeros(L)
def place(f_src0, f_src1, f_dst, fade=0.006, voz=True):
    a, b, d = fr(f_src0), fr(f_src1), fr(f_dst); n = min(b - a, L - d); k = int(fade * SR); w = np.ones(n); w[:k] = np.linspace(0, 1, k); w[-k:] = np.linspace(1, 0, k)
    M[d:d + n] += mus[a:a + n] * w[:, None]; F[d:d + n] += fx[a:a + n] * w[:, None]; VV[d:d + n] += voice[a:a + n] * w * voz
place(0, CF, 0, voz=False)                              # capa: o leito do gancho antigo (sem a voz antiga)
o = CF
for a, b in R["KEEP"]:
    qa, qb = q(a), q(b); place(qa, qb, o); o += qb - qa
assert o == NN - QF, (o, NN, QF)
place(T0["N"] - QF, T0["N"], NN - QF, voz=False)        # pergunta: o leito do fim antigo (o mesmo do loop)
# a voz antiga já está em VV; a nova entra com o mesmo ganho relativo (arquivos a -3 dB, como a antiga)
def put_v(p, f):
    x = wav(p); i = fr(f); x = x[: L - i]; VV[i:i + len(x)] += x
# pergunta: 0,5 s de silêncio depois da última fala do corpo (se o corpo acaba colado, a pergunta atrasa até caber em QF)
env = np.abs(VV[: fr(NN - QF)]); fim_voz = (np.nonzero(env > 0.02 * env.max())[0][-1] / SR) * 24 if env.max() > 0 else NN - QF - 12
QS = max(NN - QF, int(np.ceil(fim_voz + 12)))
perg = wav(cfg["pergunta"]); assert QS + len(perg) / SR * 24 <= NN - 3, ("a pergunta não cabe em QF", QS, NN)
put_v(cfg["abertura"], D0); put_v(cfg["pergunta"], QS)
print(f"fim da voz do corpo {fim_voz:.0f}, pergunta no quadro {QS} (silêncio de {(QS - fim_voz) / 24:.2f} s)")
sf.write(f"{NAR}/narr_{v}.wav", resample_poly(VV, 24000, SR), 24000, subtype="PCM_16")   # narração final, já na linha do tempo nova
# mix (igual ao finish2)
lp = G["lp"]; duck = np.ones(L); env_v = lp(np.abs(VV), 8)
duck = 1 - 0.55 * np.clip(env_v / (env_v.max() * 0.25 + 1e-9), 0, 1); duck = lp(duck, 6)
bed = (M * 0.55 + F * 0.5) * duck[:, None]; bed *= 0.55 / max(1e-9, np.abs(bed).max())
m = bed + VV[:, None] * (0.9 / np.abs(VV).max())
a, b = fr(max(fim_voz + 1, QS - 12) - 1), fr(QS); f = int(0.04 * SR)
m[a - f:a] *= np.linspace(1, 0, f)[:, None]; m[a:b] = 0; m[b:b + f] *= np.linspace(0, 1, f)[:, None]
k = fr(1); w = np.linspace(0, 1, k)[:, None]; m[-k:] = m[-k:] * (1 - w) + bed[:k] * w
m /= max(1.0, np.abs(m).max() / 0.95)
sf.write(f"{D}/som.wav", m, SR, subtype="PCM_16"); print("ok", f"{D}/som.wav", f"{L/SR:.2f} s")
