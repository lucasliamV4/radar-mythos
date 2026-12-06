// Football Mythos — Brasil 2021 · "He lost the final at home. Then he hugged the winner." (roteiro 6, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, sat, resetSat, whip, svgFrame, vig, flashRect, f2, f4, T, who, crowd,
  BZ, clamp, rng } from "./fm2.mjs";
import { PZ, REST, X0, kneelBack, runFront, runPose, walkTense, floodlights } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r6_brasil"), CN = castL1("r6_brasil");
export const TL = timeline("brasil2021", { reveal: 6, pre: { 4: 24, 6: 8 }, gap: 8 });
const S = TL.starts, N = TL.N;
export const FREEZE = [S[6] - 32, S[6] - 12];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const YB = ["#f7d21e", "#f7d21e", "#1d8a3e", "#2a56b8", "#f4f4f0"], SKY = ["#75aadb", "#f4f4f0", "#75aadb", "#16181a"];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(263, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.4"/><stop offset="0.75" stop-color="#000" stop-opacity="0.4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="280" width="1080" height="560" fill="url(#band)"/>`;

// fundo noturno do Maracanã quase vazio: degraus azuis/amarelos e poucos grupos de torcedores
function emptyBowl(l, y0 = 300, h = 1000, o = {}) {
  let s = `<rect x="-200" width="1480" height="1920" fill="#070b16"/>` + floodlights(l, 140, 4, 0.7);
  for (let i = 0; i < 22; i++) { const y = y0 + i * (h / 22), c = i % 2 ? "#1b3a7a" : "#204490"; s += `<rect x="-200" y="${f2(y)}" width="1480" height="${f2(h / 22 - 6)}" fill="${c}" fill-opacity="${f2(0.55 + 0.02 * i)}"/>`; }
  const r = rng(o.seed ?? 5);
  for (let g = 0; g < (o.groups ?? 9); g++) { const gx = -100 + r() * 1280, gy = y0 + 40 + r() * (h - 120), n = 4 + Math.floor(r() * 7);
    for (let k = 0; k < n; k++) { const x = gx + (k % 4) * 22 + r() * 6, y = gy + Math.floor(k / 4) * 30, c = YB[Math.floor(r() * YB.length)], b = Math.sin(l * 0.2 + k + g) * 1.5 * (o.jump ?? 0);
      s += `<circle cx="${f2(x)}" cy="${f2(y - 14 + b)}" r="7" fill="#d9a77f"/><rect x="${f2(x - 6)}" y="${f2(y - 14 + b)}" width="12" height="5" fill="#cfe3f2"/><rect x="${f2(x - 9)}" y="${f2(y - 6 + b)}" width="18" height="16" rx="5" fill="${c}"/>`; } }
  return s;
}
const grass = (y = 1300) => `<rect x="-200" y="${y}" width="1480" height="${1920 - y + 40}" fill="#2f7a33"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="-200" y="${y + i * 120}" width="1480" height="60" fill="#38883b" fill-opacity="0.6"/>`).join("");

// o abraço: Neymar de frente (chorando, cabeça por cima do ombro do 10), o 10 rival de costas no primeiro plano.
// Braço esquerdo dele: sai do ombro, cruza à frente e a mão fica nas costas do 10 (dá tapinhas). Braço esquerdo do 10: sobe por cima
// do ombro dele e o antebraço passa por trás do pescoço (cabeça e pescoço dele redesenhados por cima). O outro braço do 10 abraça por baixo, escondido.
const HIPY = -(24 + 172 + 168 - 5);
const Wd = (x, y, s, lx, ly) => [x + (lx - 540) * s, y + (ly - 1560) * s];
function hug(l, t, o = {}) {
  const br = Math.sin((2 * Math.PI * t) / 3), M10 = o.names ? CN.messi : C.messi, bN = br * 2, bM = br * 2.5;
  const NX = 380, NY = 2440, NS = 1.6, MX = 575, MY = 2600, MS = 1.75;
  const face = { eyes: o.eyes ?? "closed", mouth: "press", brow: -0.9, tears: o.tears ?? 0.8 };
  const nPose = { bob: bN, armL: [-55, 0], armR: [8, 6], handL: "relax", handR: "relax", headRot: 6 + (o.lift ?? 0) * -6, face };
  const ney = who("front", nPose, C.neymar, NX, NY, NS);
  const mes = who("back", { bob: bM, armL: [123, 102], armLenL: 0.86, armR: [-28, 0], handL: "open", handR: "relax", headRot: -8 }, M10, MX, MY, MS);
  // cabeça e pescoço dele por cima do antebraço do 10
  const hc = Wd(NX, NY, NS, 540, 1560 + HIPY + bN - 328);
  const clip = `<clipPath id="nHead"><ellipse cx="${f2(hc[0])}" cy="${f2(hc[1] + 30)}" rx="84" ry="150"/></clipPath>`;
  const head = clip + `<g clip-path="url(#nHead)">${who("front", nPose, C.neymar, NX, NY, NS, { shadow: false })}</g>`;
  // antebraço dele por cima das costas do 10: começa no cotovelo do rig e termina na mão espalmada
  const sh = Wd(NX, NY, NS, 540 - 70, 1560 + HIPY + bN - 186), el = [sh[0] + Math.sin(55 * Math.PI / 180) * 106 * NS, sh[1] + Math.cos(55 * Math.PI / 180) * 106 * NS];
  const pat = o.pat ? Math.max(0, Math.sin(l * 0.55)) * 14 : 0;
  const hd = [el[0] + 150, el[1] - 34 - pat + bM], SK = C.neymar.skin.base, SL = C.neymar.skin.line;
  const fa = (w, c) => `<path d="M${f2(el[0])},${f2(el[1])} Q${f2(el[0] + 80)},${f2(el[1] - 6 + bM * 0.5 - pat * 0.4)} ${f2(hd[0])},${f2(hd[1])}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const hand = `<g transform="translate(${f2(hd[0] + 8)} ${f2(hd[1] - 4)}) rotate(-8)"><path d="M-30,-22 C-10,-30 26,-28 40,-14 C48,-4 46,12 34,20 C14,28 -18,26 -32,16 Z" fill="${SK}" stroke="${SL}" stroke-width="4"/>` +
    [-14, -2, 10, 22].map((dy) => `<path d="M30,${dy} l16,${f2(dy * 0.15)}" stroke="${SL}" stroke-width="3" stroke-linecap="round"/>`).join("") + `</g>`;
  const arm = fa(58, SL) + fa(50, SK) + hand;
  return emptyBowl(l, 250, 900, { seed: 3, groups: 7 }) + grass(1150) + `<rect x="-200" width="1480" height="1920" fill="#000" fill-opacity="0.25"/>` + ney + mes + head + arm;
}
function shot0(l, t, cam = null, o = {}) { // gancho: o abraço; push-in contínuo
  if (cam != null) return `<g transform="translate(560 1500) scale(${f4(cam)}) translate(-560 -1500)">` + hug(l, t, o) + `</g>` + SHADE(800, 0.8);
  if (l < 48) return `<g transform="translate(560 1500) scale(${f4(1 + 0.07 * clamp(l / 48))}) translate(-560 -1500)">` + hug(l, t) + `</g>` + SHADE(800, 0.8);
  const k = l - 48, c = camBlock(k, 27, [{ s0: 1.7, s1: 1.76 }, { s0: 1.76, s1: 1.84, x0: 0, x1: 24, y0: 0, y1: 30 }], 420, 1330, 10); // close no rosto; aos 24 q ele começa a dar tapinhas nas costas do 10
  return c.open + hug(l, t, { tears: 0.8 + 0.2 * clamp(k / 40), pat: k >= 22 }) + c.close + SHADE(800, 0.8);
}
function shot1(l, t) { // Rio, julho de 2021: o estádio gigante quase vazio — três planos
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3), u = k / (L / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.06 }], 540, 900); // a tigela inteira
    return c.open + emptyBowl(l, 300, 1150, { seed: 9, groups: 6 }) + grass(1450) + c.close + SHADE(700, 0.7); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.2, s1: 1.26, x0: 40, x1: -40 }], 540, 1000); // close nos degraus: um grupinho de máscara
    return c.open + emptyBowl(l, 200, 1500, { seed: 21, groups: 3, jump: 0.5 }) + c.close + SHADE(700, 0.7); }
  const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.05, y0: 0, y1: -30 }], 540, 1300); // do gramado: arquibancada vazia ao fundo
  return c.open + emptyBowl(l, 380, 760, { seed: 33, groups: 4 }) + grass(1140) + c.close + SHADE(700, 0.7);
}
function shot2(l, t) { // túnel: dois 10, de costas, lado a lado
  const c = camBlock(l, 43, [{ s0: 1.0, s1: 1.04 }, { s0: 1.25, s1: 1.3, y0: 160, y1: 140 }, { s0: 1.9, s1: 2.0, x0: 0, x1: 0, y0: -60, y1: -80, cut: true }], 540, 1300), wk = walkTense(l * 0.18);
  let s = `<rect x="-200" width="1480" height="1920" fill="#0c0f16"/><path d="M-200,1920 L300,700 L780,700 L1280,1920 Z" fill="#1a1f2a"/><rect x="300" y="380" width="480" height="320" fill="#cfe6ff" fill-opacity="0.85"/>`;
  s += `<rect x="300" y="380" width="480" height="320" fill="url(#tunGlow)"/><radialGradient id="tunGlow"><stop offset="0" stop-color="#fff" stop-opacity="0.6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  s += who("back", { ...wk, armL: [8, 6], armR: [8, 6] }, C.neymar, 380 - l * 0.3, 2250 - l * 2, 1.15 - l * 0.0015) + who("back", { ...walkTense(l * 0.18 + Math.PI), armL: [8, 6], armR: [8, 6] }, C.messi, 700 - l * 0.3, 2250 - l * 2, 1.15 - l * 0.0015);
  return c.open + s + c.close + SHADE(800, 0.8);
}
// 22': lançamento longo, domínio e cobertura sobre o goleiro (3D, jogada única, câmera lenta contínua a partir do domínio)
function shot3(l, t) {
  const k = Math.min(118, l), c = camBlock(l, 60, [{ s0: 1.0, s1: 1.03 }, { s0: 1.06, s1: 1.1 }], 540, 900, 12);
  return c.open + plate(k) + c.close + SHADE(800, 0.7);
}
// 70 minutos sem gol: o relógio corre e ele se desespera — 4 cortes
function led(x, y, sc, sub) { return `<g><rect x="${x}" y="${y}" width="600" height="240" rx="10" fill="#07080a" stroke="#2a2d34" stroke-width="8"/>` +
  `<rect x="${x + 70}" y="${y + 50}" width="46" height="96" rx="8" fill="#f7d21e"/><rect x="${x + 484}" y="${y + 50}" width="46" height="96" rx="8" fill="#75aadb"/><rect x="${x + 484}" y="${y + 80}" width="46" height="30" fill="#f4f4f0"/>` +
  T(x + 300, y + 140, sc, 130, { anchor: "middle", w: 800, fill: "#f4f4f0", italic: false }) + T(x + 300, y + 214, sub, 56, { anchor: "middle", w: 700, fill: "#b8f135", italic: false, ls: 3 }) + `</g>`; }
function shot4(l, t) { // reação ao gol (36 q): ele de frente, mãos na cabeça → montagem: chute defendido (3D) → bola para fora (3D)
  if (l < 36) { const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.06 }], 540, 1300);
    return c.open + emptyBowl(l, 250, 900, { seed: 50, groups: 6 }) + grass(1150) + who("front", { bob: 3 * Math.sin(l * 0.5), armL: [150, 70], armR: [150, 70], handL: "open", handR: "open", face: { mouth: "o", brow: -0.8, look: [2, -1] } }, C.neymar, 540, 2500, 1.45) + c.close + SHADE(800, 0.8); }
  if (l < 60) { const k = l - 36; return plate(200 + Math.min(23, k)) + SHADE(800, 0.7); }
  const k = l - 60; return plate(240 + Math.min(23, k)) + SHADE(800, 0.7);
}
// apito final: ele de joelhos, mãos no rosto; atrás, os rivais correm para comemorar (pequenos e distantes); freeze no fim
function shot5(l, t) {
  const lf = freezeT(l, FREEZE[0] - S[5], 20), c = camBlock(lf, 48, [{ s0: 1.0, s1: 1.04 }, { s0: 1.1, s1: 1.14, y0: -30, y1: -40 }], 540, 1500, 12);
  let s = emptyBowl(lf, 300, 700, { seed: 61, groups: 6 }) + grass(1000);
  // rivais: correm de perfil (0–30), viram de frente desacelerando e enganchando os braços (30–41), pulam abraçados no mesmo ritmo
  const RV = [C.depaul, C.dimaria, C.otamendi, C.lodi ? C.depaul : C.depaul, C.dimaria, C.otamendi];
  for (let i = 0; i < 6; i++) { const left = i < 3, x0 = left ? -120 - i * 70 : 1200 + (i - 3) * 70, x1 = 380 + i * 64, u = clamp(lf / 34), x = x0 + (x1 - x0) * BZ.out(u), y = 1180 + (i % 2) * 26;
    if (lf < 30) s += who("side", runPose((2 * Math.PI * (lf + i * 3)) / 10, X0, { lean: 14 * (1 - 0.5 * clamp((lf - 20) / 10)) }), RV[i], x, y, 0.36, { mirror: !left });
    else { const v = BZ.io(clamp((lf - 30) / 11)), hop = lf < 41 ? 0 : Math.max(0, Math.sin((lf - 41) * 0.42)) * 22, out = 20 + 75 * v, bend = 10 - 50 * v;
      s += who("front", { bob: -hop + 6 * (1 - v), stance: 28 - 6 * v, armL: [out, bend], armR: [out, bend], handL: "open", handR: "open", face: { eyes: "happy", mouth: v > 0.5 ? "grin" : "o", brow: 1 } }, RV[i], x, y, 0.36); } }
  // ele de joelhos, de costas, as mãos no rosto (antebraços sobem por dentro, cotovelos abertos); soluço curto nos ombros
  const sob = Math.max(0, Math.sin(lf * 0.5)) * 4, hv = BZ.out(clamp(lf / 14));
  s += who("back", { ...kneelBack({ bob: sob }), armL: [32 + 8 * (1 - hv), 120 + 70 * hv], armR: [32 + 8 * (1 - hv), 120 + 70 * hv], handL: "open", handR: "open", headRot: 0 }, C.neymar, 540, 1760, 1.0);
  return c.open + s + c.close + SHADE(800, 0.8);
}
// revelação: o abraço do primeiro quadro, agora com os nomes nas costas
function shot6(l, t) {
  const c = camBlock(l, 43, [{ s0: 1.12, s1: 1.07, x0: 60, x1: 40, y0: 50, y1: 30 }, { s0: 1.07, s1: 1.06, x0: 40, x1: 0, y0: 30, y1: 0 }], 560, 1500); // termina no enquadramento do 1º quadro da pergunta
  return c.open + hug(l, t, { names: true, tears: 1 }) + c.close + SHADE(800, 0.8);
}
const TX = [["THEN HE|HUGGED HIM", 2], ["RIO · 2021 ·|7,800 FANS", 3], null, ["22' · 0–1", 1], null, ["FULL TIME", 0], ["NEYMAR|· MESSI", 1], ["COULD YOU|DO THIS?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 140, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t);
  else if (f < S[4]) { const l = f - S[3]; body = shot3(l, t) + txt(3, l - 2, { size: 160, style: "blur", times: [0, 112, 114] }); }
  else if (f < S[5]) { const l = f - S[4]; body = shot4(l, t) + (l < 36 ? textStatic(TX[3][0], TX[3][1], { size: 160, y: 480 }) : ""); }
  else if (f < S[6]) body = shot5(f - S[5], t) + BAND + txt(5, f - S[5] - 2, { size: 170, style: "letters" });
  else if (f < TL.qOn) body = shot6(f - S[6], (f - (TL.qOn - 1 - (N - 1 - TL.qOn))) / 24) + BAND + txt(6, f - S[6] - 2, { size: 160, style: "letters" });
  else { const back = N - 1 - f, k = 1 + 0.06 * BZ.drift(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k, { names: f < TL.loopAt, tears: 0.8 + 0.2 * clamp(back / (N - 1 - TL.qOn)) }) + txt(7, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 })}</g>`; }
  return svgFrame(body + vig());
}
