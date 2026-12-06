exec(open("/home/claude/fm/audio/sfxlib.py").read())
import sys
NARR = sys.argv[1] if len(sys.argv) > 1 else None
CH = [[130.8, 164.8, 196.0], [116.5, 146.8, 174.6], [110.0, 130.8, 164.8], [123.5, 155.6, 185.0]]; ROOT = [65.4, 58.3, 55.0, 61.7]
# P1 (0–72): risco no 28
put(mus, kick(44, 0.7), 0, 0.9); put(fx, lp(crowd(3.0, att=0.5, rel=0.5, off=6.0), 600), 0, 0.25)
put(fx, scratch(), 18, 0.7); put(fx, whoosh(0.4, 900, 6000), 18, 0.3); put(mus, pad(3.0, CH[0], 0.8), 0, 0.16)
# P2 (72–216): Lisboa, torcida, passos, um whoosh em cada drible
put(fx, crowd(6.0, att=0.4, rel=0.5, off=14.0), 72, 0.4); beat_bed(6, 18, full=True, g=0.75)
for k in range(24): put(fx, thud(150, 0.07, 0.4), 74 + k * 6, 0.16, 0.2 if k % 2 else -0.2)
for f in (122, 165, 208): put(fx, whoosh(0.35, 700, 4500), f - 4, 0.45); put(fx, crowd(1.2, att=0.05, rel=0.6, kind="yell", off=1.0 + f % 3), f + 2, 0.3)
# P3 (216–288): o giro
put(fx, whoosh(0.7, 400, 3500), 236, 0.55); put(fx, crowd(3.0, att=0.5, rel=0.5, off=20.0), 216, 0.3); beat_bed(18, 24, full=False, g=0.5)
# P4 (288–432): vestiário, uma nota grave por nome, a entrega
put(mus, pad(6.0, [65.4, 98.0], 1.0, 1.0), 288, 0.3)
for k, f in enumerate([296, 310, 324]): put(mus, kick(38, 0.9), f, 0.8); put(fx, chime([196.0, 220.0, 246.9][k], 1.4), f, 0.18)
put(fx, whoosh(0.5, 500, 3000), 378, 0.35); put(fx, chime(523.3, 1.2), 392, 0.12)
# P5 (432–600): Cardiff; cruzamento, cabeçada em câmera lenta (504), rede (520), explosão
put(fx, crowd(7.0, att=0.3, rel=0.5, off=36.0), 432, 0.35); beat_bed(36, 42, full=True, g=0.7)
put(fx, thud(70, 0.3, 0.6), 462, 0.4); put(fx, whoosh(0.9, 300, 1500, rise=True), 482, 0.45)
put(fx, thud(80, 0.6, 0.9), 504, 0.9); put(fx, lp(whoosh(1.0, 200, 1500), 900), 504, 0.5); put(fx, net(), 520, 0.45); put(mus, kick(40, 0.9), 520, 1.0)
put(fx, crowd(3.0, att=0.03, rel=1.0, kind="cheer", off=3.0), 522, 0.85); put(mus, pad(3.0, [130.8, 196.0, 261.6, 329.6], 0.1, 1.0), 522, 0.28)
# P6 (600–720): a taça, papel picado; emblema
put(fx, crowd(5.0, att=0.1, rel=1.2, kind="cheer", off=9.0), 600, 0.6); beat_bed(50, 58, full=True, g=0.6)
put(mus, kick(40, 0.9), 696, 1.0); put(mus, pad(1.0, [65.4, 130.8, 196.0, 261.6, 392.0], 0.01, 0.9), 696, 0.35)
for k, f in enumerate([784, 987.8, 1174.7]): put(fx, chime(f, 0.9), 698 + k * 2, 0.1)
if NARR: narr(NARR, json.load(open(NARR + ".json")))
finish("/home/claude/fm/v6/som.wav")
