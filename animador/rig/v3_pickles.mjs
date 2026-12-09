// Football Mythos · #79 "The World Cup Was Stolen. A Dog Found It." — LEVE (historia-engracada-real, ~28 s, loop)
// 20/03/1966: a taça Jules Rimet some de uma exposição em Westminster, Londres, meses antes da Copa. A polícia procura e não acha.
// ~27/03/1966: o collie Pickles, passeando com o dono em Upper Norwood (sul de Londres), fareja embaixo de uma sebe um embrulho de jornal
// amarrado com barbante: dentro, a taça. A Inglaterra é campeã em julho; Pickles é convidado para a festa da vitória.
// v1 (09/12, animador-lote3) nos critérios v2.1. O dono não é identificável; a taça é desenhada (estatueta alada dourada, sem logo).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["The World Cup was stolen. A dog found it.", "London, March 1966. Months before the tournament, the trophy vanishes from an exhibition.", "Police search everywhere. Nothing.",
  "A week later, a man walks his dog, Pickles, in south London.", "Pickles sniffs a parcel wrapped in newspaper. Inside: the World Cup.", "England win it that summer. Pickles gets invited to the celebration.",
  "Greatest hero of 1966: Geoff Hurst, or Pickles?"];
export const PLAN = [[0.08, 2.96], [3.32, 9.36], [9.72, 11.42], [11.78, 15.18], [15.54, 19.78], [20.14, 23.34], [23.9, 27.5]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).pickles, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).pickles; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// trechos medidos no wav montado: "Inside:" 17,96–18,48 s · silêncio · "the World Cup" 18,96 s (a revelação)
const T_REVEAL = 18.96;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_REVEAL), silence: [q(18.5), q(18.94)] };
export const FREEZE = [[q(T_REVEAL) + 4, 18]];
export const HOLDS = [[q(T_REVEAL) + 4, q(T_REVEAL) + 22], [q(QA) + 24, N]];   // o freeze do brilho é parada de propósito
export let DOODLE = 0;
const C = castL1Plain("p79_pickles");

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 20, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7900 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 3, 0, 8, 4, 5, 99];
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

// ---------- a taça (estatueta alada dourada segurando o vaso octogonal, base escura) ----------
function cup(cx, cy, s, shine = 1) { let g = `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})">`;
  g += `<path d="M-120,120 L120,120 L100,40 L-100,40 Z" fill="#23305e" stroke="#0b0d14" stroke-width="10"/><rect x="-108" y="30" width="216" height="20" fill="#c9a032" stroke="#0b0d14" stroke-width="8"/>`;
  g += `<path d="M-40,30 C-60,-40 -30,-120 0,-150 C30,-120 60,-40 40,30 Z" fill="#e2b640" stroke="#5a4210" stroke-width="10"/>`;   // a figura
  g += `<path d="M-30,-120 C-140,-170 -170,-240 -150,-280 C-110,-230 -70,-190 -10,-170 Z M30,-120 C140,-170 170,-240 150,-280 C110,-230 70,-190 10,-170 Z" fill="#f0c95a" stroke="#5a4210" stroke-width="10"/>`;   // as asas
  g += `<path d="M-80,-200 L80,-200 L96,-260 L64,-320 L-64,-320 L-96,-260 Z" fill="#f0c95a" stroke="#5a4210" stroke-width="10"/><path d="M-64,-320 L64,-320" stroke="#fff3c4" stroke-width="8"/>`;   // o vaso
  g += `<path d="M-20,-140 C-10,-60 -12,0 -24,30" stroke="#fff3c4" stroke-width="10" stroke-opacity="${f2(0.6 * shine)}" fill="none"/><circle cx="-40" cy="-280" r="16" fill="#fff" fill-opacity="${f2(0.6 * shine)}"/>`;
  return g + `</g>`; }

// ---------- o collie (preto e branco), de lado; ph = fase do passo; o = { sniff, sit, bow, tongue } ----------
function dog(x, y, s, ph, o = {}) { const leg = (bx, k, back) => { const a = o.sit && back ? 0 : 26 * Math.sin(ph + k), ln = o.sit && back ? 60 : 150;
    return `<g transform="translate(${bx} 30) rotate(${f2(a)})"><path d="M-16,0 L16,0 L13,${ln} L-13,${ln} Z" fill="${back ? "#16161a" : "#f2f0ea"}" stroke="#0b0d14" stroke-width="8"/><ellipse cx="4" cy="${ln}" rx="24" ry="12" fill="${back ? "#2a2a2e" : "#f2f0ea"}" stroke="#0b0d14" stroke-width="7"/></g>`; };
  const bob = o.sit ? 0 : 6 * Math.abs(Math.sin(ph)), sn = o.sniff ? 6 * Math.sin(ph * 3) : 0, hd = o.sniff ? 60 : 0, tail = 18 * Math.sin(ph * 2);
  let g = `<g transform="translate(${f2(x)} ${f2(y - bob)}) scale(${f2(o.mirror ? -s : s)} ${f2(s)})">`;
  g += `<ellipse cx="10" cy="${o.sit ? 210 : 190}" rx="200" ry="22" fill="#000" fill-opacity="0.35"/>`;
  g += leg(-120, 0, 1) + leg(100, Math.PI, 1);
  g += `<g transform="rotate(${f2(-20 + tail)} -150 -20)"><path d="M-150,-20 C-230,-30 -270,30 -260,90 C-240,60 -200,20 -150,10 Z" fill="#16161a" stroke="#0b0d14" stroke-width="8"/><path d="M-262,90 C-250,70 -236,60 -222,56" stroke="#f2f0ea" stroke-width="16" stroke-linecap="round"/></g>`;
  g += `<g transform="rotate(${o.sit ? -24 : 0} 0 30)"><path d="M-170,-30 C-170,-80 120,-90 150,-40 C180,0 160,70 100,70 L-140,60 C-180,50 -180,0 -170,-30 Z" fill="#16161a" stroke="#0b0d14" stroke-width="10"/><path d="M60,-60 C120,-60 170,-20 160,40 C140,70 90,70 70,50 C80,10 70,-30 60,-60 Z" fill="#f2f0ea"/></g>`;
  g += leg(-90, Math.PI, 0) + leg(120, 0, 0);
  // cabeça: focinho comprido branco, orelhas pontudas, olho, nariz
  g += `<g transform="translate(150 ${o.sit ? -150 : -60}) rotate(${f2(hd + sn)})"><path d="M-40,20 C-50,-60 40,-90 90,-50 C130,-20 200,0 210,20 C200,40 120,50 60,50 C10,60 -30,50 -40,20 Z" fill="#16161a" stroke="#0b0d14" stroke-width="10"/>` +
    `<path d="M70,-30 C120,-10 190,4 208,20 C190,38 120,46 70,40 C60,10 60,-10 70,-30 Z" fill="#f2f0ea"/><path d="M-10,-50 L10,-120 L40,-60 Z M30,-60 L60,-126 L80,-56 Z" fill="#16161a" stroke="#0b0d14" stroke-width="8" stroke-linejoin="round"/>` +
    `<circle cx="66" cy="-14" r="11" fill="#2a1a10"/><circle cx="62" cy="-18" r="4" fill="#fff"/><ellipse cx="208" cy="16" rx="16" ry="12" fill="#0b0d14"/>` + (o.tongue ? `<path d="M150,44 C160,80 180,84 186,50" fill="#e0607a" stroke="#0b0d14" stroke-width="6"/>` : "") + `</g>`;
  if (o.bow) g += `<g transform="translate(150 ${o.sit ? -60 : 20})"><path d="M0,0 L-50,-28 L-50,28 Z M0,0 L50,-28 L50,28 Z" fill="#c8102e" stroke="#0b0d14" stroke-width="7"/><circle r="14" fill="#a50d26" stroke="#0b0d14" stroke-width="6"/></g>`;
  return g + `</g>`; }

// ---------- a sebe à noite (3 camadas): casas com janelas acesas e poste · muro de tijolo · a sebe e a calçada ----------
function suburb(l, o = {}) { const px = o.px ?? 0; let s = `<linearGradient id="sbk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.day ? "#6f8fae" : "#070a14"}"/><stop offset="1" stop-color="${o.day ? "#c9d6df" : "#1a2440"}"/></linearGradient><rect width="1080" height="1920" fill="url(#sbk)"/>`;
  for (let i = 0; i < 6; i++) { const x = ((i * 240 + px * 0.3) % 1440 + 1440) % 1440 - 220; s += `<path d="M${x},860 L${x + 110},760 L${x + 220},860 L${x + 220},1200 L${x},1200 Z" fill="${i % 2 ? "#3a2a26" : "#2e2320"}"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const R = rng(400 + i * 10 + r * 2 + c); s += `<rect x="${x + 36 + c * 92}" y="${900 + r * 140}" width="56" height="74" fill="${R() > 0.4 ? "#f2c66a" : "#14161c"}" fill-opacity="${R() > 0.4 ? 0.6 : 1}"/>`; } }
  const lx = ((700 + px * 0.6) % 1300 + 1300) % 1300 - 100; s += `<rect x="${lx}" y="700" width="14" height="560" fill="#0d0f13"/><ellipse cx="${lx + 7}" cy="700" rx="40" ry="14" fill="#f2c66a" fill-opacity="0.85"/><ellipse cx="${lx + 7}" cy="760" rx="200" ry="120" fill="url(#glow)" fill-opacity="0.35"/>`;
  s += `<rect y="1200" width="1080" height="140" fill="#5a2e22"/>` + Array.from({ length: 30 }, (_, i) => `<rect x="${((i * 72 + px) % 2160 + 2160) % 2160 - 60}" y="${1200 + (i % 3) * 46}" width="66" height="40" fill="#6e3a2a" stroke="#3a1c14" stroke-width="4"/>`).join("");
  s += `<rect y="1340" width="1080" height="580" fill="#2a2c30"/><rect y="1340" width="1080" height="16" fill="#4a4c52"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${((i * 180 + px * 1.2) % 1440 + 1440) % 1440 - 180},1356 l40,564" stroke="#1d1f23" stroke-width="6"/>`).join("");
  return s; }
function hedge(l, x0 = 0, y = 1340, w = 1080, h = 300) { let s = `<path d="M${x0},${y} L${x0},${y - h} C${x0 + w * 0.2},${y - h - 60} ${x0 + w * 0.5},${y - h - 20} ${x0 + w * 0.7},${y - h - 70} C${x0 + w * 0.85},${y - h - 40} ${x0 + w},${y - h - 30} ${x0 + w},${y - h} L${x0 + w},${y} Z" fill="#1d3a22"/>`;
  for (let i = 0; i < 40; i++) { const R = rng(500 + i), x = x0 + R() * w, yy = y - R() * h, r = 30 + R() * 40, sw = 4 * Math.sin(l * 0.1 + i); s += `<circle cx="${f2(x + sw)}" cy="${f2(yy)}" r="${f2(r)}" fill="${R() > 0.5 ? "#24502c" : "#2e6236"}"/>`; }
  return s; }
function parcel(x, y, s, open, shine, l) { let g = `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})">`;
  g += `<ellipse cx="0" cy="160" rx="300" ry="40" fill="#000" fill-opacity="0.4"/>`;
  if (open > 0) g += `<g transform="translate(0 ${f2(40 - 30 * open)})">` + cup(0, 120, 0.85, shine) + `</g><ellipse cx="0" cy="-60" rx="${f2(200 + 120 * open)}" ry="${f2(180 + 120 * open)}" fill="#ffd86a" fill-opacity="${f2(0.25 * open * shine)}"/>`;
  g += `<path d="M-280,-40 C-260,-120 260,-130 280,-40 L300,140 C100,170 -100,170 -300,140 Z" fill="#e6e0cf" stroke="#0b0d14" stroke-width="10" transform="translate(0 ${f2(60 * open)}) scale(1 ${f2(1 - 0.55 * open)})"/>`;
  for (let i = 0; i < 7; i++) g += `<rect x="${-240 + i * 66}" y="${f2(-20 + 60 * open + (i % 2) * 30)}" width="${40 + (i % 3) * 10}" height="10" fill="#9a9384"/>`;
  g += `<path d="M-300,40 C-100,60 100,60 300,40 M0,-110 C10,-20 10,60 0,150" stroke="#8a6a3a" stroke-width="10" fill="none" opacity="${f2(1 - open)}"/>`;
  if (open < 0.6) g += `<path d="M-120,-80 C-60,-130 60,-130 120,-80 C80,-40 -80,-40 -120,-80 Z" fill="#f0c95a" fill-opacity="${f2(0.75 * shine)}" stroke="#5a4210" stroke-width="6"/>`;   // o brilho dourado pelo canto rasgado
  return g + `</g>`; }

// ---------- 0 · gancho = capa: o embrulho embaixo da sebe, o focinho do collie entrando ----------
function shHook(l, len, s0 = 1.0, s1 = 1.06) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1300), sn = Math.sin(l * 0.5);
  let s = suburb(l) + hedge(l, 0, 1460, 1080, 520) + `<rect y="1460" width="1080" height="460" fill="#24262b"/>`;
  s += parcel(470, 1440, 1.0, 0, 0.9 + 0.1 * Math.sin(l * 0.2), l);
  s += dog(900 + 8 * sn, 1560, 1.1, 0.4, { sniff: true, mirror: true });
  return c.open + s + dust(l, 1920, 14, "#ffe39a") + c.close + SHADE(720, 0.55); }

// ---------- 1 · Londres, março de 1966: a vitrine vazia da exposição, a luz azul da polícia ----------
function shStolen(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1150), blue = 0.5 + 0.5 * Math.sin(l * 0.6);
  let s = `<rect width="1080" height="1920" fill="#1c1a22"/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${i * 240 - 40}" y="240" width="180" height="900" fill="#25222c" stroke="#14121a" stroke-width="8"/><rect x="${i * 240}" y="300" width="100" height="140" fill="#3a3646"/>`).join("");   // parede com painéis (fundo)
  s += Array.from({ length: 4 }, (_, i) => `<rect x="${60 + i * 260}" y="520" width="140" height="180" fill="#e8e2d4" stroke="#7a6a4a" stroke-width="8"/><rect x="${80 + i * 260}" y="540" width="100" height="70" fill="#c25a4a" fill-opacity="0.6"/>`).join("");   // quadros de selos (meio)
  s += `<rect y="1400" width="1080" height="520" fill="#3a2a22"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${i * 140 - 60},1400 L${i * 180 - 200},1920" stroke="#2a1c16" stroke-width="8"/>`).join("");   // piso
  s += `<rect x="300" y="1300" width="480" height="300" fill="#2a2430" stroke="#0b0d14" stroke-width="10"/><rect x="330" y="820" width="420" height="480" fill="#b8d8ee" fill-opacity="0.12" stroke="#d8eef8" stroke-width="8"/><path d="M360,850 L460,1000 M600,850 L700,980" stroke="#fff" stroke-opacity="0.35" stroke-width="10"/>`;
  s += `<rect x="440" y="1240" width="200" height="40" fill="#23305e" fill-opacity="0.25" stroke="#c9a032" stroke-width="5" stroke-dasharray="14 10"/>`;   // a marca de onde a taça estava
  s += `<rect width="1080" height="1920" fill="#2a5aff" fill-opacity="${f2(0.1 * blue)}"/>`;
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.5) + (l > 60 ? bigWord("STOLEN", l - 60, "#d0213a", 1700, 170) : ""); }

// ---------- 2 · a polícia procura: lanternas varrendo a rua à noite, um policial de costas ----------
function shSearch(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06, x0: -20, x1: 20 }], 540, 1300);
  let s = suburb(l, { px: -l * 3 }) + darken(0.25);
  for (let i = 0; i < 3; i++) { const a = -30 + 40 * Math.sin(l * 0.08 + i * 2), x = 200 + i * 340; s += `<path d="M${x},1700 L${f2(x + 700 * Math.sin(a * Math.PI / 180) - 140)},${f2(1700 - 900)} L${f2(x + 700 * Math.sin(a * Math.PI / 180) + 140)},${f2(1700 - 900)} Z" fill="#fff6c8" fill-opacity="0.13"/><circle cx="${f2(x + 700 * Math.sin(a * Math.PI / 180))}" cy="800" r="90" fill="#fff6c8" fill-opacity="0.14"/>`; }
  s += whoV("back", { armL: [10, 8], armR: [30, 70], headRot: 3 * Math.sin(l * 0.1) }, C.guarda, 540, 2500, 1.4);
  return c.open + s + c.close + SHADE(760, 0.5) + (l > 22 ? bigWord("NOTHING.", l - 22, "#f4f4f0", 1640, 140) : ""); }

// ---------- 3 · uma semana depois: o dono e Pickles passeando (de lado), a guia puxando para a sebe ----------
function shWalk(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.05 }], 540, 1400), ph = (2 * Math.PI * l) / 16, pull = BZ.io(clamp((l - len * 0.5) / 20));
  let s = suburb(l, { px: -l * 4 }) + hedge(l, 760 - l * 0.5, 1340, 600, 260);
  const dx = 470 + 80 * pull, hx = 60 + 30 * Math.sin(ph * 0.5) - 40 * pull, hy = 980 + 20 * Math.sin(ph);
  // a mão do dono e a manga do sobretudo entrando pelo canto (ele não aparece inteiro)
  s += `<path d="M-60,700 L${f2(hx + 10)},${f2(hy - 60)} L${f2(hx + 40)},${f2(hy + 30)} L-60,880 Z" fill="#5a4632" stroke="#0b0d14" stroke-width="10"/><path d="M${f2(hx + 6)},${f2(hy - 64)} L${f2(hx + 44)},${f2(hy + 34)}" stroke="#4a3a2a" stroke-width="20"/>` +
    `<ellipse cx="${f2(hx + 62)}" cy="${f2(hy - 12)}" rx="44" ry="38" fill="#e8c09a" stroke="#0b0d14" stroke-width="9"/><path d="M${f2(hx + 40)},${f2(hy - 40)} q30,-14 52,4" stroke="#0b0d14" stroke-width="6" fill="none"/>`;
  s += `<path d="M${f2(hx + 80)},${f2(hy)} Q${f2((hx + dx) / 2 + 160)},${f2(1300 - 120 * pull)} ${f2(dx + 150 * 1.25)},${f2(1560)}" stroke="#7a4a24" stroke-width="9" fill="none"/>`;
  s += dog(dx, 1690, 1.25, ph * 1.4, { sniff: pull > 0.5, tongue: pull < 0.5 });
  return c.open + s + c.close + SHADE(760, 0.5) + (l > 10 && l < len - 6 ? bigWord("PICKLES", l - 10, "#b8f135", 1140, 130) : ""); }

// ---------- 4 · o farejo, o jornal abre, o brilho dourado (freeze) ----------
function shReveal(l, len, kR) { const pre = l < kR, k = l - kR, open = pre ? 0 : BZ.out(clamp(k / 10)), z = BZ.io(clamp(l / kR));
  const c = camBlock(l, len, [{ s0: 1.0 + 0.25 * z, s1: 1.0 + 0.25 * z }], 520, 1420);
  let s = suburb(l) + hedge(l, 0, 1460, 1080, 520) + `<rect y="1460" width="1080" height="460" fill="#24262b"/>`;
  s += parcel(470, 1440, 1.0 + 0.1 * open, open, 1, l) + dog(900, 1560, 1.1, l * 0.4, { sniff: pre, tongue: !pre, mirror: true });
  return c.open + s + (pre ? "" : dust(l, 1920, 24, "#ffe39a")) + c.close + flashRect(!pre && k < 10 ? 0.4 * (k < 3 ? k / 3 : 1 - (k - 3) / 7) : 0, "#fff3c4") + SHADE(720, 0.5); }

// ---------- 5 · campeã no verão: Pickles de gravata-borboleta na mesa da festa, bandeirinhas e a taça ----------
function shParty(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1300), ph = l * 0.3;
  let s = `<rect width="1080" height="1920" fill="#3a2430"/>` + Array.from({ length: 4 }, (_, i) => `<ellipse cx="${150 + i * 260}" cy="520" rx="120" ry="60" fill="#f2c66a" fill-opacity="0.25"/><rect x="${140 + i * 260}" y="380" width="20" height="120" fill="#c9a032"/>`).join("");   // lustres (fundo)
  for (let r = 0; r < 2; r++) { s += `<path d="M-20,${700 + r * 120} Q540,${820 + r * 120} 1100,${700 + r * 120}" stroke="#e8e6df" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 12; i++) { const x = i * 95, y = 700 + r * 120 + 120 * Math.sin((x + 20) / 1120 * Math.PI) * 0.9, w = 6 * Math.sin(l * 0.2 + i); s += `<path d="M${x},${f2(y)} L${x + 60},${f2(y)} L${f2(x + 30 + w)},${f2(y + 70)} Z" fill="${["#c8102e", "#f4f4f0", "#1b2a4e"][(i + r) % 3]}"/>`; } }   // bandeirinhas (meio)
  s += `<rect x="-20" y="1380" width="1120" height="560" fill="#f2efe6"/><rect x="-20" y="1380" width="1120" height="24" fill="#d8d2c2"/>` + [200, 860].map((x) => `<ellipse cx="${x}" cy="1460" rx="110" ry="34" fill="#fff" stroke="#c8c2b2" stroke-width="6"/>`).join("");   // a mesa
  s += cup(860, 1300, 0.5, 0.8 + 0.2 * Math.sin(l * 0.2));
  s += dog(470, 1330, 1.05, ph, { sit: true, bow: true, tongue: true });
  return c.open + s + confetti(l, ["#c8102e", "#f4f4f0", "#1b2a4e", "#f2c400"], 79, 50, 0.8) + c.close + SHADE(760, 0.5) + bigWord("ENGLAND 1966", l - 4, "#b8f135", 1760, 120); }

const HOOK = ["A DOG|FOUND IT", 1];
const S = { stol: q(3.2), srch: q(9.6), walk: q(11.66), rev: q(15.42), party: q(20.02), end: q(23.75) };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const fz = FREEZE[0], ff = f >= fz[0] && f < fz[0] + fz[1] ? fz[0] : f;   // freeze de 18 quadros no brilho (só a cena; a legenda segue)
  if (f < S.stol) { sc = shHook(f, S.stol); tx = textStatic(HOOK[0], HOOK[1], { size: 140, y: 430 }); }
  else if (f < S.srch) sc = shStolen(f - S.stol, S.srch - S.stol);
  else if (f < S.walk) sc = shSearch(f - S.srch, S.walk - S.srch);
  else if (f < S.rev) sc = shWalk(f - S.walk, S.rev - S.walk);
  else if (f < S.party) sc = shReveal(ff - S.rev, S.party - S.rev, q(T_REVEAL) - S.rev);
  else if (f < S.end) sc = shParty(f - S.party, S.end - S.party);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao embrulho do quadro 0 (loop)
  if (f < S.end && f >= S.stol) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("HURST|OR PICKLES?", 1, l, { size: 130, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
