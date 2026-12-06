#!/bin/bash
# cria a pasta de trabalho de um vídeo novo: bash animador/novo_video.sh <v>
set -e; V=$1; D=/work/animador/lote3/$V
mkdir -p $D/frames $D/bg $D/txt /work/animador/lote3/entrega/$V
ln -sfn /work/animador/lote3/tex $D/frames/tex
[ -f $D/som.py ] || sed "s/neymar/$V/g" /work/animador/lote3/som/som_neymar.py > $D/som.py
echo "pasta: $D  (edite $D/som.py; módulo em /work/animador/rig/v3_$V.mjs)"
