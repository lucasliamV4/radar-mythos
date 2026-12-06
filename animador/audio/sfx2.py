import numpy as np, wave, json, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
import os
SR, FPS, N = 48000, 24, int(os.environ.get("FM_N", "720"))
L = int(SR * N / FPS); mus = np.zeros((L, 2)); fx = np.zeros((L, 2)); rng = np.random.default_rng(98)
voice = np.zeros(L)
fr = lambda f: int(f / FPS * SR)
def env(n, a, d): t = np.arange(n) / SR; return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.clip(t - a, 0, None) / d)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)
def lp(x, f): return sosfilt(butter(2, f, btype="low", fs=SR, output="sos"), x)
def hp(x, f): return sosfilt(butter(2, f, btype="high", fs=SR, output="sos"), x)
def put(buf, sig, frame, g, pan=0.0):
    i = fr(frame); sig = sig[: max(0, L - i)]
    buf[i:i + len(sig), 0] += sig * g * np.cos((pan + 1) * np.pi / 4) * 1.41; buf[i:i + len(sig), 1] += sig * g * np.sin((pan + 1) * np.pi / 4) * 1.41
def kick(f0=55, dur=0.35):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f0 + 90 * np.exp(-t * 30)) * t) * env(n, 0.002, 0.12) + 0.25 * bp(rng.standard_normal(n), 1500, 5000) * env(n, 0.001, 0.008)
def hat(dur=0.06): n = int(SR * dur); return hp(rng.standard_normal(n), 7000) * env(n, 0.001, 0.015)
def thud(f0, dur=0.3, slap=0.6):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f0 + 70 * np.exp(-t * 40)) * t) * env(n, 0.002, 0.07) + slap * bp(rng.standard_normal(n), 900, 4000) * env(n, 0.001, 0.014)
def whoosh(dur, lo=400, hi=2500, rise=False):
    n = int(SR * dur); x = bp(rng.standard_normal(n), lo, hi); s = np.linspace(0, 1, n)
    return x * ((s ** 2.2) if rise else np.sin(np.pi * s) ** 2)
def crowd_synth(dur, lo=300, hi=2600, att=0.4, rel=0.8):
    n = int(SR * dur); x = bp(rng.standard_normal(n), lo, hi); t = np.arange(n) / SR
    am = np.clip(0.7 + 0.3 * lp(rng.standard_normal(n), 5) * 9, 0.3, 1.4)
    return x * am * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def pluck(f, dur=0.5): n = int(SR * dur); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.15 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 6)
def chime(f, dur=0.7): n = int(SR * dur); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 6)
def pad(dur, freqs, att, rel=0.8):
    n = int(SR * dur); t = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * t + i) + 0.3 * np.sin(2 * np.pi * f * 2.003 * t) for i, f in enumerate(freqs)) / len(freqs)
    return lp(x, 2400) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
def bass(f, dur): n = int(SR * dur); t = np.arange(n) / SR; return lp(np.sign(np.sin(2 * np.pi * f * t)) * 0.6 + np.sin(2 * np.pi * f * t), 400) * env(n, 0.005, dur * 0.6)
B = lambda b: b * 12  # batida → quadro
import os
SFX = "/work/animador/audio/sfx"
def load(name):
    p = os.path.join(SFX, name)
    if not os.path.exists(p): return None
    a, sr = sf.read(p); a = a.mean(1) if a.ndim > 1 else a
    return resample_poly(a, SR, sr) if sr != SR else a
AMB, CHEER, YELL = load("torcida-ambiente_mixkit-2097.wav"), load("torcida-grito_mixkit-3022.wav"), load("torcida-grito2_mixkit-2110.wav")
def crowd(dur, lo=300, hi=2600, att=0.4, rel=0.8, kind="amb", off=0.0):
    """trecho de gravação real (ambiente ou grito), com entrada e saída suaves; sem arquivo → silêncio"""
    src = {"amb": AMB, "cheer": CHEER, "yell": YELL}[kind]
    n = int(SR * dur)
    if src is None:  # sem os arquivos da Mixkit: torcida sintética (ruído filtrado com respiração lenta)
        rg = np.random.default_rng(int(off * 1000) + n); t = np.arange(n) / SR
        x = bp(rg.standard_normal(n), lo, hi) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t + off)) * (1.8 if kind != "amb" else 1.0)
        return x / (np.abs(x).max() + 1e-9) * 0.5 * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
    i0 = int(off * SR) % max(1, len(src) - n - 1); x = src[i0:i0 + n]
    if len(x) < n: x = np.pad(x, (0, n - len(x)))
    t = np.arange(n) / SR
    return x / (np.abs(src).max() + 1e-9) * np.clip(t / att, 0, 1) * np.clip((dur - t) / rel, 0, 1)
# acordes (ré menor): Dm, Bb, F, C (cada vídeo pode trocar)
CH = [[146.8, 174.6, 220.0], [116.5, 146.8, 174.6], [130.8, 174.6, 220.0], [130.8, 164.8, 196.0]]
ROOT = [73.4, 58.3, 87.3, 65.4]


def whistle(dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; f = 2900 + 120 * np.sin(2 * np.pi * 30 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * (np.sin(2 * np.pi * 30 * t) > 0)) * env(n, 0.01, dur * 0.5)
def tick(): n = int(SR * 0.05); t = np.arange(n) / SR; return np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 90)
def net(): n = int(SR * 0.6); return bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.002, 0.18)
def rewind(dur): n = int(SR * dur); t = np.arange(n) / SR; f = 300 + 1400 * (t / dur); return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 * np.sin(np.pi * t / dur) + 0.3 * bp(rng.standard_normal(n), 2000, 6000) * np.sin(np.pi * t / dur)
def scratch(): n = int(SR * 0.25); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 1200, 5000) * np.sin(np.pi * t / 0.25) ** 0.5
def beat_bed(b0, b1, full=True, g=0.8):
    for b in range(b0, b1):
        put(mus, kick(55, 0.35), B(b), g if (full or b % 2 == 0) else g * 0.5)
        if full: put(mus, hat(), B(b) + 6, 0.16, 0.4); put(mus, bass(ROOT[(b // 2) % 4], 0.45), B(b), 0.3)
def narr(path, cuts):
    """cuts: [[ini_s, fim_s, quadro, tempo]] recortados de um arquivo de narração"""
    import subprocess, tempfile
    if not path or not os.path.exists(path): return
    g, gsr = sf.read(path); g = g.mean(1) if g.ndim > 1 else g
    for a0, a1, f0, tempo in cuts:
        seg = g[int(a0 * gsr):int(a1 * gsr)]
        if tempo != 1.0:
            with tempfile.TemporaryDirectory() as d:
                sf.write(f"{d}/i.wav", seg, gsr); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/i.wav", "-filter:a", f"atempo={tempo}", f"{d}/o.wav"], check=True); seg, _ = sf.read(f"{d}/o.wav")
        seg = resample_poly(seg, SR, gsr); k = int(0.01 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k)
        i = fr(f0); seg = seg[: L - i]; voice[i:i + len(seg)] += seg
def lines(v, starts, gain=1.0):
    """falas limpas (lines_<v>/NN.wav, 48 kHz) nos quadros de início — sem acelerar"""
    for n, f0 in enumerate(starts):
        p = f"/work/animador/lote3/narr/antigas/lines_{v}/{n:02d}.wav"
        g, _ = sf.read(p); i = fr(f0); g = g[: L - i]; voice[i:i + len(g)] += g * gain
def swell(f0, f1, freqs, g0=0.05, g1=0.3):
    """trilha que cresce de f0 a f1 (virada)"""
    n = fr(f1) - fr(f0); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t + i) + 0.3 * np.sin(2 * np.pi * f * 2.003 * t) for i, f in enumerate(freqs)) / len(freqs)
    x = lp(x, 2600) * (g0 + (g1 - g0) * (t / max(t[-1], 1e-6)) ** 1.6); put(mus, x, f0, 1.0)
def finish2(out, silence=None, loopN=12, hookBed=None):
    """mixa; silêncio total na janela [a,b) (quadros); os últimos loopN quadros recebem o mesmo leito do quadro 0 (loop)"""
    duck = np.ones(L); env_v = lp(np.abs(voice), 8)
    if np.abs(voice).max() > 0: duck = 1 - 0.55 * np.clip(env_v / (env_v.max() * 0.25 + 1e-9), 0, 1); duck = lp(duck, 6)
    bed = (mus * 0.55 + fx * 0.5) * duck[:, None]
    g = 0.55 / max(1e-9, np.abs(bed).max()); bed = bed * g
    k = fr(loopN); w = np.linspace(0, 1, k)[:, None]
    m = bed.copy()
    if np.abs(voice).max() > 0: m += voice[:, None] * (0.9 / np.abs(voice).max())
    m[-k:] = m[-k:] * (1 - w) + bed[:k] * w                                   # emenda: o fim vira o começo (só o leito)
    for sw in ([silence] if silence and not isinstance(silence[0], (list, tuple)) else (silence or [])):
        a, b = fr(sw[0] - 1), fr(sw[1]); f = int(0.04 * SR)
        m[a - f:a] *= np.linspace(1, 0, f)[:, None]; m[a:b] = 0; m[b:b + f] *= np.linspace(0, 1, f)[:, None]
    m /= max(1.0, np.abs(m).max() / 0.95)
    with wave.open(out, "w") as wv: wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((m * 32767).astype(np.int16).tobytes())
    print("ok", out)
