# Corta uma narração já gravada para caber na duração do formato (sem regravar).
# uso: python3 narr_corte.py <wav entrada> <chave em segs.json> <spec.json> <nova chave> <wav saída>
# spec.json: {"keep": [[índice da fala, pausa depois em s], ...], "pausa_interna_max": 0.3, "pausa_interna_nova": 0.22, "pad": 0.04}
# - copia só as falas listadas, na ordem dada, com a pausa pedida entre elas;
# - dentro de cada fala, pausa maior que pausa_interna_max vira pausa_interna_nova;
# - grava os tempos novos em segs.json/textos.json com a nova chave.
import sys, json, wave
import numpy as np

src, key, spec_p, newkey, out = sys.argv[1:6]
NAR = "/work/animador/lote3/narr"
SEG = json.load(open(f"{NAR}/segs.json"))
TXT = json.load(open(f"{NAR}/textos.json"))
spec = json.load(open(spec_p))
w = wave.open(src); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
pad, pmax, pnew = spec.get("pad", 0.04), spec.get("pausa_interna_max", 0.3), spec.get("pausa_interna_nova", 0.22)
hop = int(sr * 0.02)

def compress(y):
    e = np.array([np.sqrt(np.mean((y[i:i + hop] / 32768) ** 2)) for i in range(0, len(y) - hop, hop)])
    sil = e < 0.01; parts = []; i = 0; last = 0
    while i < len(sil):
        if sil[i]:
            j = i
            while j < len(sil) and sil[j]: j += 1
            if (j - i) * 0.02 > pmax and i > 0 and j < len(sil):
                a, b = i * hop, j * hop; mid = (a + b) // 2; keep = int(pnew * sr / 2)
                parts.append(y[last:a + keep]); last = b - keep
            i = j
        else: i += 1
    parts.append(y[last:]); return np.concatenate(parts)

outx, segs, txts, t = [], [], [], 0.0
for idx, gap in spec["keep"]:
    a, b = SEG[key][idx]; y = x[max(0, int((a - pad) * sr)):int((b + pad) * sr)].copy()
    y = compress(y); n = 64; y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    d = len(y) / sr; segs.append([round(t + pad, 2), round(t + d - pad, 2)]); txts.append(TXT[key][idx])
    outx += [y, np.zeros(int(gap * sr), np.float32)]; t += d + gap
y = np.concatenate(outx)
o = wave.open(out, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes()); o.close()
SEG[newkey] = segs; TXT[newkey] = txts
json.dump(SEG, open(f"{NAR}/segs.json", "w")); json.dump(TXT, open(f"{NAR}/textos.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(y) / sr:.2f} s · {len(segs)} falas")
for s, tx in zip(segs, txts): print(f"{s[0]:6.2f}–{s[1]:6.2f}  {tx}")
