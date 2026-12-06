// Football Mythos — Ronaldo · "He asked for the 28. The manager said no." (roteiro 7, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, T, who, stadium,
  BZ, clamp, rng } from "./fm2.mjs";
import { X0, REST, runPose } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r7_ronaldo"), CN = castL1("r7_ronaldo");
export const TL = timeline("ronaldo28", { reveal: 6, pre: { 2: 4, 3: 10, 6: 6 }, gap: 8 });
const S = TL.starts, N = TL.N;
export const FREEZE = [S[6] - 20, S[6]];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(71, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const DAY = { cols: ["#1d8a4e", "#f4f4f0", "#14703d", "#f4f4f0", "#1d8a4e"], sky: ["#7fb6e6", "#cfe6f5"], night: false };
const REDS = { cols: ["#c8102e", "#f4f4f0", "#8f0c21", "#c8102e", "#1b1b1b"], sky: ["#05070f", "#16203a"] };

// 0 · placa de substituição com o 28, riscada em verde-limão
function board(l) {
  const glow = 0.85 + 0.15 * Math.sin(l * 0.4);
  return `<g transform="rotate(-4 540 980)"><rect x="250" y="700" width="580" height="420" rx="26" fill="#0c0d10" stroke="#2b2e35" stroke-width="12"/>` +
    `<rect x="505" y="1110" width="70" height="420" rx="14" fill="#1b1d22"/>` +
    T(540, 1030, "28", 300, { anchor: "middle", w: 800, fill: "#ff3b30", italic: false, op: glow }) +
    `<path d="M300,1060 L780,780" stroke="#b8f135" stroke-width="34" stroke-linecap="round"/></g>`;
}
function shot0(l, t, cam = null) {
  const c0 = camBlock(l, 40, [{ s0: 1.0, s1: 1.04 }, { s0: 1.1, s1: 1.16, y0: 0, y1: -20 }], 540, 1000, 6), arm = 6 * Math.sin(l * 0.12);
  const bg = stadium(l, { ...DAY, y0: 260, h: 900, jump: 0.3 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.35"/>`;
  const hand = `<g transform="translate(0 ${f2(arm)})"><path d="M470,1520 Q540,1470 610,1520 L640,1920 L440,1920 Z" fill="#2a2e36"/><ellipse cx="540" cy="1500" rx="80" ry="58" fill="#c98e68"/></g>`;
  const inner = bg + `<g transform="translate(0 ${f2(arm)})">` + board(l) + `</g>` + hand;
  if (cam != null) return `<g transform="translate(540 1000) scale(${f4(cam)}) translate(-540 -1000)">` + inner + `</g>` + SHADE(800, 0.8);
  return c0.open + inner + c0.close + SHADE(800, 0.8);
}
// 1 · Lisboa, agosto de 2003: estádio novo, verde e branco, dia de festa (3 blocos)
function shot1(l, t) {
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.07 }], 540, 900);
    return c.open + stadium(l, { ...DAY, y0: 420, h: 820, jump: 0.6 }) + confetti(l) + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.4, s1: 1.46, x0: 20, x1: -20 }], 540, 600);
    return c.open + `<rect width="1080" height="1920" fill="#cfe6f5"/>` + flags(l) + c.close + SHADE(700, 0.4); }
  const c = camBlock(k, L / 3, [{ s0: 1.1, s1: 1.16, y0: 40, y1: 20 }], 540, 1300);
  return c.open + stadium(l, { ...DAY, y0: 300, h: 900, jump: 0.8 }) + confetti(l + 40) + c.close + SHADE(700, 0.5);
}
function confetti(l, n = 50) {
  const r = rng(91), cs = ["#1d8a4e", "#f4f4f0", "#b8f135"]; let s = "";
  for (let i = 0; i < n; i++) { const x0 = r() * 1180 - 50, sp = 4 + r() * 5, y = (r() * 1920 + l * sp) % 2000 - 60, x = x0 + 22 * Math.sin(l * 0.1 + i), a = (l * 6 + i * 31) % 360;
    s += `<rect x="${f2(x)}" y="${f2(y)}" width="16" height="9" fill="${cs[i % 3]}" transform="rotate(${f2(a)} ${f2(x)} ${f2(y)})"/>`; }
  return s;
}
function flags(l) {
  let s = "";
  for (let i = 0; i < 5; i++) { const x = 60 + i * 230, w = (j) => 26 * Math.sin(l * 0.22 + i + j * 0.9);
    s += `<rect x="${x - 6}" y="300" width="12" height="1400" fill="#d9d9d9"/>`;
    for (let j = 0; j < 6; j++) s += `<path d="M${x},${360 + j * 70} Q${x + 110},${360 + j * 70 + w(j)} ${x + 220},${360 + j * 70 + w(j + 1)} L${x + 220},${430 + j * 70 + w(j + 1)} Q${x + 110},${430 + j * 70 + w(j)} ${x},${430 + j * 70} Z" fill="${j % 2 ? "#f4f4f0" : "#1d8a4e"}"/>`; }
  return s;
}
// 2 · o garoto de listras verdes e brancas dribla três de vermelho (3D)
function shot2(l, t) {
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.03 }, { s0: 1.05, s1: 1.09, y0: 0, y1: -20 }, { s0: 1.09, s1: 1.13, y0: -20, y1: -40 }], 540, 900, 10);
  return c.open + plate(l * 71 / Math.max(1, S[3] - S[2] - 1)) + c.close + SHADE(800, 0.65);
}
// 3 · uma semana depois: a caneta assina; ele gira e a camisa verde e branca vira vermelha
function shot3(l, t) {
  const L = S[4] - S[3], half = Math.round(L * 0.45);
  if (l < half) { const c = camBlock(l, half, [{ s0: 1.0, s1: 1.08 }], 540, 1000), u = clamp(l / (half - 4));
    let sig = "M360,1120"; for (let i = 1; i <= Math.round(40 * u); i++) { const x = 360 + i * 9, y = 1120 + 30 * Math.sin(i * 0.9) - (i % 7 === 0 ? 40 : 0); sig += ` L${x},${f2(y)}`; }
    const px = 360 + Math.round(40 * u) * 9, py = 1120 + 30 * Math.sin(Math.round(40 * u) * 0.9);
    return c.open + `<rect width="1080" height="1920" fill="#3a2a1e"/><rect x="140" y="560" width="800" height="1000" fill="#f6f3ea" transform="rotate(-3 540 1060)"/>` +
      Array.from({ length: 9 }, (_, i) => `<rect x="220" y="${640 + i * 50}" width="${520 - (i % 3) * 80}" height="12" rx="6" fill="#c9c4b6" transform="rotate(-3 540 1060)"/>`).join("") +
      `<path d="M320,1160 L800,1135" stroke="#8a8577" stroke-width="4"/><path d="${sig}" stroke="#1b2a6b" stroke-width="7" fill="none" stroke-linejoin="round"/>` +
      `<g transform="translate(${f2(px)} ${f2(py)}) rotate(-35)"><rect x="-10" y="-260" width="22" height="260" rx="8" fill="#1b1d22"/><path d="M-10,0 L12,0 L1,26 Z" fill="#c9b37a"/></g>` + c.close + SHADE(700, 0.5); }
  const k = l - half, c = camBlock(k, L - half, [{ s0: 1.0, s1: 1.06 }], 540, 1300), spin = 0.6 * clamp(k / 14);   // para de lado: o número só aparece na revelação
  const view = spin < 0.33 ? "front" : spin < 0.66 ? "side" : "back", red = spin >= 0.5;
  const pose = { ...REST, bob: 2 * Math.sin(k * 0.3), armL: [14, 10], armR: [14, 10], handL: "relax", handR: "relax", face: { eyes: "open", mouth: "smile", brow: 0.3 } };
  return c.open + `<rect width="1080" height="1920" fill="#1a1d24"/><ellipse cx="540" cy="1500" rx="520" ry="120" fill="#262a33"/>` +
    who(view, pose, red ? C.ronaldo7 : C.ronaldo28, 540, 2050, 1.05, view === "side" ? { mirror: spin > 0.5 } : {}) + c.close + SHADE(700, 0.5);
}
// 4 · vestiário: uma silhueta sem rosto entrega a camisa; ele olha as costas dela
function shot4(l, t) {
  const c = camBlock(l, 30, [{ s0: 1.0, s1: 1.05 }, { s0: 1.14, s1: 1.2, x0: -40, x1: -60, y0: 60, y1: 50 }, { s0: 1.24, s1: 1.36, x0: -70, x1: -110, y0: 40, y1: 10 }], 540, 1100, 8), u = BZ.out(clamp(l / 16));
  let s = `<rect width="1080" height="1920" fill="#14171d"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${-20 + i * 190}" y="300" width="176" height="900" rx="6" fill="#232831" stroke="#0e1014" stroke-width="6"/>`).join("") + `<rect y="1200" width="1080" height="720" fill="#2a2522"/>`;
  // silhueta (sem rosto) à esquerda
  s += `<g fill="#07080a"><ellipse cx="${f2(60 + 30 * u)}" cy="760" rx="95" ry="115"/><path d="M${f2(-140 + 30 * u)},2000 L${f2(-120 + 30 * u)},940 Q${f2(60 + 30 * u)},860 ${f2(240 + 30 * u)},940 L${f2(260 + 30 * u)},2000 Z"/><path d="M${f2(200 + 30 * u)},1000 L${f2(330 + 120 * u)},1180 L${f2(380 + 120 * u)},1140 L${f2(260 + 30 * u)},960 Z"/></g>`;
  s += who("front", { bob: 1.5 * Math.sin(t * 4), armL: [26, 70], armR: [26, 70], handL: "open", handR: "open", headRot: 8, face: { eyes: "open", mouth: "press", brow: 0.2, look: [0, 1] } }, C.ronaldo28, 640, 2150, 1.15);
  // a camisa vermelha nas mãos, de frente para nós (o número fica do lado dele)
  const sy = 1600 - 30 * u;
  s += `<path d="M${520},${sy} L${430},${sy + 70} L${470},${sy + 150} L${505},${sy + 125} L${505},${sy + 380} L${775},${sy + 380} L${775},${sy + 125} L${810},${sy + 150} L${850},${sy + 70} L${760},${sy} Q${640},${sy + 50} ${520},${sy} Z" fill="#c8102e" stroke="#7d0a1c" stroke-width="6"/><path d="M590,${sy + 8} Q640,${sy + 50} 690,${sy + 8}" stroke="#f4f4f0" stroke-width="10" fill="none"/>`;
  return c.open + s + c.close + SHADE(700, 0.5);
}
// 5 · Best, Cantona, Beckham: três silhuetas-fantasma de costas, atrás dele; congela no fim
function shot5(l, t) {
  const L = S[6] - S[5], lf = Math.min(l, L - 20), c = camBlock(lf, 26, [{ s0: 1.0, s1: 1.04 }, { s0: 1.06, s1: 1.11, y0: 0, y1: -30 }, { s0: 1.13, s1: 1.22, y0: -40, y1: -90 }], 540, 1200, 8);
  let s = `<rect width="1080" height="1920" fill="#0b0d12"/><radialGradient id="fog"><stop offset="0" stop-color="#3a4256" stop-opacity="0.8"/><stop offset="1" stop-color="#0b0d12" stop-opacity="0"/></radialGradient><ellipse cx="540" cy="900" rx="700" ry="700" fill="url(#fog)"/><filter id="gh"><feGaussianBlur stdDeviation="3"/><feColorMatrix type="saturate" values="0.25"/></filter>`;
  const G = [[C.best, 230, 0], [C.cantona, 540, 1], [C.beckham, 850, 2]];
  const NW = TL.words ? null : null;
  G.forEach(([m, x, i]) => { const on = clamp((lf - 6 - i * 16) / 10);
    s += `<g opacity="${f2(0.42 * on)}" filter="url(#gh)">` + who("back", { bob: 2 * Math.sin(t * 2 + i), armL: [8, 6], armR: [8, 6], handL: "relax", handR: "relax", headRot: 0 }, CN[["best", "cantona", "beckham"][i]], x, 1650, 0.82) + `</g>`; });
  s += who("back", { bob: 1.5 * Math.sin(t * 3), armL: [10, 8], armR: [10, 8], handL: "relax", handR: "relax", headRot: 0 }, C.ronaldo28, 540, 2350, 1.0);
  return c.open + s + c.close + SHADE(800, 0.7);
}
// 6 · revelação: ele de costas, o 7 vermelho, entrando num estádio lotado
function shot6(l, t) {
  const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.05 }, { s0: 1.12, s1: 1.18, y0: -60, y1: -90 }, { s0: 1.18, s1: 1.3, y0: -90, y1: -160 }], 540, 1300, 8), ph = (2 * Math.PI * l) / 16;
  const pose = { bob: 4 * Math.abs(Math.sin(ph)), armL: [10 + 8 * Math.sin(ph), 10], armR: [10 - 8 * Math.sin(ph), 10], handL: "relax", handR: "relax", headRot: 0 };
  return c.open + stadium(l, { ...REDS, y0: 300, h: 1000, jump: 1.2 }) + who("back", pose, CN.ronaldo7, 540, 2300 - 100 * clamp(l / 120), 2.2 - 0.3 * clamp(l / 120)) + c.close + SHADE(800, 0.7);
}
const TX = [["28? NO.", 1], ["LISBON · 2003", 1], ["18 YEARS OLD", 2], ["ONE WEEK LATER", 2], null, ["BEST · CANTONA ·|BECKHAM", 0], ["CR7", 0], ["GREATEST|NUMBER EVER?", 1]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 173, y: 480 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 150, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + txt(2, f - S[2] - 4, { size: 150, style: "blur", y: 620 });
  else if (f < S[4]) body = shot3(f - S[3], t) + BAND + txt(3, f - S[3] - 2, { size: 140, style: "letters" });
  else if (f < S[5]) body = shot4(f - S[4], t);
  else if (f < S[6]) body = shot5(f - S[5], t) + BAND + txt(5, Math.min(f - S[5] - 4, FREEZE[0] - S[5]), { size: 130, style: "blur", times: [0, 22, 22, 44], stagger: 1 });
  else if (f < TL.qOn) body = shot6(f - S[6], t) + BAND + txt(6, f - S[6] - 30, { size: 173, style: "letters", y: 480 });
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(7, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 173, y: 480 })}</g>`; }
  return svgFrame(body + vig());
}
