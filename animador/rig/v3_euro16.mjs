// Football Mythos · #17 "Ronaldo Left the Euro Final Crying. Then…" — PRINCIPAL (~39 s, loop, megastar + herói ausente + minuto final)
// Final da Euro 2016, Stade de France (Saint-Denis), 10/07/2016: choque com um francês no começo do jogo (joelho esquerdo); aos 25' ele não aguenta,
// tira a braçadeira, uma mariposa pousa no rosto, sai de maca com as mãos no rosto; na prorrogação volta à beira do campo gritando instruções;
// Éder (reserva) chuta de longe aos 109': 1–0, 1º gol oficial dele por Portugal. Portugal campeão.
// v1 (09/12, animador-lote3) nos critérios v2.1. França aparece de azul-marinho sem números; ninguém além de Ronaldo e Éder é identificável.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti, trophy, shake } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Out injured. Then he coached the final.", "Paris, 2016. The Euro final. Portugal against the hosts, France.", "Early in the game. A heavy hit on his knee. He tries to play on.",
  "Minute 25. He can't. He throws down the armband. A moth lands on his face.", "He leaves on a stretcher, hands over his face.", "Extra time. He's back on the touchline, shouting at every player.",
  "Minute 109. A substitute shoots from long range. His first competitive goal for Portugal.", "Portugal are champions.", "Best captain ever, or too much? Were you watching?"];
export const PLAN = [[0.08, 2.66], [3.11, 8.69], [9.14, 12.62], [13.07, 18.39], [18.84, 21.38], [21.83, 25.61], [26.36, 32.64], [33.09, 34.63], [35.48, 38.56]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).euro16, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).euro16; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// tempos dentro das falas (trechos medidos no wav montado): fim de "long range" 29.9 s · silêncio · "His first…" 30.44 s
const T_SHOT = 28.7, T_NET = 30.42;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_NET), silence: [q(29.92), q(30.42)] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p17_euro16");

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(1700 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
// mariposas da final (o estádio estava cheio delas): pontinhos claros voando em oito sob os refletores
function moths(l, n = 14, yMax = 900, seed = 5100) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(seed + i), cx = 80 + R() * 920, cy = 120 + R() * (yMax - 160), a = 30 + R() * 50, w = 0.05 + R() * 0.05, t = l * w + i;
  const x = cx + a * Math.sin(t), y = cy + a * 0.5 * Math.sin(2 * t), fl = 0.5 + 0.5 * Math.sin(l * 1.7 + i * 3);
  s += `<g transform="translate(${f2(x)} ${f2(y)})"><ellipse cx="-5" cy="0" rx="${f2(6 * fl + 2)}" ry="5" fill="#efe4c4" fill-opacity="0.55"/><ellipse cx="5" cy="0" rx="${f2(6 * fl + 2)}" ry="5" fill="#efe4c4" fill-opacity="0.55"/></g>`; } return s; }
// a mariposa grande (close): asas que batem, corpo marrom
const moth = (x, y, s, l, rot = 0, flap = 1) => { const fl = flap ? 0.35 + 0.65 * Math.abs(Math.sin(l * 1.4)) : 0.85;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><path d="M0,-6 C-30,-60 ${f2(-110 * fl)},-70 ${f2(-120 * fl)},-20 C${f2(-120 * fl)},20 -40,30 0,8 Z" fill="#c9b48a" stroke="#4a3a22" stroke-width="5"/>` +
    `<path d="M0,-6 C30,-60 ${f2(110 * fl)},-70 ${f2(120 * fl)},-20 C${f2(120 * fl)},20 40,30 0,8 Z" fill="#c9b48a" stroke="#4a3a22" stroke-width="5"/>` +
    `<path d="M0,6 C-20,30 ${f2(-70 * fl)},60 ${f2(-60 * fl)},80 C-30,80 -10,50 0,16 Z M0,6 C20,30 ${f2(70 * fl)},60 ${f2(60 * fl)},80 C30,80 10,50 0,16 Z" fill="#b39c72" stroke="#4a3a22" stroke-width="5"/>` +
    `<circle cx="${f2(-60 * fl)}" cy="-24" r="${f2(10 * fl)}" fill="#7a6040"/><circle cx="${f2(60 * fl)}" cy="-24" r="${f2(10 * fl)}" fill="#7a6040"/>` +
    `<ellipse cx="0" cy="10" rx="11" ry="40" fill="#6b5232" stroke="#3a2a14" stroke-width="4"/><path d="M-4,-28 q-18,-30 -30,-34 M4,-28 q18,-30 30,-34" stroke="#3a2a14" stroke-width="4" fill="none"/></g>`; };

// ---------- legenda ----------
const HL = [99, 4, 7, 3, 3, 5, 3, 0, 99];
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

// ---------- cenário: Stade de France à noite (3 camadas) ----------
// fundo: arquibancada de pontinhos azul/branco/vermelho (França) com manchas vermelho/verde (Portugal), anel e refletores ·
// meio: placas de LED lisas e a mureta · chão: gramado com faixas em perspectiva e tufos
const COLS = ["#1d2c66", "#f4f4f0", "#d0213a", "#1d2c66", "#16181a", "#c8102e", "#00664b", "#1d2c66"];
const SDF = (o = {}) => ({ cols: COLS, sky: ["#04060d", "#121830"], night: true, standCol: "#0b0d14", ...o });
const ring = (y0) => `<rect y="${y0 - 70}" width="1080" height="40" fill="#1d2233"/><rect y="${y0 - 64}" width="1080" height="6" fill="#ffd98a" fill-opacity="0.55"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130 + 20}" y="${y0 - 130}" width="16" height="64" fill="#2a3048"/>`).join("");
function boards(y, l, cols = ["#1d2c66", "#c8102e", "#1c2a4a"]) { return Array.from({ length: 7 }, (_, i) => { const c = cols[(i + Math.floor(l / 30)) % cols.length];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("") + `<path d="M0,${y + 10} L1080,${y + 10}" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.75"/>`;
  for (let i = 0; i < 24; i++) { const R = rng(1610 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const sdf = (l, o = {}) => { const y0 = o.y0 ?? 320, h = o.h ?? 600, g = o.gy ?? y0 + h + 70; return stadium(l, SDF({ y0, h, jump: o.jump ?? 0.4 })) + ring(y0) + moths(l, 12, y0 + 200) + boards(g, l) + pitch(g, o.px ?? 0); };
const score = (x, y, w, txt, l = 0, col = "#f4f4f0", sub = "") => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.42)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.42 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * (sub ? 0.24 : 0.28))}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.18)}" text-anchor="middle" fill="${col}" opacity="${f2(0.88 + 0.12 * Math.sin(l * 0.3))}">${txt}</text>` +
  (sub ? `<text x="${x + w / 2}" y="${f2(y + w * 0.36)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.09)}" text-anchor="middle" fill="#f2c400">${sub}</text>` : "");
function flags(l, y0 = 760) { let s = ""; const P = [["#00664b", "#c8102e", "#c8102e"], ["#1d2c66", "#f4f4f0", "#d0213a"]];
  for (let i = 0; i < 5; i++) { const x = 120 + i * 210, y = y0 + (i % 2) * 90, w = Math.sin(l * 0.3 + i) * 26, c3 = P[i % 2];
    s += `<path d="M${x},${y} L${x},${y - 200}" stroke="#14171e" stroke-width="7"/><path d="M${x},${y - 200} q55,${f2(-16 + w)} 120,0 l0,80 q-62,${f2(16 - w)} -120,0 Z" fill="${c3[0]}"/><path d="M${x + 40},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[1]}"/><path d="M${x + 80},${y - 200} q10,${f2(w * 0.2)} 40,0 l0,80 q-20,${f2(-w * 0.2)} -40,0 Z" fill="${c3[2]}"/>`; } return s; }

const MX = 655, MY = 1090;   // onde a mariposa pousa (bochecha esquerda de quem vê)
// ---------- 0 · gancho = capa: close do Ronaldo chorando, a mariposa no rosto, fundo azul-noite ----------
function faceBg(l) { let s = `<radialGradient id="fcB" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stop-color="#1b2850"/><stop offset="1" stop-color="#05070f"/></radialGradient><rect width="1080" height="1920" fill="url(#fcB)"/>`;
  s += `<g opacity="0.55">` + stadium(l, SDF({ y0: 160, h: 520, jump: 0.15 })) + `</g><rect y="0" width="1080" height="1920" fill="#0a1024" fill-opacity="0.45"/>` + moths(l, 16, 760, 5300); return s; }
const crFace = (fc, l, o = {}) => whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, o.M ?? C.ronaldo, o.x ?? 540, (o.hy ?? 880) + 700 * (o.s ?? 2.35), o.s ?? 2.35, { close: true });
function shHook(l, len, s0 = 1.0, s1 = 1.07) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1050);
  return c.open + faceBg(l) + crFace({ mouth: "sad", brow: -0.9, tears: 0.9, look: [0, 4] }, l, { s: 3.9, hy: 930 }) + moth(MX, MY, 1.0, l, 14, 0) + dust(l, 1920, 14, "#cfd8ff") + c.close + SHADE(720, 0.6); }

// ---------- 1 · Paris, 2016: o estádio aceso, o telão POR – FRA; depois Ronaldo no túnel com a braçadeira ----------
function shStadium(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, y0: 0, y1: -20 }], 540, 1000);
  let s = sdf(l, { y0: 330, h: 640, jump: 0.7 }) + flags(l, 860) + score(330, 700, 420, "POR – FRA", l, "#f4f4f0", "EURO 2016 · FINAL");
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.55); }
function shCaptain(l, len) { const c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1100);
  let s = `<rect width="1080" height="1920" fill="#0c0f18"/><radialGradient id="tnL" cx="0.5" cy="0.42" r="0.4"><stop offset="0" stop-color="#fff2c8" stop-opacity="0.8"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>`;
  s += `<path d="M380,660 L700,660 L700,1060 L380,1060 Z" fill="#2a6a2e"/><path d="M380,660 L700,660 L700,820 L380,820 Z" fill="#121830"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${390 + (i * 37) % 300}" cy="${680 + Math.floor(i / 8) * 30}" r="5" fill="${COLS[i % COLS.length]}"/>`).join("") + `<rect width="1080" height="1920" fill="url(#tnL)"/>`;
  for (const d of [-1, 1]) s += `<path d="M${540 + d * 160},660 L${540 + d * 700},0 L${540 + d * 700},1920 L${540 + d * 160},1060 Z" fill="#20242e"/>`;
  s += `<path d="M380,660 L-160,0 L1240,0 L700,660 Z" fill="#171a22"/><path d="M380,1060 L-160,1920 L1240,1920 L700,1060 Z" fill="#14161c"/>`;
  for (let i = 0; i < 7; i++) { const t = ((i / 7 + l * 0.012) % 1), k = t * t, y = 660 - 660 * k, w = 320 + 1400 * k; s += `<rect x="${f2(540 - w * 0.3)}" y="${f2(y)}" width="${f2(w * 0.6)}" height="${f2(6 + 26 * k)}" fill="#fff2c8" fill-opacity="${f2(0.3 + 0.5 * k)}"/>`; }
  const br = 1 + 0.03 * Math.sin((2 * Math.PI * l) / 40);
  s += `<g transform="translate(540 1920) scale(1 ${f2(br)}) translate(-540 -1920)">` + whoV("front", { armL: [10, 8], armR: [10, 8], headRot: 1.5 * Math.sin(l * 0.05), face: { mouth: "press", brow: 0.6, look: [0, -2] } }, C.ronaldo, 540, 2620, 1.9, { close: true }) + `</g>`;
  return c.open + s + moths(l, 8, 820, 5500) + dust(l, 1920, 20) + c.close + SHADE(700, 0.5); }

// ---------- 2 · o choque: um francês entra no joelho dele (de lado), depois o joelho enfaixado (close) ----------
function shHit(l, len) {
  const kHit = Math.round(len * 0.52), hit = l >= kHit, k = l - kHit, c = camBlock(l, len, [{ s0: 1.0, s1: hit ? 1.14 : 1.05 }], 560, 1350);
  const px = -Math.min(l, kHit) * 3; let s = sdf(l, { y0: 300, h: 600, jump: 0.5, px: px * 0.5 });
  const xr = 360 + Math.min(l, kHit) * 5, xf = 980 - Math.min(l, kHit) * 7;
  if (!hit) { s += whoV("side", runPose((2 * Math.PI * l) / 10, X0, { lean: 12 }), C.ronaldo, xr, 1960, 1.05); s += bola(xr + 130, 1932, 30, { ground: 1960, ang: l * 14 });
    s += whoV("side", runPose((2 * Math.PI * l) / 9 + 1, X0, { lean: 18 }), C.fra1, xf, 1960, 1.05, { mirror: true }); }
  else { const b = BZ.out(clamp(k / 6)), fall = BZ.io(clamp((k - 2) / 10));
    s += `<g transform="${shake(k, 14)}">`;
    s += whoV("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 70 * fall], lean: -20 * b, footN: [X0 + 120, 1500], upN: -60 * b, foreN: -40, upF: 60 * b, foreF: -30, headRot: -14 * b, face: { mouth: "o", brow: -0.9, eyes: k > 3 ? "closed" : undefined } }), C.ronaldo, xr + 20, 1960, 1.05);
    s += whoV("side", PZ({ ...REST, lean: 22, footN: [X0 + 170, 1480], upN: 50, foreN: -30, upF: -50, foreF: -20 }), C.fra1, xf + 40, 1960, 1.05, { mirror: true });
    s += bola(xr + 260 + 8 * Math.min(k, 24), 1932, 30, { ground: 1960, ang: Math.min(k, 24) * 6 }) + `</g>`; }
  return c.open + s + c.close + flashRect(hit && k < 8 ? 0.32 * (k < 2 ? k / 2 : 1 - (k - 2) / 6) : 0) + SHADE(800, 0.5); }
function shKnee(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1150), pulse = 0.5 + 0.5 * Math.sin(l * 0.35);
  let s = `<radialGradient id="knB" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#2a6a2e"/><stop offset="1" stop-color="#0e2a12"/></radialGradient><rect width="1080" height="1920" fill="url(#knB)"/>`;
  s += Array.from({ length: 8 }, (_, i) => `<path d="M${i * 160 - 120},0 L${i * 160 - 40},0 L${i * 160 + 60},1920 L${i * 160 - 20},1920 Z" fill="#358038" fill-opacity="0.35"/>`).join("");
  // perna esquerda de pé: coxa (calção vermelho) · joelho · canela (meião vermelho) — um contorno só por trás das peças
  s += `<path d="M330,420 L700,420 L690,900 L360,900 Z" fill="#c8102e" stroke="#0b0d14" stroke-width="12"/><path d="M330,860 L700,860" stroke="#00664b" stroke-width="16"/>`;
  s += `<path d="M380,900 C380,1040 390,1150 410,1250 L640,1250 C660,1150 680,1040 670,900 Z" fill="#b97f56" stroke="#0b0d14" stroke-width="12"/>`;
  s += `<path d="M410,1250 C400,1400 420,1600 440,1920 L620,1920 C640,1600 660,1400 640,1250 Z" fill="#b97f56" stroke="#0b0d14" stroke-width="12"/><path d="M425,1500 L640,1500 L630,1920 L445,1920 Z" fill="#c8102e" stroke="#0b0d14" stroke-width="10"/><path d="M428,1540 L638,1540" stroke="#00664b" stroke-width="14"/>`;
  s += `<path d="M470,1180 q55,30 110,0" fill="none" stroke="#8a5a3a" stroke-width="6" stroke-opacity="0.6"/><ellipse cx="525" cy="1170" rx="${f2(110 + 30 * pulse)}" ry="${f2(80 + 20 * pulse)}" fill="#e0261c" fill-opacity="${f2(0.14 + 0.2 * pulse)}"/>`;
  const wrap = BZ.io(clamp((l - 4) / 26)); for (let i = 0; i < 6; i++) { const u = clamp(wrap * 6 - i); if (u <= 0) continue; const y0 = 1000 + i * 56;
    s += `<path d="M${f2(372 + i * 4)},${y0} L${f2(672 - i * 3)},${y0 - 18} L${f2(668 - i * 3)},${y0 + 42} L${f2(376 + i * 4)},${y0 + 60} Z" fill="#f1ede2" stroke="#b9b3a3" stroke-width="5" opacity="${f2(u)}"/>`; }
  return c.open + s + dust(l, 1920, 10) + c.close + SHADE(760, 0.55); }

// ---------- 3 · minuto 25: o relógio; ele sentado no gramado · a braçadeira cai no gramado · close com a mariposa ----------
function shSit(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300);
  let s = sdf(l, { y0: 300, h: 640, jump: 0.2 }) + score(650, 700, 340, "25'", l, "#f2c400", "POR 0–0 FRA");
  s += whoV("side", sitSide(470, { headRot: 12 + 3 * Math.sin(l * 0.1), lean: 26, dy: 150 }), C.ronaldo, 420, 1900, 1.15);
  s += whoV("front", { armL: [10, 8], armR: [10, 8], headRot: -4, face: { mouth: "press", brow: -0.4, look: [-6, 4] } }, C.por2, 860, 1990, 0.9);
  return c.open + s + c.close + darken(0.08) + SHADE(800, 0.55); }
function shBand(l, len) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.24, x0: -24, x1: 24 }], 540, 1250), fall = BZ.in(clamp(l / 12)), land = l >= 12, kb = l - 12;
  let s = `<rect width="1080" height="1920" fill="#2a6a2e"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150 - 140},0 L${i * 150 - 60},0 L${i * 150 + 40},1920 L${i * 150 - 40},1920 Z" fill="#358038" fill-opacity="0.4"/>`).join("");
  for (let i = 0; i < 60; i++) { const R = rng(1660 + i), x = R() * 1080, y = 200 + R() * 1700, k = 0.6 + R() * 0.8, w = 5 * k * Math.sin(l * 0.18 + i);   // tufos balançando no vento
    s += `<path d="M${f2(x)},${f2(y)} l${f2(-6 * k + w)},${f2(-18 * k)} m${f2(6 * k - w)},${f2(18 * k)} l${f2(6 * k + w)},${f2(-18 * k)}" stroke="#4a9a44" stroke-width="${f2(3 * k)}" stroke-linecap="round"/>`; }
  const y = land ? 1260 - 26 * Math.exp(-kb / 4) * Math.abs(Math.sin(kb * 0.8)) : 300 + 960 * fall, rot = land ? -8 : -40 + 32 * fall, sq = land && kb < 3 ? 0.86 : 1;
  s += `<ellipse cx="540" cy="1330" rx="${f2(250 * (land ? 1 : 0.5 + 0.5 * fall))}" ry="40" fill="#000" fill-opacity="${f2(land ? 0.35 : 0.15)}"/>`;
  s += `<g transform="translate(540 ${f2(y)}) rotate(${f2(rot)}) scale(${f2(2 - sq)} ${f2(sq)})"><path d="M-250,-60 C-80,-90 80,-90 250,-60 L250,60 C80,90 -80,90 -250,60 Z" fill="#e8b400" stroke="#3a2c00" stroke-width="12"/><path d="M-250,-30 C-80,-58 80,-58 250,-30" stroke="#fff3b0" stroke-width="8" fill="none" stroke-opacity="0.6"/><text x="0" y="40" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#3a2c00">C</text></g>`;
  return c.open + s + moths(l, 6, 1100, 5700) + c.close + SHADE(760, 0.5); }
function shMoth(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 600, 1000), land = BZ.out(clamp((l - 4) / 14));
  const mx = 980 - (980 - MX) * land + 30 * Math.sin(l * 0.4) * (1 - land), my = 420 + (MY - 420) * land + 40 * Math.sin(l * 0.6) * (1 - land);
  return c.open + faceBg(l) + crFace({ mouth: "sad", brow: -0.95, tears: 0.6 + 0.3 * clamp(l / len), eyes: l > 14 ? "closed" : undefined, look: [0, 5] }, l, { s: 3.9, hy: 930 }) + moth(mx, my, 1.0, l, 14 * land, land < 1 ? 1 : 0) + dust(l, 1920, 12, "#cfd8ff") + c.close + SHADE(720, 0.55); }

// ---------- 4 · a maca: deitado de lado, mãos no rosto, dois médicos de verde levam (câmera acompanha) ----------
function shStretcher(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), mv = l * 4;
  let s = sdf(l, { y0: 300, h: 620, jump: 0.9, px: mv * 0.6 });
  const sx = 560 - 40 * BZ.io(clamp(l / len)), sy = 1560, ph = (2 * Math.PI * l) / 16;
  s += whoV("side", runPose(ph, X0, { lean: 4 }), C.med2, sx + 330, 1980, 1.0, { mirror: true });
  s += `<rect x="${sx - 380}" y="${sy - 10}" width="760" height="34" rx="10" fill="#e8e6df" stroke="#0b0d14" stroke-width="8"/><path d="M${sx - 420},${sy + 6} L${sx + 420},${sy + 6}" stroke="#5a6270" stroke-width="14" stroke-linecap="round"/>`;
  // Ronaldo deitado: o rig de lado girado 90°, as duas mãos no rosto
  s += `<g transform="translate(0 395) translate(${f2(sx)} ${f2(sy - 150 + 3 * Math.sin(l * 0.4))}) rotate(-90) translate(${f2(-sx)} ${f2(-(sy - 150))})">` +
    who("side", PZ({ ...REST, upN: -150, foreN: -120, handN: "open", upF: -140, foreF: -125, handF: "open", headRot: -6, face: { mouth: "sad", brow: -0.9, eyes: "closed" } }), C.ronaldoX, sx + 260, sy + 230, 0.82, { shadow: false }) + `</g>`;
  s += whoV("side", runPose(ph + 1.2, X0, { lean: 4 }), C.med1, sx - 330, 1980, 1.0, { mirror: true });
  return c.open + s + moths(l, 10, 900, 5900) + c.close + darken(0.06) + SHADE(800, 0.55); }

// ---------- 5 · prorrogação: na beira do campo, joelho enfaixado, gritando e apontando ao lado do técnico ----------
function shTouch(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07, x0: 20, x1: -10 }], 540, 1250), ph = l * 0.5, shout = Math.sin(l * 0.32) > -0.2;
  let s = sdf(l, { y0: 300, h: 620, jump: 1.0 }) + score(650, 700, 340, "0–0", l, "#f4f4f0", "EXTRA TIME");
  s += `<rect y="1620" width="1080" height="300" fill="#1a1f2c" fill-opacity="0.0"/>`;
  s += whoV("front", { armL: [12, 30], armR: [12, 30], headRot: 2 + 2 * Math.sin(l * 0.05), face: { mouth: "press", brow: -0.4, look: [-6, 0] } }, C.santos, 830, 2000, 1.0);
  const pt = BZ.out(clamp((l % 40) / 8));
  s += whoV("front", { armL: [16, 10], armR: [80 + 60 * pt, -10], handR: "point", handL: "fist", headRot: -6 + 4 * Math.sin(ph * 0.3), face: { mouth: shout ? "o" : "press", brow: 0.9, look: [-8, -2] } }, C.ronaldoX, 380, 2080, 1.18);
  // a faixa branca no joelho esquerdo (aparece abaixo do calção)
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(800, 0.55); }

// ---------- 6 · minuto 109: Éder chuta de longe · zoom na bola · silêncio · rede ----------
function shGoal(l, len, kS, kN) {
  const gx = 700, gy = 1660, r = 30, PS = 0.52, shot = l >= kS, net = l >= kN, kb = l - kN, t = clamp((l - kS) / (kN - kS));
  const near = shot && !net && t > 0.72, cz = near ? 1.0 + 0.5 * BZ.io(clamp((t - 0.72) / 0.28)) : 1;
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.04, x0: 30, x1: -40 }], 640, 1300);
  const sx = 40 + Math.min(l, kS) * 3, bx0 = sx + 50, by0 = gy - r, T = [gx + 300, gy - 420];
  const bx = shot ? bx0 + (T[0] - bx0) * BZ.soft(t) : bx0, by = shot ? by0 + (T[1] - by0) * t - 360 * Math.sin(t * Math.PI) : by0;
  let s = sdf(l, { y0: 260, h: 520, jump: net ? 1.3 : 0.3, gy: 880, px: -l * 1.5 });
  const bul = (i) => (net ? 16 * Math.exp(-kb / 12) * Math.sin(i * 0.7 + kb * 0.5) : 0);
  s += `<g transform="translate(${gx} ${gy})"><path d="M0,-660 L360,-600 L420,0 L0,0 Z" fill="#f4f4f0" fill-opacity="0.06"/>` +
    Array.from({ length: 14 }, (_, i) => `<path d="M${f2(i * 28)},${f2(-660 + i * 4.3)} L${f2(i * 30 + bul(i))},0" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    Array.from({ length: 12 }, (_, i) => `<path d="M0,${-610 + i * 52} L${f2(360 + i * 5 + bul(i))},${f2(-560 + i * 47)}" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    `<path d="M0,-660 L360,-600 L420,0" fill="none" stroke="#d9d9d4" stroke-width="8"/><rect x="-10" y="-670" width="20" height="670" fill="#f4f4f0"/></g>`;
  const dv = BZ.out(clamp((l - kN + 10) / 8));
  s += who("side", shot && l > kN - 10 ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 60 * dv], lean: -40 * dv, upN: -150 * dv, foreN: -10, upF: -140 * dv, foreF: -10 }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 20], lean: 10, upN: -40, foreN: -40, upF: -40, foreF: -40 }), C.gkF, gx + 150 - 40 * dv, gy - 30 * dv, PS, { mirror: true });
  s += who("side", runPose((2 * Math.PI * l) / 11 + 2, X0, { lean: 12 }), C.fra2, 360 + l * 1.5, gy - 10, PS * 0.95, { mirror: true });
  s += who("side", shot ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -10, footN: [X0 + 160, 1420], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -50, foreF: -30, headRot: -10 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 14 }), C.eder, sx, gy, PS);
  if (net) { const d = BZ.io(clamp(kb / 12)); s += bola(T[0] + 12 * Math.exp(-kb / 8), T[1] + (gy - r - T[1]) * d, r, { ground: gy, ang: kb * 8 }); }
  else s += bola(bx, by, r, { ground: gy, sq: l === kS ? 0.84 : 1, ang: l * 14, trail: shot ? [24, (T[1] - by0) / (kN - kS) * 0.5] : null });
  if (net) s += confetti(kb, ["#c8102e", "#00664b", "#f4f4f0"], 60, 60, 1);
  const zoom = cz > 1 ? `<g transform="translate(${f2(bx)} ${f2(by)}) scale(${f2(cz)}) translate(${f2(-bx)} ${f2(-by)})">` : "<g>";
  return c.open + zoom + s + `</g>` + c.close + flashRect(net && kb < 10 ? 0.32 * (kb < 3 ? kb / 3 : 1 - (kb - 3) / 7) : 0) + SHADE(800, 0.5) + (net ? bigWord("109' · 1–0", kb, "#b8f135", 1180, 150) : ""); }
function shEder(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1200), ph = (2 * Math.PI * l) / 18, up = BZ.out(clamp(l / 8));
  return c.open + sdf(l, { y0: 300, h: 600, jump: 1.3 }) + score(650, 700, 340, "1–0", l, "#b8f135", "109'") + confetti(l + 20, ["#c8102e", "#00664b", "#f2c400"], 61, 60, 1) +
    whoV("front", { bob: -8 * Math.abs(Math.sin(ph + 1)) * up, armL: [12 + 140 * up, 14], armR: [12 + 140 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.por2, 210, 2010, 0.92) +
    whoV("front", { bob: -10 * Math.abs(Math.sin(ph)) * up, armL: [20 + 150 * up, 6], armR: [20 + 150 * up, 6], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.eder, 560, 2130, 1.2) + c.close + SHADE(800, 0.55); }

// ---------- 7 · campeões: Ronaldo pulando na beira do campo, chorando de novo; a taça ----------
function shChamps(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1250), ph = (2 * Math.PI * l) / 16, up = BZ.out(clamp(l / 6));
  let s = sdf(l, { y0: 300, h: 620, jump: 1.4 }) + `<ellipse cx="760" cy="900" rx="300" ry="160" fill="url(#glow)" fill-opacity="0.55"/>` + trophy(780, 860, 1.05, "#e9edf2", "#ffffff", "#8d96a3") + confetti(l + 40, ["#c8102e", "#00664b", "#f2c400"], 62, 70, 1);
  s += whoV("front", { bob: -26 * Math.abs(Math.sin(ph)) * up, armL: [30 + 140 * up, 8], armR: [30 + 140 * up, 8], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy", brow: 0.9, tears: 0.8 } }, C.ronaldoX, 420, 2080, 1.15);
  return c.open + s + c.close + SHADE(800, 0.55) + bigWord("CHAMPIONS", l - 4, "#b8f135", 1560, 150); }

const HOOK = ["RONALDO:|THE COACH?", 1];
const S = { stad: q(3.0), capt: q(6.05), hit: q(9.0), knee: q(11.3), sit: q(13.0), band: q(15.0), moth: q(16.9), str: q(18.8), touch: q(21.75), goal: q(26.3), eder: q(31.0), champ: q(33.0), end: q(35.3) };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.stad) { sc = shHook(f, S.stad); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.capt) sc = shStadium(f - S.stad, S.capt - S.stad);
  else if (f < S.hit) sc = shCaptain(f - S.capt, S.hit - S.capt);
  else if (f < S.knee) sc = shHit(f - S.hit, S.knee - S.hit);
  else if (f < S.sit) sc = shKnee(f - S.knee, S.sit - S.knee);
  else if (f < S.band) sc = shSit(f - S.sit, S.band - S.sit);
  else if (f < S.moth) sc = shBand(f - S.band, S.moth - S.band);
  else if (f < S.str) sc = shMoth(f - S.moth, S.str - S.moth);
  else if (f < S.touch) sc = shStretcher(f - S.str, S.touch - S.str);
  else if (f < S.goal) sc = shTouch(f - S.touch, S.goal - S.touch);
  else if (f < S.eder) sc = shGoal(f - S.goal, S.eder - S.goal, q(T_SHOT) - S.goal, q(T_NET) - S.goal);
  else if (f < S.champ) sc = shEder(f - S.eder, S.champ - S.eder);
  else if (f < S.end) sc = shChamps(f - S.champ, S.end - S.champ);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.07, 1.0); }   // volta ao enquadramento do quadro 0 (loop)
  if (f < S.end && f >= S.stad) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("BEST CAPTAIN EVER,|OR TOO MUCH?", 2, l, { size: 110, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
