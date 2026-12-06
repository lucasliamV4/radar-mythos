#!/bin/bash
# uso: prev.sh <v> <modulo> "f1 f2 ..."  → folha de quadros-chave em $D/prev.jpg
set -e
D=/work/animador/lote3/$1; mkdir -p $D/frames; cd /work/animador/rig
for f in $3; do node -e "import('$2').then(m=>require('fs').writeFileSync('$D/frames/p$f.svg',m.frame($f)))" & done; wait
for f in $3; do rsvg-convert -w 270 -h 480 $D/frames/p$f.svg -o $D/frames/p$f.png & done; wait
python3 - "$D" $3 <<'P'
import sys,cv2,numpy as np
D=sys.argv[1]; fs=sys.argv[2:]; ims=[]
for f in fs:
    im=cv2.imread(f"{D}/frames/p{f}.png")
    if im is None: sys.exit(f"quadro {f} não renderizou (ver erro do node acima)")
    cv2.putText(im,f,(8,24),0,0.7,(0,255,255),2); ims.append(im)
while len(ims)%6: ims.append(np.zeros_like(ims[0]))
rows=[np.hstack(ims[i:i+6]) for i in range(0,len(ims),6)]; cv2.imwrite(f"{D}/prev.jpg",np.vstack(rows),[cv2.IMWRITE_JPEG_QUALITY,80])
P
rm -f $D/frames/p*.svg $D/frames/p*.png
