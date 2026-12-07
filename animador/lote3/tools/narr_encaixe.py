# Encaixa uma narração bruta (todas as falas de um roteiro gravadas em sequência, com pausas entre elas) nos tempos planejados do rig.
# uso: python3 narr_encaixe.py <wav bruto> <modulo.mjs> <chave> <wav saída>
# - lê TXT0 e PLAN do módulo (PLAN = [[início, fim], ...] em segundos de narração);
# - acha as falas no bruto pelos silêncios (> 0,35 s); se achar mais trechos que falas, junta os trechos separados pelas menores pausas
#   (pausa de vírgula dentro da fala); se achar menos, para com erro (a gravação precisa ser refeita ou conferida à mão);
# - põe cada fala no início planejado; se a anterior ainda não acabou, empurra (mínimo 0,25 s de pausa) e avisa;
# - grava o wav e os tempos reais em segs.json/textos.json com a chave dada (a legenda passa a seguir a voz).
import sys, json, wave, subprocess
import numpy as np
src, mod, key, out = sys.argv[1:5]
NAR = "/work/animador/lote3/narr"
info = json.loads(subprocess.check_output(["node", "-e", f"import('{mod}').then(m=>console.log(JSON.stringify({{t:m.TXT0,p:m.PLAN}})))"]))
TXT, PLAN = info["t"], info["p"]
w = wave.open(src); sr = w.getframerate(); ch = w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
if ch > 1: x = x.reshape(-1, ch).mean(1)
hop = int(sr * 0.02); e = np.array([np.sqrt(np.mean((x[i:i + hop] / 32768) ** 2)) for i in range(0, len(x) - hop, hop)])
th = max(0.008, 0.06 * np.percentile(e, 95)); loud = e > th
runs, i = [], 0
while i < len(loud):
    if loud[i]:
        j = i
        while j < len(loud) and (loud[j] or (j + 17 < len(loud) and loud[j:j + 18].any())): j += 1   # pausa < 0,35 s fica dentro
        runs.append([i * 0.02, j * 0.02]); i = j
    else: i += 1
runs = [r for r in runs if r[1] - r[0] > 0.12]
while len(runs) > len(TXT):
    g = [runs[k + 1][0] - runs[k][1] for k in range(len(runs) - 1)]; k = int(np.argmin(g)); runs[k] = [runs[k][0], runs[k + 1][1]]; del runs[k + 1]
if len(runs) < len(TXT): sys.exit(f"achei {len(runs)} trechos para {len(TXT)} falas: confira o bruto")
pad = 0.05; outx = np.zeros(int(sr * (PLAN[-1][1] + 3)), np.float32); segs = []; t_end = 0
for k, ((a, b), (pa, pb)) in enumerate(zip(runs, PLAN)):
    y = x[max(0, int((a - pad) * sr)):int((b + pad) * sr)].copy(); n = 64; y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    st = max(pa, t_end + 0.25 if k else 0); d = len(y) / sr
    if st > pa + 0.02: print(f"  fala {k} empurrada {st - pa:+.2f} s")
    if d - 2 * pad > (pb - pa) + 0.4: print(f"  fala {k} mais longa que o plano: {d - 2 * pad:.2f} s (plano {pb - pa:.2f} s)")
    i0 = int(st * sr); outx[i0:i0 + len(y)] += y; segs.append([round(st + pad, 2), round(st + d - pad, 2)]); t_end = st + d - pad
outx = outx[:int((t_end + 0.3) * sr)]
o = wave.open(out, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(outx, -32768, 32767).astype(np.int16).tobytes()); o.close()
S = json.load(open(f"{NAR}/segs.json")); T = json.load(open(f"{NAR}/textos.json")); S[key] = segs; T[key] = TXT
json.dump(S, open(f"{NAR}/segs.json", "w")); json.dump(T, open(f"{NAR}/textos.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(outx) / sr:.2f} s · {len(segs)} falas")
for s_, t in zip(segs, TXT): print(f"{s_[0]:6.2f}–{s_[1]:6.2f}  {t}")
