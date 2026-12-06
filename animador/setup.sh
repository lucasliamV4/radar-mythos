#!/bin/bash
# prepara uma máquina nova para o animador (container Linux). Rode uma vez: bash animador/setup.sh
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /work && ln -sfn "$HERE" /work/animador
command -v rsvg-convert >/dev/null || (apt-get update && apt-get install -y librsvg2-bin)
command -v ffmpeg >/dev/null || (apt-get update && apt-get install -y ffmpeg)
pip install numpy scipy opencv-python-headless soundfile matplotlib --break-system-packages -q
mkdir -p ~/.fonts && cp "$HERE"/fonts/*.ttf ~/.fonts/ && fc-cache -f >/dev/null
[ -f /work/animador/lote3/tex/paper3.png ] || python3 /work/animador/lote3/tools/gen_tex.py /work/animador/lote3/tex
echo "ok: /work/animador pronto"
