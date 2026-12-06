# Mede a arquibancada num quadro: luminância média, saturação média (HSV) e nitidez dos pontinhos (variância do Laplaciano)
# na faixa da arquibancada. Uso: python3 torcida_qa.py video.mp4 <segundo> [y0 y1]   (faixa padrão y 300–1100, em 1080×1920)
# Calibração (06/12): publicados → sat ≥ 0,45, luma ≤ 0,40, (nitidez varia demais entre planos: só informativa). Doodle/papel derruba a saturação e sobe a luma.
import sys, subprocess, numpy as np, cv2, json
p, t = sys.argv[1], float(sys.argv[2]); y0, y1 = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (300, 1100)
raw = subprocess.check_output(["ffmpeg", "-v", "error", "-ss", str(t), "-i", p, "-frames:v", "1", "-vf", "scale=1080:1920", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"])
im = np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)[y0:y1]
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32) / 255
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
print(json.dumps(dict(video=p.split("/")[-1], t=t, faixa=[y0, y1], luma=round(float(hsv[..., 2].mean()), 3), escuro_p20=round(float(np.percentile(hsv[..., 2], 20)), 3), sat=round(float(hsv[..., 1].mean()), 3), nitidez=round(float(cv2.Laplacian(g, cv2.CV_64F).var()), 0)), ensure_ascii=False))
