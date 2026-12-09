// Football Mythos · #39 "Why Zidane Couldn't Stop France's Worst World Cup" — PRINCIPAL (~38 s, loop, megastar + herói ausente)
// 26/05/2002, Suwon: França 3–2 Coreia do Sul (amistoso); Zidane sente a coxa esquerda e sai antes do intervalo, gelo na coxa; 5 dias antes da estreia.
// Perde Senegal (0–1, 31/05) e Uruguai (0–0); volta contra a Dinamarca com a coxa enfaixada (0–2). França eliminada sem gol.
// v1 (09/12, animador-lote3) nos critérios v2.1. Adversários aparecem só no placar e nas bandeiras da torcida (sem uniformes que não conferi).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, trophy } from "./fm2.mjs";
import { REST, PZ, runPose } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Their king got hurt in a friendly.", "2002. France arrive as world and European champions.", "The favourites.",
  "Five days before the opener, a warm-up against South Korea. He pulls up.", "A torn thigh muscle. He'll miss the first two games.",
  "Game one: Senegal, at their first World Cup. France lose 1–0.", "Game two: Uruguay. 0–0. Still no goal.",
  "Game three. They rush him back, thigh strapped. Denmark win 2–0.", "The champions go home without scoring a single goal.", "With a fit Zidane: champions again, or out anyway?"];
export const PLAN = [[0.08, 2.3], [2.7, 7.34], [7.74, 8.24], [8.64, 13.0], [13.4, 16.18], [16.58, 21.08], [21.48, 24.78], [25.18, 29.8], [30.2, 33.66], [34.06, 37.58]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).zidane, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).zidane; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
export let TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), loopAt: N };
export const FREEZE = [];
export const HOLDS = [];
export let DOODLE = 0;
const C = castL1Plain("p39_zidane");

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(3900 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 4, 1, 10, 4, 8, 4, 8, 4, 99];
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

// ---------- cenários (3 camadas): arquibancada de pontinhos · placas de LED lisas · gramado ----------
function boards(y, l, cols = ["#1a3c8f", "#d0213a", "#1c2a4a"]) { return Array.from({ length: 7 }, (_, i) => { const c = cols[(i + Math.floor(l / 30)) % cols.length];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(390 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const ST = (cols, o = {}) => ({ cols, sky: o.day ? ["#3f6fa8", "#a9c8e0"] : ["#05070f", "#141a30"], night: !o.day, standCol: o.day ? "#5a5a62" : "#0b0d14", ...o });
const arena = (l, cols, o = {}) => { const y0 = o.y0 ?? 300, h = o.h ?? 600, g = o.gy ?? y0 + h + 70; return stadium(l, ST(cols, { y0, h, jump: o.jump ?? 0.4, day: o.day })) + boards(g, l, o.boards) + pitch(g, o.px ?? 0); };
const COLS_FR = ["#1a3c8f", "#f4f4f0", "#d0213a", "#16181a", "#1a3c8f"];
const COLS_KR = ["#d0213a", "#f4f4f0", "#d0213a", "#16181a", "#1a3c8f"];
const COLS_SEN = ["#0b8a3e", "#f2cf1a", "#d0213a", "#1a3c8f", "#f4f4f0", "#16181a"];
const COLS_URU = ["#7fb8e6", "#f4f4f0", "#1a3c8f", "#16181a", "#f2cf1a"];
const COLS_DEN = ["#d0213a", "#f4f4f0", "#d0213a", "#1a3c8f", "#16181a"];
const score = (x, y, w, txt, l = 0, col = "#f4f4f0") => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.4)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.4 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.27)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.18)}" text-anchor="middle" fill="${col}" opacity="${f2(0.88 + 0.12 * Math.sin(l * 0.3))}">${txt}</text>`;

// ---------- 0 · gancho: Zidane sentado no banco, sério, a bolsa de gelo na coxa (push-in no gelo) ----------
function benchBg(l) { let s = arena(l, COLS_KR, { y0: 240, h: 560, jump: 0.3, gy: 880, boards: ["#d0213a", "#1a3c8f", "#1c2a4a"] });
  s += `<path d="M-40,520 L1120,470 L1120,490 L-40,546 Z" fill="#c9d4e6" fill-opacity="0.18" stroke="#8a96aa" stroke-width="4"/>` + [60, 380, 700, 1020].map((x) => `<rect x="${x}" y="${490 - (x / 1080) * 50}" width="12" height="900" fill="#1a1f2c"/>`).join("");
  for (let i = -1; i < 5; i++) { const x = 80 + i * 290; s += `<rect x="${x}" y="1040" width="250" height="560" rx="40" fill="#22262f" stroke="#0b0d14" stroke-width="8"/><rect x="${x + 22}" y="1060" width="206" height="420" rx="30" fill="#2e333e"/>`; }
  return s + `<rect y="1560" width="1080" height="360" fill="#14171e"/>`; }
function iceBag(x, y, s, l) { let o = `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)}) rotate(${f2(-8 + 2 * Math.sin(l * 0.07))})"><path d="M-170,-60 C-150,-120 150,-130 175,-60 C200,20 170,90 0,100 C-170,95 -200,20 -170,-60 Z" fill="#cfe6f7" fill-opacity="0.85" stroke="#5f8fb4" stroke-width="8"/>`;
  for (let i = 0; i < 7; i++) { const R = rng(70 + i); o += `<rect x="${f2(-130 + R() * 240)}" y="${f2(-70 + R() * 110)}" width="54" height="48" rx="10" fill="#ffffff" fill-opacity="0.75" stroke="#9cc3e0" stroke-width="4" transform="rotate(${f2(R() * 40 - 20)})"/>`; }
  return o + `<path d="M-60,-110 L60,-110 L40,-70 L-40,-70 Z" fill="#5f8fb4"/><ellipse cx="-60" cy="-20" rx="40" ry="16" fill="#fff" fill-opacity="0.5"/></g>`; }
function shHook(l, len, s0, s1) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1500);
  let s = benchBg(l) + whoV("front", { armL: [8, 30], armR: [8, 30], headRot: -4 + 1.5 * Math.sin(l * 0.05), face: { mouth: "press", brow: -0.6, look: [0, 5] } }, C.zidane, 540, 940 + 700 * 2.2, 2.2, { close: true });
  s += `<rect y="1700" width="1080" height="220" fill="#1a3c8f"/><rect y="1700" width="1080" height="10" fill="#0a1a48"/>` + iceBag(560, 1760, 1.25, l);
  return c.open + s + dust(l, 1920, 16, "#cfe6f7") + c.close + SHADE(760, 0.6); }

// ---------- 1 · 2002: a França posada, os dois troféus atrás (campeã do mundo e da Europa) ----------
function shChamps(l, len, kFav) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07, y0: 0, y1: -20 }], 540, 1200), fav = clamp((l - kFav) / 6);
  let s = arena(l, COLS_FR, { y0: 300, h: 640, jump: 0.8 }) + `<rect width="1080" height="1920" fill="#0b0d14" fill-opacity="0.15"/>`;
  s += `<ellipse cx="540" cy="900" rx="420" ry="200" fill="url(#glow)" fill-opacity="${f2(0.5 + 0.2 * fav)}"/>` + trophy(380, 820, 1.1, "#f2c94c", "#fff6c8", "#9a7420") + trophy(700, 840, 1.0, "#d9dde3", "#ffffff", "#7d8691");
  const pose = (k) => ({ armL: [14, 10], armR: [14, 10], headRot: 2 * Math.sin(l * 0.05 + k), face: { mouth: "smile", brow: 0.5 } });
  s += whoV("front", pose(0), C.fr2, 190, 2010, 0.95) + whoV("front", pose(1), C.fr4, 890, 2010, 0.95) + whoV("front", pose(2), C.fr3, 360, 2090, 1.05) + whoV("front", pose(3), C.zidane, 700, 2110, 1.1);
  return c.open + s + c.close + SHADE(800, 0.55) + (l >= kFav ? bigWord("FAVOURITES", l - kFav, "#b8f135", 1560, 150) : ""); }

// ---------- 2 · amistoso contra a Coreia do Sul: ele corre, freia, leva a mão à coxa ----------
function shWarmup(l, len) {
  const kStop = Math.round(len * 0.62), stop = l >= kStop, k = l - kStop, c = camBlock(l, len, [{ s0: 1.0, s1: stop ? 1.12 : 1.04 }], 600, 1300);
  const px = stop ? -kStop * 3 : -l * 3; let s = arena(l, COLS_KR, { y0: 280, h: 600, jump: 0.5, px: px * 0.5, boards: ["#d0213a", "#1a3c8f", "#1c2a4a"] });
  s += score(660, 760, 340, "FRA – KOR", l) + `<text x="830" y="${760 + 340 * 0.37}" font-family="Barlow Condensed" font-weight="800" font-size="40" text-anchor="middle" fill="#f2c400">FRIENDLY</text>`;
  const xz = stop ? 520 : 300 + Math.min(l, kStop) * 2;
  if (!stop) { s += whoV("side", runPose((2 * Math.PI * l) / 11, 470, { lean: 12 }), C.kr1, xz - 260, 1960, 1.0); s += whoV("side", runPose((2 * Math.PI * l) / 10 + 1, 470, { lean: 12 }), C.zidane, xz, 1980, 1.05); s += bola(xz + 120, 1930, 30, { ground: 1960, ang: l * 14 }); }
  else { const b = BZ.out(clamp(k / 6));
    s += whoV("side", runPose(0.4, 470, { lean: 4 }), C.kr1, xz - 360, 1960, 1.0);
    s += whoV("side", PZ({ ...REST, lean: 18 * b, upN: 30 * b, foreN: -70 * b, handN: "open", upF: 10, foreF: -20, headRot: 14 * b, face: { mouth: "press", brow: -0.9, eyes: k > 4 ? "closed" : undefined } }), C.zidane, xz, 1980, 1.05);
    s += bola(xz + 260 + 6 * Math.min(k, 20), 1930, 30, { ground: 1960, ang: Math.min(k, 20) * 6 }); }
  return c.open + s + c.close + flashRect(stop && k < 4 ? 0.15 * (1 - k / 4) : 0) + SHADE(800, 0.5) + (stop ? bigWord("5 DAYS LEFT", k - 6, "#b8f135", 1560, 140) : ""); }

// ---------- 3 · a coxa: close na coxa com a faixa, o pulso vermelho da lesão ----------
function shThigh(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1150), pulse = 0.5 + 0.5 * Math.sin(l * 0.35);
  let s = `<radialGradient id="thB" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#1d2433"/><stop offset="1" stop-color="#07090e"/></radialGradient><rect width="1080" height="1920" fill="url(#thB)"/>`;
  s += `<rect y="1500" width="1080" height="420" fill="#14171e"/><rect x="-40" y="760" width="1160" height="120" fill="#22262f"/>`;   // banco ao fundo (meio)
  s += `<path d="M-60,820 L380,880 L330,1330 L-60,1300 Z" fill="#f4f4f0" stroke="#0b0d14" stroke-width="10"/><path d="M-60,1240 L340,1270" stroke="#1a3c8f" stroke-width="18"/>`;   // calção
  s += `<path d="M330,900 C560,930 780,990 900,1050 C990,1100 1010,1220 950,1290 C860,1340 640,1330 330,1320 Z" fill="#c58c62" stroke="#0b0d14" stroke-width="10"/>`;   // coxa até o joelho
  s += `<path d="M900,1220 C960,1260 980,1360 960,1520 L1000,1920 L820,1920 L830,1500 C840,1400 850,1320 900,1220 Z" fill="#b97f56" stroke="#0b0d14" stroke-width="10"/><path d="M820,1700 L1010,1700 L1020,1920 L815,1920 Z" fill="#d0213a" stroke="#0b0d14" stroke-width="8"/>`;   // canela e meião
  s += `<path d="M900,1130 q40,40 30,90" fill="none" stroke="#8a5a3a" stroke-width="6" stroke-opacity="0.6"/>`;
  const wrap = BZ.io(clamp((l - 4) / 30)); for (let i = 0; i < 6; i++) { const u = clamp(wrap * 6 - i); if (u <= 0) continue; const x0 = 400 + i * 80;
    s += `<path d="M${x0},${f2(950 + i * 14)} L${x0 + 66},${f2(960 + i * 16)} L${x0 + 66},${f2(1310 + i * 2)} L${x0},${f2(1316)} Z" fill="#f1ede2" stroke="#b9b3a3" stroke-width="5" opacity="${f2(u)}"/>`; }
  s += `<ellipse cx="620" cy="1140" rx="${f2(140 + 40 * pulse)}" ry="${f2(90 + 20 * pulse)}" fill="#e0261c" fill-opacity="${f2(0.16 + 0.22 * pulse)}"/>`;
  return c.open + s + dust(l, 1920, 12, "#cfe6f7") + c.close + SHADE(760, 0.55); }

// ---------- 4/5 · jogos 1 e 2: o placar no telão, a torcida adversária com bandeiras, um francês de mãos na cabeça ----------
function flags(l, cols, n = 5) { let s = ""; for (let i = 0; i < n; i++) { const x = 120 + i * 210, y = 760 + (i % 2) * 90, w = Math.sin(l * 0.3 + i) * 26, c3 = cols[i % cols.length];
  s += `<path d="M${x},${y} L${x},${y - 200}" stroke="#14171e" stroke-width="7"/><path d="M${x},${y - 200} q55,${f2(-16 + w)} 120,0 l0,80 q-62,${f2(16 - w)} -120,0 Z" fill="${c3[0]}"/><path d="M${x + 40},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[1]}"/><path d="M${x + 80},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[2]}"/>`; } return s; }
function shGame(l, len, cols, flagCols, scoreTxt, big, M, o = {}) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1250), kB = Math.round(len * 0.55), dn = BZ.out(clamp((l - kB + 6) / 10));
  let s = arena(l, cols, { y0: 280, h: 640, jump: 1.2 * (l > kB ? 1 : 0.4) }) + flags(l, flagCols) + score(340, 800, 400, scoreTxt, l);
  s += whoV("front", { armL: [150 * dn + 10, 120 * dn], armR: [150 * dn + 10, 120 * dn], headRot: -6 * dn, face: { mouth: dn > 0.5 ? "o" : "press", brow: -0.7 * dn, look: [0, -3] } }, M, 540, 2150, 1.25);
  if (o.ball) { const t = clamp((l - 10) / 20); if (t > 0 && t < 1) s += bola(200 + 700 * t, 1500 - 300 * Math.sin(Math.PI * t), 34, { ground: 1700, ang: l * 12 }); }
  return c.open + s + c.close + SHADE(800, 0.55) + (l >= kB ? bigWord(big, l - kB, "#f4f4f0", 1560, 170) : ""); }

// ---------- 6 · jogo 3: ele volta mancando, a coxa enfaixada; 0–2 ----------
function shLimp(l, len) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), kB = Math.round(len * 0.62), ph = (2 * Math.PI * l) / 18;
  let s = arena(l, COLS_DEN, { y0: 300, h: 620, jump: l > kB ? 1.1 : 0.4 }) + score(600, 780, 380, l > kB ? "FRA 0–2 DEN" : "FRA 0–0 DEN", l);
  const x = 300 + Math.min(l, kB) * 1.6, limp = Math.abs(Math.sin(ph)) * 10;
  s += whoV("side", PZ({ ...REST, hip: [470, 1560 - 24 - 335 + limp], lean: 4 + 6 * Math.abs(Math.sin(ph)), footN: [470 + 40 * Math.sin(ph), 1536], footF: [470 - 30 * Math.sin(ph), 1536], upN: 8, foreN: -14, headRot: 6, face: { mouth: "press", brow: -0.6 } }), C.zidane, x, 1990, 1.2);
  s += `<rect x="${f2(x - 34)}" y="${f2(1990 - 1.2 * 300 + limp * 1.2)}" width="78" height="44" rx="14" fill="#f1ede2" stroke="#b9b3a3" stroke-width="5" opacity="0.95"/><path d="M${f2(x - 30)},${f2(1990 - 1.2 * 300 + 22 + limp * 1.2)} l70,0" stroke="#b9b3a3" stroke-width="3"/>`;   // faixa na coxa
  return c.open + s + c.close + SHADE(800, 0.55) + (l >= kB ? bigWord("0–2", l - kB, "#f4f4f0", 1560, 190) : ""); }

// ---------- 7 · o rosto dele, o placar final da campanha: 0 gols ----------
function shFace(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08 }], 540, 900);
  let s = sat(0.55, arena(l, COLS_FR, { y0: 240, h: 600, jump: 0.05 })) + `<rect width="1080" height="1920" fill="#05070c" fill-opacity="0.35"/>`;
  s += whoV("front", { armL: [6, 8], armR: [6, 8], headRot: -3, face: { mouth: "sad", brow: -0.9, look: [0, 6] } }, C.zidane, 540, 900 + 700 * 2.3, 2.3, { close: true });
  return c.open + s + c.close + SHADE(760, 0.5) + bigWord("0 GOALS", l - 8, "#b8f135", 1560, 180); }

const HOOK = ["THE KING WAS|MISSING", 3];
const S = {};
S.champs = q(SEG[1][0]) - 4; S.warm = q(SEG[3][0]) - 4; S.thigh = q(SEG[4][0]) - 3; S.g1 = q(SEG[5][0]) - 3; S.g2 = q(SEG[6][0]) - 3; S.g3 = q(SEG[7][0]) - 3; S.face = q(SEG[8][0]) - 3; S.end = q(SEG[9][0]) - 4;
TL = { ...TL, qOn: q(QA) - 6, virada: S.warm, silence: [S.face - 6, S.face - 5] };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.champs) { sc = shHook(f, S.champs, 1.0, 1.06); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.warm) sc = shChamps(f - S.champs, S.warm - S.champs, q(SEG[2][0]) - S.champs);
  else if (f < S.thigh) sc = shWarmup(f - S.warm, S.thigh - S.warm);
  else if (f < S.g1) sc = shThigh(f - S.thigh, S.g1 - S.thigh);
  else if (f < S.g2) sc = shGame(f - S.g1, S.g2 - S.g1, COLS_SEN, [["#0b8a3e", "#f2cf1a", "#d0213a"]], "FRA 0–1 SEN", "0–1", C.fr2);
  else if (f < S.g3) sc = shGame(f - S.g2, S.g3 - S.g2, COLS_URU, [["#7fb8e6", "#f4f4f0", "#7fb8e6"]], "FRA 0–0 URU", "0–0", C.fr3);
  else if (f < S.face) sc = shLimp(f - S.g3, S.face - S.g3);
  else if (f < S.end) sc = shFace(f - S.face, S.end - S.face);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao gelo do quadro 0 (loop)
  if (f < S.end && f >= S.champs) { sc += darken(0.03); if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("WITH A FIT ZIDANE:|CHAMPIONS AGAIN?|OR OUT ANYWAY?", 4, l, { size: 104, y: 430, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
