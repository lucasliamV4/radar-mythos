// Football Mythos · #18 "Zidane's Last Game" — PRINCIPAL (~36 s, loop, megastar + minuto final)
// Final da Copa 2006, Olympiastadion (Berlim), 09/07/2006: já anunciado como o último jogo da carreira; pênalti de cavadinha aos 7' (bate no travessão e entra);
// a Itália empata; na prorrogação a cabeçada dele é defendida; perto do fim um zagueiro puxa a camisa, troca de palavras, ele se afasta, volta, expulsão (110').
// Sai passando ao lado da taça. A Itália vence nos pênaltis (5–3). Ele nunca mais joga.
// v1 (10/12, animador-lote3) nos critérios v2.1. França de branco (camisa da final, não azul como dizia o roteiro), Itália de azul com calção branco.
// Ninguém além de Zidane é identificável; o choque em si não aparece (corte para o silêncio e depois o cartão).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti, trophy, shake } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["His last game. One sentence ended it.", "Berlin, 2006. The World Cup final. He's already said it: this is his last match.", "Minute 7. Penalty. He chips it. Off the bar… and in.",
  "Italy equalize. Extra time. His header… saved.", "Minutes from the end. A defender pulls his shirt. Words. He walks away.", "Then he turns back.",
  "Red card. He walks past the trophy. He never plays again.", "Italy win on penalties. Was Zidane right, or wrong? Were you watching?"];
export const PLAN = [[0.08, 3.16], [3.66, 9.74], [10.24, 14.24], [14.74, 18.6], [19.1, 23.86], [24.61, 25.95], [27.0, 30.42], [31.12, 35.41]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).zidane06, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).zidane06; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// tempos dentro das falas (trechos medidos no wav montado)
const T_KICK = 11.9, T_BAR = 12.7, T_IN = 14.0, T_HEAD = 17.4, T_SAVE = 18.06, T_PULL = 20.55, T_WORDS = 22.38, T_AWAY = 23.18, T_TURN = 24.62, T_HUSH = 25.96, T_RED = 27.0, T_NEVER = 29.32, T_ASK = 32.94;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(T_ASK) - 6, loopAt: N, virada: q(T_RED), silence: [q(T_HUSH), q(T_RED)] };
export const FREEZE = [];
export const HOLDS = [[q(T_ASK) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p18_zidane06");

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(1800 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 4, 5, 3, 6, 3, 1, 99];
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

// ---------- cenário: Olympiastadion à noite (3 camadas) ----------
// fundo: arquibancada de pontinhos azul (Itália) e branco/azul/vermelho (França), anel de teto claro e refletores ·
// meio: placas de LED lisas · chão: gramado com faixas em perspectiva e tufos
const COLS = ["#1f4fa8", "#f4f4f0", "#1a3c8f", "#d0213a", "#0b8a3e", "#16181a", "#1f4fa8", "#f4f4f0"];
const OLY = (o = {}) => ({ cols: COLS, sky: ["#04060d", "#141a30"], night: true, standCol: "#0b0d14", ...o });
const roof = (y0) => `<path d="M-40,${y0 - 120} L1120,${y0 - 120} L1120,${y0 - 70} L-40,${y0 - 70} Z" fill="#c9cdd6" fill-opacity="0.22"/><rect y="${y0 - 76}" width="1080" height="6" fill="#ffe3a8" fill-opacity="0.6"/>` +
  Array.from({ length: 10 }, (_, i) => `<path d="M${i * 120 + 10},${y0 - 120} L${i * 120 + 40},${y0 - 70}" stroke="#8a93a6" stroke-width="5" stroke-opacity="0.5"/>`).join("");
function boards(y, l, cols = ["#1a3c8f", "#1f4fa8", "#1c2a4a"]) { return Array.from({ length: 7 }, (_, i) => { const c = cols[(i + Math.floor(l / 30)) % cols.length];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(1810 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const oly = (l, o = {}) => { const y0 = o.y0 ?? 320, h = o.h ?? 600, g = o.gy ?? y0 + h + 70; return stadium(l, OLY({ y0, h, jump: o.jump ?? 0.4 })) + roof(y0) + boards(g, l, o.boards) + pitch(g, o.px ?? 0); };
const score = (x, y, w, txt, l = 0, col = "#f4f4f0", sub = "") => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.42)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.42 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * (sub ? 0.24 : 0.28))}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.18)}" text-anchor="middle" fill="${col}" opacity="${f2(0.88 + 0.12 * Math.sin(l * 0.3))}">${txt}</text>` +
  (sub ? `<text x="${x + w / 2}" y="${f2(y + w * 0.36)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.085)}" text-anchor="middle" fill="#f2c400">${sub}</text>` : "");
function flags(l, y0 = 760) { let s = ""; const P = [["#1a3c8f", "#f4f4f0", "#d0213a"], ["#0b8a3e", "#f4f4f0", "#d0213a"]];
  for (let i = 0; i < 5; i++) { const x = 120 + i * 210, y = y0 + (i % 2) * 90, w = Math.sin(l * 0.3 + i) * 26, c3 = P[i % 2];
    s += `<path d="M${x},${y} L${x},${y - 200}" stroke="#14171e" stroke-width="7"/><path d="M${x},${y - 200} q55,${f2(-16 + w)} 120,0 l0,80 q-62,${f2(16 - w)} -120,0 Z" fill="${c3[0]}"/><path d="M${x + 40},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[1]}"/><path d="M${x + 80},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[2]}"/>`; } return s; }

// ---------- 0 · gancho = capa: Zidane de costas (#10) passando ao lado da taça no pedestal, rumo ao túnel ----------
// fundo: arquibancada escurecida · meio: túnel iluminado à direita e o pedestal com a taça dourada · frente: ele de costas, andando
function trophyWalk(l, len, s0 = 1.0, s1 = 1.06, o = {}) {
  const c = camBlock(l, len, [{ s0, s1, x0: 0, x1: -18 }], 540, 1250), ph = (2 * Math.PI * (l + (o.ph ?? 0))) / 26;
  let s = sat(0.75, oly(l, { y0: 260, h: 600, jump: 0.15, gy: 930 })) + `<rect width="1080" height="1920" fill="#05070c" fill-opacity="0.38"/>`;
  s += `<path d="M840,700 L1080,640 L1080,1260 L840,1200 Z" fill="#20242e"/><path d="M880,760 L1080,720 L1080,1180 L880,1150 Z" fill="#fff2c8" fill-opacity="0.55"/>`;
  s += `<ellipse cx="300" cy="880" rx="280" ry="170" fill="#ffd98a" fill-opacity="0.2"/><rect x="230" y="960" width="140" height="260" fill="#1c1f27" stroke="#0b0d14" stroke-width="8"/><rect x="214" y="946" width="172" height="26" fill="#2a2f3a"/>` + trophy(300, 940, 1.15, "#f2c94c", "#fff6c8", "#9a7420");
  for (let i = 0; i < 4; i++) { const sp = (l * 0.05 + i * 1.7) % 6.28; s += `<circle cx="${f2(300 + 54 * Math.cos(sp))}" cy="${f2(760 + 20 * Math.sin(sp * 2))}" r="5" fill="#fff6c8" fill-opacity="${f2(0.3 + 0.4 * Math.abs(Math.sin(sp)))}"/>`; }
  const sw = Math.sin(ph), bob = -6 * Math.abs(Math.sin(ph));
  s += whoV("back", { bob, armL: [8 + 10 * sw, 12], armR: [8 - 10 * sw, 12], headRot: -6 + 2 * Math.sin(l * 0.04), stance: 22 }, C.zidane, 640 + (o.dx ?? 0) * clamp(l / len), 2060, 1.35);
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.6); }

// ---------- 1 · Berlim, 2006: o estádio aceso, o telão FRA – ITA (final) ----------
function shStadium(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, y0: 0, y1: -20 }], 540, 1000);
  let s = oly(l, { y0: 330, h: 640, jump: 0.7 }) + flags(l, 860) + score(330, 700, 420, "FRA – ITA", l, "#f4f4f0", "WORLD CUP FINAL · BERLIN");
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.55); }
// ---------- 2 · ele no túnel com a braçadeira, sério: "LAST MATCH" ----------
function shTunnel(l, len, kW) { const c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1100);
  let s = `<rect width="1080" height="1920" fill="#0c0f18"/><radialGradient id="tnL" cx="0.5" cy="0.42" r="0.4"><stop offset="0" stop-color="#fff2c8" stop-opacity="0.8"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>`;
  s += `<path d="M380,660 L700,660 L700,1060 L380,1060 Z" fill="#2a6a2e"/><path d="M380,660 L700,660 L700,820 L380,820 Z" fill="#121830"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${390 + (i * 37) % 300}" cy="${680 + Math.floor(i / 8) * 30}" r="5" fill="${COLS[i % COLS.length]}"/>`).join("") + `<rect width="1080" height="1920" fill="url(#tnL)"/>`;
  for (const d of [-1, 1]) s += `<path d="M${540 + d * 160},660 L${540 + d * 700},0 L${540 + d * 700},1920 L${540 + d * 160},1060 Z" fill="#20242e"/>`;
  s += `<path d="M380,660 L-160,0 L1240,0 L700,660 Z" fill="#171a22"/><path d="M380,1060 L-160,1920 L1240,1920 L700,1060 Z" fill="#14161c"/>`;
  for (let i = 0; i < 7; i++) { const t = ((i / 7 + l * 0.012) % 1), k = t * t, y = 660 - 660 * k, w = 320 + 1400 * k; s += `<rect x="${f2(540 - w * 0.3)}" y="${f2(y)}" width="${f2(w * 0.6)}" height="${f2(6 + 26 * k)}" fill="#fff2c8" fill-opacity="${f2(0.3 + 0.5 * k)}"/>`; }
  const br = 1 + 0.03 * Math.sin((2 * Math.PI * l) / 40);
  s += `<g transform="translate(540 1920) scale(1 ${f2(br)}) translate(-540 -1920)">` + whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 1.5 * Math.sin(l * 0.05), face: { mouth: "press", brow: -0.2, look: [0, -2] } }, C.zidane, 540, 2620, 1.9, { close: true }) + `</g>`;
  return c.open + s + dust(l, 1920, 20) + c.close + SHADE(700, 0.5) + (l >= kW ? bigWord("LAST MATCH", l - kW, "#b8f135", 1560, 160) : ""); }

// ---------- gol de lado (travessão, rede) — usado no pênalti ----------
const GX = 700, GY = 1660, BAR = -560;
function goalMouth(bulge = 0, barShake = 0) {
  const bul = (i) => bulge * Math.sin(i * 0.7);
  return `<g transform="translate(${GX} ${GY})"><path d="M0,${BAR} L330,${BAR + 50} L380,0 L0,0 Z" fill="#f4f4f0" fill-opacity="0.06"/>` +
    Array.from({ length: 13 }, (_, i) => `<path d="M${f2(i * 26)},${f2(BAR + i * 3.9)} L${f2(i * 29 + bul(i))},0" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    Array.from({ length: 11 }, (_, i) => `<path d="M0,${BAR + 50 + i * 48} L${f2(330 + i * 5 + bul(i))},${f2(BAR + 100 + i * 43)}" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    `<path d="M0,${BAR} L330,${BAR + 50} L380,0" fill="none" stroke="#d9d9d4" stroke-width="8"/>` +
    `<g transform="translate(0 ${f2(barShake)})"><rect x="-12" y="${BAR - 10}" width="70" height="20" fill="#f4f4f0" transform="skewY(8)"/></g><rect x="-10" y="${BAR - 10}" width="20" height="${-BAR + 10}" fill="#f4f4f0"/></g>`; }
// ---------- 3 · minuto 7, pênalti: corrida, a cavadinha, travessão (ressoa), a bola quica depois da linha ----------
function shPen(l, len, kK, kB, kI) {
  const r = 26, PS = 0.56, kicked = l >= kK, hitB = l >= kB, inn = l >= kI;
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -30 }], 620, 1350);
  let s = oly(l, { y0: 260, h: 520, jump: inn ? 1.3 : 0.25, gy: 880 }) + score(80, 920, 300, inn ? "1–0" : "0–0", l, inn ? "#b8f135" : "#f4f4f0", "7'");
  const spot = [GX - 330, GY - r], bt = [GX + 30, GY + BAR + 30];
  let bx = spot[0], by = spot[1];
  if (kicked && !hitB) { const t = clamp((l - kK) / (kB - kK)); bx = spot[0] + (bt[0] - spot[0]) * t; by = spot[1] + (bt[1] - spot[1]) * t - 260 * Math.sin(Math.PI * t * 0.9); }
  else if (hitB) { const t = clamp((l - kB) / Math.max(1, kI - kB)), drop = t < 0.7 ? t / 0.7 : 1, bnc = t < 0.7 ? 0 : Math.sin((t - 0.7) / 0.3 * Math.PI) * 90;   // cai quase reto, quica além da linha e volta para fora
    bx = bt[0] + 40 * drop - 70 * clamp((t - 0.7) / 0.3); by = bt[1] + (GY - r - bt[1]) * BZ.in(drop) - bnc; }
  const barShake = hitB ? 8 * Math.exp(-(l - kB) / 5) * Math.sin((l - kB) * 2.2) : 0;
  s += goalMouth(0, barShake);
  // goleiro italiano: espera no meio, mergulha para o lado errado no chute
  const dv = BZ.out(clamp((l - kK) / 8));
  s += who("side", kicked ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 70 * dv], lean: -50 * dv, upN: -160 * dv, foreN: -10, upF: -150 * dv, foreF: -10, face: { mouth: "o" } }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 24], lean: 8, upN: -40, foreN: -40, upF: -40, foreF: -40 }), C.gkI, GX + 120 + 60 * dv, GY - 40 * dv, PS, { mirror: true });
  // Zidane: corrida curta e a cavadinha (pé por baixo da bola)
  const run = clamp(l / kK), zx = spot[0] - 240 + 200 * BZ.io(run);
  s += who("side", kicked ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 6], lean: -6, footN: [X0 + 130, 1470], footF: [X0 - 20, 1536], upN: 30, foreN: -20, upF: -40, foreF: -30, headRot: -8, face: { mouth: "press" } }) : runPose((2 * Math.PI * l) / 12, X0, { lean: 8 }), C.zidane, zx, GY, PS);
  s += bola(bx, by, r, { ground: GY, ang: l * 10, sq: l === kB ? 0.82 : 1 });
  if (hitB && l - kB < 10) { const k = l - kB; s += `<circle cx="${GX + 30}" cy="${GY + BAR}" r="${f2(30 + 9 * k)}" fill="none" stroke="#fff6c8" stroke-width="${f2(6 * (1 - k / 10))}" stroke-opacity="${f2(0.8 * (1 - k / 10))}"/>`; }
  if (inn) s += `<path d="M${GX},${GY + 4} L${GX + 380},${GY + 4}" stroke="#f2c400" stroke-width="6" stroke-opacity="${f2(0.7 * Math.exp(-(l - kI) / 30))}"/>`;
  return c.open + s + c.close + flashRect(hitB && l - kB < 8 ? 0.22 * (l - kB < 2 ? (l - kB) / 2 : 1 - (l - kB - 2) / 6) : 0) + SHADE(800, 0.5) + (inn ? bigWord("7' · 1–0", l - kI, "#b8f135", 1560, 150) : ""); }

// ---------- 4 · a Itália empata (telão 1–1) · prorrogação: a cabeçada e a defesa por cima ----------
function shHeader(l, len, kEq, kH, kS) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 560, 1250), et = l >= kEq;
  let s = oly(l, { y0: 300, h: 600, jump: et ? 0.4 : 1.1 }) + score(320, 720, 440, "FRA 1–1 ITA", l, "#f4f4f0", et ? "EXTRA TIME" : "19'");
  const PS = 0.9, gy = 1990, jump = BZ.out(clamp((l - kH + 10) / 10)) * (1 - BZ.in(clamp((l - kH - 4) / 12)));
  // cruzamento: a bola vem do alto à esquerda até a cabeça; depois voa até o goleiro, que espalma por cima
  const head = [470, gy - 640 * PS - 210 * jump], hand = [860, gy - 900 * PS];
  let bx, by;
  if (l < kH) { const t = clamp((l - (kH - 16)) / 16); bx = -40 + (head[0] + 30 + 40) * t; by = 700 + (head[1] - 30 - 700) * t - 160 * Math.sin(Math.PI * t); }
  else if (l < kS) { const t = (l - kH) / (kS - kH); bx = head[0] + 30 + (hand[0] - head[0] - 30) * t; by = head[1] - 30 + (hand[1] - head[1] + 30) * t - 40 * Math.sin(Math.PI * t); }
  else { const t = (l - kS); bx = hand[0] + 9 * t; by = hand[1] - 26 * t + 0.9 * t * t; }
  s += `<rect x="1000" y="${gy - 1000 * PS}" width="16" height="${1000 * PS}" fill="#f4f4f0"/><rect x="880" y="${gy - 1000 * PS - 14}" width="200" height="16" fill="#f4f4f0"/>`;
  const sv = BZ.out(clamp((l - kS + 8) / 8));
  s += whoV("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 - 120 * sv], lean: -10 * sv, footN: [X0 + 20, 1536 - 220 * sv], footF: [X0 - 30, 1536 - 160 * sv], upN: -170 * sv - 20, foreN: -10, handN: "open", upF: -150 * sv - 30, foreF: -10, handF: "open", face: { mouth: sv > 0.5 ? "o" : "press", brow: 0.4 } }), C.gkI, 900, gy, PS, { mirror: true });
  s += whoV("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 - 210 * jump], lean: 18 * jump, footN: [X0 - 40, 1536 - 240 * jump], footF: [X0 + 20, 1536 - 190 * jump], upN: 30 * jump, foreN: -60, upF: -20, foreF: -40, headRot: 18 * jump, face: { mouth: "press", brow: 0.8 } }), C.zidane, 420, gy, PS);
  s += bola(bx, by, 32, { ground: gy, ang: l * 12, sq: l === kH || l === kS ? 0.84 : 1 });
  return c.open + s + c.close + flashRect(l >= kS && l - kS < 6 ? 0.18 * (1 - (l - kS) / 6) : 0) + SHADE(800, 0.55) + (l >= kS + 2 ? bigWord("SAVED", l - kS - 2, "#f4f4f0", 1560, 170) : ""); }

// ---------- 5 · minutos do fim: o zagueiro puxa a camisa · palavras (balões) · ele se afasta ----------
function bubble(x, y, l, txt = "…", flip = 1) { const u = BZ.out(clamp(l / 6)), sc = 0.7 + 0.3 * u;
  return `<g transform="translate(${x} ${y}) scale(${f2(sc * flip)} ${f2(sc)})" opacity="${f2(u)}"><path d="M-110,-70 L110,-70 Q140,-70 140,-40 L140,30 Q140,60 110,60 L-20,60 L-60,110 L-50,60 L-110,60 Q-140,60 -140,30 L-140,-40 Q-140,-70 -110,-70 Z" fill="#f4f4f0" stroke="#0b0d14" stroke-width="8"/>` +
    `<text x="0" y="24" transform="scale(${flip} 1)" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#0b0d14">${txt}</text></g>`; }
function shPull(l, len, kP, kW, kA) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), PS = 0.95, gy = 2000;
  let s = oly(l, { y0: 300, h: 620, jump: 0.5, px: -Math.min(l, kA) * 1.2 }) + score(650, 700, 340, "1–1", l, "#f4f4f0", "EXTRA TIME");
  const ph = (2 * Math.PI * l) / 16, walk = l < kP;
  const pull = BZ.out(clamp((l - kP) / 6)) * (1 - BZ.in(clamp((l - kW) / 6))), away = BZ.io(clamp((l - kA) / 22));
  const zx = 520 + Math.min(l, kP) * 1.6 + 300 * away, dx = zx - 230 - 40 * pull;
  s += whoV("side", walk ? runPose(ph, X0, { lean: 4 }) : PZ({ ...REST, lean: -8 * pull, upN: 10, foreN: -20, upF: -10, foreF: -20, headRot: -12 * pull, face: { mouth: "press", brow: -0.5 } }), C.zidane, zx, gy, PS);
  s += whoV("side", walk ? runPose(ph + 1.3, X0, { lean: 6 }) : PZ({ ...REST, lean: 10, upN: -80 * pull - 10, foreN: -10 * pull, handN: "fist", upF: -10, foreF: -30, headRot: 4, face: { mouth: l >= kW ? "o" : "press", brow: -0.6 } }), C.def, dx, gy, PS);
  if (l >= kW && l < kA + 14) { const k = l - kW; s += bubble(dx + 40, gy - 1020 * PS, k, "…", -1); if (k > 8) s += bubble(zx + 40, gy - 1060 * PS, k - 8, "…", 1); }
  return c.open + s + c.close + SHADE(800, 0.55); }

// ---------- 6 · ele volta: close de lado, olhos fechando, empurra a câmera · silêncio (corte antes do choque) ----------
function shTurn(l, len, kH) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.16, x0: 0, x1: 30 }], 560, 1050), turn = BZ.io(clamp(l / 10)), hush = l >= kH;
  let s = sat(hush ? 0.35 : 0.8, oly(l, { y0: 240, h: 600, jump: hush ? 0 : 0.3 })) + `<rect width="1080" height="1920" fill="#05070c" fill-opacity="${f2(hush ? 0.55 : 0.3)}"/>`;
  s += whoV("front", { armL: [6, 8], armR: [6, 8], headRot: 26 - 34 * turn, face: { mouth: "press", brow: -0.9, look: [-8 + 8 * turn, 0], eyes: hush ? "closed" : undefined } }, C.zidane, 540, 920 + 700 * 2.3, 2.3, { close: true });
  if (hush) { const k = l - kH; s += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.15 + 0.25 * clamp(k / 18))}"/>`; }
  return c.open + s + dust(l, 1920, hush ? 30 : 14, "#cfd8ff") + c.close + SHADE(720, 0.55); }

// ---------- 7 · cartão vermelho (close do árbitro, o braço sobe) ----------
function shRed(l, len) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.0 }], 540, 1100), up = BZ.out(clamp(l / 5));
  let s = oly(l, { y0: 260, h: 600, jump: 0.2 }) + `<rect width="1080" height="1920" fill="#05070c" fill-opacity="0.3"/>`;
  s += whoV("front", { armL: [8, 8], armR: [20 + 160 * up, 4], handR: "fist", headRot: -4, face: { mouth: "press", brow: 0.3, look: [-6, -2] } }, C.ref, 470, 2380, 1.6, { close: true });
  const cx = 600 + 30 * (1 - up), cy = 1560 - 625 * up;
  s += `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(8 - 4 * up + 1.5 * Math.sin(l * 0.4))})"><rect x="-95" y="-140" width="190" height="280" rx="14" fill="#d0213a" stroke="#0b0d14" stroke-width="10"/><rect x="-78" y="-122" width="50" height="244" fill="#fff" fill-opacity="0.18"/></g>`;
  return c.open + s + c.close + flashRect(l < 8 ? 0.3 * (l < 2 ? l / 2 : 1 - (l - 2) / 6) : 0) + SHADE(800, 0.5); }

// ---------- 8 · a Itália vence nos pênaltis: comemoração azul, telão ----------
function shPens(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1250), ph = (2 * Math.PI * l) / 16, up = BZ.out(clamp(l / 6));
  let s = oly(l, { y0: 300, h: 620, jump: 1.4 }) + score(300, 700, 480, "ITA 1–1 FRA", l, "#f4f4f0", "ITALY WIN 5–3 ON PENALTIES") + confetti(l + 10, ["#1f4fa8", "#f4f4f0", "#f2c400"], 18, 70, 1);
  s += whoV("front", { bob: -18 * Math.abs(Math.sin(ph + 1)) * up, armL: [20 + 140 * up, 10], armR: [20 + 140 * up, 10], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.it2, 250, 2010, 0.95);
  s += whoV("front", { bob: -22 * Math.abs(Math.sin(ph)) * up, armL: [30 + 150 * up, 6], armR: [30 + 150 * up, 6], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.gkI, 560, 2110, 1.15);
  s += whoV("front", { armL: [6, 8], armR: [6, 8], headRot: -6, face: { mouth: "sad", brow: -0.8, look: [0, 5] } }, C.fr2, 880, 2030, 0.9);
  return c.open + s + c.close + SHADE(800, 0.55); }

const HOOK = ["ZIDANE.|ONE LAST GAME.", 2];
const S = { stad: q(3.5), tun: q(5.6), pen: q(10.05), head: q(14.55), pull: q(18.95), turn: q(24.45), red: q(T_RED), walk: q(27.75), pens: q(31.0), end: q(T_ASK) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.stad) { sc = trophyWalk(f, S.stad, 1.0, 1.05); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.tun) sc = shStadium(f - S.stad, S.tun - S.stad);
  else if (f < S.pen) sc = shTunnel(f - S.tun, S.pen - S.tun, q(7.2) - S.tun);
  else if (f < S.head) sc = shPen(f - S.pen, S.head - S.pen, q(T_KICK) - S.pen, q(T_BAR) - S.pen, q(T_IN) - S.pen);
  else if (f < S.pull) sc = shHeader(f - S.head, S.pull - S.head, q(16.3) - S.head, q(T_HEAD) - S.head, q(T_SAVE) - S.head);
  else if (f < S.turn) sc = shPull(f - S.pull, S.turn - S.pull, q(T_PULL) - S.pull, q(T_WORDS) - S.pull, q(T_AWAY) - S.pull);
  else if (f < S.red) sc = shTurn(f - S.turn, S.red - S.turn, q(T_HUSH) - S.turn);
  else if (f < S.walk) sc = shRed(f - S.red, S.walk - S.red);
  else if (f < S.pens) { const l = f - S.walk; sc = trophyWalk(l, S.pens - S.walk, 1.12, 1.0, { ph: 13, dx: 120 }); if (f >= q(T_NEVER)) sc += bigWord("NEVER AGAIN", f - q(T_NEVER), "#b8f135", 1560, 150); }
  else if (f < S.end) sc = shPens(f - S.pens, S.end - S.pens);
  else { const l = f - S.end; sc = trophyWalk(l, N - S.end, 1.05, 1.0); }   // volta ao enquadramento do quadro 0 (loop)
  if (f < S.end && f >= S.stad && !(f >= q(T_HUSH) && f < S.red)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("WAS ZIDANE RIGHT,|OR WRONG?", 2, l, { size: 110, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
