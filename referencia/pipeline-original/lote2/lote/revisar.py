# uso: python3 revisar.py <v> <video.mp4> — folha de contato (batidas marcadas), par último/primeiro, quadros mortos
import sys, json, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
v, mp4 = sys.argv[1], sys.argv[2]; D = f"/home/claude/fm/lote/{v}"; TL = json.load(open(f"{D}/tl.json"))
S, N = TL["starts"], TL["N"]
W, H = 216, 384
raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", mp4, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3); n = len(fr)
beats = {0: "1 GANCHO", S[1]: "2 CONTEXTO", TL.get("virada", S[3]): "3 VIRADA", TL["FREEZE"][0]: "4 CLÍMAX/FREEZE", TL["silence"][1]: "5 REVELAÇÃO", TL["qOn"]: "PERGUNTA"}
picks = sorted(set(list(range(0, n, 20)) + list(beats.keys()) + [n - 1]))
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 15)
cols = 10; rows = (len(picks) + cols - 1) // cols
sheet = Image.new("RGB", (cols * W, rows * (H + 22)), "#111")
d = ImageDraw.Draw(sheet)
for k, f in enumerate(picks):
    x, y = (k % cols) * W, (k // cols) * (H + 22); sheet.paste(Image.fromarray(fr[min(f, n - 1)]), (x, y + 22))
    lab = f"{f} ({f/24:.1f}s)" + (" " + beats[f] if f in beats else ""); d.text((x + 4, y + 3), lab, fill="#b8f135" if f in beats else "#ddd", font=font)
sheet.save(f"{D}/folha_contato.jpg", quality=85)
pair = Image.new("RGB", (W * 2 + 10, H), "#111"); pair.paste(Image.fromarray(fr[n - 1]), (0, 0)); pair.paste(Image.fromarray(fr[0]), (W + 10, 0)); pair.save(f"{D}/par_ultimo_primeiro.jpg")
diff = np.abs(fr[n - 1].astype(int) - fr[0].astype(int)).mean()
print(f"quadros {n} (N={N}) · diferença último×primeiro: {diff:.2f}")
holds = ",".join(f"{a/24:.2f}-{b/24:.2f}" for a, b in TL["HOLDS"])
print(subprocess.run(["python3", "/home/claude/fj-motor/fj-motor/ferramentas/quadros_mortos.py", mp4, f"{D}/quadros_mortos.png", holds], capture_output=True, text=True).stdout)
