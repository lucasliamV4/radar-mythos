exec(open("/home/claude/fm/audio/sfxlib.py").read())
import sys
NARR = sys.argv[1] if len(sys.argv) > 1 else None
CH = [[110.0, 130.8, 164.8], [98.0, 116.5, 146.8], [87.3, 110.0, 130.8], [98.0, 123.5, 146.8]]; ROOT = [55.0, 49.0, 43.7, 49.0]
# P1 (0–72): silêncio, depois uma batida
put(mus, kick(42, 0.9), 24, 1.0); put(mus, pad(2.0, [55.0, 82.4], 0.05, 1.0), 24, 0.3); put(mus, kick(42, 0.6), 48, 0.6)
# P2 (72–168): o 0 vira o campo; três jogos, três apitos, chutes que não entram
put(fx, whoosh(0.5, 400, 3000), 72, 0.4); beat_bed(7, 14, full=False, g=0.55)
for k, f in enumerate([84, 112, 140]):
    put(fx, whistle(0.45), f, 0.35); put(fx, thud(80, 0.3, 0.7), f + 15, 0.6); put(fx, crowd(1.2, att=0.05, rel=0.6, kind="amb", off=5 + k * 3), f + 18, 0.35)
put(fx, thud(140, 0.2, 0.8), 140 + 23, 0.4)  # bola no travessão
# P3 (168–288): pênalti; corrida, chute (230), defesa abafada (238), lamento
put(fx, crowd(5.0, att=0.5, rel=0.5, off=12.0), 168, 0.3); beat_bed(14, 24, full=False, g=0.45)
for k in range(6): put(fx, thud(150, 0.08, 0.4), 196 + k * 6, 0.18)
put(fx, thud(62, 0.5, 0.9), 230, 0.9); put(fx, lp(thud(90, 0.4, 0.6), 400), 238, 0.9); put(fx, lp(crowd(2.0, att=0.1, rel=1.0, kind="yell", off=0.4), 900), 240, 0.4)
# P4 (288–456): roubada, câmera lenta no toque (≈ 288 + 70 + 12 = 370), rede (≈ 288 + 98 = 386), explosão
beat_bed(24, 31, full=True, g=0.8); put(fx, crowd(4.0, att=0.3, rel=0.5, off=18.0), 288, 0.35)
put(fx, thud(110, 0.15, 0.6), 288 + 40, 0.4); put(fx, whoosh(0.7, 300, 1800, rise=True), 352, 0.45)
put(fx, thud(70, 0.6, 0.8), 370, 0.8); put(fx, net(), 398, 0.45); put(mus, kick(40, 0.9), 398, 1.0)
put(fx, crowd(3.0, att=0.03, rel=1.0, kind="cheer", off=2.0), 400, 0.85); put(fx, crowd(2.5, att=0.03, rel=0.8, kind="yell", off=0.2), 402, 0.5)
put(mus, pad(3.0, [110.0, 164.8, 220.0, 277.2], 0.1, 1.0), 400, 0.3)
# P5 (456–600): torcida ao longe, uma nota
put(fx, lp(crowd(6.0, att=1.0, rel=1.0, off=30.0), 700), 456, 0.35); put(mus, pad(6.0, [110.0, 164.8, 220.0], 1.0, 1.5), 456, 0.28)
for k, f in enumerate([440.0, 554.4, 659.3]): put(fx, chime(f, 1.2), 470 + k * 30, 0.08)
# P6 (600–720): arquibancada pula, trilha fecha
put(fx, crowd(5.0, att=0.3, rel=1.2, kind="cheer", off=8.0), 600, 0.55); beat_bed(50, 58, full=True, g=0.6)
put(fx, whoosh(0.4, 800, 4000), 616, 0.25)
put(mus, kick(40, 0.9), 696, 1.0); put(mus, pad(1.0, [55.0, 110.0, 164.8, 220.0, 329.6], 0.01, 0.9), 696, 0.35)
for k, f in enumerate([880, 1108.7, 1318.5]): put(fx, chime(f, 0.9), 698 + k * 2, 0.1)
if NARR: narr(NARR, json.load(open(NARR + ".json")))
finish("/home/claude/fm/v4/som.wav")
