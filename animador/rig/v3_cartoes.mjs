// Football Mythos · #77 "Why Are Football Cards Yellow and Red? Blame This." — LEVE (origem-de-regra, série "Why football has…", loop)
// Copa de 1966, quartas, Inglaterra × Argentina (Wembley, 23/07/1966): o árbitro expulsa o capitão argentino; sem língua em comum, ele não sai.
// Depois, dois ingleses descobrem pelos jornais que tinham levado advertência. Ken Aston, chefe dos árbitros, para num semáforo de Londres
// (Kensington High Street): amarelo = cuidado, vermelho = fora. Os cartões estreiam na Copa de 1970.
// v1 (09/12, animador-lote3) nos critérios v2.1. Ninguém identificável pelo rosto; sem nomes de jornal, escudo ou marca.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, shake } from "./fm2.mjs";
import { REST, PZ } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Football's cards were born at a traffic light.", "England against Argentina, 1966. The referee sends off their captain.", "No shared language. He won't leave.",
  "Two England players find out from the papers they were booked.", "Referees' chief Ken Aston stops at a London traffic light. Amber… red.", "1970: the cards arrive.",
  "Best idea in football: the red card, or VAR?"];
export const PLAN = [[0.08, 3.14], [3.4, 8.3], [8.56, 10.44], [10.7, 13.62], [13.88, 18.65], [18.91, 20.87], [21.29, 24.25]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).cartoes, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).cartoes; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// trechos medidos no wav montado: "Amber…" 17,56 s e "red." 18,22 s (pausas extras de 0,15 s e 0,2 s antes deles)
const T_AMBER = 17.56, T_RED = 18.22;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_RED), silence: [q(17.98), q(18.2)] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p77_cartoes");

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 22, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7700 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
// chuva fina de Londres (cena do semáforo)
function drizzle(l, n = 70) { let s = ""; const r = rng(77); for (let i = 0; i < n; i++) { const x = (r() * 1300 + l * 4) % 1300 - 110, y = (r() * 2000 + l * 46 * (0.8 + r() * 0.4)) % 2000 - 40; s += `<path d="M${f2(x)},${f2(y)} l-6,30" stroke="#cfe0ff" stroke-opacity="0.22" stroke-width="2"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 0, 0, 4, 8, 1, 99];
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

// ---------- o semáforo londrino dos anos 60 (preto, três lentes com viseira, faixas brancas no poste) ----------
// lit: 0 = nada · 1 = amarelo · 2 = vermelho · 3 = verde; glow 0..1
function trafficLight(cx, cy, s, lit, glow = 1, o = {}) {
  const lens = [["#d0213a", 2, -260], ["#f2b400", 1, 0], ["#2fae5a", 3, 260]];
  let g = `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})">`;
  g += `<rect x="-40" y="420" width="80" height="1400" fill="#1a1c20"/>` + [520, 640, 760].map((y) => `<rect x="-40" y="${y}" width="80" height="44" fill="#e8e6df"/>`).join("");
  g += `<rect x="-200" y="-420" width="400" height="840" rx="40" fill="#15171b" stroke="#000" stroke-width="12"/><rect x="-200" y="-420" width="400" height="840" rx="40" fill="none" stroke="#3a3e46" stroke-width="5" transform="translate(6 6)" stroke-opacity="0.6"/>`;
  for (const [col, id, y] of lens) { const on = lit === id, k = on ? glow : 0;
    if (on) g += `<circle cx="0" cy="${y}" r="${f2(230 + 120 * k)}" fill="${col}" fill-opacity="${f2(0.16 * k)}"/><circle cx="0" cy="${y}" r="${f2(150 + 50 * k)}" fill="${col}" fill-opacity="${f2(0.22 * k)}"/>`;
    g += `<circle cx="0" cy="${y}" r="104" fill="#0b0c0f"/><circle cx="0" cy="${y}" r="92" fill="${on ? col : "#2a2c31"}" fill-opacity="${on ? f2(0.55 + 0.45 * k) : 1}"/>` + (on ? `<circle cx="-28" cy="${y - 30}" r="26" fill="#fff" fill-opacity="${f2(0.35 * k)}"/>` : `<circle cx="-28" cy="${y - 30}" r="18" fill="#fff" fill-opacity="0.06"/>`);
    g += `<path d="M-120,${y - 96} Q0,${y - 150} 120,${y - 96} L120,${y - 70} Q0,${y - 116} -120,${y - 70} Z" fill="#0b0c0f"/>`; }
  return g + `</g>`; }
function nightStreet(l, o = {}) { let s = `<linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1438"/><stop offset="1" stop-color="#2a3c78"/></linearGradient><rect width="1080" height="1920" fill="url(#nsk)"/>`;
  // fundo: fachadas de tijolo com janelas acesas · meio: postes de rua · chão: asfalto molhado com o reflexo da luz
  for (let i = 0; i < 6; i++) { const x = i * 200 - 60 + (o.px ?? 0) * 0.3, h = 700 + (i % 3) * 140; s += `<rect x="${x}" y="${1300 - h}" width="190" height="${h}" fill="${i % 2 ? "#5a2620" : "#46201e"}"/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { const R = rng(900 + i * 20 + r * 2 + c); s += `<rect x="${x + 30 + c * 80}" y="${1300 - h + 60 + r * 110}" width="50" height="70" fill="${R() > 0.45 ? "#f2c66a" : "#14161c"}" fill-opacity="${R() > 0.45 ? 0.55 + 0.1 * Math.sin(l * 0.05 + i) : 1}"/>`; } }
  for (let i = 0; i < 3; i++) { const x = 120 + i * 420 + (o.px ?? 0) * 0.6; s += `<rect x="${x}" y="760" width="14" height="560" fill="#0d0f13"/><ellipse cx="${x + 7}" cy="760" rx="44" ry="16" fill="#f2c66a" fill-opacity="0.8"/><ellipse cx="${x + 7}" cy="800" rx="160" ry="90" fill="url(#glow)" fill-opacity="0.35"/>`; }
  s += `<rect y="1300" width="1080" height="620" fill="#1e2846"/><rect y="1300" width="1080" height="10" fill="#3a3e46"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${i * 220 - 40 + (o.px ?? 0)}" y="1600" width="120" height="16" fill="#e8e6df" fill-opacity="0.55"/>`).join("");
  return s; }
const reflect = (col, k) => `<ellipse cx="540" cy="1640" rx="${f2(260 + 80 * k)}" ry="90" fill="${col}" fill-opacity="${f2(0.18 * k)}"/>`;
function shLight(l, len, s0 = 1.0, s1 = 1.06, lit = 1) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1000), gl = 0.85 + 0.15 * Math.sin(l * 0.2);
  return c.open + nightStreet(l) + trafficLight(540, 980, 1.05, lit, gl) + reflect(lit === 2 ? "#d0213a" : "#f2b400", gl) + drizzle(l) + dust(l, 1920, 12) + c.close + SHADE(720, 0.55); }

// ---------- 1 · Wembley 1966 (dia): o árbitro aponta o túnel, o capitão argentino de braços abertos ----------
const COLS66 = ["#f4f4f0", "#d2142c", "#1d3f94", "#7fb8e6", "#16181a", "#f4f4f0"];
function wembley(l, o = {}) { const y0 = o.y0 ?? 320, h = o.h ?? 600, gy = y0 + h + 70;
  let s = stadium(l, { cols: COLS66, sky: ["#4f84c8", "#b9d4ea"], night: false, standCol: "#4a4c52", y0, h, jump: o.jump ?? 0.4 });
  s += `<rect y="${y0 - 90}" width="1080" height="60" fill="#e3ddd0"/>` + [180, 900].map((x) => `<path d="M${x - 70},${y0 - 90} L${x},${y0 - 210} L${x + 70},${y0 - 90} Z" fill="#e8e3d8" stroke="#a9a397" stroke-width="5"/><rect x="${x - 50}" y="${y0 - 150}" width="100" height="60" fill="#e8e3d8"/>`).join("");
  s += `<rect y="${gy - 70}" width="1080" height="70" fill="#4a5a3a"/><rect y="${gy}" width="1080" height="${1920 - gy}" fill="#3f8a3a"/>` + Array.from({ length: 8 }, (_, i) => `<rect y="${gy + i * 130}" width="1080" height="65" fill="#4a9a44" fill-opacity="0.45"/>`).join("");
  return s; }
function shSendOff(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07, x0: -10, x1: 10 }], 540, 1300), pt = BZ.out(clamp((l - 6) / 10));
  let s = wembley(l, { jump: 0.9 }) + `<rect x="80" y="${360 + 600 + 70 - 70}" width="120" height="70" fill="#14161c"/>`;   // a boca do túnel à esquerda
  s += whoV("front", { armR: [95 * pt, 0], armL: [16, 10], handR: "point", face: { mouth: "press", brow: -0.6, look: [-8, 0] } }, C.ref, 300, 2040, 1.05);
  s += whoV("front", { armL: [30 + 35 * pt, 50], armR: [30 + 35 * pt, 50], handL: "open", handR: "open", headRot: 4 + 3 * Math.sin(l * 0.2), face: { mouth: "o", brow: 0.9, look: [-6, -2] } }, C.capt, 800, 2080, 1.12);
  return c.open + s + c.close + SHADE(760, 0.45) + (l > 40 ? bigWord("OFF!", l - 40, "#d0213a", 1560, 150) : ""); }

// ---------- 2 · sem língua em comum: cara a cara, balões vazios com ?! ----------
function balloon(x, y, w, h, tail, txt, l, k0) { const u = BZ.out(clamp((l - k0) / 6)), sc = 0.8 + 0.2 * u;
  return `<g transform="translate(${x} ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><path d="M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2} L${tail * 40},${h / 2} L${tail * 90},${h / 2 + 70} L${tail * -20},${h / 2} L${-w / 2},${h / 2} Z" fill="#f4f4f0" stroke="#0b0d14" stroke-width="10" stroke-linejoin="round"/><text x="0" y="34" font-family="Barlow Condensed" font-weight="800" font-size="110" text-anchor="middle" fill="#0b0d14">${txt}</text></g>`; }
function shNoLang(l, len) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.1 }], 540, 1200);
  let s = wembley(l, { jump: 1.2, y0: 260 }) + darken(0.05);
  s += whoV("side", PZ({ ...REST, lean: 8, upN: 20, foreN: -40, headRot: -6, face: { mouth: "o", brow: -0.7 } }), C.ref, 330, 2050, 1.2);
  s += whoV("side", PZ({ ...REST, lean: -6, upN: 30, foreN: -60, upF: 50, foreF: -40, headRot: 6, face: { mouth: "o", brow: 0.9 } }), C.capt, 760, 2080, 1.3, { mirror: true });
  s += balloon(300, 880, 300, 190, 1, "?!", l, 4) + balloon(800, 640, 300, 190, -1, "?!", l, 12);
  return c.open + `<g transform="${shake(l % 18, 3)}">` + s + `</g>` + c.close + SHADE(760, 0.45); }

// ---------- 3 · os jornais: o jornal aberto na mesa; um carimbo BOOKED?! ----------
function shPaper(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1, y0: 0, y1: -20 }], 540, 1150), st = BZ.out(clamp((l - 26) / 6));
  let s = `<rect width="1080" height="1920" fill="#3a2a1e"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M0,${200 + i * 200} C300,${190 + i * 200} 700,${215 + i * 200} 1080,${200 + i * 200}" stroke="#2a1c12" stroke-width="10" fill="none"/>`).join("");
  s += `<ellipse cx="860" cy="620" rx="130" ry="130" fill="#e8e2d4" stroke="#0b0d14" stroke-width="8"/><ellipse cx="860" cy="620" rx="96" ry="96" fill="#6a4a30"/>`;   // xícara (meio)
  s += `<g transform="rotate(-6 540 1150)"><rect x="140" y="700" width="800" height="1000" fill="#000" fill-opacity="0.35" transform="translate(18 22)"/><rect x="140" y="700" width="800" height="1000" fill="#ebe6d8"/><path d="M540,700 L540,1700" stroke="#cfc8b6" stroke-width="6"/>` +
    `<rect x="180" y="740" width="720" height="110" fill="#1b1d22"/><text x="540" y="822" font-family="Barlow Condensed" font-weight="800" font-size="84" text-anchor="middle" fill="#ebe6d8">THE DAILY PAPER</text>` +
    `<text x="200" y="940" font-family="Barlow Condensed" font-weight="800" font-size="72" fill="#1b1d22">ENGLAND 1–0</text><text x="200" y="1010" font-family="Barlow Condensed" font-weight="800" font-size="72" fill="#1b1d22">ARGENTINA</text>`;
  for (let i = 0; i < 14; i++) s += `<rect x="${i < 7 ? 200 : 580}" y="${1060 + (i % 7) * 70}" width="${300 - (i % 3) * 40}" height="22" fill="#9a9384"/>`;
  s += `<rect x="580" y="880" width="300" height="160" fill="#b9b2a0"/></g>`;
  s += `<g transform="translate(560 1330) rotate(-14) scale(${f2(1 + 0.6 * (1 - st))})" opacity="${f2(st)}"><rect x="-300" y="-90" width="600" height="180" rx="16" fill="none" stroke="#d0213a" stroke-width="16"/><text x="0" y="50" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#d0213a">BOOKED?!</text></g>`;
  return c.open + s + c.close + flashRect(l >= 26 && l < 32 ? 0.12 * (1 - (l - 26) / 6) : 0) + SHADE(720, 0.55); }

// limpador de para-brisa: varre a cada ~1,6 s (ida e volta), pivô embaixo do vidro
const wiper = (l) => { const t = (l % 38) / 38, a = t < 0.5 ? BZ.io(t * 2) : BZ.io(2 - t * 2), ang = -70 + 120 * a;
  return [[300, 0], [700, 0]].map(([x]) => `<g transform="translate(${x} 1280) rotate(${f2(ang)})"><rect x="-6" y="-560" width="12" height="560" fill="#0b0d14"/><rect x="-12" y="-560" width="24" height="420" rx="6" fill="#15171b" stroke="#000" stroke-width="4"/></g>`).join(""); };
// ---------- 4 · Ken Aston ao volante (de costas, pelo banco de trás); o semáforo pelo para-brisa: amarelo… vermelho ----------
function shCar(l, len, kA, kR) { const z = 0.25 * BZ.drift(clamp(l / kA)) + 0.75 * BZ.io(clamp((l - kA + 10) / 24)), c = camBlock(l, len, [{ s0: 1.0, s1: 1.0 }], 540, 900);
  const lit = l >= kR ? 2 : l >= kA ? 1 : 3, gl = lit === 3 ? 0.8 : BZ.out(clamp((l - (lit === 2 ? kR : kA)) / 6));
  let w = nightStreet(l, { px: -60 * BZ.out(clamp(l / kA)) * 4 }) + trafficLight(560, 960, 0.62, lit, gl) + drizzle(l, 90);
  let s = `<g transform="translate(550 880) scale(${f2(1 + 0.9 * z)}) translate(-550 -880)">` + w + `</g>`;
  // o carro (camada da frente): teto, colunas, painel, volante, retrovisor; Aston de costas
  const fade = 1 - 0.85 * z;
  s += `<g opacity="${f2(fade)}"><path d="M0,0 L1080,0 L1080,360 C800,300 280,300 0,360 Z" fill="#14161b"/><path d="M0,360 L150,360 L60,1300 L0,1300 Z M1080,360 L930,360 L1020,1300 L1080,1300 Z" fill="#191b21"/>` +
    wiper(l) + `<rect x="440" y="370" width="200" height="60" rx="12" fill="#2a2d34" stroke="#0b0d14" stroke-width="6"/><path d="M0,1300 C300,1240 780,1240 1080,1300 L1080,1920 L0,1920 Z" fill="#20232a"/>` +
    `<ellipse cx="330" cy="1400" rx="210" ry="210" fill="none" stroke="#0b0d14" stroke-width="40"/><ellipse cx="330" cy="1400" rx="210" ry="210" fill="none" stroke="#3a2a1e" stroke-width="26"/>` +
    whoV("back", { armL: [14, 40], armR: [14, 40], headRot: 2 * Math.sin(l * 0.04) }, C.aston, 330, 1300 + 700 * 1.9, 1.9, { close: true }) + `</g>`;
  return c.open + s + c.close + SHADE(640, 0.5) + (l >= kR ? bigWord("RED: OFF.", l - kR, "#ff4a4a", 1620, 140) : l >= kA ? bigWord("YELLOW: CAREFUL.", l - kA, "#f2c400", 1620, 120) : ""); }

// ---------- 5 · 1970: a mão tira o amarelo do bolso (close), o estádio colorido atrás ----------
function shCard(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08 }], 540, 1100), up = BZ.out(clamp((l - 6) / 14)), red = l > len * 0.55, swap = BZ.out(clamp((l - len * 0.55) / 8));
  let s = stadium(l, { cols: ["#f7d117", "#009b3a", "#f4f4f0", "#d2142c", "#1f3f8a"], sky: ["#4f84b8", "#bcd6e8"], night: false, standCol: "#5a5a62", y0: 240, h: 760, jump: 0.8 }) + `<rect width="1080" height="1920" fill="#0b0d14" fill-opacity="0.15"/>`;
  s += `<path d="M120,1920 L140,1300 C150,1220 330,1200 420,1240 L760,1260 C860,1270 900,1400 880,1920 Z" fill="#141414" stroke="#000" stroke-width="10"/><path d="M380,1300 L760,1310 L760,1440 L380,1430 Z" fill="#0b0b0b"/>`;   // camisa preta, bolso
  const cy = 1360 - 640 * up, card = (col, dx, rot) => `<g transform="translate(${f2(560 + dx)} ${f2(cy)}) rotate(${f2(rot)})"><rect x="-110" y="-160" width="220" height="320" rx="16" fill="${col}" stroke="#0b0d14" stroke-width="10"/><rect x="-90" y="-140" width="60" height="280" fill="#fff" fill-opacity="0.18"/></g>`;
  s += red ? card("#d0213a", 60 * swap, 8 * swap) + card("#f2c400", -60 * swap, -10 * swap) : card("#f2c400", 0, -6 * (1 - up));
  // mão: punho de pele segurando a base do cartão, polegar na frente
  s += `<g transform="translate(560 ${f2(cy + 150)})"><path d="M-90,0 C-100,-60 -60,-90 0,-90 C70,-90 100,-60 95,0 L80,260 L-80,260 Z" fill="#e0b48c" stroke="#0b0d14" stroke-width="10"/><path d="M-90,-20 C-120,-60 -100,-110 -60,-100 L-30,-60" fill="#e0b48c" stroke="#0b0d14" stroke-width="10"/><path d="M-80,180 L80,180 L84,260 L-84,260 Z" fill="#141414"/></g>`;
  return c.open + s + c.close + SHADE(760, 0.55) + bigWord("1970", l - 2, "#f4f4f0", 1700, 160); }

const HOOK = ["BLAME A|TRAFFIC LIGHT", 2];
const S = { send: q(3.28), lang: q(8.5), paper: q(10.6), car: q(13.8), card: q(19.35), end: q(21.15) };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.send) { sc = shLight(f, S.send); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.lang) sc = shSendOff(f - S.send, S.lang - S.send);
  else if (f < S.paper) sc = shNoLang(f - S.lang, S.paper - S.lang);
  else if (f < S.car) sc = shPaper(f - S.paper, S.car - S.paper);
  else if (f < S.card) sc = shCar(f - S.car, S.card - S.car, q(T_AMBER) - S.car, q(T_RED) - S.car);
  else if (f < S.end) sc = shCard(f - S.card, S.end - S.card);
  else { const l = f - S.end; sc = shLight(l, N - S.end, 1.06, 1.0); }   // volta ao semáforo do quadro 0 (loop)
  if (f < S.end && f >= S.send && !(f >= S.car + 10 && f < S.card)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.car && f < S.card && !process.env.FM_NOTEXT) { sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("RED CARD|OR VAR?", 0, l, { size: 130, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
