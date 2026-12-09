// Football Mythos · #74 "Ronaldinho: 5 Things You Didn't Know" — PRINCIPAL (fatos-estranhos-megastar, ~42 s, loop, contador 1/5…5/5)
// 1/5 "Ronaldinho Gaúcho": o Brasil já chamava o jovem Ronaldo de "Ronaldinho" · 2/5 o drible nasceu no futsal e na areia ·
// 3/5 o passe por cima para o 1º gol oficial do Messi pelo Barça (01/05/2005, 2–0 Albacete), e Messi pula nas costas dele ·
// 4/5 Copa (2002), Bola de Ouro (2005), Champions (2006) e, aos 33, a Libertadores (2013) · 5/5 "the story goes": aos 13, os 23 gols num 23–0.
// v1 (09/12, animador-lote3) nos critérios v2.1. Troféus genéricos desenhados (sem logo); Messi com o 30, de costas; sem escudos.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti, trophy } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Ronaldinho wasn't even the first Ronaldinho.", "Number one. Brazil already had a Ronaldinho: the young Ronaldo. So he became Ronaldinho Gaúcho.",
  "Number two. His tricks weren't born on grass. They were born on futsal courts and beach sand.", "Number three. The pass for Messi's first goal for Barcelona? Ronaldinho.",
  "Then Messi jumped on his back.", "Number four. World Cup. Ballon d'Or. Champions League. And at 33, the Copa Libertadores. He won all four.",
  "Number five. The story goes: at 13, he scored all 23 goals in a 23–0 win.", "Craziest one: the 23 goals, or the first Messi assist?"];
export const PLAN = [[0.08, 2.78], [3.18, 9.42], [9.82, 15.62], [16.02, 20.16], [20.56, 22.04], [22.44, 29.92], [30.32, 37.04], [37.79, 41.05]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).ronaldinho, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).ronaldinho; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// trechos medidos no wav montado (s): "the young Ronaldo" 6,06 · "So he became…" 7,16 · "futsal courts" ~13,6 · "beach sand" ~14,8 ·
// "Ronaldinho." 19,34 · "World Cup" 23,28 · "Ballon d'Or" 24,1 · "Champions League" ~25,1 · "the Copa Libertadores" 27,28 · "he scored all 23" 33,32
const T = { cross: 6.1, gaucho: 7.3, futsal: 13.4, sand: 14.6, pass: 17.2, chip: 18.6, net: 19.3, wc: 23.28, bdo: 24.1, ucl: 25.1, lib: 27.28, count: 33.32 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T.net), silence: [q(19.18), q(19.3)] };
export const FREEZE = [];
const S = { n1: q(3.05), n2: q(9.7), sand: q(14.3), n3: q(15.9), n4: q(20.4), n5: q(22.3), n6: q(30.2), end: q(37.65) };
export const HOLDS = [[S.n4 + 8, S.n4 + 26], [q(QA) + 24, N]];   // o abraço nas costas congela 18 quadros de propósito
export let DOODLE = 0;
const C = castL1Plain("p74_ronaldinho");

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 22, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7400 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda e contador ----------
const HL = [99, 9, 7, 9, 2, 99, 2, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 76, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="500" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };
// contador n/5 no canto de baixo à direita (área segura): entra com mola quando o número muda
function counter(n, l) { if (process.env.FM_NOTEXT) return ""; const u = BZ.out(clamp(l / 8)), sc = 1 + 0.25 * (1 - u);
  return `<g transform="translate(930 800) scale(${f2(sc * 0.8)})"><circle r="92" fill="#0b0d14" fill-opacity="0.75" stroke="#b8f135" stroke-width="8"/><text y="26" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="84" text-anchor="middle" fill="#f4f4f0">${n}<tspan font-size="52" fill="#b8f135">/5</tspan></text></g>`; }

// ---------- 0 · gancho = capa: close do sorriso, faixa no cabelo comprido, a 10 amarela, fundo verde-escuro ----------
function greenBg(l) { let s = `<radialGradient id="rgB" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stop-color="#1f5a3a"/><stop offset="1" stop-color="#06190f"/></radialGradient><rect width="1080" height="1920" fill="url(#rgB)"/>`;
  s += `<g opacity="0.45">` + stadium(l, { cols: ["#f7d117", "#009b3a", "#1f3f8a", "#f4f4f0", "#16181a"], sky: ["#04100a", "#0c2a1a"], night: true, standCol: "#06140c", y0: 160, h: 520, jump: 0.4 }) + `</g><rect width="1080" height="1920" fill="#06190f" fill-opacity="0.45"/>`; return s; }
const HB = (cx, cy, s) => `<path d="M${f2(cx - 150 * s)},${f2(cy)} C${f2(cx - 60 * s)},${f2(cy - 34 * s)} ${f2(cx + 60 * s)},${f2(cy - 34 * s)} ${f2(cx + 150 * s)},${f2(cy)} L${f2(cx + 146 * s)},${f2(cy + 26 * s)} C${f2(cx + 60 * s)},${f2(cy - 6 * s)} ${f2(cx - 60 * s)},${f2(cy - 6 * s)} ${f2(cx - 146 * s)},${f2(cy + 26 * s)} Z" fill="#f4f4f0" stroke="#0b0d14" stroke-width="${f2(6 * s)}"/>`;
const ronFace = (fc, l, o = {}) => { const s = o.s ?? 3.9, hy = o.hy ?? 930, k = s / 3.9;   // a faixa branca na linha do cabelo (testa)
  return whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, o.M ?? C.ron, 540, hy + 700 * s, s, { close: true }) + HB(540 + 4 * Math.sin(l * 0.06), hy - 112 * k, 1.62 * k); };
function shHook(l, len, s0 = 1.0, s1 = 1.06) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1100);
  return c.open + greenBg(l) + ronFace({ mouth: "grin", eyes: "happy", brow: 0.8 }, l) + dust(l, 1920, 14, "#fff6c8") + c.close + SHADE(720, 0.6); }

// ---------- 1/5 · os dois crachás: RONALDINHO e RONALDINHO; um risco no segundo e "GAÚCHO" escrito embaixo ----------
function badge(x, y, w, name, sub, o = {}) { let g = `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(o.rot ?? 0)})"><rect x="${-w / 2 + 12}" y="14" width="${w}" height="${w * 0.62}" rx="22" fill="#000" fill-opacity="0.4"/>` +
    `<rect x="${-w / 2}" y="0" width="${w}" height="${w * 0.62}" rx="22" fill="#f4f4f0" stroke="#0b0d14" stroke-width="10"/><rect x="${-w / 2}" y="0" width="${w}" height="${w * 0.16}" rx="22" fill="${o.band ?? "#009b3a"}"/><rect x="${-w / 2}" y="${w * 0.1}" width="${w}" height="${w * 0.06}" fill="${o.band ?? "#009b3a"}"/>` +
    `<text x="0" y="${f2(w * 0.12)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.07)}" text-anchor="middle" fill="#f7d117">${sub}</text>` +
    `<text x="0" y="${f2(w * 0.38)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.14)}" text-anchor="middle" fill="#0b0d14">RONALDINHO</text>`;
  if (o.cross > 0) g += `<path d="M${f2(-w * 0.42)},${f2(w * 0.33)} L${f2(-w * 0.42 + w * 0.84 * o.cross)},${f2(w * 0.33 - 14 * o.cross)}" stroke="#d0213a" stroke-width="16" stroke-linecap="round"/>`;
  if (o.write > 0) { const t = "GAÚCHO", k = Math.ceil(t.length * o.write); g += `<text x="0" y="${f2(w * 0.53)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.12)}" text-anchor="middle" fill="#009b3a">${t.slice(0, k)}</text>`; }
  return g + `</g>`; }
function shBadges(l, len, kC, kG) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.14, x0: -30, x1: 30, y0: 0, y1: -40 }], 540, 1200), sw = Math.sin(l * 0.11), cr = BZ.io(clamp((l - kC) / 10)), wr = clamp((l - kG) / 18);
  let s = `<rect width="1080" height="1920" fill="#14301e"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="0" y="${i * 170}" width="1080" height="85" fill="#18381f"/>`).join("");   // parede listrada (fundo)
  s += `<rect y="1520" width="1080" height="400" fill="#3a2a1e"/><rect y="1520" width="1080" height="14" fill="#5a4030"/>`;   // mesa (chão)
  s += `<path d="M${f2(330 + 6 * sw)},0 L${f2(330 + 6 * sw)},760" stroke="#f7d117" stroke-width="10"/>` + badge(330 + 6 * sw, 760 + 8 * Math.abs(sw), 470, "", "BRAZIL · 1994", { rot: -6 + 4 * sw, band: "#f7d117" }) + `<text x="330" y="${f2(760 + 470 * 0.66 + 40)}" font-family="Barlow Condensed" font-weight="800" font-size="46" text-anchor="middle" fill="#f4f4f0" transform="rotate(-6 330 760)" opacity="${f2(clamp((l - 30) / 10))}">THE YOUNG RONALDO</text>`;
  s += `<path d="M${f2(740 - 4 * sw)},0 L${f2(740 - 4 * sw)},1080" stroke="#009b3a" stroke-width="10"/>` + badge(740 - 4 * sw, 1080, 520, "", "BRAZIL", { rot: 5 - 3 * sw, cross: cr, write: wr });
  const pen = l >= kC - 4 && l < kG + 26, px = l < kG ? 740 - 220 + 440 * cr : 740 - 150 + 300 * wr, py = l < kG ? 1080 + 0.33 * 520 - 60 : 1080 + 0.53 * 520 - 70;
  if (pen) s += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(28)"><rect x="-14" y="-200" width="28" height="200" rx="6" fill="#1f3f8a" stroke="#0b0d14" stroke-width="6"/><path d="M-14,0 L14,0 L0,34 Z" fill="#e8c9a0" stroke="#0b0d14" stroke-width="5"/></g>`;
  return c.open + s + dust(l, 1920, 12) + c.close + SHADE(760, 0.5); }

// ---------- 2/5 · o menino no futsal (quadra coberta) e na areia (praia) ----------
function court(l, px = 0) { let s = `<rect width="1080" height="1920" fill="#1a2030"/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${i * 240 - 40}" y="180" width="160" height="70" rx="10" fill="#fff3c4" fill-opacity="0.85"/><ellipse cx="${i * 240 + 40}" cy="260" rx="140" ry="70" fill="url(#glow)" fill-opacity="0.35"/>`).join("");   // luzes do ginásio
  s += `<rect y="420" width="1080" height="560" fill="#2a3a5a"/>` + Array.from({ length: 4 }, (_, r) => `<rect y="${460 + r * 130}" width="1080" height="60" fill="#22304c"/>` + Array.from({ length: 16 }, (_, k) => `<circle cx="${k * 70 + 20 + (r % 2) * 30}" cy="${480 + r * 130}" r="10" fill="${["#f7d117", "#009b3a", "#f4f4f0", "#1f3f8a"][(k + r) % 4]}"/>`).join("")).join("");   // arquibancada pequena
  s += `<rect y="980" width="1080" height="940" fill="#c9783a"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${f2(i * 140 - 200 + px)},980 L${f2(i * 140 - 120 + px)},980 L${f2(i * 180 - 160 + px * 1.6)},1920 L${f2(i * 180 - 260 + px * 1.6)},1920 Z" fill="#b86c32" fill-opacity="0.5"/>`).join("");
  s += `<path d="M-40,1300 L1120,1300" stroke="#f4f4f0" stroke-width="8"/><ellipse cx="${540 + px * 1.2}" cy="1300" rx="260" ry="70" fill="none" stroke="#f4f4f0" stroke-width="8"/><path d="M-40,1060 L1120,1060" stroke="#1f3f8a" stroke-width="8"/>`;
  return s; }
function shFutsal(l, len, kF) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -20 }], 540, 1350), ph = (2 * Math.PI * l) / 9, dx = 30 * Math.sin(l * 0.35);
  let s = court(l, -l * 2);
  const grassX = l < kF - 6 ? 1 - BZ.out(clamp((l - 8) / 10)) : 0;
  if (grassX > 0 || l < 18) s += `<g opacity="${f2(Math.max(grassX, l < 8 ? 1 : 0))}"><rect x="290" y="620" width="500" height="260" rx="20" fill="#2f7a33" stroke="#0b0d14" stroke-width="10"/><path d="M300,640 L780,860 M780,640 L300,860" stroke="#d0213a" stroke-width="22" stroke-linecap="round" opacity="${f2(clamp((l - 4) / 6))}"/></g>`;   // "não foi na grama"
  s += whoV("side", runPose(ph, X0, { lean: 14 }), C.kid, 420 + dx, 1820, 1.0);
  s += bola(540 + dx + 50 * Math.sin(l * 0.7), 1790 - 40 * Math.abs(Math.sin(l * 0.7)), 34, { ground: 1820, ang: l * 18, sq: Math.abs(Math.sin(l * 0.7)) < 0.15 ? 0.86 : 1 });
  return c.open + s + c.close + SHADE(760, 0.5) + (l > kF ? bigWord("FUTSAL", l - kF, "#b8f135", 1560, 150) : ""); }
function shSand(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1350), ph = (2 * Math.PI * l) / 10;
  let s = `<linearGradient id="bsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset="1" stop-color="#ffd38a"/></linearGradient><rect width="1080" height="1920" fill="url(#bsk)"/><circle cx="780" cy="700" r="120" fill="#fff2b0"/>`;
  s += `<rect y="860" width="1080" height="160" fill="#2a7aa8"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${((i * 220 + l * 3) % 1300) - 120},${900 + (i % 3) * 36} q40,-14 80,0" stroke="#f4f4f0" stroke-width="6" fill="none" stroke-opacity="0.7"/>`).join("");   // mar (meio)
  s += [140, 960].map((x, i) => `<path d="M${x},1200 C${x + 10},1000 ${x - 20},860 ${x + 30 * (i ? -1 : 1)},760" stroke="#5a3a1e" stroke-width="22" fill="none"/>` + [0, 1, 2, 3].map((k) => `<path d="M${x + 30 * (i ? -1 : 1)},760 q${-120 + k * 80},${-40 + (k % 2) * 30} ${-170 + k * 110},${40 + (k % 2) * 40}" stroke="#1f6a3a" stroke-width="26" fill="none" stroke-linecap="round"/>`).join("")).join("");   // coqueiros
  s += `<rect y="1020" width="1080" height="900" fill="#e8c88a"/>` + Array.from({ length: 30 }, (_, i) => { const R = rng(740 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1060 + R() * 840)}" rx="${f2(10 + R() * 20)}" ry="5" fill="#d6b070"/>`; }).join("");
  s += whoV("side", runPose(ph, X0, { lean: 12 }), C.kid, 460 + 20 * Math.sin(l * 0.3), 1780, 1.0) + bola(600 + 40 * Math.sin(l * 0.5), 1700 - 120 * Math.abs(Math.sin(l * 0.25)), 34, { ground: 1780, ang: l * 12 });
  for (let i = 0; i < 6; i++) { const k = (l * 0.8 + i * 5) % 20; s += `<circle cx="${f2(470 + i * 14 - k * 3)}" cy="${f2(1760 - k * 4)}" r="${f2(6 - k * 0.25)}" fill="#e8c88a" fill-opacity="${f2(1 - k / 20)}"/>`; }   // areia levantando
  return c.open + s + c.close + SHADE(760, 0.45) + bigWord("SAND", l - 4, "#b8f135", 1560, 150); }

// ---------- 3/5 · o passe por cima (câmera lenta) e a cavadinha do 30 ----------
const COLS_B = ["#a3123a", "#1a3f8f", "#f2c200", "#16181a", "#a3123a", "#1a3f8f"];
function camp(l, o = {}) { const y0 = o.y0 ?? 260, h = o.h ?? 560, gy = o.gy ?? y0 + h + 70; let s = stadium(l, { cols: COLS_B, sky: ["#05070f", "#141a30"], night: true, standCol: "#0b0d14", y0, h, jump: o.jump ?? 0.5 });
  s += Array.from({ length: 7 }, (_, i) => { const c = ["#a3123a", "#1a3f8f", "#1c2a4a"][(i + Math.floor(l / 30)) % 3]; return `<rect x="${i * 170 - 30}" y="${gy - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${gy - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/>`; }).join("");
  s += `<rect y="${gy}" width="1080" height="${1920 - gy}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + (o.px ?? 0))},${gy} L${f2(i * 200 - 200 + (o.px ?? 0))},${gy} L${f2(i * 200 - 80 + (o.px ?? 0) * 1.6)},1920 L${f2(i * 200 - 260 + (o.px ?? 0) * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 22; i++) { const R = rng(7410 + i), yy = gy + 40 + R() * (1880 - gy), k = (yy - gy) / (1920 - gy), x = ((R() * 1080 + (o.px ?? 0) * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
function goalFrame(gx, gy, kb = -1) { const bul = (i) => (kb >= 0 ? 16 * Math.exp(-kb / 12) * Math.sin(i * 0.7 + kb * 0.5) : 0);
  return `<g transform="translate(${gx} ${gy})"><path d="M0,-560 L300,-510 L350,0 L0,0 Z" fill="#f4f4f0" fill-opacity="0.06"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 27)},${f2(-560 + i * 4)} L${f2(i * 29 + bul(i))},0" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    Array.from({ length: 10 }, (_, i) => `<path d="M0,${-520 + i * 52} L${f2(300 + i * 5 + bul(i))},${f2(-480 + i * 47)}" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") + `<path d="M0,-560 L300,-510 L350,0" fill="none" stroke="#d9d9d4" stroke-width="8"/><rect x="-10" y="-570" width="20" height="570" fill="#f4f4f0"/></g>`; }
function shAssist(l, len, kP, kC, kN) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.05, x0: 10, x1: -30 }], 600, 1300), gy = 1660, gx = 760, r = 30, PS = 0.55;
  let s = camp(l, { y0: 250, h: 540, jump: l >= kN ? 1.3 : 0.4, gy: 860, px: -l * 1.2 });
  s += goalFrame(gx, gy, l >= kN ? l - kN : -1);
  // a bola: passe por cima em câmera lenta (Ronaldinho → Messi), depois a cavadinha sobre o goleiro
  const rx = 120, mx = 520 + Math.min(l, kC) * 1.2, A = [rx + 60, gy - r], B = [mx + 40, gy - r - 120], G = [gx + 170, gy - 330];
  let bx, by;
  if (l < kP) { bx = A[0]; by = A[1]; } else if (l < kC) { const t = BZ.soft(clamp((l - kP) / (kC - kP))); bx = A[0] + (B[0] - A[0]) * t; by = A[1] + (B[1] - A[1]) * t - 300 * Math.sin(Math.PI * t); }
  else if (l < kN) { const t = clamp((l - kC) / (kN - kC)); bx = B[0] + (G[0] - B[0]) * t; by = B[1] + (G[1] - B[1]) * t - 240 * Math.sin(Math.PI * t); } else { const kb = l - kN; bx = G[0] + 10 * Math.exp(-kb / 8); by = G[1] + (gy - r - G[1]) * BZ.io(clamp(kb / 12)); }
  const out = clamp((l - kC + 4) / 8);   // o goleiro sai do gol e fica no meio do caminho
  s += who("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 30 * out], lean: 18 * out, upN: -60, foreN: -40, upF: -60, foreF: -40 }), C.gkA, gx + 60 - 160 * out, gy, PS, { mirror: true });
  s += who("side", l >= kP && l < kP + 10 ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -6, footN: [X0 + 120, 1470], upN: 30, foreN: -20, upF: -40, foreF: -30 }) : runPose((2 * Math.PI * l) / 12, X0, { lean: 8 }), C.ronB, rx, gy, PS * 1.02);
  s += who("side", l >= kC && l < kC + 10 ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -14, footN: [X0 + 130, 1440], upN: 40, foreN: -20, upF: -50, foreF: -30 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 14 }), C.messi30, mx, gy, PS * 0.96);
  s += bola(bx, by, r, { ground: gy, ang: l * 10, sq: l === kP || l === kC ? 0.84 : 1 });
  const slow = l >= kP && l < kC;
  return c.open + s + (l >= kN ? confetti(l - kN, ["#a3123a", "#1a3f8f", "#f2c200"], 74, 50, 1) : "") + c.close + (slow ? `<rect width="1080" height="1920" fill="#0b0d14" fill-opacity="0.12"/>` : "") +
    flashRect(l >= kN && l - kN < 10 ? 0.28 * (l - kN < 3 ? (l - kN) / 3 : 1 - (l - kN - 3) / 7) : 0) + SHADE(800, 0.5) + (l >= kN ? bigWord("ASSIST: RONALDINHO", l - kN, "#b8f135", 1560, 104) : ""); }

// ---------- 3/5 (fim) · Messi pula nas costas dele (freeze de 18 quadros) ----------
function shPiggy(l, len) { const ff = l >= 8 && l < 26 ? 8 : l < 8 ? l : l - 18, c = camBlock(ff, len, [{ s0: 1.04, s1: 1.1 }], 540, 1300), up = BZ.out(clamp(ff / 8));
  let s = camp(l, { y0: 260, h: 600, jump: 1.4, gy: 930 }) + confetti(ff + 30, ["#a3123a", "#1a3f8f", "#f2c200"], 75, 60, 1);
  s += whoV("front", { armL: [40, 140], armR: [40, 140], handL: "open", handR: "open", headRot: -8, face: { mouth: "grin", eyes: "happy", brow: 0.8 } }, C.messi30, 530, 2060 - 200 * up, 0.98);   // atrás dele, as pernas escondidas pelo corpo do Ronaldinho
  s += whoV("front", { bob: -6 * up, armL: [30 + 40 * up, 60], armR: [30 + 40 * up, 60], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.ronB, 520, 2140, 1.15);
  const frz = l >= 8 && l < 26 ? `<rect width="1080" height="1920" fill="#fff" fill-opacity="0.06"/><rect x="40" y="740" width="1000" height="1180" fill="none" stroke="#f4f4f0" stroke-width="10" stroke-opacity="0.8"/>` : "";
  return c.open + s + c.close + frz + SHADE(800, 0.5); }

// ---------- 4/5 · os quatro troféus (genéricos) acendem um a um; o último com "33" ----------
function ballonDor(cx, cy, s, lit) { const g = lit ? "#f0c95a" : "#4a4638", d = lit ? "#8a6a1a" : "#2a2820";
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-70,160 L70,160 L50,80 L-50,80 Z" fill="${lit ? "#2a2a2e" : "#1a1a1e"}" stroke="#0b0d14" stroke-width="8"/><circle cx="0" cy="-10" r="96" fill="${g}" stroke="${d}" stroke-width="10"/>` +
    `<path d="M-96,-10 C-40,-40 40,-40 96,-10 M-60,-80 C-20,-20 -20,40 -60,64 M60,-80 C20,-20 20,40 60,64" stroke="${d}" stroke-width="7" fill="none"/><circle cx="-36" cy="-50" r="18" fill="#fff" fill-opacity="${lit ? 0.5 : 0.05}"/></g>`; }
function bigEars(cx, cy, s, lit) { const g = lit ? "#e6e9ee" : "#3e4148", d = lit ? "#7d8691" : "#26282d";
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-60,170 L60,170 L40,110 L-40,110 Z" fill="${g}" stroke="${d}" stroke-width="8"/><path d="M-20,110 L20,110 L24,40 L-24,40 Z" fill="${g}" stroke="${d}" stroke-width="8"/>` +
    `<path d="M-80,40 C-110,-60 -90,-150 0,-160 C90,-150 110,-60 80,40 Z" fill="${g}" stroke="${d}" stroke-width="10"/><path d="M-90,-110 C-200,-130 -200,40 -70,10 M90,-110 C200,-130 200,40 70,10" stroke="${g}" stroke-width="22" fill="none"/><path d="M-90,-110 C-200,-130 -200,40 -70,10 M90,-110 C200,-130 200,40 70,10" stroke="${d}" stroke-width="5" fill="none"/>` +
    `<path d="M-40,-120 C-50,-60 -46,-10 -30,20" stroke="#fff" stroke-width="8" stroke-opacity="${lit ? 0.6 : 0.05}" fill="none"/></g>`; }
function libCup(cx, cy, s, lit) { const g = lit ? "#e6e9ee" : "#3e4148", d = lit ? "#7d8691" : "#26282d";
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><rect x="-100" y="80" width="200" height="90" fill="${lit ? "#6a3a1e" : "#2a1a10"}" stroke="#0b0d14" stroke-width="8"/>` + [0, 1, 2].map((k) => `<rect x="${-90 + k * 64}" y="100" width="50" height="16" fill="${lit ? "#c9a032" : "#3a3020"}"/>`).join("") +
    `<path d="M-30,80 L30,80 L20,20 L-20,20 Z" fill="${g}" stroke="${d}" stroke-width="8"/><path d="M-80,20 C-90,-60 -60,-120 0,-120 C60,-120 90,-60 80,20 Z" fill="${g}" stroke="${d}" stroke-width="10"/><circle cx="0" cy="-150" r="30" fill="${g}" stroke="${d}" stroke-width="8"/>` +
    `<path d="M-30,-100 C-40,-50 -38,-10 -26,10" stroke="#fff" stroke-width="8" stroke-opacity="${lit ? 0.6 : 0.05}" fill="none"/></g>`; }
function wcGold(cx, cy, s, lit) { return lit ? trophy(cx, cy, s, "#f2c94c", "#fff6c8", "#9a7420") : trophy(cx, cy, s, "#4a4638", "#5a5648", "#2a2820"); }
function shTrophies(l, len, K) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12, x0: -25, x1: 25 }], 540, 1200);
  let s = `<radialGradient id="tB" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stop-color="#2a1a3a"/><stop offset="1" stop-color="#07050c"/></radialGradient><rect width="1080" height="1920" fill="url(#tB)"/>`;
  s += Array.from({ length: 6 }, (_, i) => { const sw = 160 * Math.sin(l * 0.05 + i * 1.3); return `<path d="M${i * 200 + 40},0 L${f2(i * 200 - 60 + sw)},1400 L${f2(i * 200 + 140 + sw)},1400 Z" fill="#fff6d8" fill-opacity="${f2(0.04 + 0.03 * Math.sin(l * 0.07 + i))}"/>`; }).join("");   // fachos de luz (fundo)
  s += `<rect y="1320" width="1080" height="80" fill="#3a2a4a"/><rect y="1400" width="1080" height="520" fill="#1a1222"/><rect y="1320" width="1080" height="8" fill="#6a4a8a"/>`;   // prateleira (meio) e chão
  const lit = K.map((k) => l >= k), glow = (x, i) => (lit[i] ? `<ellipse cx="${x}" cy="1180" rx="160" ry="200" fill="url(#glow)" fill-opacity="${f2(0.55 * BZ.out(clamp((l - K[i]) / 8)))}"/>` : "");
  const X = [150, 400, 660, 920];
  s += X.map((x, i) => glow(x, i)).join("");
  const spin = (x, i, g) => `<g transform="translate(${x} 0) scale(${f2(0.86 + 0.14 * Math.cos(l * 0.09 + i * 1.6))} 1) translate(${-x} 0)">${g}</g>`;
  s += spin(X[0], 0, wcGold(X[0], 1120, 0.9, lit[0])) + spin(X[1], 1, ballonDor(X[1], 1150, 0.9, lit[1])) + spin(X[2], 2, bigEars(X[2], 1130, 0.85, lit[2])) + spin(X[3], 3, libCup(X[3], 1140, 0.9, lit[3]));
  s += X.map((x, i) => (lit[i] ? `<ellipse cx="${f2(x - 40 + 80 * ((l * 0.02 + i * 0.3) % 1))}" cy="1060" rx="14" ry="60" fill="#fff" fill-opacity="${f2(0.25 * Math.abs(Math.sin(l * 0.09 + i * 1.6)))}"/>` : "")).join("");
  const lab = ["2002", "2005", "2006", "2013"]; s += X.map((x, i) => (lit[i] ? `<text x="${x}" y="1388" font-family="Barlow Condensed" font-weight="800" font-size="52" text-anchor="middle" fill="#f4f4f0" opacity="${f2(clamp((l - K[i]) / 6))}">${lab[i]}</text>` : "")).join("");
  return c.open + s + dust(l, 1920, 18, "#f2e6c8") + c.close + SHADE(760, 0.5) + (l >= K[3] + 6 ? bigWord("AT 33", l - K[3] - 6, "#b8f135", 1620, 140) : ""); }

// ---------- 5/5 · o placar de quadra sobe até 23–0; o menino de novo ----------
function shCount(l, len, kC) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.14, x0: 20, x1: -20 }], 540, 1000), n = Math.min(23, Math.floor(Math.max(0, l - kC) / ((len - kC - 10) / 23)));
  let s = court(l, 0) + darken(0.15);
  s += `<rect x="190" y="560" width="700" height="360" rx="20" fill="#0b0d14" stroke="#2a3048" stroke-width="12"/><rect x="210" y="580" width="660" height="320" fill="#101a3a"/>` +
    `<text x="540" y="650" font-family="Barlow Condensed" font-weight="800" font-size="44" text-anchor="middle" fill="#f2c400">HOME · AWAY</text>` +
    `<text x="540" y="860" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="210" text-anchor="middle" fill="${n >= 23 ? "#b8f135" : "#f4f4f0"}">${n}–0</text>`;
  let jug = ""; if (l < kC) { const jb = Math.abs(Math.sin(l * 0.32)); jug = bola(540 + 30 * Math.sin(l * 0.16), 1880 - 240 * jb, 34, { ground: 1940, ang: l * 14, sq: jb < 0.08 ? 0.86 : 1 }); }
  s += whoV("front", { armL: [n > 0 ? 120 : 14, 10], armR: [n > 0 ? 120 : 14, 10], handL: "fist", handR: "fist", bob: n > 0 ? -8 * Math.abs(Math.sin(l * 0.5)) : 0, face: { mouth: n > 0 ? "grin" : "smile", eyes: n > 15 ? "happy" : undefined, brow: 0.6 } }, C.kid, 540, 2150, 1.2);
  s += jug;
  return c.open + s + c.close + SHADE(760, 0.5) + (l < kC ? bigWord("THE STORY GOES…", l - 4, "#f4f4f0", 1080, 96) : ""); }

const HOOK = ["RONALDINHO:|5 SECRETS", 1];
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.n1) { sc = shHook(f, S.n1); tx = textStatic(HOOK[0], HOOK[1], { size: 124, y: 430 }) + counter(1, 200); }
  else if (f < S.n2) { sc = shBadges(f - S.n1, S.n2 - S.n1, q(T.cross) - S.n1, q(T.gaucho) - S.n1); tx = counter(1, f - S.n1); }
  else if (f < S.sand) { sc = shFutsal(f - S.n2, S.sand - S.n2, q(T.futsal) - S.n2); tx = counter(2, f - S.n2); }
  else if (f < S.n3) { sc = shSand(f - S.sand, S.n3 - S.sand); tx = counter(2, 200); }
  else if (f < S.n4) { sc = shAssist(f - S.n3, S.n4 - S.n3, q(T.pass) - S.n3, q(T.chip) - S.n3, q(T.net) - S.n3); tx = counter(3, f - S.n3); }
  else if (f < S.n5) { sc = shPiggy(f - S.n4, S.n5 - S.n4); tx = counter(3, 200); }
  else if (f < S.n6) { sc = shTrophies(f - S.n5, S.n6 - S.n5, [q(T.wc), q(T.bdo), q(T.ucl), q(T.lib)].map((k) => k - S.n5)); tx = counter(4, f - S.n5); }
  else if (f < S.end) { sc = shCount(f - S.n6, S.end - S.n6, q(T.count) - S.n6); tx = counter(5, f - S.n6); }
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao sorriso do quadro 0 (loop)
  if (f < S.end && f >= S.n1) { if (!process.env.FM_NOTEXT) sc += TOPB; tx = caption(f) + tx; }
  if (f >= S.end) { const l = f - S.end; tx += text("23 GOALS|OR MESSI ASSIST?", 2, l, { size: 110, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
