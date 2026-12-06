# Caça "quadros mortos": mede quanto cada quadro muda em relação ao anterior e marca trechos parados
# sem intenção (fora dos holds declarados). Uso: python3 quadros_mortos.py video.mp4 saida.png [holds "14.9-17.8,8.2-8.7"]
import sys, subprocess, numpy as np
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt

src, out = sys.argv[1], sys.argv[2]
holds = []
if len(sys.argv) > 3 and sys.argv[3]:
    holds = [tuple(map(float, h.split("-"))) for h in sys.argv[3].split(",")]
fps = float(eval(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", src]).decode().strip()))
W, H = 90, 160
raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", src, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"])
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
diff = np.r_[0, np.mean(np.abs(np.diff(fr, axis=0)), axis=(1, 2))]
t = np.arange(len(diff)) / fps
DEAD = 0.25          # mudança média abaixo disso = quadro parado
MIN_RUN = int(0.5 * fps)  # parado por mais de 0,5 s
in_hold = lambda x: any(a <= x <= b for a, b in holds)
dead = np.zeros(len(diff), bool)
i = 0
while i < len(diff):
    if diff[i] < DEAD:
        j = i
        while j < len(diff) and diff[j] < DEAD: j += 1
        if j - i >= MIN_RUN: dead[i:j] = True
        i = j
    else: i += 1
flag = dead & ~np.array([in_hold(x) for x in t])
runs = []
i = 0
while i < len(flag):
    if flag[i]:
        j = i
        while j < len(flag) and flag[j]: j += 1
        runs.append((t[i], t[j - 1])); i = j
    else: i += 1
fig, ax = plt.subplots(figsize=(12, 3), dpi=110)
ax.bar(t, diff, width=1 / fps, color=np.where(flag, "#d9534f", np.where(dead, "#c8c8c8", "#3c8d5a")))
for a, b in holds: ax.axvspan(a, b, color="#f0e0a0", alpha=0.35, lw=0)
for a, b in runs: ax.axvspan(a, b + 1 / fps, color="#d9534f", alpha=0.3, lw=0)
ax.axhline(DEAD, color="#999", lw=0.8, ls="--")
ax.set_xlabel("segundos"); ax.set_ylabel("mudança por quadro"); ax.set_xlim(0, t[-1])
ax.set_title("Quadros mortos (vermelho) · hold de propósito (faixa amarela)")
fig.tight_layout(); fig.savefig(out)
print(f"{len(diff)} quadros a {fps:.0f} fps · trechos mortos fora de hold: {len(runs)}")
for a, b in runs: print(f"  {a:5.2f}–{b:5.2f} s ({b - a + 1 / fps:.2f} s)")
