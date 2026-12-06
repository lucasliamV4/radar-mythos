exec(open("/home/claude/fm/audio/sfxlib.py").read())
import sys
NARR = sys.argv[1] if len(sys.argv) > 1 else None
CH = [[146.8, 185.0, 220.0], [130.8, 164.8, 196.0], [123.5, 146.8, 185.0], [110.0, 138.6, 164.8]]; ROOT = [73.4, 65.4, 61.7, 55.0]
def chant(dur): x = crowd(dur, att=0.6, rel=0.6, off=26.0); return lp(x, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 2 * np.arange(len(x)) / SR) ** 2)
# P1 (0–72): canto da torcida abafado
put(fx, lp(chant(3.2), 600), 0, 0.5); put(mus, pad(3.0, CH[0], 1.0), 0, 0.16); put(mus, kick(46, 0.6), 0, 0.8)
# P2 (72–216): a trilha sobe; desarme, arrancada, comemoração nos cortes
beat_bed(6, 18, full=True, g=0.8); put(fx, chant(6.0), 72, 0.45)
put(fx, whoosh(0.4, 300, 2000, rise=True), 80, 0.4); put(fx, thud(90, 0.3, 0.7), 88, 0.6)
for k in range(8): put(fx, thud(150, 0.08, 0.4), 122 + k * 5.5, 0.2)
put(fx, whoosh(0.5, 600, 5000), 118, 0.35); put(fx, crowd(2.0, att=0.05, rel=1.0, kind="cheer", off=4.0), 168, 0.6); put(fx, whoosh(0.4, 600, 5000), 166, 0.3)
# P3 (216–312): tabela, um tique por linha
for i in range(4): put(fx, tick(), 222 + i * 8, 0.45)
put(fx, chime(880, 0.8), 260, 0.15); beat_bed(18, 26, full=False, g=0.45); put(mus, pad(4.0, CH[1], 0.5), 216, 0.16)
# P4 (312–480): a torcida cai a cada lance: gol do Mainz (349), pênalti defendido (≈ 393), 2º gol (≈ 443); corte para o banco
beat_bed(26, 38, full=False, g=0.55); put(fx, crowd(7.0, att=0.3, rel=0.5, off=32.0), 312, 0.3)
put(fx, thud(70, 0.4, 0.8), 342, 0.6); put(fx, net(), 349, 0.4); put(fx, lp(crowd(1.6, att=0.1, rel=0.9, kind="yell", off=0.3), 600), 350, 0.4)
put(fx, whistle(0.4), 360, 0.3); put(fx, thud(65, 0.4, 0.8), 386, 0.7); put(fx, lp(thud(90, 0.4, 0.6), 400), 393, 0.8); put(fx, lp(crowd(1.6, att=0.1, rel=0.9, kind="yell", off=1.0), 600), 395, 0.4)
put(fx, thud(70, 0.4, 0.8), 436, 0.6); put(fx, net(), 443, 0.4); put(fx, lp(crowd(1.6, att=0.1, rel=0.9, kind="yell", off=2.0), 600), 444, 0.4)
# P5 (480–600): placares; a trilha some
put(fx, tick(), 482, 0.4); put(fx, tick(), 506, 0.4); put(mus, pad(4.5, CH[3], 0.3, 2.5), 480, 0.22)
put(fx, lp(crowd(4.0, att=0.5, rel=2.0, off=40.0), 500), 480, 0.3)
# P6 (600–720): uma nota só; emblema
put(mus, pad(4.0, [110.0, 164.8], 1.0, 1.0), 600, 0.25); put(fx, chime(659.3, 1.4), 610, 0.1)
put(mus, kick(40, 0.9), 696, 1.0); put(mus, pad(1.0, [55.0, 110.0, 164.8, 220.0, 329.6], 0.01, 0.9), 696, 0.35)
for k, f in enumerate([880, 1108.7, 1318.5]): put(fx, chime(f, 0.9), 698 + k * 2, 0.1)
if NARR: narr(NARR, json.load(open(NARR + ".json")))
finish("/home/claude/fm/v5/som.wav")
