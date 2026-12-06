# recorta as falas novas de um take do TTS (trechos em segundos do bruto), encurta pausas internas (<= 0,42 s) e aplica -3 dB
# uso: python3 falas_novas.py <v> <bruto.wav> "a-b[@pausa_max[@tempo]],..."  -> lote3/narr/novas/<v>_NN.wav (24 kHz mono) e imprime as durações
import sys, re, subprocess, numpy as np, soundfile as sf
v, src, spec = sys.argv[1], sys.argv[2], sys.argv[3]
a, sr = sf.read(src); a = a.mean(1) if a.ndim > 1 else a
log = subprocess.run(["ffmpeg", "-i", src, "-af", "silencedetect=n=-40dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r"silence_start: ([0-9.]+)", log)), map(float, re.findall(r"silence_end: ([0-9.]+)", log))))
g = 10 ** (-3 / 20); pad = 0.06
for n, rg in enumerate(spec.split(",")):
    rg, *op = rg.split("@"); cap = float(op[0]) if op else 0.42; tempo = float(op[1]) if len(op) > 1 else 1.0
    t0, t1 = map(float, rg.split("-")); out, cur = [], t0
    for s, e in sil:
        if s > t0 and e < t1 and e - s > cap + 2 * pad:
            out.append(a[int(cur * sr):int((s + pad) * sr)]); out.append(np.zeros(int(cap * sr))); cur = e - pad
    out.append(a[int(cur * sr):int(t1 * sr)]); x = np.concatenate(out) * g
    if tempo != 1.0:
        sf.write("/tmp/fn_i.wav", x, sr); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/fn_i.wav", "-filter:a", f"atempo={tempo}", "/tmp/fn_o.wav"], check=True); x, _ = sf.read("/tmp/fn_o.wav")
    k = int(0.01 * sr); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
    p = f"/work/animador/lote3/narr/novas/{v}_{n:02d}.wav"; sf.write(p, x, sr, subtype="PCM_16"); print(p, f"{len(x)/sr:.2f} s")
