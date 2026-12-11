// Football Mythos · #76 "Paulo Futre Refused to Play. The Reason? His Shirt." — LEVE / história engraçada real (~29 s, loop)
// 1996: Futre, astro português, chega ao time inglês de grená e azul-celeste; no primeiro jogo, fora de casa contra o Arsenal, o roupeiro entrega a 16;
// ele joga a camisa no chão (na cabeça dele, craque usa a 10); o técnico dá o ultimato (veste ou vai embora) e ele vai embora.
// Dias depois fica com a 10: o companheiro que usava troca por férias na casa de veraneio do Futre.
// v1 (10/12, animador-lote3) nos critérios v2.1. Sem escudos nem patrocinador; só Futre é parecido; sem nomes do técnico/companheiro na tela.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["He refused to play. Because of a number.", "1996. Paulo Futre, a Portuguese star, joins West Ham.", "First game, away at Arsenal. The kit man hands him the 16.",
  "Futre throws it on the floor. In his mind, stars wear the 10.", "The manager says: wear it or leave. He leaves.",
  "Days later he gets the 10. The teammate wearing it swaps it for holidays at Futre's villa.", "Diva move, or fair demand?"];
export const PLAN = [[0.08, 2.88], [3.22, 8.4], [8.74, 12.4], [12.74, 16.36], [16.7, 19.71], [20.55, 25.61], [26.1, 28.22]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).futre, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).futre; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// tempos dentro das falas (trechos medidos no wav montado)
const T_STAR = 5.0, T_16 = 11.6, T_THROW = 13.4, T_MIND = 14.4, T_WEAR = 17.64, T_LEAVE = 18.34, T_GO = 19.16, T_HUSH = 19.75, T_10 = 20.56, T_SWAP = 22.28;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_10), silence: [q(T_HUSH), q(20.5)] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p76_futre");

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7600 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 3, 10, 7, 4, 4, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 80, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- a camisa solta (lisa, de costas): corpo grená, mangas azul-celeste, número branco ----------
function flatShirt(x, y, s, rot, num, o = {}) { const crump = o.crump ?? 0, sq = o.sq ?? 1;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s * (2 - sq))} ${f2(s * sq)})">` +
    `<path d="M-150,-170 L-60,-200 Q0,-170 60,-200 L150,-170 L230,-60 L150,0 L130,-40 L130,${f2(200 - 30 * crump)} Q0,${f2(220 + 20 * crump)} -130,${f2(200 - 30 * crump)} L-130,-40 L-150,0 L-230,-60 Z" fill="#7a1f3d" stroke="#1e0008" stroke-width="10" stroke-linejoin="round"/>` +
    `<path d="M-150,-170 L-230,-60 L-150,0 L-130,-40 L-130,-120 Z M150,-170 L230,-60 L150,0 L130,-40 L130,-120 Z" fill="#8fc6ea" stroke="#1e0008" stroke-width="10" stroke-linejoin="round"/>` +
    `<path d="M-60,-200 Q0,-170 60,-200" stroke="#8fc6ea" stroke-width="14" fill="none"/>` +
    (crump ? `<path d="M-90,40 q40,30 80,0 M10,110 q40,-30 80,0" stroke="#3a0716" stroke-width="6" fill="none" stroke-opacity="${f2(0.6 * crump)}"/>` : "") +
    `<text y="110" font-family="Barlow Condensed" font-weight="800" font-size="230" text-anchor="middle" fill="#f4f4f0" stroke="#3a0716" stroke-width="5">${num}</text></g>`; }

// ---------- vestiário (3 camadas): parede de azulejos e armários com cabides · banco de madeira · piso ----------
function locker(l, o = {}) { const px = o.px ?? 0; let s = `<rect width="1080" height="1920" fill="#2f5a78"/>`;   // azulejos azul-celeste escuro, armários grená (cores do clube)
  for (let r = 0; r < 18; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 124 - 20 + (r % 2) * 62 + px * 0.3}" y="${180 + r * 56}" width="120" height="52" fill="#4f86ad" fill-opacity="${f2(0.35 + 0.3 * ((r * 7 + c * 3) % 5) / 5)}"/>`;
  for (let i = -1; i < 6; i++) { const x = i * 210 + 40 + px * 0.6; s += `<rect x="${x}" y="520" width="190" height="700" fill="#6a1a36" stroke="#2a0614" stroke-width="8"/><rect x="${x + 14}" y="540" width="162" height="12" fill="#c46a8a" fill-opacity="0.4"/><rect x="${x + 70}" y="560" width="50" height="10" rx="5" fill="#d9c8a0"/>`;
    if (o.shirts !== false && i % 2 === 0) s += `<g opacity="0.9" transform="rotate(${f2(3 * Math.sin(l * 0.12 + i))} ${x + 95} 580)">${flatShirt(x + 95, 760, 0.42, 0, " ")}</g>`; }
  s += `<rect y="1220" width="1080" height="700" fill="#33404e"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 160 - 120 + px},1220 L${i * 160 - 20 + px * 1.4},1920" stroke="#465668" stroke-width="5"/>`).join("") + `<path d="M0,1500 L1080,1500" stroke="#465668" stroke-width="5"/>`;
  s += `<rect x="-40" y="1150" width="1160" height="40" fill="#b07a3e" stroke="#4a2a10" stroke-width="6"/><rect x="60" y="1190" width="24" height="90" fill="#4a2a10"/><rect x="1000" y="1190" width="24" height="90" fill="#4a2a10"/>`;
  const fl = 0.24 + 0.06 * Math.sin(l * 0.9) * Math.sin(l * 0.23);   // luz do teto oscilando de leve
  s += `<radialGradient id="lkL" cx="0.5" cy="0.2" r="0.7"><stop offset="0" stop-color="#ffe2a8" stop-opacity="${f2(fl)}"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#lkL)"/>`;
  return s; }
function door(x, open = 0) { return `<rect x="${x}" y="540" width="260" height="700" fill="#14171e"/><rect x="${x}" y="540" width="260" height="700" fill="#fff2c8" fill-opacity="${f2(0.55 * open)}"/>` +
  `<path d="M${x},540 L${f2(x + 260 - 200 * open)},${f2(540 + 40 * open)} L${f2(x + 260 - 200 * open)},${f2(1240 - 40 * open)} L${x},1240 Z" fill="#5a4630" stroke="#2a1e10" stroke-width="8"/><rect x="${f2(x + 230 - 180 * open)}" y="880" width="14" height="40" fill="#c9b48a"/>`; }

// ---------- 0 · gancho = capa: a 16 jogada no chão do vestiário, Futre de braços cruzados ao fundo ----------
function shHook(l, len, s0 = 1.0, s1 = 1.06, x0 = 0, x1 = -18) { const c = camBlock(l, len, [{ s0, s1, x0, x1 }], 540, 1500);
  let s = locker(l, { px: x1 === 0 ? -0.8 * (len - l) : -0.8 * l });   // no loop o parallax volta a zero no último quadro
  s += whoV("front", { armL: [12, -95], armR: [12, -95], headRot: -4 + 2 * Math.sin(l * 0.05), face: { mouth: "press", brow: -0.8, look: [0, 6] } }, C.futre, 560, 2000, 1.05);
  s += `<ellipse cx="600" cy="1860" rx="330" ry="60" fill="#000" fill-opacity="0.35"/>` + flatShirt(600, 1800, 0.95, -12 + 1.2 * Math.sin(l * 0.06), "16", { crump: 1, sq: 0.62 });
  return c.open + s + dust(l, 1920, 14) + c.close + SHADE(760, 0.55); }

// ---------- 1 · 1996: ele chega, acenando, o estádio grená e azul; selo "PORTUGUESE STAR" ----------
const COLS = ["#7a1f3d", "#8fc6ea", "#f4f4f0", "#16181a", "#7a1f3d", "#c9c2b0"];
function shArrive(l, len, kS) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1250), up = BZ.out(clamp(l / 10));
  let s = stadium(l, { cols: COLS, sky: ["#3f6fa8", "#a9c8e0"], night: false, standCol: "#5a5a62", y0: 300, h: 640, jump: 0.8 }) + `<rect y="1010" width="1080" height="910" fill="#2a6a2e"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150 - 140},1010 L${i * 150 - 60},1010 L${i * 150 + 40},1920 L${i * 150 - 40},1920 Z" fill="#358038" fill-opacity="0.5"/>`).join("");
  const wave = Math.sin(l * 0.4);
  s += whoV("front", { armL: [10, 8], armR: [150 * up + 10 * wave, 20 + 10 * wave], handR: "open", headRot: 3 * Math.sin(l * 0.06), face: { mouth: "grin", brow: 0.6 } }, C.futre, 540, 2100, 1.15);
  if (l >= kS) { const u = BZ.out(clamp((l - kS) / 10)), x = 820, y = 860;
    s += `<g transform="translate(${x} ${y}) scale(${f2(u)}) rotate(${f2(-8 + 3 * Math.sin(l * 0.1))})"><rect x="-190" y="-90" width="380" height="180" rx="20" fill="#0b0d14" fill-opacity="0.85" stroke="#f2c400" stroke-width="8"/>` +
      `<rect x="-170" y="-70" width="60" height="140" fill="#046a38"/><rect x="-110" y="-70" width="40" height="140" fill="#da291c"/><text x="40" y="-6" font-family="Barlow Condensed" font-weight="800" font-size="62" text-anchor="middle" fill="#f4f4f0">PORTUGUESE</text><text x="40" y="58" font-family="Barlow Condensed" font-weight="800" font-size="62" text-anchor="middle" fill="#f2c400">STAR ★</text></g>`; }
  return c.open + s + c.close + SHADE(800, 0.55) + bigWord("1996", l - 2, "#b8f135", 1560, 180); }

// ---------- 2 · vestiário visitante: o roupeiro estende a camisa; ele vira e aparece o 16 ----------
function shHand(l, len, k16) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, x0: 0, x1: 20 }], 540, 1300), up = BZ.out(clamp((l - 6) / 10)), flip = BZ.io(clamp((l - k16 + 8) / 8));
  let s = locker(l) + `<g transform="translate(860 470)"><rect x="-150" y="-50" width="300" height="100" rx="10" fill="#0b0d14" stroke="#9aa3b2" stroke-width="6"/><text y="22" font-family="Barlow Condensed" font-weight="800" font-size="64" text-anchor="middle" fill="#f4f4f0">AWAY</text></g>`;
  s += whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 4, face: { mouth: l >= k16 ? "o" : "smile", brow: l >= k16 ? 0.9 : 0.3, look: [-6, 0] } }, C.futre, 760, 2060, 1.05);
  s += whoV("front", { armL: [20 + 70 * up, 30], armR: [20 + 70 * up, 30], headRot: -3, face: { mouth: "smile", brow: 0.2, look: [6, 0] } }, C.kitman, 260, 2000, 0.98);
  const sx = 420 + 40 * up, sy = 1300 - 120 * up, w = Math.cos(Math.PI * flip);
  s += `<g transform="translate(${f2(sx)} ${f2(sy)}) scale(${f2(Math.max(0.06, Math.abs(w)))} 1)">` + flatShirt(0, 0, 0.62, 0, flip > 0.5 ? "16" : " ") + `</g>`;
  return c.open + s + c.close + SHADE(780, 0.5) + (l >= k16 ? bigWord("16?", l - k16, "#f4f4f0", 1580, 190) : ""); }

// ---------- 3 · ele joga a camisa no chão · balão de pensamento: a 10 brilhando entre estrelas ----------
function shThrow(l, len, kT, kM) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.0 }], 540, 1300), thr = l >= kT, k = l - kT, dream = l >= kM;
  let s = locker(l);
  const arm = thr ? BZ.out(clamp(k / 5)) : BZ.in(clamp(l / Math.max(1, kT)));
  s += whoV("front", dream ? { armL: [12, -95], armR: [12, -95], headRot: -8, face: { mouth: "smile", brow: 0.7, look: [-6, -8], eyes: "happy" } } : { armL: [10, 8], armR: thr ? [120 - 110 * arm, 10] : [20 + 100 * arm, 60 * arm], handR: "open", headRot: 6, face: { mouth: "press", brow: -0.9, look: [4, 4] } }, C.futre, 600, 2060, 1.08);
  if (!thr) s += flatShirt(780 + 60 * arm, 1340 - 200 * arm, 0.5, 20 * arm, "16");
  else { const t = clamp(k / 10), x = 760 + 40 * t, y = 1160 + 520 * BZ.in(t) - 120 * Math.sin(Math.PI * t), land = k >= 10;
    s += `<ellipse cx="800" cy="1720" rx="${f2(260 * (land ? 1 : t))}" ry="40" fill="#000" fill-opacity="0.3"/>` + flatShirt(x, Math.min(y, 1660), 0.72, land ? -14 : -40 + 30 * t, "16", { crump: land ? 1 : 0, sq: land ? (k < 13 ? 0.5 : 0.62) : 1 }); }
  if (dream) { const u = BZ.out(clamp((l - kM) / 10)), bx = 330, by = 880;
    s += `<g opacity="${f2(u)}"><circle cx="520" cy="1260" r="16" fill="#f4f4f0"/><circle cx="470" cy="1180" r="26" fill="#f4f4f0"/>` +
      `<g transform="translate(${bx} ${by}) scale(${f2(0.7 + 0.3 * u)})"><ellipse rx="260" ry="200" fill="#f4f4f0" stroke="#0b0d14" stroke-width="8"/><ellipse rx="236" ry="176" fill="#141a30"/>` +
      Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 6.28 + l * 0.04; return `<text x="${f2(170 * Math.cos(a))}" y="${f2(120 * Math.sin(a) + 18)}" font-size="${f2(40 + 12 * Math.sin(l * 0.3 + i))}" text-anchor="middle" fill="#f2c400">★</text>`; }).join("") +
      `<text y="70" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(200 + 10 * Math.sin(l * 0.25))}" text-anchor="middle" fill="#f2c400">10</text></g></g>`; }
  return c.open + s + c.close + flashRect(thr && k >= 10 && k < 16 ? 0.12 * (1 - (k - 10) / 6) : 0) + SHADE(780, 0.5); }

// ---------- 4 · o técnico: aponta a camisa ("veste") e a porta ("ou sai") · ele sai · silêncio: a porta balançando, a 16 no chão ----------
function shBoss(l, len, kW, kL, kG, kH) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), go = l >= kG, g = l - kG, hush = l >= kH;
  let s = locker(l, { shirts: false }) + door(780, go ? BZ.out(clamp(g / 8)) * (1 - BZ.in(clamp((g - 14) / 12))) * (hush ? Math.exp(-(l - kH) / 30) : 1) : 0);
  s += flatShirt(470, 1700, 0.6, -14, "16", { crump: 1, sq: 0.62 });
  const pt = l >= kL ? 1 : l >= kW ? 0 : -1;
  if (!hush) s += whoV("front", { armL: [10, 8], armR: pt >= 0 ? [70, -10] : [10, 8], handR: pt >= 0 ? "point" : "open", headRot: pt === 1 ? 14 : pt === 0 ? -12 : 0, face: { mouth: l >= kW && l < kG ? "o" : "press", brow: -0.7, look: pt === 1 ? [8, 0] : pt === 0 ? [-6, 6] : [0, 0] } }, C.boss, 280, 2000, 1.05);
  if (pt === 0 && !go) s += `<path d="M380,1290 L440,1560" stroke="#f2c400" stroke-width="10" stroke-dasharray="20 14" stroke-dashoffset="${f2(-l * 3)}"/>`;
  if (pt === 1 && !go) s += `<path d="M420,1180 L760,960" stroke="#f2c400" stroke-width="10" stroke-dasharray="20 14" stroke-dashoffset="${f2(-l * 3)}"/>`;
  if (!go) s += whoV("front", { armL: [12, -95], armR: [12, -95], headRot: 4 * Math.sin(l * 0.07), face: { mouth: "press", brow: -0.9, look: [-6, 0] } }, C.futre, 700, 2040, 1.0);
  else if (g < 22) s += whoV("side", runPose((2 * Math.PI * g) / 14, X0, { lean: 4 }), C.futre, 700 + g * 8, 2040 - g * 6, 1.0 - g * 0.012);
  return c.open + s + c.close + darken(hush ? 0.25 * clamp((l - kH) / 10) : 0) + SHADE(780, 0.5) + (l >= kW && l < kL ? bigWord("WEAR IT", l - kW, "#f4f4f0", 1580, 160) : "") + (l >= kL && l < kG + 10 ? bigWord("OR LEAVE", l - kL, "#f2c400", 1580, 160) : ""); }

// ---------- 5 · dias depois: ele mostra a 10 de costas · o companheiro na casa de veraneio (piscina, palmeira, óculos escuros) ----------
function shTen(l, len, kS) { const swap = l >= kS, k = l - kS, c = swap ? camBlock(k, len - kS, [{ s0: 1.0, s1: 1.12, x0: -20, x1: 20 }], 540, 1300) : camBlock(l, kS, [{ s0: 1.0, s1: 1.06 }], 540, 1300);
  let s;
  if (!swap) { s = stadium(l, { cols: COLS, sky: ["#3f6fa8", "#a9c8e0"], night: false, standCol: "#5a5a62", y0: 300, h: 640, jump: 1.1 }) + `<rect y="1010" width="1080" height="910" fill="#2a6a2e"/>`;
    const up = BZ.out(clamp(l / 8));
    s += whoV("back", { armL: [20 + 130 * up, 10], armR: [20 + 130 * up, 10], handL: "fist", handR: "fist", headRot: 4 * Math.sin(l * 0.1) }, C.futre10, 540, 2120, 1.25) + confetti(l, ["#7a1f3d", "#8fc6ea", "#f4f4f0"], 76, 40, 1); }
  else { const sun = BZ.out(clamp(k / 14));
    s = `<linearGradient id="vlS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset="0.5" stop-color="#ffd28a"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient><rect width="1080" height="1920" fill="url(#vlS)"/>`;
    s += `<circle cx="760" cy="${f2(700 - 40 * sun)}" r="150" fill="#fff3c8" fill-opacity="0.9"/>`;
    s += `<rect x="80" y="620" width="520" height="560" fill="#f4ede0" stroke="#b9a98a" stroke-width="8"/><path d="M40,640 L340,460 L640,640 Z" fill="#c4603a" stroke="#7a3820" stroke-width="8"/><rect x="160" y="760" width="120" height="140" fill="#7fb8e6" stroke="#b9a98a" stroke-width="6"/><rect x="400" y="760" width="120" height="140" fill="#7fb8e6" stroke="#b9a98a" stroke-width="6"/><rect x="290" y="960" width="110" height="220" fill="#8a6a44"/>`;
    const sw = 8 * Math.sin(l * 0.12); s += `<path d="M930,1260 C920,1000 900,820 ${f2(880 + sw)},640" stroke="#7a5a34" stroke-width="30" fill="none"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${f2(880 + sw)},640 q${f2(-180 + i * 90)},${f2(-60 + Math.abs(i - 2) * 40)} ${f2(-240 + i * 120)},${f2(80 + Math.abs(i - 2) * 30)}" stroke="#2f8a3a" stroke-width="34" fill="none" stroke-linecap="round"/>`).join("");
    s += `<rect y="1180" width="1080" height="740" fill="#e8d9bc"/><rect x="60" y="1320" width="960" height="320" rx="40" fill="#3fb6d8"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${f2(120 + i * 150 + 30 * Math.sin(l * 0.15 + i))},${1400 + (i % 3) * 70} q30,-14 60,0" stroke="#d8f6ff" stroke-width="6" fill="none" stroke-opacity="0.7"/>`).join("");
    s += `<path d="M180,1720 L700,1650 L760,1700 L230,1780 Z" fill="#f4f4f0" stroke="#8a7a5a" stroke-width="8"/>`;
    for (let i = 0; i < 3; i++) { const bx = ((k * (5 + i) + i * 300) % 1300) - 110, by = 430 + i * 70 + 20 * Math.sin(k * 0.2 + i), fl = 14 * Math.sin(k * 0.8 + i * 2); s += `<path d="M${f2(bx - 26)},${f2(by - fl)} Q${f2(bx - 10)},${f2(by - 6)} ${f2(bx)},${f2(by)} Q${f2(bx + 10)},${f2(by - 6)} ${f2(bx + 26)},${f2(by - fl)}" stroke="#3a2a20" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
    s += whoV("front", { armL: [60, 120], armR: [130 + 18 * Math.sin(l * 0.3), 40 + 15 * Math.sin(l * 0.3)], handR: "open", hipX: 10 * Math.sin(l * 0.15), headRot: -6 + 5 * Math.sin(l * 0.15), face: { mouth: "grin", brow: 0.5, look: [4, -2] } }, C.mate, 480, 2120, 1.0);
    s += `<g transform="translate(480 ${f2(1292 + 2 * Math.sin(l * 0.08))})"><rect x="-70" y="-22" width="60" height="34" rx="10" fill="#14171e"/><rect x="10" y="-22" width="60" height="34" rx="10" fill="#14171e"/><path d="M-10,-10 L10,-10" stroke="#14171e" stroke-width="6"/></g>`; }
  return c.open + s + c.close + flashRect(swap && k < 6 ? 0.2 * (1 - k / 6) : 0) + SHADE(800, 0.5) + (!swap ? bigWord("THE 10", l - 6, "#f2c400", 1000, 170) : bigWord("DEAL", k - 30, "#b8f135", 1560, 180)); }

const HOOK = ["GIVE ME|THE 10", 3];
const S = { arr: q(3.1), hand: q(8.6), thr: q(12.6), boss: q(16.55), ten: q(20.5), end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.arr) { sc = shHook(f, S.arr); tx = textStatic(HOOK[0], HOOK[1], { size: 150, y: 430 }); }
  else if (f < S.hand) sc = shArrive(f - S.arr, S.hand - S.arr, q(T_STAR) - S.arr);
  else if (f < S.thr) sc = shHand(f - S.hand, S.thr - S.hand, q(T_16) - S.hand);
  else if (f < S.boss) sc = shThrow(f - S.thr, S.boss - S.thr, q(T_THROW) - S.thr, q(T_MIND) - S.thr);
  else if (f < S.ten) sc = shBoss(f - S.boss, S.ten - S.boss, q(T_WEAR) - S.boss, q(T_LEAVE) - S.boss, q(T_GO) - S.boss, q(T_HUSH) - S.boss);
  else if (f < S.end) sc = shTen(f - S.ten, S.end - S.ten, q(T_SWAP) - S.ten);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0, -18, 0); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.arr && !(f >= q(T_HUSH) && f < S.ten)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("DIVA MOVE,|OR FAIR DEMAND?", 2, l, { size: 110, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
