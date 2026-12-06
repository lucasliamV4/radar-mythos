#!/bin/bash
# uso: render3.sh <v> <modulo .mjs> <nome> <versão> [a-b]  (cena e texto em camadas + traço no pós)
set -e
# estilo dos vídeos publicados (padrão desde 06/12): vetor limpo, sem traço "doodle" e sem bonecos de torcida na frente.
# Só desligue (FM_SEM_DOODLE=0 / FM_SEM_BONECOS=0) com pedido escrito do dono no roteiro.
export FM_SEM_DOODLE=${FM_SEM_DOODLE:-1} FM_SEM_BONECOS=${FM_SEM_BONECOS:-1}
V=$1; MOD=$2; NAME=$3; VER=$4; D=/work/animador/lote3/$V; F=$D/frames
cd /work/animador/rig
node -e "import('$MOD').then(m=>require('fs').writeFileSync('$D/tl.json',JSON.stringify({...m.TL,FREEZE:m.FREEZE,HOLDS:m.HOLDS})))"
N=$(python3 -c "import json;print(json.load(open('$D/tl.json'))['N'])")
R=${5:-0-$((N-1))}; A=${R%-*}; B=${R#*-}
FM_POST=1 node -e "import('$MOD').then(m=>{const w=[];for(let f=0;f<m.N;f++){m.frame(f);w.push(m.DOODLE)};require('fs').writeFileSync('$D/doodle.json',JSON.stringify(w))})"
mkdir -p $D/bg $D/txt $F; [ -e $F/tex ] || ln -sfn /work/animador/lote3/tex $F/tex; ln -sfn $F/tex $D/bg/tex
for L in ${LAYERS:-bg txt}; do
  P=2; CH=$(( (B - A + P) / P )); for i in 0 1; do a=$((A+i*CH)); b=$((A+(i+1)*CH-1)); [ $b -gt $B ] && b=$B; FM_POST=1 FM_LAYER=$L node run_vid.mjs $MOD $D/$L $a-$b & done; wait
  ls $D/$L/f*.svg | xargs -P 2 -I{} sh -c 'rsvg-convert -w 1080 -h 1920 "{}" -o "${1%.svg}.png" && rm "{}"' _ {} 
done
python3 /work/animador/lote3/tools/post.py $D $F/tex $A-$B
[ -n "$5" ] && exit 0
python3 $D/som.py
OUT=$D/football-mythos_${NAME}_v${VER}.mp4
ffmpeg -v error -y -nostdin -framerate 24 -i $F/f%04d.png -i $D/som.wav -frames:v $N -c:v libx264 -preset veryfast -crf ${CRF:-22} -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5,alimiter=limit=0.79:level=false -ar 48000 -c:a aac -b:a 192k -shortest $OUT
echo "$OUT"; ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of csv=p=0 $OUT
