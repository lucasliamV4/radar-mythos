import json, os
TL = json.load(open("/work/animador/lote3/messi/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; D0 = 2; GAPS = TL["gaps"]
V = lambda t: t + sum(g for t0, g in GAPS if t >= t0 - 0.05)
q = lambda s: int(round(V(s) * 24)) + D0
def pl2(n, d=1.2):
    a = pluck(n, d); b = pluck(n * 2, d); return a + 0.4 * b[:len(a)]
def guitar(f0, f1, notes, g=0.12, step=12):
    i = 0
    for qq in range(f0, f1, step):
        put(mus, pl2(notes[i % len(notes)]), qq, g, pan=0.2 if i % 2 else -0.2); i += 1
# gancho: estádio (épico) → céu: a torcida some num pad
put(fx, crowd(q(2.6) / 24 + 0.5, kind="cheer", att=0.05, off=3.0), 0, 0.34)
put(mus, pad((q(6.1) - q(2.6)) / 24, [110.0, 164.8, 220.0, 277.2], 0.8, 1.2), q(2.6) - 8, 0.12)
# Rosario: violão de memória (Lá maior → Fá# menor)
guitar(q(6.1) - 24, q(16.3), [220.0, 277.2, 329.6, 440.0, 329.6, 277.2], 0.10, 12)
put(fx, crowd((q(16.3) - q(8.6)) / 24, kind="amb", off=40.0) * 0.4, q(8.6), 0.05)
# faltou um: o técnico conta; "Put him in." (pausa) — "He scores": chute + rede pequena + aplausos
guitar(q(16.3) - 24, q(22.0), [185.0, 246.9, 277.2, 370.0], 0.10, 16)
put(fx, kick(90, 0.2) * 0.5, q(22.0) + 20, 0.3); put(fx, net() * 0.6, q(22.0) + 28, 0.25)
put(fx, crowd(2.5, kind="cheer", att=0.05, off=6.0) * 0.5, q(22.0) + 26, 0.16)
# ritual dos jogos: violão mais vivo; ela aplaude
guitar(q(23.4), q(30.8) - 19, [220.0, 277.2, 329.6, 440.0, 329.6, 277.2], 0.12, 8)
for t in (25.9, 26.3, 26.7, 27.1): put(fx, whoosh(0.08, 2000, 5000) * 0.6, q(t), 0.06)
# ela morreu: o mesmo alambrado vazio — piano/pad grave, menos notas
put(mus, pad((q(36.2) - (q(30.8) - 19)) / 24, [73.4, 110.0, 146.8], 1.5, 1.0), q(30.8) - 19, 0.14)
guitar(q(30.8), q(35.1), [146.8, 220.0, 293.7], 0.07, 24)
# cartela 1998 → 2004
put(mus, pad(1.4, [110.0, 164.8, 220.0], 0.2, 1.0), q(36.2) - 34, 0.16); put(fx, whoosh(1.0, 300, 2000, rise=True), q(36.2) - 34, 0.12)
# o gol (épico): torcida, chute, rede, explosão; ele aponta para o céu
put(fx, crowd((q(39.4) - q(36.2)) / 24, kind="amb", off=20.0), q(36.2), 0.2)
swell(q(36.2), q(39.4), [110.0, 164.8, 220.0, 329.6], 0.06, 0.3)
put(fx, kick(85, 0.45), q(36.2) + 16, 0.5); put(fx, net(), q(36.2) + 24, 0.45)
put(fx, crowd((q(39.4) - q(36.2) - 24) / 24, kind="cheer", att=0.05, off=4.0), q(36.2) + 24, 0.45)
# fecho: céu, o violão volta baixinho; silêncio antes da última frase
put(fx, lp(crowd(1.2, kind="cheer", off=9.0), 700), q(39.4), 0.12)
put(mus, pad((N - q(39.4)) / 24, [110.0, 164.8, 220.0, 277.2], 0.8, 1.4), q(39.4), 0.12)
# narração em blocos (respiros entre eles)
cuts = [0.0] + [t0 - 0.05 for t0, _ in GAPS] + [44.14]  # narração emendada (06/12): abertura e pergunta novas
narr("/work/animador/lote3/narr/narr_messi.wav", [[a, b, q(a) if a > 0 else D0, 1.0] for a, b in zip(cuts[:-1], cuts[1:])])
finish2("/work/animador/lote3/messi/som.wav", silence=[TL["silence"]], loopN=1)
