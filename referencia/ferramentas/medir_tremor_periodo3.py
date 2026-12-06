# mede tremor (diferença entre quadros) e periodicidade de 3 quadros (assinatura do pós doodle)
import sys, subprocess, numpy as np, json
out={}
for p in sys.argv[1:]:
    raw=subprocess.check_output(["ffmpeg","-v","error","-i",p,"-vf","scale=270:480,format=gray","-f","rawvideo","-"])
    f=np.frombuffer(raw,np.uint8).reshape(-1,480,270).astype(np.int16)
    d=np.abs(np.diff(f,axis=0)).mean(axis=(1,2))
    # janelas "calmas": quadros sem corte (diff<15)
    calm=d[d<15]
    # periodicidade 3: potência espectral em f=1/3 relativa à média
    x=calm-calm.mean(); P=np.abs(np.fft.rfft(x))**2; fr=np.fft.rfftfreq(len(x))
    k=np.argmin(abs(fr-1/3)); per3=float(P[max(k-1,0):k+2].max()/P[1:].mean())
    # fração de quadros com salto >2x a mediana local
    med=np.median(calm)
    out[p.split('/')[-1]]=dict(quadros=int(len(f)),media=round(float(d.mean()),2),mediana_calma=round(float(med),2),p90_calma=round(float(np.percentile(calm,90)),2),pico_periodo3=round(per3,1))
print(json.dumps(out,indent=1,ensure_ascii=False))
