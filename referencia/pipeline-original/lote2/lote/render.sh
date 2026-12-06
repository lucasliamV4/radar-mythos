#!/bin/bash
# uso: render.sh <v> <modulo .mjs> <nome-do-video> <versão>
set -e
V=$1; MOD=$2; NAME=$3; VER=$4; D=/home/claude/fm/lote/$V; F=$D/frames
cd /home/claude/fj-motor/fj-motor/rig
node -e "import('$MOD').then(m=>require('fs').writeFileSync('$D/tl.json',JSON.stringify({...m.TL,FREEZE:m.FREEZE,HOLDS:m.HOLDS})))"
N=$(python3 -c "import json;print(json.load(open('$D/tl.json'))['N'])")
# SVGs em 4 processos
P=4; CH=$(( (N + P - 1) / P )); for i in $(seq 0 $((P-1))); do a=$((i*CH)); b=$(( (i+1)*CH-1 )); [ $b -ge $N ] && b=$((N-1)); node run_vid.mjs $MOD $F $a-$b & done; wait
ls $F/f*.svg | grep -v prev | xargs -P 8 -I{} sh -c 'rsvg-convert -w 1080 -h 1920 "{}" -o "$(echo {} | sed s/.svg$/.png/)"'
python3 $D/som.py
OUT=$D/football-mythos_${NAME}_v${VER}.mp4
ffmpeg -v error -y -nostdin -framerate 24 -i $F/f%04d.png -i $D/som.wav -frames:v $N -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5,alimiter=limit=0.79:level=false -ar 48000 -c:a aac -b:a 192k -shortest $OUT
echo "$OUT"; ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of csv=p=0 $OUT
