// Football Mythos — Maracanazo · "Nearly 200,000 people. One goal. A whole country went silent." (Parte 2, roteiro 1)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium,
  BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fan, fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";
const C = castL1Plain("p1_maracanazo");
export const TL = timeline("maracanazo", { reveal: 6, pre: { 3: 4, 7: 8 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[3];
export const FREEZE = [S[6], S[6] + 20];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(226, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const DAY = { cols: ["#f4f4f0", "#e9e2d0", "#c9c2b0", "#2a2a2a", "#f4f4f0", "#8a7f6a"], sky: ["#6fa8dc", "#dcecf8"], night: false, standCol: "#8e8a80", grass: "#3f8f3a" };
const FAN50 = { shirts: ["#f4f4f0", "#e9e2d0", "#2a2a2a", "#c9c2b0"], scarves: null, hats: 0.55 };
const SUN = (l) => `<radialGradient id="sunG"><stop offset="0" stop-color="#fffbe0" stop-opacity="0.9"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient><circle cx="${f2(900 + 4 * Math.sin(l * 0.05))}" cy="200" r="260" fill="url(#sunG)"/>`;

// 0 · o Maracanã lotado, lenços brancos; em "silent" todo mundo congela (a câmera segue andando)
const FZ0 = 58;
function shot0(l, t, cam = null) {
  const c = camBlock(l, 38, [{ s0: 1.0, s1: 1.04 }, { s0: 1.07, s1: 1.11, y0: 0, y1: -20 }, { s0: 1.14, s1: 1.19, x0: 20, x1: -10, y0: -30, y1: -50 }, { s0: 1.22, s1: 1.27, y0: -60, y1: -90 }], 540, 1100, 8);
  const lf = Math.min(l, FZ0), fz = clamp((l - FZ0) / 10);
  const inner = stadium(lf, { ...DAY, y0: 330, h: 760, jump: 0.5 }) + SUN(l) + fans(lf, "wave", { ...FAN50, rows: [{ y: 1180, s: 0.7, n: 7 }, { y: 1480, s: 1.0, n: 5 }, { y: 1860, s: 1.35, n: 4 }] });
  const body = sat(1 - 0.75 * BZ.io(fz), inner);
  if (cam != null) return `<g transform="translate(540 1100) scale(${f4(cam)}) translate(-540 -1100)">` + body + `</g>` + SHADE(800, 0.75);
  return c.open + body + c.close + SHADE(800, 0.75);
}
// 1 · Rio, 1950: a rua em festa, o jornal já com os campeões, gente de chapéu dançando (3 blocos)
function street(l) {
  const cols = ["#e8c9a0", "#a9c8d8", "#e6a9a0", "#c8d8a8", "#f0dca0", "#b8a8d0"];
  let s = `<rect width="1080" height="1920" fill="#bfe0f5"/>`;
  for (let i = 0; i < 5; i++) { const x = -60 + i * 250, h = 900 + (i % 2) * 120;
    s += `<rect x="${x}" y="${1500 - h}" width="240" height="${h}" fill="${cols[i]}" stroke="#6b5a4a" stroke-width="6"/>`;
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) s += `<rect x="${x + 40 + k * 100}" y="${1540 - h + r * 200}" width="60" height="110" rx="26" fill="#3d4f63"/><rect x="${x + 34 + k * 100}" y="${1650 - h + r * 200}" width="72" height="14" fill="#6b5a4a"/>`; }
  for (let j = 0; j < 3; j++) { const y0 = 640 + j * 210; let p = `M-20,${y0}`; for (let i = 0; i <= 12; i++) p += ` L${i * 95},${f2(y0 + 26 * Math.sin(i * 0.9 + l * 0.08))}`; s += `<path d="${p}" stroke="#4a4038" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 12; i++) { const x = i * 95 + 10, y = y0 + 26 * Math.sin(i * 0.9 + l * 0.08), sw = 6 * Math.sin(l * 0.3 + i + j);
      s += `<path d="M${f2(x)},${f2(y)} L${f2(x + 60)},${f2(y)} L${f2(x + 30 + sw)},${f2(y + 70)} Z" fill="${["#f7d117", "#009b3a", "#f4f4f0", "#1f3f8a"][(i + j) % 4]}"/>`; } }
  return s + `<rect y="1500" width="1080" height="420" fill="#9c958a"/>`;
}
function paper(l) {
  let s = `<rect width="1080" height="1920" fill="#3a2f24"/><g transform="translate(0 380) rotate(-5 540 960)"><rect x="110" y="380" width="860" height="1200" fill="#ece5d2"/>`;
  s += `<rect x="150" y="430" width="780" height="10" fill="#2a2a2a"/><text x="540" y="640" text-anchor="middle" font-family="Anton" font-size="150" fill="#1a1a1a">CAMPEÕES</text><text x="540" y="790" text-anchor="middle" font-family="Anton" font-size="150" fill="#1a1a1a">DO MUNDO!</text>`;
  s += `<rect x="160" y="840" width="760" height="420" fill="#c9c2b0" stroke="#2a2a2a" stroke-width="4"/>`;
  for (let i = 0; i < 6; i++) s += `<g transform="translate(${220 + i * 128} 1250) scale(0.36)"><path d="M-60,0 L-54,-200 Q0,-230 54,-200 L60,0 Z" fill="#f4f4f0" stroke="#2a2a2a" stroke-width="8"/><path d="M-30,-216 Q0,-190 30,-216" stroke="#1f3f8a" stroke-width="14" fill="none"/><circle cx="0" cy="-262" r="48" fill="#8a7f6a" stroke="#2a2a2a" stroke-width="8"/></g>`;
  for (let i = 0; i < 9; i++) s += `<rect x="160" y="${1300 + i * 30}" width="${i % 3 === 2 ? 480 : 760}" height="12" fill="#8a8170"/>`;
  return s + `</g>`;
}
function shot1(l, t) {
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.06 }], 540, 900);
    return c.open + street(l) + fans(l, "dance", { ...FAN50, rows: [{ y: 1640, s: 0.8, n: 6 }, { y: 1900, s: 1.1, n: 4 }] }) + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.05, s1: 1.13, x0: 0, x1: -20 }], 540, 900); return c.open + paper(l) + c.close + SHADE(700, 0.4); }
  const c = camBlock(k, L / 3, [{ s0: 1.1, s1: 1.16, y0: 20, y1: 0 }], 540, 1300);
  return c.open + street(l) + confetti(l, ["#f7d117", "#009b3a", "#f4f4f0"], 11, 70) + fans(l, "cheer", { ...FAN50, rows: [{ y: 1500, s: 0.9, n: 5 }, { y: 1880, s: 1.3, n: 4 }], seed: 500 }) + c.close + SHADE(700, 0.5);
}
// 2 · os donos da casa entram de branco e gola azul
function shot2(l, t) {
  const c = camBlock(l, 42, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -20, y1: -50 }], 540, 1200, 8);
  let s = stadium(l, { ...DAY, y0: 300, h: 900, jump: 0.8 }) + SUN(l) + `<rect y="1250" width="1080" height="670" fill="#3f8f3a"/>`;
  const P = [[C.zizinho, 270, 0.92, 0], [C.ademir, 810, 0.92, 1], [C.friaca, 540, 1.1, 2]];
  for (const [m, x, sc, i] of P) { const ph = l * 0.42 + i * 1.7, step = Math.abs(Math.sin(ph));
    s += who("front", { bob: 6 * step, armL: [10 + 10 * Math.sin(ph), 12], armR: [10 - 10 * Math.sin(ph), 12], handL: "relax", handR: "relax", headRot: 2 * Math.sin(ph), face: { eyes: "open", mouth: "smile", brow: 0.3 } }, m, x, 2050 + (i === 2 ? 130 : 0) - 40 * BZ.io(clamp(l / 84)), sc); }
  return c.open + s + c.close + SHADE(800, 0.6);
}
// 3 · 47': o gol da casa (3D) e a arquibancada pula
function shot3(l, t) {
  if (l < 52) { const c = camBlock(l, 52, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + plate(l) + c.close + flashRect(l >= 36 && l < 44 ? 0.22 * (1 - (l - 36) / 8) : 0) + SHADE(800, 0.65); }
  const k = l - 52, c = camBlock(k, 40, [{ s0: 1.2, s1: 1.3, y0: 40, y1: 10 }], 540, 1300);
  return c.open + stadium(l, { ...DAY, y0: 200, h: 700, jump: 1.4 }) + confetti(l, ["#f4f4f0", "#fbfbf6"], 21, 60) + fans(l, "cheer", { ...FAN50, rows: ROWS_NEAR }) + c.close + SHADE(800, 0.7);
}
// 4 · 66': tensão, o empate (3D), a arquibancada senta
function shot4(l, t) {
  if (l < 30) { const c = camBlock(l, 30, [{ s0: 1.15, s1: 1.22 }], 540, 1300);
    return c.open + stadium(l, { ...DAY, y0: 200, h: 700, jump: 0.2 }) + fans(l, "still", { ...FAN50, rows: ROWS_NEAR, seed: 600 }) + c.close + SHADE(800, 0.7); }
  if (l < 66) { const c = camBlock(l - 30, 36, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + plate(52 + (l - 30)) + c.close + SHADE(800, 0.65); }
  const k = l - 66, c = camBlock(k, 24, [{ s0: 1.2, s1: 1.26 }, { s0: 1.3, s1: 1.36, y0: -20, y1: -40 }], 540, 1300, 6);
  return c.open + stadium(l, { ...DAY, y0: 200, h: 700, jump: 0 }) + fans(l, "ooh", { ...FAN50, rows: ROWS_NEAR, seed: 600, rise: (q) => 1 - BZ.io(clamp((q - 72) / 20)) }) + c.close + SHADE(800, 0.7);
}
// 5 · 79': o ponta corre pela direita; o goleiro espera o cruzamento; câmera lenta e silêncio até a bola cruzar a linha
function shot5(l, t) {
  if (l < 80) { const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.04 }, { s0: 1.08, s1: 1.13, y0: 0, y1: -20 }], 540, 900, 8); return c.open + plate(88 + l) + c.close + SHADE(800, 0.65); }
  const k = l - 80, c = camBlock(k, 29, [{ s0: 1.0, s1: 1.04 }, { s0: 1.1, s1: 1.18, y0: -10, y1: -30 }], 540, 860, 6);
  return c.open + plate(168 + k) + c.close + SHADE(800, 0.65);
}
// 6 · o estádio congelado: mãos na cabeça, um homem de chapéu chorando; no centro, pequenos, os de celeste se abraçam
function huddle(l) { let s = ""; const r = rng(9);
  for (let i = 0; i < 5; i++) { const x = 470 + i * 34 + 6 * Math.sin(l * 0.3 + i), y = 1290 + (i % 2) * 6;
    s += `<g transform="translate(${f2(x)} ${f2(y)}) scale(0.16)"><path d="M-60,0 L-54,-200 Q0,-230 54,-200 L60,0 Z" fill="#7fb8e6" stroke="#0f2a44" stroke-width="10"/><rect x="-56" y="0" width="112" height="70" fill="#161616"/><path d="M-50,-190 L${-120 + 20 * Math.sin(l * 0.4 + i)},-150" stroke="#e9b893" stroke-width="30" stroke-linecap="round"/><path d="M50,-190 L${120 - 20 * Math.sin(l * 0.4 + i)},-150" stroke="#e9b893" stroke-width="30" stroke-linecap="round"/><circle cx="0" cy="-250" r="48" fill="#e9b893"/><path d="M-48,-262 Q0,-310 48,-262 Z" fill="#2a1e18"/></g>`; }
  return s; }
function shot6(l, t) {
  if (l < 20) { const c = camBlock(l, 20, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + sat(1 - 0.8 * BZ.out(clamp(l / 8)), plate(226)) + c.close + SHADE(800, 0.65); }
  const k = l - 20, c = camBlock(k, 28, [{ s0: 1.0, s1: 1.04 }, { s0: 1.1, s1: 1.15, x0: 30, x1: 0 }, { s0: 1.2, s1: 1.27, y0: -20, y1: -50 }], 540, 1200, 12);
  let s = stadium(0, { ...DAY, y0: 260, h: 760, jump: 0 }) + `<rect y="1020" width="1080" height="900" fill="#3f8f3a"/>` + `<g transform="translate(-540 -1380) scale(2)">` + huddle(l) + `</g>`;
  s += fans(0, "ooh", { ...FAN50, still: true, rows: [{ y: 1640, s: 0.75, n: 7 }, { y: 1900, s: 1.0, n: 5 }], seed: 700 });
  s += fan(250, 2050, 1.55, "cry", 0, 17, { ...FAN50, hats: 1, still: true });
  return c.open + sat(0.45, s) + c.close + SHADE(800, 0.7);
}
// 7 · a camisa branca aposentada; quatro anos depois, de amarelo, de costas para a câmera
function shirtHanger(l) {
  let s = `<rect width="1080" height="1920" fill="#0f1114"/><radialGradient id="cone" cx="0.5" cy="0.2" r="0.7"><stop offset="0" stop-color="#fff6dc" stop-opacity="0.35"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#cone)"/>`;
  s += `<rect x="0" y="1500" width="1080" height="420" fill="#1b1e24"/><path d="M540,560 L540,640" stroke="#9aa0a6" stroke-width="8"/><path d="M400,700 Q540,620 680,700" stroke="#9aa0a6" stroke-width="10" fill="none"/>`;
  const sy = 680;
  s += `<g transform="rotate(${f2(3 * Math.sin(l * 0.14))} 540 640)">`;
  s += `<path d="M450,${sy} L300,${sy + 110} L360,${sy + 250} L410,${sy + 210} L410,${sy + 620} L670,${sy + 620} L670,${sy + 210} L720,${sy + 250} L780,${sy + 110} L630,${sy} Q540,${sy + 60} 450,${sy} Z" fill="#ecebe4" stroke="#7a7f86" stroke-width="7"/>`;
  s += `<path d="M480,${sy + 6} Q540,${sy + 64} 600,${sy + 6}" stroke="#1f3f8a" stroke-width="16" fill="none"/></g>`;
  const r = rng(5); for (let i = 0; i < 40; i++) { const x = r() * 1080 + 20 * Math.sin(l * 0.05 + i), y = (r() * 1600 + l * (3 + 3 * r())) % 1600 + 200; s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(1.5 + r() * 2.5)}" fill="#fff6dc" fill-opacity="0.35"/>`; }
  return s;
}
function shot7(l, t) {
  if (l < 50) { const c = camBlock(l, 25, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: 0, y1: -30 }], 540, 1100, 8);
    let s = stadium(0, { ...DAY, y0: 260, h: 900, jump: 0 }) + `<rect y="1160" width="1080" height="760" fill="#3f8f3a"/>`;
    [[C.zizinho, 360, 1.15, 0], [C.ademir, 740, 1.05, 1]].forEach(([m, x, sc, i]) => { const ph = l * 0.3 + i * 2, step = Math.abs(Math.sin(ph));
      s += who("front", { bob: 3 * step, armL: [8 + 4 * Math.sin(ph), 8], armR: [8 - 4 * Math.sin(ph), 8], handL: "relax", handR: "relax", headRot: 14 + 2 * Math.sin(ph * 0.5), face: { eyes: "open", mouth: "sad", brow: 0.9, look: [0, 4] } }, m, x + (i ? 20 : -20) * l / 50, 2150 + 60 * clamp(l / 50), sc); });
    return c.open + sat(0.25, s) + c.close + darken(0.15 * clamp((l - 34) / 16)) + SHADE(700, 0.5); }
  const k = l - 50, c = camBlock(k, 40, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -30, y1: -60 }], 540, 1200, 8);
  let s = stadium(l, { ...DAY, y0: 260, h: 900, jump: 0.8 }) + SUN(l) + `<rect y="1160" width="1080" height="760" fill="#3f8f3a"/>`;
  const P = [[C.y1, 300, 1.05, 0], [C.y3, 780, 1.05, 1], [C.y2, 540, 1.3, 2]];
  for (const [m, x, sc, i] of P) { const ph = (2 * Math.PI * (k + i * 5)) / 18;
    s += who("back", { bob: 4 * Math.abs(Math.sin(ph)), armL: [10 + 8 * Math.sin(ph), 10], armR: [10 - 8 * Math.sin(ph), 10], handL: "relax", handR: "relax", headRot: 0 }, m, x, 2150 + (i === 2 ? 150 : 0) - 120 * clamp(k / 80), sc - 0.15 * clamp(k / 80)); }
  return c.open + s + c.close + SHADE(800, 0.65);
}
const TX = [["NEARLY 200,000|PEOPLE|ONE GOAL", 3], ["1950 ·|RIO DE JANEIRO", 0], ["A DRAW|IS ENOUGH", 3], ["47' · 1–0", 2], ["66' · 1–1", 2], ["79'", 0], ["URUGUAY 2–1|BRAZIL", 1], ["1950 → 1954", 2], ["WHICH DEFEAT|HAUNTS YOUR|COUNTRY?", 1]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 128, y: 410 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 140, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + BAND + txt(2, f - S[2] - 2, { size: 160, style: "blur" });
  else if (f < S[4]) body = shot3(f - S[3], t) + txt(3, f - S[3] - 2, { size: 150, style: "blur", times: [0, 34, 34] });
  else if (f < S[5]) body = shot4(f - S[4], t) + txt(4, f - S[4] - 2, { size: 150, style: "blur", times: [0, 50, 50] });
  else if (f < S[6]) body = shot5(f - S[5], t) + txt(5, f - S[5] - 2, { size: 173, style: "letters", out: 74 });
  else if (f < S[7]) body = shot6(f - S[6], t) + BAND + txt(6, f - S[6] - 22, { size: 150, style: "letters" });
  else if (f < TL.qOn) body = shot7(f - S[7], t) + BAND + txt(7, f - S[7] - 56, { size: 160, style: "blur", stagger: 4 });
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(8, f - TL.qOn, { size: 140, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 128, y: 410 })}</g>`; }
  return svgFrame(body + vig());
}
