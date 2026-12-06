#!/bin/bash
# uso: prev.sh <modulo> <saida.jpg> <quadros> [pasta de quadros do vídeo, com p3/ dentro]
D=${4:-$(mktemp -d /tmp/prevXXXX)}; mkdir -p $D; cd /home/claude/fj-motor/fj-motor/rig && node run_vid.mjs "$1" $D "$3" || exit 1
L=""; for f in $(echo $3 | tr ',' ' '); do n=$(printf "%s/f%04d" $D $f); rsvg-convert -w 270 -h 480 $n.svg -o $n.prev.png & L="$L $n.prev.png"; done; wait
python3 -c "
from PIL import Image
fs='$L'.split(); n=len(fs); c=min(8,n); r=(n+c-1)//c; W=Image.new('RGB',(270*c,480*r))
for k,p in enumerate(fs): W.paste(Image.open(p),(270*(k%c),480*(k//c)))
W.save('$2')"
