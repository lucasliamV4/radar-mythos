# uso: python3 capa_mp4.py <video.mp4> <segundo> <zoom> <centro_y_0a1> <saida.png> "<TEXTO|QUEBRA>" <palavra-onde-começa-o-limão> [transparente=0]
# Capa 1080x1920 a partir de um quadro de vídeo já publicado: aproxima no rosto (corta a legenda queimada do alto) e põe o título no padrão do canal.
import sys, os, subprocess, html, tempfile
src, t, z, cy, out, texto, hl = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5], sys.argv[6], int(sys.argv[7])
only = len(sys.argv) > 8 and sys.argv[8] == "1"
TY = int(os.environ.get("TY", "330")); d = tempfile.mkdtemp(); bg = f"{d}/bg.png"
if not only:
    w, h = int(1080 / z), int(1920 / z); y = max(0, min(1920 - h, int(cy * 1920 - h / 2))); x = (1080 - w) // 2
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", src, "-frames:v", "1", "-vf", f"crop={w}:{h}:{x}:{y},scale=1080:1920:flags=lanczos", bg], check=True)
LIME, WHITE = "#b8f135", "#ffffff"
lines = [l.split() for l in texto.split("|")]
n = max(len(" ".join(l)) for l in lines); sz = min(170, int(820 / (n * 0.46)))
tx, wi = "", 0
for i, ln in enumerate(lines):
    yy = TY + 0.875 * sz + i * 0.95 * sz; sp = []
    for w_ in ln:
        sp.append(f'<tspan fill="{LIME if wi >= hl else WHITE}">{html.escape(w_)} </tspan>'); wi += 1
    tx += f'<text xml:space="preserve" x="120" y="{yy:.1f}" font-family="Barlow Condensed" font-weight="800" font-style="italic" font-size="{sz}">' + "".join(sp) + "</text>"
base = "" if only else '<image href="bg.png" width="1080" height="1920"/>' + ('<rect width="1080" height="1150" fill="url(#g)"/>' if TY < 900 else '<rect y="770" width="1080" height="1150" fill="url(#g)" transform="rotate(180 540 1345)"/>')
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<filter id="s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.75"/></filter></defs>
{base}<g filter="url(#s)">{tx}</g></svg>'''
open(f"{d}/c.svg", "w").write(svg)
subprocess.run(["rsvg-convert", "c.svg", "-o", os.path.abspath(out)], check=True, cwd=d)
print(out)
