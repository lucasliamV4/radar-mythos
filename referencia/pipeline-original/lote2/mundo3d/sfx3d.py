# trilha de efeitos sintetizada para "Vestiu a 10" (quadros a 24 fps)
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR, FPS, N = 48000, 24, 456
L = int(SR * N / FPS); mix = np.zeros((L, 2)); rng = np.random.default_rng(10)
def env(n, a, d): t = np.arange(n) / SR; return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.clip(t - a, 0, None) / d)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)
def lp(x, f): return sosfilt(butter(2, f, btype="low", fs=SR, output="sos"), x)
def put(sig, frame, g, pan=0.0):
    i = int(frame / FPS * SR); sig = sig[: max(0, L - i)]
    mix[i:i + len(sig), 0] += sig * g * np.cos((pan + 1) * np.pi / 4) * 1.41; mix[i:i + len(sig), 1] += sig * g * np.sin((pan + 1) * np.pi / 4) * 1.41
def thud(f0, dur=0.2, slap=0.5):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f0 + 70 * np.exp(-t * 40)) * t) * env(n, 0.002, 0.06) + slap * bp(rng.standard_normal(n), 900, 4000) * env(n, 0.001, 0.012)
def whoosh(dur, lo=400, hi=2500, rise=False):
    n = int(SR * dur); x = bp(rng.standard_normal(n), lo, hi); s = np.linspace(0, 1, n)
    return x * ((s ** 2) if rise else np.sin(np.pi * s) ** 2)
def bell(freqs, dur=2.0):
    n = int(SR * dur); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (2.2 + i * 0.6)) * (1 / (1 + i * 0.3)) for i, f in enumerate(freqs)) * env(n, 0.004, 9)
def chime(f, dur=0.6):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 7)
def pad(dur, freqs, att):
    n = int(SR * dur); t = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate(freqs)) / len(freqs)
    return x * np.clip(t / att, 0, 1) * np.clip((dur - t) / 0.8, 0, 1)
def cheer(dur):
    n = int(SR * dur); x = bp(rng.standard_normal(n), 300, 2800); t = np.arange(n) / SR
    am = 0.6 + 0.4 * lp(rng.standard_normal(n), 6) * 8
    return x * np.clip(am, 0.2, 1.4) * np.clip(t / 0.6, 0, 1) * np.clip((dur - t) / 0.8, 0, 1)

# chute 3D: contato no quadro 23, rede no 50, comemoração a partir do 72
put(lp(rng.standard_normal(int(SR*4.5)),900)*0.6*np.clip(np.arange(int(SR*4.5))/SR/1.0,0,1), 0, 0.35)  # ambiente de estádio
put(whoosh(0.25, 300, 1600, rise=True), 17, 0.2)
put(thud(95, 0.3, 0.8), 23, 0.75)
put(whoosh(1.0, 700, 4000), 25, 0.22, 0.4)
put(bp(rng.standard_normal(int(SR*0.5)),1500,6000)*env(int(SR*0.5),0.005,0.12), 50, 0.45, 0.5)  # rede
put(thud(60, 0.4, 0.2), 50, 0.4, 0.5)
put(cheer(2.6), 51, 0.55)
for k, f in enumerate([1568, 2093, 2637, 3136]): put(chime(f, 0.5), 80 + k * 3, 0.08, -0.4 + k * 0.25)
m=mix/ max(1e-6,np.abs(mix).max())*0.89
w=wave.open('sfx3d.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close()
