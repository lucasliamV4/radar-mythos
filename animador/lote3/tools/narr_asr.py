# Confere a narração bruta do TTS antes de montar: acha os trechos pelos silêncios, do mesmo jeito que o narr_grupos.py,
# e transcreve cada trecho com o pocketsphinx (modelo inglês que vem no pacote pip; não precisa baixar nada).
# Serve para montar os grupos certos e para pegar palavra trocada, cortada ou repetida.
# uso: python3 narr_asr.py <wav bruto> [atempo=1.04]
# instalar uma vez: pip install --break-system-packages pocketsphinx
import sys, subprocess, numpy as np
from pocketsphinx import Decoder
src = sys.argv[1]; at = float(sys.argv[2]) if len(sys.argv) > 2 else 1.04
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-af", f"atempo={at}", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32); sr = 16000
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
print(f"{len(x) / sr:.2f} s (atempo {at}) · {len(runs)} trechos")
for k, (a, b) in enumerate(runs):
    y = x[max(0, int((a - 0.05) * sr)):int((b + 0.05) * sr)].astype(np.int16).tobytes()
    d = Decoder(samprate=sr, loglevel="FATAL"); d.start_utt(); d.process_raw(y, full_utt=True); d.end_utt()
    print(f"{k:3d} {a:6.2f}–{b:6.2f}  {d.hyp().hypstr if d.hyp() else '(nada)'}")
