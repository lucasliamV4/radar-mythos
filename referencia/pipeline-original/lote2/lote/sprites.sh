#!/bin/bash
# uso: sprites.sh <castKey> <dirName> mat=chave ...
K=$1; DN=$2; shift 2; OUT=/home/claude/fj-motor/fj-motor/mundo3d/$DN
cd /home/claude/fj-motor/fj-motor/rig && node sprites_l1.mjs $K $OUT "$@" && ls $OUT/*.svg | xargs -P 8 -I{} sh -c 'f="{}"; p="${f%.svg}.png"; [ -f "$p" ] || rsvg-convert -w 330 -h 500 "$f" -o "$p"'
echo sprites $(ls $OUT/*.png | wc -l)
