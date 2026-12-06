# QA de vídeo do Football Mythos: mede, num mp4, os números que os critérios de animação usam.
# uso: python3 qa_video.py video.mp4 [outro.mp4 ...]  [--holds "8.2-8.7,40-45"]  [--json]
# saída: uma linha por vídeo (ou JSON com --json). Métodos:
#   formato        ffprobe: largura x altura, fps, duração
#   loudness       ffmpeg ebur128: LUFS integrado e pico real
#   tremor         diferença média entre quadros seguidos (270x480, cinza) nos quadros "calmos" (sem corte, diff < 15)
#   pico_periodo3  potência espectral em 1/3 de quadro relativa à média (assinatura do traço "doodle"); igual à ferramenta medir_tremor_periodo3.py
#   cortes         quadros com diff >= 15 (troca de plano); plano_medio_s = duração / (cortes+1); plano_max_s = maior trecho sem corte
#   mortos         trechos >= 0,5 s com diff < 0,25 fora dos holds (mesmo critério do quadros_mortos.py)
#   movimento_1s   diff médio entre o quadro 0 e o 24 (o 1º segundo precisa mexer: câmera, personagem ou texto)
#   cor            saturação média (HSV) por quadro, em 135x240: sat_p10 = percentil 10 entre os quadros (sépia/papel derrubam); luma_mediana
import sys, subprocess, json, re, numpy as np

args = sys.argv[1:]; holds = []; as_json = "--json" in args
if "--holds" in args:
    i = args.index("--holds"); holds = [tuple(map(float, h.split("-"))) for h in args[i + 1].split(",") if h]; del args[i:i + 2]
args = [a for a in args if a != "--json"]

def probe(p):
    o = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate:format=duration", "-of", "json", p])
    j = json.loads(o); s = j["streams"][0]; n, d = s["r_frame_rate"].split("/")
    return s["width"], s["height"], float(n) / float(d), float(j["format"]["duration"])

def lufs(p):
    e = subprocess.run(["ffmpeg", "-nostats", "-i", p, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", e); P = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)
    return (float(I[-1]) if I else None), (float(P[-1]) if P else None)

out = {}
for p in args:
    w, h, fps, dur = probe(p)
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", p, "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"])
    f = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(np.int16)
    d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2)); t = np.arange(1, len(f)) / fps
    calm = d[d < 15]
    x = calm - calm.mean(); P = np.abs(np.fft.rfft(x)) ** 2; fr = np.fft.rfftfreq(len(x)); k = np.argmin(abs(fr - 1 / 3))
    per3 = float(P[max(k - 1, 0):k + 2].max() / P[1:].mean())
    cuts = np.where(d >= 15)[0]
    edges = np.r_[0, cuts + 1, len(f)]; shots = np.diff(edges) / fps
    low = d < 0.25; runs = []; i = 0
    while i < len(d):
        if low[i]:
            j = i
            while j < len(d) and low[j]: j += 1
            a, b = t[i], t[j - 1]
            if (j - i) >= int(0.5 * fps) and not any(ha <= a and b <= hb for ha, hb in holds): runs.append((round(float(a), 2), round(float(b), 2)))
            i = j
        else: i += 1
    rgb = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", p, "-vf", "fps=4,scale=135:240", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]), np.uint8).reshape(-1, 240, 135, 3).astype(np.float32) / 255
    mx, mn = rgb.max(-1), rgb.min(-1); sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0).mean(axis=(1, 2)); lum = mx.mean(axis=(1, 2))
    I, pk = lufs(p)
    out[p.split("/")[-1]] = dict(formato=f"{w}x{h}@{fps:g}", duracao_s=round(dur, 2), lufs=I, pico_db=pk,
        tremor_mediana_calma=round(float(np.median(calm)), 2), tremor_p90_calma=round(float(np.percentile(calm, 90)), 2), pico_periodo3=round(per3, 1),
        cortes=int(len(cuts)), plano_medio_s=round(float(dur / (len(cuts) + 1)), 2), plano_max_s=round(float(shots.max()), 2),
        mortos_fora_hold=runs, movimento_1s=round(float(np.abs(f[min(24, len(f) - 1)] - f[0]).mean()), 2),
        sat_p10=round(float(np.percentile(sat, 10)), 3), sat_media=round(float(sat.mean()), 3), luma_mediana=round(float(np.median(lum)), 3), mb=round(__import__("os").path.getsize(p) / 1e6, 1))
if as_json: print(json.dumps(out, indent=1, ensure_ascii=False))
else:
    for k, v in out.items(): print(k, " ".join(f"{a}={b}" for a, b in v.items()))
