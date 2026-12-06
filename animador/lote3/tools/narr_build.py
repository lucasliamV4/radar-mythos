# monta a narração de um vídeo a partir do .wav do TTS (falas separadas por "... ... ..." no texto)
# uso: python3 narr_build.py <v> <bruto.wav> <falas.txt>   (falas.txt: uma fala por linha, na ordem)
# saída: lote3/narr/narr_<v>.wav (24 kHz mono, -3 dB) e as falas/tempos em segs.json e textos.json
import sys, subprocess, re, json, numpy as np
v, src, txt = sys.argv[1], sys.argv[2], sys.argv[3]; NAR = "/work/animador/lote3/narr"
lines = [l.strip() for l in open(txt, encoding="utf8") if l.strip()]
log = subprocess.run(["ffmpeg", "-i", src, "-af", "silencedetect=n=-40dB:d=0.35", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
sil = list(zip(st, en))
# as pausas de troca de fala são as mais longas: pega as (n_falas-1) maiores
brk = set(sorted(sil, key=lambda s: s[0] - s[1])[: len(lines) - 1])
a = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", "24000", "-f", "s16le", "-"]), np.int16)
SR, pad, out, t, cur, segs, ls = 24000, 0.06, [], 0.0, 0.0, [], None
for s, e in sil:
    if s < 0.05: cur = max(0, e - pad); continue
    seg = a[int(cur * SR): int((s + pad) * SR)]
    if ls is None: ls = t
    out.append(seg); t += len(seg) / SR
    if (s, e) in brk: segs.append([round(ls, 2), round(t - pad, 2)]); ls = None; g = 0.62
    else: g = min(e - s - 2 * pad, 0.42)
    out.append(np.zeros(int(g * SR), np.int16)); t += g; cur = e - pad
seg = a[int(cur * SR):]; 
if ls is None: ls = t
out.append(seg); t += len(seg) / SR; segs.append([round(ls, 2), round(t, 2)])
np.concatenate(out).tofile("/tmp/narr.raw")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "/tmp/narr.raw", "-af", "volume=-3dB", f"{NAR}/narr_{v}.wav"], check=True)
assert len(segs) == len(lines), f"{len(segs)} trechos para {len(lines)} falas: ajuste o texto ou o limiar"
S = json.load(open(f"{NAR}/segs.json")); T = json.load(open(f"{NAR}/textos.json")); S[v] = segs; T[v] = lines
json.dump(S, open(f"{NAR}/segs.json", "w"), ensure_ascii=False); json.dump(T, open(f"{NAR}/textos.json", "w"), ensure_ascii=False, indent=1)
print(f"{t:.2f} s", segs)
