# gera as texturas do traço "doodle" usadas no pós (tools/post.py): 6 mapas de deslocamento + 4 papéis
# uso: python3 gen_tex.py <pasta_tex>   (1080x1920; semente fixa)
import sys, os, cv2, numpy as np
out = sys.argv[1]; os.makedirs(out, exist_ok=True); W, H = 1080, 1920
def noise(rg, scale, std):
    a = rg.standard_normal((H // scale + 2, W // scale + 2)).astype(np.float32)
    a = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC); a = cv2.GaussianBlur(a, (0, 0), scale * 0.6)
    return a / (a.std() + 1e-6) * std
for i in range(6):  # disp: canal B = 128, G/R = 127 ± 45 (ruído suave): o post desloca até ±3,5 px
    rg = np.random.default_rng(100 + i); g = np.clip(127 + noise(rg, 9, 45), 0, 255); r = np.clip(127 + noise(rg, 9, 45), 0, 255)
    cv2.imwrite(f"{out}/disp{i}.png", np.dstack([np.full((H, W), 128, np.float32), g, r]).astype(np.uint8))
for i in range(4):  # papel: cor única (RGB 115,87,51) e alfa granulado ~21 ± 16 (máx. 60)
    rg = np.random.default_rng(200 + i); a = noise(rg, 3, 10) + noise(rg, 40, 9) + 21; a = np.clip(a, 0, 60)
    cv2.imwrite(f"{out}/paper{i}.png", np.dstack([np.full((H, W), 51), np.full((H, W), 87), np.full((H, W), 115), a]).astype(np.uint8))
print("ok", out)
