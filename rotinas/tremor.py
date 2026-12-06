# mede o "tremor": diferença média entre quadros seguidos (escala 270x480, cinza) em janelas
import sys, subprocess, numpy as np
for p in sys.argv[1:]:
    raw = subprocess.check_output(["ffmpeg","-v","error","-i",p,"-vf","scale=270:480,format=gray","-f","rawvideo","-"])
    f = np.frombuffer(raw,np.uint8).reshape(-1,480,270).astype(np.int16)
    d = np.abs(np.diff(f,axis=0)).mean(axis=(1,2))
    print(p.split('/')[-1], "n=%d"%len(f), "média %.2f"%d.mean(), "mediana %.2f"%np.median(d), "capa(0-60) %.2f"%d[:60].mean(), "padrão 3q:", " ".join("%.1f"%x for x in d[1:13]))
