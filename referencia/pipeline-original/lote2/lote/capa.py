# uso: python3 capa.py <v> <modulo.mjs> <quadro> <nome> "<TEXTO|COM QUEBRA>" <palavra-onde-começa-o-limão>
# Gera a capa 1080×1920 (fundo = quadro do vídeo sem texto; título Barlow Condensed ExtraBold Italic, branco + limão, sombra) em lote/entrega/<v>/
import sys, os, subprocess, html, shutil
v, mod, q, nome, texto, hl = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5], int(sys.argv[6])
D = f"/home/claude/fm/lote/{v}"; F = f"{D}/frames"; OUT = f"/home/claude/fm/lote/entrega/{v}"; os.makedirs(OUT, exist_ok=True)
env = dict(os.environ, FM_NOTEXT="1")
subprocess.run(["node", "run_vid.mjs", mod, F, str(q)], cwd="/home/claude/fj-motor/fj-motor/rig", env=env, check=True)
src = f"{F}/f{q:04d}.svg"; bg = f"{F}/capa_bg.png"
subprocess.run(["rsvg-convert", "-w", "1080", "-h", "1920", src, "-o", bg], check=True)
os.remove(src)  # o quadro do vídeo será regerado no próximo render; não deixar o sem-texto no lugar
LIME, WHITE = "#b8f135", "#ffffff"
lines = [l.split() for l in texto.split("|")]
n_chars = max(len(" ".join(l)) for l in lines); sz = min(170, int(780 / (n_chars * 0.46)))
t, wi = "", 0
for i, ln in enumerate(lines):
    y = 330 + 0.875 * sz + i * 0.95 * sz; spans = []
    for w in ln:
        spans.append(f'<tspan fill="{LIME if wi >= hl else WHITE}">{html.escape(w)} </tspan>'); wi += 1
    t += f'<text xml:space="preserve" x="120" y="{y:.1f}" font-family="Barlow Condensed" font-weight="800" font-style="italic" font-size="{sz}">' + "".join(spans) + "</text>"
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<filter id="s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.75"/></filter></defs>
<image href="capa_bg.png" width="1080" height="1920"/><rect width="1080" height="1100" fill="url(#g)"/><g filter="url(#s)">{t}</g></svg>'''
open(f"{F}/capa.svg", "w").write(svg)
subprocess.run(["rsvg-convert", "capa.svg", "-o", f"{OUT}/football-mythos_{nome}_capa.png"], check=True, cwd=F)
print(f"{OUT}/football-mythos_{nome}_capa.png")
