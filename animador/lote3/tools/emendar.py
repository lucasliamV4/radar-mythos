# emenda falas novas na narração antiga (tudo a -3 dB, 24 kHz mono)
# uso: python3 emendar.py <v> <plano.json>
# plano: {"dur": s, "pecas": [[arquivo, ini, fim, destino_s], ...], "segs": [[a,b],...], "textos": [...]}
# arquivo "antiga" = lote3/narr/antigas/narr_<v>.wav; senão caminho de um .wav (fala nova inteira se ini/fim = null)
import sys, json, numpy as np, soundfile as sf
v, plano = sys.argv[1], json.load(open(sys.argv[2])); NAR = "/work/animador/lote3/narr"; SR = 24000
out = np.zeros(int(plano["dur"] * SR))
for src, a, b, t in plano["pecas"]:
    x, sr = sf.read(f"{NAR}/antigas/narr_{v}.wav" if src == "antiga" else src); assert sr == SR
    x = x[int((a or 0) * SR): int(b * SR) if b else len(x)].copy(); k = int(0.008 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR); x = x[: len(out) - i]; out[i:i + len(x)] += x
sf.write(f"{NAR}/narr_{v}.wav", out, SR, subtype="PCM_16")
S = json.load(open(f"{NAR}/segs.json")); T = json.load(open(f"{NAR}/textos.json"))
S[v] = plano["segs"]; T[v] = plano["textos"]
json.dump(S, open(f"{NAR}/segs.json", "w"), ensure_ascii=False); json.dump(T, open(f"{NAR}/textos.json", "w"), ensure_ascii=False, indent=1)
print(f"narr_{v}.wav {len(out)/SR:.2f} s, {len(S[v])} falas")
