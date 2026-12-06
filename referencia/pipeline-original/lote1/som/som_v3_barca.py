exec(open("/home/claude/fm/audio/sfxlib.py").read())
import sys
NARR = sys.argv[1] if len(sys.argv) > 1 else None
CH = [[130.8, 155.6, 196.0], [116.5, 146.8, 174.6], [103.8, 130.8, 155.6], [116.5, 138.6, 174.6]]; ROOT = [65.4, 58.3, 51.9, 58.3]
def boo(dur): x = crowd(dur, att=0.5, rel=0.8, off=20.0); return lp(x, 700) * 1.6
# P1 (0–72): estádio em silêncio, uma nota grave, batimento
put(fx, lp(crowd(3.0, att=0.5, rel=0.5, off=30.0), 350), 0, 0.12); put(mus, pad(3.0, [65.4, 98.0], 0.4, 1.0), 0, 0.35)
for b in (0, 2, 4): put(mus, kick(42, 0.6), B(b), 0.7); put(mus, kick(42, 0.5), B(b) + 5, 0.4)
# P2 (72–144): rebobinar como fita
put(fx, scratch(), 72, 0.6); put(fx, rewind(2.4), 74, 0.35); put(fx, scratch(), 132, 0.5)
# P3 (144–264): relógio batendo (um tique por segundo) + base tensa
for k in range(5): put(fx, tick(), 144 + k * 24, 0.5)
for b in range(12, 22): put(mus, kick(50, 0.35), B(b), 0.45); put(mus, bass(ROOT[(b // 2) % 4], 0.4), B(b), 0.25)
put(mus, pad(5.0, CH[0], 1.0), 144, 0.18)
# P4 (264–432): último ataque; câmera lenta no chute (346), rede (362), o banco do Barça explode, o estádio cala
beat_bed(22, 29, full=True, g=0.8); put(fx, crowd(3.5, att=0.3, rel=0.5, off=12.0), 264, 0.35)
put(fx, whoosh(0.6, 400, 2000, rise=True), 330, 0.5); put(fx, thud(58, 0.8, 1.0), 346, 1.0); put(fx, lp(whoosh(1.4, 200, 1500), 900), 346, 0.55)
put(fx, net(), 362, 0.45); put(mus, kick(42, 0.8), 362, 1.0); put(fx, crowd(2.5, att=0.05, rel=1.0, kind="yell", off=0.2), 364, 0.45)
put(mus, pad(3.0, [130.8, 196.0, 261.6, 329.6], 0.1, 1.0), 364, 0.28)
# P5 (432–552): vaias + flashes
put(fx, boo(5.0), 432, 0.6); r = np.random.default_rng(5)
for k in range(14): put(fx, hat(0.04), 436 + int(r.uniform(0, 110)), 0.25, float(r.uniform(-0.8, 0.8)))
beat_bed(36, 46, full=False, g=0.5); put(mus, pad(5.0, CH[1], 0.5), 432, 0.18)
# P6 (552–648): apito, o cartão sobe
put(fx, whistle(0.7), 556, 0.5); put(fx, whoosh(0.4, 900, 5000), 560, 0.35); put(fx, thud(120, 0.15, 0.6), 584, 0.4)
put(mus, pad(4.0, CH[2], 0.4), 552, 0.18)
# P7 (648–720): emblema
put(mus, pad(2.0, [130.8, 196.0, 261.6], 0.3, 0.8), 648, 0.18)
put(mus, kick(40, 0.9), 692, 1.0); put(mus, pad(1.0, [65.4, 130.8, 196.0, 261.6, 392.0], 0.01, 0.9), 692, 0.35)
for k, f in enumerate([784, 987.8, 1174.7]): put(fx, chime(f, 0.9), 694 + k * 2, 0.1)
if NARR: narr(NARR, json.load(open(NARR + ".json")))
finish("/home/claude/fm/v3/som.wav")
