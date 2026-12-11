// Football Mythos · #83 "Why Can't Goalkeepers Pick Up a Back-Pass?" — LEVE / origem de regra (~24 s, loop)
// Antes de 1992 o zagueiro recuava e o goleiro pegava com a mão; quem vencia por 1–0 recuava, segurava, repunha, repetia.
// A Copa de 1990 tem até hoje a menor média de gols por jogo da história das Copas (2,21). Em 1992 a regra mudou: recuo deliberado com o pé não pode ser pego com a mão.
// v1 (10/12, animador-lote3) nos critérios v2.1. Todos os jogadores são genéricos (nenhum time real); sem escudos.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["One boring World Cup changed this rule.", "Before 1992, defenders passed back and the keeper just picked it up.", "Winning 1-0? Pass back. Hold it. Repeat.",
  "Italia 90 still has the fewest goals per game of any World Cup.", "So in 1992 the rule changed: the keeper cannot handle a back-pass.", "Best rule change ever, or should keepers get it back?"];
export const PLAN = [[0.08, 3.04], [3.32, 7.67], [7.95, 10.65], [10.93, 15.21], [15.49, 20.33], [20.83, 23.4]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).recuo, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).recuo; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// tempos dentro das falas (trechos medidos no wav montado)
const T_PICK = 6.4, T_PASS = 8.88, T_HOLD = 9.7, T_REP = 10.22, T_90 = 10.94, T_RULE = 15.48, T_KEEP = 18.14, T_NO = 18.72;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_RULE), silence: [q(20.36), q(20.8)] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p83_recuo");

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8300 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 1, 3, 6, 8, 99];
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
// o X vermelho carimbado (entra grande, assenta com mola)
function stampX(x, y, l, s = 1) { if (l < 0) return ""; const u = clamp(l / 8), sp = 1 + 0.6 * Math.exp(-6 * u) * Math.cos(9 * u), o = clamp(l / 3);
  return `<g transform="translate(${x} ${y}) scale(${f2(s * sp)}) rotate(-6)" opacity="${f2(o)}"><path d="M-200,-200 L200,200 M200,-200 L-200,200" stroke="#5a0612" stroke-width="78" stroke-linecap="round"/><path d="M-200,-200 L200,200 M200,-200 L-200,200" stroke="#e0261c" stroke-width="56" stroke-linecap="round"/></g>`; }

// ---------- cenário: estádio diurno anos 90 (3 camadas) ----------
const COLS = ["#f4f4f0", "#c8202a", "#14204a", "#c9c2b0", "#16181a", "#f4f4f0"];
function boards(y, l) { return Array.from({ length: 7 }, (_, i) => { const c = ["#14204a", "#c8202a", "#1c2a4a"][(i + Math.floor(l / 30)) % 3];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(8310 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const arena = (l, o = {}) => { const y0 = o.y0 ?? 300, h = o.h ?? 600, g = o.gy ?? y0 + h + 70; return stadium(l, { cols: COLS, sky: ["#3f6fa8", "#a9c8e0"], night: false, standCol: "#5a5a62", y0, h, jump: o.jump ?? 0.3 }) + boards(g, l) + pitch(g, o.px ?? 0); };
const score = (x, y, w, txt, l = 0, col = "#f4f4f0", sub = "") => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.42)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.42 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * (sub ? 0.24 : 0.28))}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.18)}" text-anchor="middle" fill="${col}">${txt}</text>` +
  (sub ? `<text x="${x + w / 2}" y="${f2(y + w * 0.36)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.085)}" text-anchor="middle" fill="#f2c400">${sub}</text>` : "");
// zzz da torcida entediada
const zzz = (l, x, y, n = 3) => Array.from({ length: n }, (_, i) => { const a = ((l * 0.8 + i * 14) % 42) / 42; return `<text x="${f2(x + 40 * a + i * 26)}" y="${f2(y - 120 * a)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(46 + 30 * a)}" fill="#f4f4f0" fill-opacity="${f2(0.8 * (1 - a))}">Z</text>`; }).join("");

// ---------- 0 · gancho = capa: as luvas segurando a bola, X vermelho por cima ----------
function gloves(x, y, s, l, o = {}) { const g = (dx, flip) => `<g transform="translate(${dx} 0) scale(${flip} 1)"><path d="M0,-150 C70,-170 150,-120 160,-30 C170,60 120,150 30,170 L-10,170 L-20,40 Z" fill="#2f8a3a" stroke="#0b1a0c" stroke-width="10" stroke-linejoin="round"/>` +
    `<path d="M40,-150 L60,-40 M90,-140 L100,-30 M130,-110 L130,-20" stroke="#1a5a24" stroke-width="8" stroke-linecap="round"/><rect x="0" y="120" width="130" height="70" rx="16" fill="#f4f4f0" stroke="#0b1a0c" stroke-width="8"/></g>`;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)}) rotate(${f2(o.rot ?? 0)})">` + bola(0, 0, 150, { ang: o.ang ?? 0 }) + g(-260, 1) + g(260, -1) + `</g>`; }
function shHook(l, len, s0 = 1.0, s1 = 1.06, xOn = true) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1300);
  let s = `<radialGradient id="hkB" cx="0.5" cy="0.6" r="0.8"><stop offset="0" stop-color="#2f6a34"/><stop offset="1" stop-color="#081a0c"/></radialGradient><rect width="1080" height="1920" fill="url(#hkB)"/>`;
  s += `<g opacity="0.45">` + stadium(l, { cols: COLS, sky: ["#0b1020", "#1c2a4a"], night: true, standCol: "#0b0d14", y0: 200, h: 560, jump: 0.05 }) + `</g><rect width="1080" height="1920" fill="#081a0c" fill-opacity="0.35"/>` + zzz(l, 760, 860, 3);
  s += gloves(540, 1260 + 6 * Math.sin(l * 0.08), 1.45, l, { rot: 2 * Math.sin(l * 0.05) }) + (xOn ? stampX(540, 1260, 99, 1.3) : "");
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.5); }

// ---------- 1 · antes de 1992: o zagueiro recua, o goleiro pega com a mão ----------
const GY = 1800;
function backPass(l, kPick, o = {}) {   // zagueiro à direita toca para trás (para a esquerda); goleiro à esquerda segura
  const PS = o.ps ?? 0.78, dx = o.dx ?? 760, gx = o.gx ?? 220, k0 = kPick - 16, t = clamp((l - k0) / 16), kick = l >= k0 - 6 && l < k0 + 2;
  let s = `<rect x="${gx - 220}" y="${GY - 560 * PS}" width="16" height="${560 * PS}" fill="#f4f4f0"/>`;
  s += whoV("side", kick ? PZ({ ...REST, lean: 4, footN: [X0 + 120, 1470], footF: [X0 - 20, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40, face: { mouth: "smile", brow: 0.4 } }) : PZ({ ...REST, headRot: -4, face: { mouth: "smile", brow: 0.3 } }), C.def1, dx, GY, PS, { mirror: true });
  const hold = l >= kPick, crouch = BZ.out(clamp((l - kPick + 6) / 6));
  s += whoV("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 50 * crouch], lean: 18 * crouch, upN: -20 - 50 * crouch, foreN: -60, upF: -10 - 50 * crouch, foreF: -60, handN: "open", handF: "open", face: { mouth: hold ? "smile" : "press", brow: 0.3 } }), C.gk, gx, GY, PS);
  const bx = hold ? gx + 120 * PS : l < k0 ? dx - 90 * PS : dx - 90 * PS + (gx + 120 * PS - dx + 90 * PS) * t, by = hold ? GY - 360 * PS : GY - 22 - 26 * Math.sin(Math.PI * t);
  s += bola(bx, by, 28, { ground: GY, ang: -l * 12 });
  return s; }
function shBefore(l, len, kPick) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06, x0: -10, x1: 10 }], 540, 1400);
  let s = arena(l, { y0: 300, h: 620, jump: 0.15 }) + backPass(l, kPick);
  return c.open + s + c.close + SHADE(800, 0.5) + bigWord("BEFORE 1992", l - 4, "#b8f135", 1080, 150); }

// ---------- 2 · 1–0: recua · segura · repete (3 batidas), o relógio andando, a torcida dormindo ----------
function shLoop(l, len, kP, kH, kR) { const c = camBlock(l, len, [{ s0: 1.02, s1: 1.1 }], 520, 1400);
  let s = arena(l, { y0: 300, h: 620, jump: 0 }) + score(650, 700, 340, "1–0", l, "#f4f4f0", `${86 + Math.floor(l / 18)}'`) + zzz(l, 200, 820, 4) + zzz(l + 20, 520, 760, 3);
  s += backPass(l >= kR ? (l - kR) % 22 + 4 : l - (kP - 22) + 4, 20);   // no "repeat" o recuo volta em loop
  const word = l >= kR ? ["REPEAT", l - kR, "#f2c400"] : l >= kH ? ["HOLD IT", l - kH, "#f4f4f0"] : l >= kP ? ["PASS BACK", l - kP, "#f4f4f0"] : null;
  return c.open + s + c.close + SHADE(800, 0.5) + (word ? bigWord(word[0], word[1], word[2], 1080, 160) : ""); }

// ---------- 3 · Itália 90: o telão com a média (2,21), a torcida bocejando ----------
function shNinety(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, y0: 0, y1: -20 }], 540, 1000), u = BZ.out(clamp((l - 8) / 14));
  let s = arena(l, { y0: 300, h: 700, jump: 0 }) + zzz(l, 120, 900, 4) + zzz(l + 10, 460, 860, 3) + zzz(l + 30, 800, 900, 4);
  s += `<rect x="180" y="560" width="720" height="420" rx="12" fill="#0b0d14" stroke="#2a3048" stroke-width="10"/><rect x="196" y="576" width="688" height="388" fill="#101a3a"/>`;
  s += `<text x="540" y="660" font-family="Barlow Condensed" font-weight="800" font-size="60" text-anchor="middle" fill="#f2c400">WORLD CUP 1990</text><text x="540" y="720" font-family="Barlow Condensed" font-weight="800" font-size="44" text-anchor="middle" fill="#9aa3b2">GOALS PER GAME</text>`;
  s += `<text x="540" y="900" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="170" text-anchor="middle" fill="#f4f4f0">${(2.21 * u).toFixed(2)}</text>`;
  s += whoV("front", { armL: [10, 8], armR: [150, 130], handR: "open", headRot: -6 + 3 * Math.sin(l * 0.05), face: { mouth: "o", eyes: "closed", brow: -0.2 } }, C.gk, 540, 2140, 1.1);
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= 40 ? bigWord("FEWEST EVER", l - 40, "#b8f135", 1130, 160) : ""); }

// ---------- 4 · 1992: o apito, a regra nova; o recuo chega e o goleiro não pode pegar (X) — tem que chutar ----------
function shRule(l, len, kK, kN) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1400);
  let s = arena(l, { y0: 300, h: 620, jump: 0.6 });
  if (l < kK - 24) { const up = BZ.out(clamp(l / 6));
    s += whoV("front", { armL: [10, 8], armR: [20 + 150 * up, 6], handR: "point", headRot: -4, face: { mouth: "o", brow: 0.6 } }, C.ref, 540, 2100, 1.15);
    s += `<g transform="translate(540 ${f2(820 - 20 * up)}) scale(${f2(up)})"><rect x="-220" y="-110" width="440" height="220" rx="18" fill="#f4ede0" stroke="#3a2a14" stroke-width="8"/><text y="-20" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#3a2a14">NEW RULE</text><text y="60" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="80" text-anchor="middle" fill="#c8202a">1992</text></g>`; }
  else { const k = l - (kK - 24), PS = 0.78, dx = 760, gx = 240, t = clamp((k - 6) / 16), no = l >= kN, kn = l - kN;
    s += `<rect x="20" y="${GY - 560 * PS}" width="16" height="${560 * PS}" fill="#f4f4f0"/>`;
    s += whoV("side", k < 8 ? PZ({ ...REST, lean: 4, footN: [X0 + 120, 1470], footF: [X0 - 20, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : PZ({ ...REST, headRot: -4, face: { mouth: no ? "o" : "smile", brow: 0.4 } }), C.def1, dx, GY, PS, { mirror: true });
    const kickB = no && kn >= 8, kb = kn - 8;
    s += whoV("side", !no ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 30 * t], lean: 12 * t, upN: -20 - 40 * t, foreN: -60, upF: -10 - 40 * t, foreF: -60, handN: "open", handF: "open", face: { mouth: "smile", brow: 0.3 } })
      : kickB ? PZ({ ...REST, lean: -6, footN: [X0 + 150, 1440], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -40, foreF: -40, face: { mouth: "press", brow: -0.5 } })
      : PZ({ ...REST, upN: 60, foreN: -30, upF: 50, foreF: -30, handN: "open", handF: "open", headRot: -6, face: { mouth: "o", brow: 0.9 } }), C.gk, gx, GY, PS);
    let bx, by; if (!no) { bx = dx - 80 + (gx + 140 - dx + 80) * t; by = GY - 22 - 20 * Math.sin(Math.PI * t); } else if (!kickB) { bx = gx + 140; by = GY - 22; } else { const u = clamp(kb / 14); bx = gx + 140 + 700 * u; by = GY - 22 - 700 * Math.sin(Math.PI * u * 0.8); }
    s += bola(bx, by, 28, { ground: GY, ang: l * 10 });
    if (no) s += stampX(gx + 40, GY - 470, kn, 0.45); }
  return c.open + s + c.close + flashRect(l >= kN && l - kN < 6 ? 0.2 * (1 - (l - kN) / 6) : 0) + SHADE(800, 0.5) + (l >= kN + 6 ? bigWord("NO HANDS", l - kN - 6, "#f2c400", 1080, 170) : ""); }

const HOOK = ["ONE BORING|WORLD CUP", 1];
const S = { bef: q(3.2), loop: q(7.85), ninety: q(10.85), rule: q(15.4), end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.bef) { sc = shHook(f, S.bef); tx = textStatic(HOOK[0], HOOK[1], { size: 140, y: 430 }); }
  else if (f < S.loop) sc = shBefore(f - S.bef, S.loop - S.bef, q(T_PICK) - S.bef);
  else if (f < S.ninety) sc = shLoop(f - S.loop, S.ninety - S.loop, q(T_PASS) - S.loop, q(T_HOLD) - S.loop, q(T_REP) - S.loop);
  else if (f < S.rule) sc = shNinety(f - S.ninety, S.rule - S.ninety);
  else if (f < S.end) sc = shRule(f - S.rule, S.end - S.rule, q(T_KEEP) - S.rule, q(T_NO) - S.rule);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta às luvas do quadro 0 (loop)
  if (f < S.end && f >= S.bef) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("BEST RULE CHANGE EVER,|OR GIVE IT BACK?", 2, l, { size: 104, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
