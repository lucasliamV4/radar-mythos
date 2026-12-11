// Football Mythos · #75 "Craziest Goal Celebrations Ever, Ranked" — PRINCIPAL (~40 s, loop, ranking em contagem regressiva)
// #5 Crouch, Inglaterra 2006: a dança do robô · #4 Klinsmann, estreia no futebol inglês em 1994: fama de "diver", comemora mergulhando de propósito (torcida com plaquinhas de nota)
// #3 Bebeto, Copa de 94: o filho nasceu dois dias antes, nina um bebê imaginário com dois companheiros · #2 Tardelli, final de 82: corre gritando
// #1 Milla, Itália 90, 38 anos: corre à bandeirinha e dança (diz que nunca tinha feito antes, nem em treino). 0,55 s de silêncio antes do #1.
// v1 (10/12, animador-lote3) nos critérios v2.1. Sem escudos, logos ou imagem de transmissão; adversários e placares fora (não são ditos).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Football's craziest celebrations. Wait for number one.", "Number five. England, 2006. Peter Crouch scores… and turns into a robot.",
  "Number four. 1994. Klinsmann arrives in England with a reputation… for diving. His first goal? He dives. On purpose.",
  "Number three. World Cup '94. Bebeto's son was born two days earlier. So he scores… and rocks a baby that isn't there.",
  "Number two. The 1982 World Cup final. Tardelli scores… and just screams.",
  "Number one. Italia '90. Roger Milla is 38. He scores… runs to the corner flag… and dances. He says he'd never done it before. Not even in training.",
  "Agree with number one? Milla… or Tardelli?"];
export const PLAN = [[0.08, 3.4], [3.76, 8.68], [9.04, 15.7], [16.06, 22.8], [23.16, 27.68], [28.59, 36.35], [36.91, 38.85]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).comemora, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).comemora; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// tempos dentro das falas (trechos medidos no wav montado)
const T_ROBOT = 7.78, T_DIVE = 14.52, T_SCORE4 = 13.76, T_ROCK = 21.52, T_SCORE3 = 20.3, T_SCREAM = 26.6, T_SCORE2 = 25.66, T_FLAG = 32.22, T_DANCE = 33.2, T_SCORE1 = 31.0;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[5][0]), silence: [q(27.75), q(28.55)] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p75_comemora");

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7500 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda (sem o "Number X." — o selo do ranking já diz) ----------
const HL = [99, 9, 9, 11, 6, 13, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    const t = TXT[i].replace(/^Number (one|two|three|four|five)\.\s*/i, "");
    if (f >= a && f < b) return text(t.toUpperCase(), HL[i] - 2, f - a, { size: t.length > 70 ? 70 : 80, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="560" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };
// selo do ranking: entra com mola (antecipação, overshoot) no começo de cada item e fica no canto
function rankBadge(n, l) { const u = clamp(l / 12), sp = 1 - Math.exp(-6 * u) * Math.cos(9 * u), big = 1 - BZ.io(clamp((l - 16) / 10));
  const x = 540 + (190 - 540) * (1 - big), y = 760 + (1640 - 760) * (1 - big), sc = (0.5 + 0.5 * sp) * (0.55 + 0.45 * big) * (l < 3 ? 0.92 : 1);
  const col = n === 1 ? "#f2c400" : "#b8f135";
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(sc * 1.6)})"><circle r="120" fill="#0b0d14" fill-opacity="0.8" stroke="${col}" stroke-width="10"/>` +
    `<text x="4" y="52" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="#000" fill-opacity="0.5">#${n}</text><text y="46" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="${col}">#${n}</text></g>`; }

// ---------- cenários (3 camadas): arquibancada de pontinhos · placas de LED lisas · gramado ----------
function boards(y, l, cols) { return Array.from({ length: 7 }, (_, i) => { const c = cols[(i + Math.floor(l / 30)) % cols.length];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0, seed = 7510) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(seed + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const ST = (cols, o = {}) => ({ cols, sky: o.day ? ["#3f6fa8", "#a9c8e0"] : ["#05070f", "#141a30"], night: !o.day, standCol: o.day ? "#5a5a62" : "#0b0d14", ...o });
const arena = (l, cols, o = {}) => { const y0 = o.y0 ?? 300, h = o.h ?? 600, g = o.gy ?? y0 + h + 70; return stadium(l, ST(cols, { y0, h, jump: o.jump ?? 0.6, day: o.day })) + boards(g, l, o.boards ?? ["#1c2a4a", "#2a3a5a", "#14204a"]) + pitch(g, o.px ?? 0); };
const COLS_ENG = ["#f4f4f0", "#c8102e", "#1b2a4e", "#16181a", "#f4f4f0"];
const COLS_94 = ["#f4f4f0", "#14204a", "#c9c2b0", "#16181a", "#3a5a9a"];
const COLS_BRA = ["#f7d117", "#009b3a", "#f4f4f0", "#1f3f8a", "#f7d117", "#f28a1a"];
const COLS_ITA = ["#2b5fb3", "#f4f4f0", "#0b8a3e", "#d0213a", "#16181a"];
const COLS_CMR = ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0", "#c9c2b0", "#2a2a2a"];
// mini-gol de lado (fundo do plano de gol)
function miniGoal(x, y, s, bulge = 0) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-8" y="-330" width="250" height="14" fill="#f4f4f0"/>` +
  Array.from({ length: 10 }, (_, i) => `<path d="M${4 + i * 24},-318 L${f2(4 + i * 24 + bulge * Math.sin(i))},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`; }
// o gol (comum aos itens): ele chuta da esquerda, a bola entra no mini-gol à direita, a rede estufa
function goalBeat(l, kG, M, o = {}) { const k = l - kG, t = clamp((l - (kG - 10)) / 10), x = 220 + Math.min(l, kG - 10) * 4, gx = 860, gy = o.gy ?? 1700;
  let s = miniGoal(gx, gy, 0.9, k > 0 ? 10 * Math.exp(-k / 10) : 0);
  const kick = l >= kG - 12 && l < kG - 4;
  s += who("side", kick ? PZ({ ...REST, lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 12 }), M, x, gy + 20, 0.72);
  const bx = l < kG - 10 ? x + 100 : x + 100 + (gx + 120 - x - 100) * BZ.soft(t), by = l < kG - 10 ? gy - 10 : gy - 10 - 120 * Math.sin(Math.min(t, 1) * Math.PI * 0.8);
  s += bola(k > 0 ? gx + 150 + 6 * Math.exp(-k / 8) : bx, k > 0 ? gy - 20 : by, 22, { ground: gy, ang: l * 12 });
  return s; }

// ---------- 0 · gancho = capa: a bandeirinha de escanteio gigante em silhueta, fundo verde-escuro, holofote ----------
function bigFlag(x, y, l) { const top = 520, w = 34 * Math.sin(l * 0.3), w2 = 22 * Math.sin(l * 0.3 + 1.3);
  return `<rect x="${x - 18}" y="${top}" width="36" height="${y - top}" rx="8" fill="#06140a"/>` +
    `<path d="M${x + 14},${top + 10} C${f2(x + 160)},${f2(top - 20 + w)} ${f2(x + 300)},${f2(top + 40 - w)} ${f2(x + 470 + w2)},${f2(top + 20 + w)} L${f2(x + 450 + w2)},${f2(top + 300 + w)} C${f2(x + 300)},${f2(top + 320 - w)} ${f2(x + 160)},${f2(top + 280 + w)} ${x + 14},${top + 310} Z" fill="#06140a"/>` +
    `<path d="M${x + 14},${top + 10} C${f2(x + 160)},${f2(top - 20 + w)} ${f2(x + 300)},${f2(top + 40 - w)} ${f2(x + 470 + w2)},${f2(top + 20 + w)}" fill="none" stroke="#f2c400" stroke-width="6" stroke-opacity="0.65"/>` +
    `<circle cx="${x}" cy="${top - 8}" r="22" fill="#06140a"/>`; }
function shHook(l, len, s0 = 1.0, s1 = 1.06) { const c = camBlock(l, len, [{ s0, s1, y0: 0, y1: -16 }], 540, 1200);
  let s = `<radialGradient id="hkG" cx="0.62" cy="0.45" r="0.75"><stop offset="0" stop-color="#2f8a3a"/><stop offset="0.55" stop-color="#14451c"/><stop offset="1" stop-color="#051208"/></radialGradient><rect width="1080" height="1920" fill="url(#hkG)"/>`;
  s += Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150 - 140},1180 L${i * 150 - 60},1180 L${i * 150 + 40},1920 L${i * 150 - 40},1920 Z" fill="#000" fill-opacity="0.12"/>`).join("");
  s += `<path d="M-40,1700 Q380,1260 1120,1270" stroke="#e8f2e0" stroke-width="16" fill="none" stroke-opacity="0.35"/><path d="M-40,1300 L1120,1240" stroke="#e8f2e0" stroke-width="14" stroke-opacity="0.3"/>`;
  const sw = Math.sin(l * 0.045), bx = 540 + 420 * sw;   // holofote varrendo o gramado e um feixe de luz cruzando o quadro
  s += `<radialGradient id="hkS" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6c8" stop-opacity="0.32"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient><ellipse cx="${f2(bx)}" cy="1520" rx="420" ry="150" fill="url(#hkS)"/>`;
  s += `<path d="M${f2(760 + 300 * sw)},0 L${f2(960 + 300 * sw)},0 L${f2(bx + 260)},1520 L${f2(bx - 260)},1520 Z" fill="#fff6c8" fill-opacity="0.07"/>`;
  s += `<ellipse cx="380" cy="1560" rx="120" ry="20" fill="#000" fill-opacity="0.4"/>` + bigFlag(330, 1580, l);
  return c.open + s + dust(l, 1920, 22, "#e8ffd8") + c.close + SHADE(760, 0.55); }

// ---------- #5 · Crouch, Inglaterra 2006: o gol e a dança do robô (poses em "quatros", travadas) ----------
function robot(k) { const st = Math.floor(k / 5) % 4, P = [
    { upN: -90, foreN: 90, upF: 90, foreF: -90, headRot: 8 }, { upN: -20, foreN: -70, upF: 20, foreF: 70, headRot: -8 },
    { upN: 90, foreN: -90, upF: -90, foreF: 90, headRot: 8 }, { upN: 20, foreN: 70, upF: -20, foreF: -70, headRot: -8 }][st];
  return PZ({ ...REST, ...P, hip: [X0, 1560 - 24 - 335 + (st % 2) * 10], lean: 0, handN: "open", handF: "open", face: { mouth: "press", brow: 0.2, look: [4, 0] } }); }
function shCrouch(l, len, kR) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1300), rob = l >= kR, k = l - kR;
  let s = arena(l, COLS_ENG, { y0: 300, h: 600, jump: rob ? 1.2 : 0.5, boards: ["#c8102e", "#1b2a4e", "#1c2a4a"] });
  if (!rob) s += goalBeat(l, kR - 8, C.crouch);
  else { s += whoV("front", { armL: [20 + 130 * BZ.out(clamp(k / 8)), 8], armR: [20 + 130 * BZ.out(clamp(k / 8)), 8], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.eng2, 860, 1990, 0.9);
    s += whoV("side", robot(k), C.crouch, 430, 2000, 1.08); }
  return c.open + s + c.close + SHADE(800, 0.55) + (rob ? bigWord("ROBOT", k - 2, "#b8f135", 1560, 170) : "") + rankBadge(5, l); }

// ---------- #4 · Klinsmann 1994: torcida com plaquinhas de nota · o gol · o mergulho de barriga no gramado ----------
function scoreCards(l, y0 = 980, on = 0) { let s = ""; const V = ["9.5", "10", "9.0", "10", "9.8", "10"];
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180, y = y0 + (i % 2) * 40 - 40 * on * Math.abs(Math.sin(l * 0.3 + i)), r = 6 * Math.sin(l * 0.2 + i);
    s += `<g transform="translate(${x} ${f2(y)}) rotate(${f2(r)})"><rect x="-8" y="0" width="16" height="140" fill="#3a2a1a"/><rect x="-80" y="-110" width="160" height="120" rx="8" fill="#f4f4f0" stroke="#0b0d14" stroke-width="7"/><text y="-20" font-family="Barlow Condensed" font-weight="800" font-size="78" text-anchor="middle" fill="#0b0d14">${V[i]}</text></g>`; }
  return s; }
function shKlins(l, len, kG, kD) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), dive = l >= kD, k = l - kD;
  let s = arena(l, COLS_94, { y0: 280, h: 600, jump: dive ? 1.2 : 0.4, day: true, boards: ["#14204a", "#3a5a9a", "#1c2a4a"] });
  s += scoreCards(l, 1000, dive ? 1 : 0);
  if (l < kG - 22) { s += whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 3 * Math.sin(l * 0.06), face: { mouth: "press", brow: 0.3, look: [-4, 0] } }, C.klins, 540, 2090, 1.1); }
  else if (!dive) s += goalBeat(l - (kG - 22), 22, C.klins, { gy: 1720 });
  else { const u = BZ.out(clamp(k / 10)), slide = Math.min(k, 30) * 9 * Math.exp(-Math.max(0, k - 10) / 30);
    s += whoV("front", { armL: [20 + 140 * u, 8], armR: [20 + 140 * u, 8], handL: "open", handR: "open", face: { mouth: "grin", brow: 0.8 } }, C.tm2, 930, 1840, 0.72);
    const x = 250 + 80 * u + slide * 0.4, y = 1600 + 140 * BZ.in(clamp(k / 8)) - 120 * Math.sin(Math.PI * clamp(k / 8));
    s += `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(80 * u)}) translate(${f2(-x)} ${f2(-y)})">` + who("side", PZ({ ...REST, upN: -170, foreN: -10, upF: -160, foreF: -10, handN: "open", handF: "open", headRot: 20 * u, face: { mouth: "grin", eyes: "happy", brow: 0.8 } }), C.klins, x, y + 210, 0.82, { shadow: false }) + `</g>`;
    if (k > 8) for (let i = 0; i < 8; i++) { const R = rng(7600 + i), a = clamp((k - 8) / 14); s += `<circle cx="${f2(x - 260 - R() * 220 * a)}" cy="${f2(1790 - R() * 70 * a)}" r="${f2(4 + R() * 6)}" fill="#cfe9c0" fill-opacity="${f2(0.6 * (1 - a))}"/>`; }
    }
  return c.open + s + c.close + SHADE(800, 0.55) + (dive ? bigWord("ON PURPOSE", k - 6, "#b8f135", 1560, 150) : "") + rankBadge(4, l); }

// ---------- #3 · Bebeto, Copa de 94: o gol · ele e dois companheiros ninando o bebê que não está lá ----------
function shBebeto(l, len, kG, kR) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1300), rock = l >= kR, k = l - kR;
  let s = arena(l, COLS_BRA, { y0: 280, h: 620, jump: l >= kG ? 1.3 : 0.5, day: true, boards: ["#009b3a", "#f7d117", "#1f3f8a"] });
  if (l < kG - 30) { s += whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 2 * Math.sin(l * 0.05), face: { mouth: "smile", brow: 0.5, look: [0, -2] } }, C.bebeto, 540, 2090, 1.1);
    const u = BZ.out(clamp(l / 10)); s += `<g transform="translate(820 820) scale(${f2(u)})"><circle r="110" fill="#f4f4f0" stroke="#0b0d14" stroke-width="8"/><path d="M-40,-20 q40,-60 80,0 q-10,60 -40,60 q-30,0 -40,-60 Z" fill="#f2c9a4" stroke="#0b0d14" stroke-width="6"/><circle cx="-14" cy="0" r="5" fill="#0b0d14"/><circle cx="14" cy="0" r="5" fill="#0b0d14"/><path d="M-60,40 q60,50 120,0" stroke="#7fb8e6" stroke-width="16" fill="none"/></g>`; }
  else if (!rock) s += goalBeat(l - (kG - 30), 26, C.bebeto, { gy: 1720 });
  else { const w = Math.sin((2 * Math.PI * k) / 20), up = BZ.out(clamp(k / 6));   // ninar (de lado, os três em fila): braços dobrados à frente, balançando
    const cradle = (ph) => { const r = Math.sin(ph) * up; return PZ({ ...REST, lean: 4 + 3 * r, upN: -30 + 22 * r, foreN: -80 - 16 * r, upF: -40 + 22 * r, foreF: -80 - 16 * r, handN: "open", handF: "open", headRot: 10 + 6 * r, face: { mouth: "smile", eyes: "happy", brow: 0.7, look: [4, 3] } }); };
    s += whoV("side", cradle((2 * Math.PI * k) / 20 + 0.6), C.br3, 760, 1880, 0.78) + whoV("side", cradle((2 * Math.PI * k) / 20 + 0.3), C.br2, 560, 1940, 0.86) + whoV("side", cradle((2 * Math.PI * k) / 20), C.bebeto, 330, 2010, 0.95);
    s += Array.from({ length: 3 }, (_, i) => `<path d="M${f2(520 + 60 * w + i * 40)},${f2(1290 - ((k * 2 + i * 30) % 90))} q10,-14 20,0 q10,-14 20,0 l-20,24 Z" fill="#ff7aa8" fill-opacity="${f2(0.7 * (1 - ((k * 2 + i * 30) % 90) / 90))}"/>`).join(""); }
  return c.open + s + c.close + SHADE(800, 0.55) + rankBadge(3, l); }

// ---------- #2 · Tardelli, final de 82: o gol · ele corre gritando, punhos fechados, câmera recuando à frente dele ----------
function shTardelli(l, len, kG, kS) {
  const scream = l >= kS, k = l - kS, c = camBlock(l, len, [{ s0: scream ? 1.12 : 1.0, s1: scream ? 1.0 : 1.05 }], 540, scream ? 1000 : 1300);
  let s = arena(l, COLS_ITA, { y0: 260, h: 620, jump: l >= kG ? 1.4 : 0.5, boards: ["#2b5fb3", "#0b8a3e", "#1c2a4a"] });
  if (!scream) s += goalBeat(l, kG, C.tardelli, { gy: 1720 });
  else { const sh = Math.sin(k * 1.1) * 6, run = Math.sin((2 * Math.PI * k) / 10);
    s += `<g transform="translate(${f2(sh)} 0)">` + whoV("front", { bob: -14 * Math.abs(run), armL: [30 + 20 * run, 100 + 20 * run], armR: [30 - 20 * run, 100 - 20 * run], handL: "fist", handR: "fist", headRot: 10 * Math.sin(k * 0.35), face: { mouth: "o", eyes: "closed", brow: 0.9 } }, C.tardelli, 540, 900 + 700 * 1.9, 1.9, { close: true }) + `</g>`;
    for (let i = 0; i < 3; i++) { const a = ((k + i * 8) % 24) / 24; s += `<path d="M${f2(540 - 260 - 160 * a)},${f2(1180 - 60 * a)} q-30,-40 0,-80 M${f2(540 + 260 + 160 * a)},${f2(1180 - 60 * a)} q30,-40 0,-80" stroke="#f4f4f0" stroke-width="10" fill="none" stroke-opacity="${f2(0.7 * (1 - a))}" stroke-linecap="round"/>`; } }
  return c.open + s + c.close + flashRect(l >= kG && l - kG < 8 ? 0.2 * (1 - (l - kG) / 8) : 0) + SHADE(800, 0.55) + rankBadge(2, l); }

// ---------- #1 · Milla, Itália 90: 38 anos · o gol · corre à bandeirinha · dança (dia, arquibancada verde-vermelho-amarela) ----------
const G = 1560, H = G - 24 - 335;
const dance = (k) => { const w = Math.sin((2 * Math.PI * k) / 12), w2 = Math.sin((2 * Math.PI * k) / 6);
  return PZ({ ...REST, hip: [X0 + 30 * w, H + 14 + 8 * Math.abs(w2)], lean: 10 * w, footN: [X0 + 70, G], footF: [X0 - 70, G], upN: -146 + 6 * w2, foreN: -28, upF: 18, foreF: -96, handN: "open", handF: "open", headRot: 6 * w, face: { mouth: "smile", brow: 0.6, look: [3, -2] } }); };
function cornerFlag(x, y, s, l) { const w = 10 * Math.sin(l * 0.4); return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-560" width="12" height="560" fill="#f4f4f0" stroke="#333" stroke-width="3"/><path d="M6,-560 L${f2(150 + w)},${f2(-510 + w * 0.5)} L6,-450 Z" fill="#f6d21a" stroke="#6b5600" stroke-width="4"/></g>`; }
function shMilla(l, len, kG, kF, kD) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1350);
  let s = arena(l, COLS_CMR, { y0: 280, h: 640, jump: l >= kG ? 1.3 : 0.4, day: true, boards: ["#0c7a3a", "#c8202a", "#f6d21a"] });
  if (l < kG - 26) { s += whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 2 * Math.sin(l * 0.05), face: { mouth: "smile", brow: 0.4 } }, C.milla, 540, 2090, 1.1);
    const u = BZ.out(clamp((l - 4) / 8)); s += `<g transform="translate(830 860) scale(${f2(u)})"><circle r="120" fill="#0b0d14" fill-opacity="0.8" stroke="#f6d21a" stroke-width="10"/><text y="40" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="120" text-anchor="middle" fill="#f6d21a">38</text></g>`; }
  else if (l < kF) s += goalBeat(l - (kG - 26), 26, C.milla, { gy: 1720 });
  else { s += `<path d="M0,1760 L1080,1620" stroke="#f4f4f0" stroke-width="10"/><path d="M820,1660 L820,1920" stroke="#f4f4f0" stroke-width="10"/>` + cornerFlag(820, 1660, 1.0, l);
    const run = BZ.io(clamp((l - kF) / (kD - kF))), x = 120 + (560 - 120) * run;
    s += l < kD ? who("side", runPose((2 * Math.PI * l) / 10, X0, { lean: 14 }), C.milla, x, 1760, 0.95) : who("side", dance(l - kD), C.milla, 560, 1760, 0.95);
    if (l >= kD) s += confetti(l - kD, ["#0c7a3a", "#c8202a", "#f6d21a"], 75, 50, 1); }
  return c.open + s + c.close + SHADE(800, 0.55) + (l >= kD + 30 ? bigWord("NEVER DONE IT BEFORE", l - kD - 30, "#f2c400", 1500, 110) : "") + rankBadge(1, l); }

const HOOK = ["CRAZIEST CELEBRATIONS.|WAIT FOR #1", 4];
const S = { c5: q(3.6), c4: q(8.9), c3: q(15.9), c2: q(23.0), gap: q(27.75), c1: q(28.55), end: q(36.8) };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.c5) { sc = shHook(f, S.c5); tx = textStatic(HOOK[0], HOOK[1], { size: 120, y: 430, maxW: 900 }); }
  else if (f < S.c4) sc = shCrouch(f - S.c5, S.c4 - S.c5, q(T_ROBOT) - S.c5);
  else if (f < S.c3) sc = shKlins(f - S.c4, S.c3 - S.c4, q(T_SCORE4) - S.c4, q(T_DIVE) - S.c4);
  else if (f < S.c2) sc = shBebeto(f - S.c3, S.c2 - S.c3, q(T_SCORE3) - S.c3, q(T_ROCK) - S.c3);
  else if (f < S.gap) sc = shTardelli(f - S.c2, S.gap - S.c2, q(T_SCORE2) - S.c2 + 12, q(T_SCREAM) - S.c2);
  else if (f < S.c1) { const l = f - S.gap; sc = shHook(l + 40, S.c1 - S.gap, 1.0, 1.22) + darken(0.35 * BZ.out(clamp(l / 6))) + bigWord("#1", l, "#f2c400", 1120, 300); }   // 0,55 s de silêncio: a bandeirinha, "#1"
  else if (f < S.end) sc = shMilla(f - S.c1, S.end - S.c1, q(T_SCORE1) - S.c1, q(T_FLAG) - S.c1, q(T_DANCE) - S.c1);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao quadro 0 (loop)
  if (f >= S.c5 && f < S.end) sc += darken(0.04);
  if (f < S.end && f >= S.c5 && !(f >= S.gap && f < S.c1)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("AGREE WITH #1?|MILLA… OR TARDELLI?", 2, l, { size: 104, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
