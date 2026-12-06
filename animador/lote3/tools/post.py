# pós-processo do traço "doodle": deslocamento + calor + papel na camada de cena, texto por cima
import sys, os, json, cv2, numpy as np
from multiprocessing import Pool
D = sys.argv[1]; TEX = sys.argv[2]
W = json.load(open(f"{D}/doodle.json")); N = len(W)
if os.environ.get("FM_SEM_DOODLE") == "1": W = [0] * N   # estilo dos vídeos publicados: vetor limpo, sem traço tremido/sépia/papel
LIMPO = not any(W)   # sem doodle em nenhum quadro: não carrega texturas (o render limpo não depende delas)
disp = [] if LIMPO else [cv2.imread(f"{TEX}/disp{i}.png", cv2.IMREAD_UNCHANGED) for i in range(6)]
paper = [] if LIMPO else [cv2.imread(f"{TEX}/paper{i}.png", cv2.IMREAD_UNCHANGED) for i in range(4)]
yy, xx = np.mgrid[0:1920, 0:1080].astype(np.float32)
maps = []
for d in disp:
    d = cv2.cvtColor(d, cv2.COLOR_BGRA2RGBA if d.shape[2] == 4 else cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    maps.append((xx + 7 * (d[..., 0] - 0.5), yy + 7 * (d[..., 1] - 0.5)))
def mat(w):
    return np.array([[1 - 0.12 * w, 0.18 * w, 0.06 * w], [0.1 * w, 0.92, 0.04 * w], [0.06 * w, 0.12 * w, 0.74 + 0.1 * (1 - w)]], np.float32), np.array([0.03 * w, 0.015 * w, 0], np.float32)
def one(f):
    bg = cv2.cvtColor(cv2.imread(f"{D}/bg/f{f:04d}.png", cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    w = W[f]
    if w > 0:
        mx, my = maps[(f // 3) % 6]
        bg = cv2.remap(bg, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        M, o = mat(w); bg = np.clip(bg @ M.T + o, 0, 1)
        p = paper[(f // 3) % 4]
        if p.shape[2] == 4:
            pc = cv2.cvtColor(p, cv2.COLOR_BGRA2RGBA).astype(np.float32) / 255
            a = pc[..., 3:4] * 0.7; bg = bg * (1 - a) + pc[..., :3] * a
        else:
            bg = bg * 0.3 + cv2.cvtColor(p, cv2.COLOR_BGR2RGB).astype(np.float32) / 255 * 0.7
    t = cv2.imread(f"{D}/txt/f{f:04d}.png", cv2.IMREAD_UNCHANGED)
    if t is not None and t.shape[2] == 4 and t[..., 3].any():
        t = cv2.cvtColor(t, cv2.COLOR_BGRA2RGBA).astype(np.float32) / 255; a = t[..., 3:4]
        bg = bg * (1 - a) + t[..., :3] * a
    cv2.imwrite(f"{D}/frames/f{f:04d}.png", cv2.cvtColor((bg * 255 + 0.5).astype(np.uint8), cv2.COLOR_RGB2BGR))
if __name__ == "__main__":
    a, b = (int(x) for x in sys.argv[3].split("-")) if len(sys.argv) > 3 else (0, N - 1)
    with Pool(2) as p: p.map(one, range(a, b + 1), chunksize=8)
