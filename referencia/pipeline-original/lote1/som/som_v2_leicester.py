exec(open("/home/claude/fm/audio/sfxlib.py").read())
import sys
NARR = sys.argv[1] if len(sys.argv) > 1 else None
CH = [[146.8, 185.0, 220.0], [123.5, 146.8, 185.0], [110.0, 138.6, 164.8], [130.8, 164.8, 196.0]]; ROOT = [73.4, 61.7, 55.0, 65.4]
def rainz(dur): n = int(SR * dur); return bp(rng.standard_normal(n), 1800, 9000) * 0.5
# P1 (0–72): impacto seco, batida grave, estádio ao longe abafado
put(fx, thud(60, 0.6, 1.0), 0, 1.0); put(mus, kick(45, 0.8), 0, 1.0)
for b in range(2, 6, 2): put(mus, kick(48, 0.5), B(b), 0.7)
put(fx, lp(crowd(3.2, att=0.8, rel=0.6, off=4.0), 500), 0, 0.3); put(mus, pad(3.0, CH[0], 1.0), 0, 0.16)
# P2 (72–216): chuva, passos, poucos gritos, chute e rede
put(fx, rainz(6.2) * np.clip(np.linspace(0, 6, int(SR * 6.2)), 0, 1), 72, 0.12)
for k in range(12): put(fx, thud(150, 0.08, 0.4), 76 + k * 6.5, 0.16, 0.2 if k % 2 else -0.2)
for b in range(6, 18): put(mus, kick(52, 0.4), B(b), 0.5 if b % 2 == 0 else 0.3)
put(mus, pad(6.0, CH[1], 2.0), 72, 0.16)
put(fx, crowd(1.2, att=0.1, rel=0.6, kind="yell", off=3.0) , 110, 0.12); put(fx, whoosh(0.4, 300, 1200, rise=True), 150, 0.35)
put(fx, thud(70, 0.4, 0.9), 155, 0.9); put(fx, net(), 164, 0.35); put(fx, crowd(1.6, att=0.05, rel=0.9, kind="yell", off=0.3), 165, 0.25)
# P3 (216–360): clarão, giro com whoosh, estádio cheio cresce
put(fx, whoosh(0.9, 500, 6000, rise=True), 196, 0.35); put(fx, whoosh(0.7, 400, 3500), 252, 0.6)
put(fx, crowd(6.0, att=1.5, rel=0.5, off=10.0), 216, 0.4); beat_bed(18, 30, full=False, g=0.6)
for c in range(18, 30, 4): put(mus, pad(2.0, CH[(c // 4) % 4], 0.3), B(c), 0.16)
# P4 (360–528): 11 batidas + rede; torcida a cada gol
beat_bed(30, 44, full=True, g=0.85)
for c in range(11):
    f = 360 + c * 12; put(fx, thud(65, 0.35, 0.8), f + 3, 0.7); put(fx, net(), f + 9, 0.35); put(fx, crowd(1.0, att=0.03, rel=0.6, kind="cheer", off=1.5 + c * 0.9), f + 9, 0.45)
put(fx, crowd(3.0, att=0.1, rel=1.2, kind="cheer", off=6.0), 492, 0.6)
# P5 (528–648): a torcida explode, acorde aberto
put(fx, crowd(5.0, att=0.05, rel=1.5, kind="cheer", off=7.0), 528, 0.8); put(mus, pad(5.0, [146.8, 220.0, 293.7, 370.0], 0.2, 1.2), 528, 0.3)
beat_bed(44, 54, full=True, g=0.7)
# P6 (648–720): calmo, o bilhete pousa, emblema
put(mus, pad(3.0, [110.0, 164.8, 220.0], 0.5, 1.0), 648, 0.2); put(fx, whoosh(0.5, 900, 4000), 676, 0.2)
put(mus, kick(40, 0.9), 698, 1.0); put(mus, pad(1.0, [73.4, 146.8, 220.0, 293.7, 440.0], 0.01, 0.9), 698, 0.35)
for k, f in enumerate([880, 1108.7, 1318.5]): put(fx, chime(f, 0.9), 700 + k * 2, 0.1)
if NARR: narr(NARR, json.load(open(NARR + ".json")))
finish("/home/claude/fm/v2/som.wav")
