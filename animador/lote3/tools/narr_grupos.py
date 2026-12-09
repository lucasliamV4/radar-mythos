# Monta a narração a partir de um bruto do TTS com grupos explícitos de trechos por fala.
# Use quando a voz faz pausas longas dentro da fala (o narr_encaixe.py junta pelas menores pausas e pode errar).
# uso: python3 narr_grupos.py <wav bruto> <spec.json> <chave> <wav saída>
# spec.json: {"textos": [...], "grupos": [[0,1],[2,3,4],...], "atempo": 1.08, "pausa_interna": 0.22, "pausa_fala": 0.32,
#             "inicio": 0.08, "pausas": {"3": 0.6}, "pausas_trecho": {"18": 0.3}}
#   (pausas: pausa extra antes da fala i, em s · pausas_trecho: pausa extra antes do trecho bruto i, dentro de uma fala ·
#    "aperto": [0.12, 0.06] encurta silêncios entre palavras dentro dos trechos)
# - acha os trechos pelos silêncios (> 0,35 s), como o narr_encaixe.py; o número de trechos precisa bater com os grupos;
# - acelera com atempo (ffmpeg, sem mudar o tom), corta as pausas internas para pausa_interna e põe pausa_fala entre falas;
# - grava o wav e os tempos em segs.json/textos.json com a chave (a legenda segue a voz).
import sys, json, wave, subprocess, os, tempfile
import numpy as np
src, specf, key, out = sys.argv[1:5]
SP = json.load(open(specf)); NAR = "/work/animador/lote3/narr"
at = SP.get("atempo", 1.0)
tmp = tempfile.mktemp(suffix=".wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"atempo={at}", "-ac", "1", tmp], check=True)
w = wave.open(tmp); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32); os.remove(tmp)
hop = int(sr * 0.02); e = np.array([np.sqrt(np.mean((x[i:i + hop] / 32768) ** 2)) for i in range(0, len(x) - hop, hop)])
th = max(0.008, 0.06 * np.percentile(e, 95)); loud = e > th; runs = []; i = 0
gapf = max(1, int(round(0.35 / at / 0.02)))
while i < len(loud):
    if loud[i]:
        j = i
        while j < len(loud) and (loud[j] or (j + gapf < len(loud) and loud[j:j + gapf + 1].any())): j += 1
        runs.append([i * 0.02, j * 0.02]); i = j
    else: i += 1
runs = [r for r in runs if r[1] - r[0] > 0.12 / at]
G = SP["grupos"]; need = max(max(g) for g in G) + 1
if len(runs) != need: sys.exit(f"achei {len(runs)} trechos e os grupos pedem {need}: confira o bruto ({[round(a, 2) for a, b in runs]})")
# aperto (opcional): dentro de um trecho, encurta cada silêncio entre palavras maior que aperto[0] s para aperto[1] s (sem mexer no tom)
aperto = SP.get("aperto")
def squeeze(y):
    h = int(sr * 0.01); ee = np.array([np.sqrt(np.mean((y[i:i + h] / 32768) ** 2)) for i in range(0, len(y) - h, h)]); q_ = ee < th
    keep = np.ones(len(y), bool); i = 0; mn, to = int(aperto[0] / 0.01), int(aperto[1] / 0.01)
    while i < len(q_):
        if q_[i]:
            j = i
            while j < len(q_) and q_[j]: j += 1
            if j - i > mn and i > 0 and j < len(q_): c0 = (i + (j - i) // 2 - to // 2) * h; keep[i * h:c0] = False; keep[c0 + to * h:j * h] = False
            i = j
        else: i += 1
    return y[keep]
pad = 0.04; pi = SP.get("pausa_interna", 0.22); pf = SP.get("pausa_fala", 0.32); extra = {int(k): v for k, v in SP.get("pausas", {}).items()}; extra_in = {int(k): v for k, v in SP.get("pausas_trecho", {}).items()}
outx = np.zeros(int(sr * (sum(b - a for a, b in runs) + 2 + len(runs) * 0.6)), np.float32); t = SP.get("inicio", 0.08); segs = []
for k, g in enumerate(G):
    if k: t += pf + extra.get(k, 0)
    st = t
    for n, ri in enumerate(g):
        a, b = runs[ri]; y = x[max(0, int((a - pad) * sr)):int((b + pad) * sr)].copy()
        if aperto: y = squeeze(y)
        m = 48; y[:m] *= np.linspace(0, 1, m); y[-m:] *= np.linspace(1, 0, m)
        if n: t += pi + extra_in.get(ri, 0)
        i0 = int((t - pad) * sr); outx[i0:i0 + len(y)] += y; t += len(y) / sr - 2 * pad
    segs.append([round(st, 2), round(t, 2)])
outx = outx[:int((t + 0.3) * sr)]
o = wave.open(out, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(outx, -32768, 32767).astype(np.int16).tobytes()); o.close()
S = json.load(open(f"{NAR}/segs.json")); T = json.load(open(f"{NAR}/textos.json")); S[key] = segs; T[key] = SP["textos"]
json.dump(S, open(f"{NAR}/segs.json", "w")); json.dump(T, open(f"{NAR}/textos.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(outx) / sr:.2f} s · {len(segs)} falas · atempo {at}")
for s_, tx in zip(segs, SP["textos"]): print(f"{s_[0]:6.2f}–{s_[1]:6.2f}  {tx}")
