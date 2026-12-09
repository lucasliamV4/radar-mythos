# som do #52 troca de camisas: whoosh das camisas, estádio antigo (1931, abafado), pano, flash de câmera, papel dos jornais
import json, os
TL = json.load(open("/work/animador/lote3/troca/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
R = np.random.default_rng(1931)
paris, ask, souv, swap, photo, end = st[1] - 4, st[2] - 3, st[3] - 2, st[4] - 3, st[5] - 4, st[6] - 4
def cloth(dur=0.4):
    n = int(SR * dur); return bp(R.standard_normal(n), 900, 5000) * env(n, 0.02, dur * 0.4)
def shutter():
    n = int(SR * 0.12); a = bp(R.standard_normal(n), 2500, 9000) * env(n, 0.001, 0.02); b = np.zeros(int(SR * 0.2)); b[:n] += a; b[int(SR * 0.07):int(SR * 0.07) + n] += 0.7 * a; return b
# 0 · gancho: whoosh das camisas + nota baixa
put(fx, whoosh(0.7, 300, 2200), 0, 0.25); put(mus, pad(paris / 24 + 0.3, [65.4, 98.0, 130.8], 0.4, 0.8), 0, 0.12)
# 1 · Paris 1931: torcida antiga (abafada, filtrada) e a festa no 5–2
put(fx, lp(crowd((ask - paris) / 24, kind="cheer", off=3.0), 1800), paris, 0.32)
put(fx, whoosh(0.4, 500, 3000, rise=True), paris - 6, 0.15)
swell(paris, ask, [73.4, 110.0, 146.8], 0.06, 0.18)
# 2 · o pedido: murmúrio, pano passando de mão
put(fx, lp(crowd((swap - ask) / 24, kind="amb", off=6.0), 1400), ask, 0.16)
put(fx, cloth(0.5), ask + 18, 0.3); put(fx, cloth(0.35), ask + 30, 0.2)
# 3 · lembrança: chime e a camisa erguida
put(mus, chime(392.0, 0.9), souv + 2, 0.12); put(fx, cloth(0.4), souv, 0.22)
# 4 · 1970: estádio claro, a trilha sobe; as camisas trocam no ar
put(fx, crowd((photo - swap) / 24, kind="amb", off=9.0), swap, 0.22)
put(fx, whoosh(0.5, 400, 2600), swap + 18, 0.2); put(fx, cloth(0.45), swap + 24, 0.25)
swell(swap, photo, [82.4, 123.5, 164.8, 246.9], 0.08, 0.26)
beat_bed(swap // 12 + 1, end // 12, True, 0.4)
# 5 · a foto: obturador + flash, depois papel dos jornais entrando
put(fx, shutter(), photo + 9, 0.5); put(fx, whoosh(0.3, 1500, 6000), photo + 10, 0.15)
for i in range(6): put(fx, cloth(0.22), photo + 24 + i * 3, 0.14)
# fim: volta ao whoosh/nota do quadro 0 (loop)
put(fx, whoosh(0.6, 300, 2200), end, 0.2); put(mus, pad((N - end) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), end, 0.12)
narr("/work/animador/lote3/narr/narr_troca.wav", [[0, 25.0, 2, 1.0]])
finish2("/work/animador/lote3/troca/som.wav", loopN=1)
