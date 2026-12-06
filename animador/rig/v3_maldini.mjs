// Football Mythos · formato "história afetiva" — Cesare e Paolo Maldini (Wembley 1963 → Old Trafford 2003)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti, spring, darken } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).maldini, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).maldini;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const N = q(52.74) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(35.3), silence: [q(50.6), q(51.4)] };
export const FREEZE = [];
const HOLDS0 = [[q(16.2), q(19.4)], [q(42.0), q(45.0)], [q(49.4), q(51.4)], [N - 50, N]];
const B0 = castL1Plain("p7_maldini"), adult = (M, o = {}) => ({ ...M, ...o, build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } });
const TROUSERS = { sock: { base: "#4a4a52", sh: "#3a3a42", line: "#22222a", band: "#4a4a52" }, boot: { base: "#5a3a22", line: "#2a1a10", rim: "#8a5a3a", rimo: 0.3, shc: "#000", sho: 0.3, sole: "#2a1a10" } };
const C = { ...B0, cesare: adult(B0.cesare), pai: adult(B0.pai, TROUSERS), adult: adult(B0.adult), paolo: adult(B0.paolo), teen: { ...B0.teen, build: { head: 0.9 } } };

// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
// v6 (06/12): traço tremido e sépia desligados (critérios 1 e 2); só volta com FM_DOODLE_MEMORIA=1 e pedido do dono
function doodle(f, content, warm = 1) {
  if (process.env.FM_DOODLE_MEMORIA !== "1") return content;
  if (process.env.FM_POST) { DOODLE = warm; return content; }
  const id = `dd${ddN++}`, seed = Math.floor(f / 3) % 6;
  return `<filter id="${id}" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="tex/disp${seed}.png" x="0" y="0" width="1080" height="1920" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>` +
    `<feColorMatrix in="d" type="matrix" values="${f2(1 - 0.12 * warm)} ${f2(0.18 * warm)} ${f2(0.06 * warm)} 0 ${f2(0.03 * warm)}  ${f2(0.1 * warm)} ${f2(0.92)} ${f2(0.04 * warm)} 0 ${f2(0.015 * warm)}  ${f2(0.06 * warm)} ${f2(0.12 * warm)} ${f2(0.74 + 0.1 * (1 - warm))} 0 0  0 0 0 1 0"/></filter>` +
    `<g filter="url(#${id})">${content}</g>` + paper(f);
}
const paper = (f) => `<image href="tex/paper${Math.floor(f / 3) % 4}.png" x="0" y="0" width="1080" height="1920" opacity="0.7"/>`;

// ---------- legenda queimada (todas as falas) ----------
// v6: índice da 1ª palavra em limão por fala (critério 12)
const HL = [1, 1, 2, 1, 5, 2, 2, 4, 4, 3, 1, 1, 1, 1, 1, 1, 5, 2, 0, 0, 1, 3, 99];
function caption(f, low = false) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/"/g, "“").replace(/“$/, "”");
      return text(t, HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;


// pose viva (modelo v3_messi.mjs): respiração 1,2% em 62 q + piscada de 3 q a cada 72 q
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
// refletores do campo de treino (2 torres com cone de luz)
const refl = (l) => [[90, 1], [990, -1]].map(([x, d]) => `<path d="M${x},560 L${x + d * 140},1500 L${x + d * 600},1500 Z" fill="#fff6d8" fill-opacity="0.07"/><rect x="${x - 6}" y="560" width="12" height="600" fill="#0d1322"/><rect x="${x - 44}" y="526" width="88" height="40" rx="5" fill="#0d1322"/>` + [-24, -8, 8, 24].map((dx) => `<circle cx="${x + dx}" cy="546" r="8" fill="#fff6d8"/>`).join("")).join("");
// ---------- objetos ----------
// a taça original (1956–66): corpo alto e estreito, alças pequenas
function cupOld(cx, cy, s = 1) {
  const T = (d) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, a, b) => `${f2(cx + a * s)},${f2(cy + b * s)}`);
  return `<g><path d="${T("M-40,-200 C-44,-130 -30,-70 -12,-50 L-10,-4 L-30,12 L-30,34 L30,34 L30,12 L10,-4 L12,-50 C30,-70 44,-130 40,-200 Z")}" fill="#dfe3e8" stroke="#6f7782" stroke-width="${f2(4 * s)}" stroke-linejoin="round"/>` +
    `<path d="${T("M-40,-176 C-62,-172 -62,-140 -38,-134")}" fill="none" stroke="#dfe3e8" stroke-width="${f2(9 * s)}"/><path d="${T("M40,-176 C62,-172 62,-140 38,-134")}" fill="none" stroke="#dfe3e8" stroke-width="${f2(9 * s)}"/>` +
    `<path d="${T("M-46,-206 L46,-206 L40,-196 L-40,-196 Z")}" fill="#c9ced6" stroke="#6f7782" stroke-width="${f2(3 * s)}"/>` +
    `<path d="${T("M-24,-186 C-26,-130 -18,-90 -8,-70")}" fill="none" stroke="#fff" stroke-width="${f2(7 * s)}" stroke-opacity="0.7" stroke-linecap="round"/>` +
    `<rect x="${f2(cx - 40 * s)}" y="${f2(cy + 34 * s)}" width="${f2(80 * s)}" height="${f2(24 * s)}" rx="${f2(3 * s)}" fill="#3b2a1e"/></g>`;
}
// a taça de "orelhas grandes" (desde 1967)
function cupBig(cx, cy, s = 1) {
  const T = (d) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, a, b) => `${f2(cx + a * s)},${f2(cy + b * s)}`);
  return `<g><path d="${T("M-44,-150 C-118,-160 -120,-40 -30,-46")}" fill="none" stroke="#6f7782" stroke-width="${f2(20 * s)}"/><path d="${T("M44,-150 C118,-160 120,-40 30,-46")}" fill="none" stroke="#6f7782" stroke-width="${f2(20 * s)}"/>` +
    `<path d="${T("M-44,-150 C-118,-160 -120,-40 -30,-46")}" fill="none" stroke="#e6eaef" stroke-width="${f2(13 * s)}"/><path d="${T("M44,-150 C118,-160 120,-40 30,-46")}" fill="none" stroke="#e6eaef" stroke-width="${f2(13 * s)}"/>` +
    `<path d="${T("M-56,-176 C-56,-96 -36,-56 -12,-44 L-12,0 L-34,14 L-34,34 L34,34 L34,14 L12,0 L12,-44 C36,-56 56,-96 56,-176 Z")}" fill="#e6eaef" stroke="#6f7782" stroke-width="${f2(4 * s)}" stroke-linejoin="round"/>` +
    `<path d="${T("M-36,-164 C-36,-104 -26,-74 -10,-60")}" fill="none" stroke="#fff" stroke-width="${f2(8 * s)}" stroke-opacity="0.75" stroke-linecap="round"/>` +
    `<rect x="${f2(cx - 46 * s)}" y="${f2(cy + 34 * s)}" width="${f2(92 * s)}" height="${f2(26 * s)}" rx="${f2(4 * s)}" fill="#2a2a2e"/></g>`;
}
// ESPELHO: o capitão de frente erguendo a taça (mesma câmera em 1963 e 2003)
function lift(M, x, y, s0, up, old, k = 0) {
  const sy = M.build?.sy ?? 1, s = s0;
  const bob = -8 * up * Math.abs(Math.sin(k * 0.2)) ;
  const cup = old ? cupOld(x, y - 840 * s * sy + bob * s, 1.34 * s) : cupBig(x, y - 840 * s * sy + bob * s, 1.34 * s);
  const ty = (1 - up) * 300 * s;
  return `<g transform="translate(0 ${f2(ty)})">` + cup + who("front", { bob, armL: [10 + 160 * up, 6 - 26 * up], armR: [10 + 160 * up, 6 - 26 * up], handL: "fist", handR: "fist", face: { eyes: up > 0.6 ? "happy" : undefined, mouth: "grin", brow: 1 } }, M, x, y, s, { shadow: false }) + `</g>`;
}
const flashes = (l, n, seed, y0 = 300, h = 700) => Array.from({ length: n }, (_, i) => { const R = rng(seed + i), p = Math.floor(R() * 30), on = (l + p) % 31 < 2; return on ? `<circle cx="${f2(R() * 1080)}" cy="${f2(y0 + R() * h)}" r="${f2(8 + R() * 10)}" fill="#fff" fill-opacity="0.9"/><circle cx="${f2(R() * 1080)}" cy="${f2(y0 + R() * h)}" r="0"/>` : ""; }).join("");
// Wembley 1963 (sépia): arquibancada + as torres gêmeas
function wembley(l, o = {}) {
  let s = stadium(l, { cols: ["#c8102e", "#151515", "#f4f4f0", "#d2142c", "#c9c6bf"], sky: ["#0b1020", "#1c2a4a"], night: true, y0: o.y0 ?? 560, h: o.h ?? 620, jump: Math.min(o.jump ?? 0.4, 0.9), standCol: "#0b0d14", gap: 32 }) + grama((o.y0 ?? 560) + (o.h ?? 620));
  if (o.towers) { const tw = (x) => `<g transform="translate(${x} ${(o.y0 ?? 560) - 40})"><rect x="-38" y="-300" width="76" height="300" fill="#c9ced6" stroke="#1b1424" stroke-width="5"/><path d="M-46,-300 L46,-300 L34,-360 L-34,-360 Z" fill="#aab2bf" stroke="#1b1424" stroke-width="5"/><path d="M-20,-360 Q0,-420 20,-360 Z" fill="#d6ccb4" stroke="#6e6450" stroke-width="5"/><rect x="-2" y="-470" width="4" height="70" fill="#6e6450"/><path d="M2,-470 L44,-458 L2,-446 Z" fill="#b8ad94"/></g>`;
    s += tw(300) + tw(780) + `<rect x="300" y="${(o.y0 ?? 560) - 120}" width="480" height="80" fill="#aab2bf" stroke="#1b1424" stroke-width="5"/>`; }
  return s;
}
// Old Trafford 2003 (noite, cor): torcida rossonera
const OT = { cols: ["#c8102e", "#151515", "#f4f4f0", "#c8102e", "#151515", "#e3e3e3"], sky: ["#070a14", "#1a2440"], night: true, gap: 32, standCol: "#0b0d14" };  // v6: pontinhos mais espaçados (escuro_p20 com folga sob 0,12)
// sala dos anos 70 (doodle quente)
function home(l, gold = 0) {
  let s = `<linearGradient id="homeW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1c2a4a"/></linearGradient><rect width="1080" height="1920" fill="url(#homeW)"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${i * 96}" y="0" width="4" height="1480" fill="#24305e" fill-opacity="0.5"/>`).join("") + `<rect y="1480" width="1080" height="440" fill="#2a1e18"/><rect y="1470" width="1080" height="14" fill="#3e2a1a"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="0" y="${1500 + i * 48}" width="1080" height="3" fill="#5e3e26" fill-opacity="0.6"/>`;
  s += `<rect x="120" y="560" width="250" height="330" fill="#3e2a1a"/><rect x="134" y="574" width="222" height="302" fill="#e9dcc0"/>` + `<g opacity="0.85">${cupOld(245, 800, 0.9)}</g>`;
  s += `<radialGradient id="lampG"><stop offset="0" stop-color="#ffd890" stop-opacity="${gold ? 0.55 : 0.4}"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient><circle cx="820" cy="640" r="620" fill="url(#lampG)"/><path d="M770,560 L870,560 L900,640 L740,640 Z" fill="#c39058" stroke="#1b1424" stroke-width="5"/><circle cx="820" cy="650" r="22" fill="#fff3cc"/>` + dust(l, 1400, 24);
  return s;
}
const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="340" fill="#4a2f1c"/></g>`;
const face = (M, fc, x, hy, s, o = {}) => whoV("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
const bundle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="62" fill="#f3ead6" stroke="#7a6a4a" stroke-width="6"/><circle cx="-62" cy="-6" r="40" fill="#f0c9a6" stroke="#7a4630" stroke-width="5"/><path d="M-74,-8 q6,-5 12,0 M-56,-8 q6,-5 12,0" stroke="#5a3424" stroke-width="4" fill="none"/><path d="M-40,40 Q20,20 100,30" stroke="#d6c7a4" stroke-width="8" fill="none"/></g>`;
// campo de treino (ritual: mesmo enquadramento nas três idades)
function field(l, tone = 0) {
  const sky = [["#0b1020", "#1c2a4a"], ["#1a1430", "#4a2a40"], ["#0b1020", "#24305e"]][tone];
  let s = `<linearGradient id="fSky${tone}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><rect width="1080" height="1920" fill="url(#fSky${tone})"/>` + dust(l, 1100, 40) + refl(l) + grama(1140);
  s += `<g transform="translate(900 1260)"><rect x="-4" y="-170" width="8" height="170" fill="#f4f4f0"/><rect x="-4" y="-170" width="150" height="8" fill="#f4f4f0"/></g>`;
  if (tone === 1) for (let i = 0; i < 16; i++) { const R = rng(70 + i), y = (R() * 1900 + l * (4 + R() * 4)) % 1900, x = R() * 1080 + 30 * Math.sin(l * 0.08 + i); s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="12" ry="6" fill="${["#c2642a", "#d9932e", "#a8452a"][i % 3]}" transform="rotate(${f2(l * 6 + i * 40)} ${f2(x)} ${f2(y)})"/>`; }
  if (tone === 2) s += stadium(l, { ...OT, y0: 640, h: 500, jump: 0.2 }) + grama(1140);
  return s;
}
function runner(M, l, s, ballCol = "#f4f4f0") {
  const x = 160 + l * 11, kick = l > 22 && l < 32;
  const bx = l < 26 ? x + 90 * s : x + 90 * s + (l - 26) * 32, by = l < 26 ? 1700 : 1700 - 140 * Math.sin(clamp((l - 26) / 14) * Math.PI);
  const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 12 });
  return whoV("side", pose, M, Math.min(x, 470), 1720, s) + bola(Math.min(bx, 1060), by - 57 * s + 20, 57 * s, { ground: 1720, sq: l >= 25 && l < 28 ? 0.84 : 1, trail: l > 27 && l < 40 ? [32, 0] : null });
}

// ---------- planos ----------
const S = { hook: 0, wem: q(6.0), lift: q(8.9), team: q(12.8), name: q(15.6), card1: q(19.4), born: q(20.9), story: q(22.0), dream: q(24.8), rit: q(27.1),
  season: q(28.5), shirt: q(30.1), club: q(31.6), never: q(33.0), card2: q(34.3), man: q(35.6), liftB: q(38.1), nameB: q(41.6), split: q(45.2), close: q(49.3), end: N - 50 };
// 0 · gancho: tela dividida — 1963 (sépia) | 2003 (cor), o mesmo gesto
function splitPair(l, up, o = {}) {
  const sc = o.s ?? 0.82, y = o.y ?? 1960, wipe = o.wipe ?? 540;
  const L = doodle(l, wembley(l, { y0: 380, h: 760, jump: 0.6 }) + flashes(l, 8, 3) + lift(C.cesare, 300 + (wipe - 540) / 2, y, sc, up, true, l), 1.5);
  const R = stadium(l, { ...OT, y0: 380, h: 760, jump: 0.8 }) + grama(1140) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 31, 50, 1) + lift(C.paolo, 810 + (wipe - 540) / 2, y, sc, up, false, l + 7);
  return `<clipPath id="spL"><rect width="${f2(wipe)}" height="1920"/></clipPath><clipPath id="spR"><rect x="${f2(wipe)}" width="${f2(1080 - wipe)}" height="1920"/></clipPath>` +
    `<g clip-path="url(#spL)">${L}</g><g clip-path="url(#spR)">${R}</g>` + `<rect x="${f2(wipe - 4)}" width="8" height="1920" fill="#f4f4f0"/>`;
}
function shHook(l) {
  if (l < 60) { const c = camBlock(l, 60, [{ s0: 1.45, s1: 1.52 }], 540, 1330); return c.open + splitPair(l, 1, {}) + c.close; }
  const k = l - 60, c = camBlock(k, 92, [{ s0: 1.0, s1: 1.05 }, { s0: 1.12, s1: 1.17 }], 540, 1200);
  return c.open + splitPair(l, 1, { wipe: 540 + 0 * k }) + c.close;
}
// 1 · Wembley, 22/05/1963 (sépia)
function shWem(l) { const c = camBlock(l, 70, [{ s0: 1.0, s1: 1.06, y0: 30, y1: 0 }], 540, 1000);
  return doodle(l, c.open + wembley(l, { towers: 1, y0: 760, h: 420, jump: 0.3 }) + c.close, 1.5); }
// 2 · ESPELHO A: o capitão ergue a Taça dos Campeões
const mirror = (l, old) => {
  const up = spring(clamp((l - 4) / 30), 2.0, 0.65), c = camBlock(l, 94, [{ s0: 1.0, s1: 1.06, y0: 40, y1: 0 }], 540, 1250);
  const bg = old ? wembley(l, { y0: 300, h: 900, jump: 0.3 + 0.6 * up }) + flashes(l, 10, 5, 300, 900) : stadium(l, { ...OT, y0: 300, h: 900, jump: 0.3 + 0.7 * up }) + grama(1200) + flashes(l, 10, 5, 300, 900) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 33, 90, up);
  return c.open + bg + lift(old ? C.cesare : C.paolo, 540, 2060, 1.12, up, old, l) + c.close;
};
function shLift(l) { return doodle(l, mirror(l, true), 1.5); }
// 3 · "The first Italian team ever": os companheiros pulam em volta, chapéus no ar
function shTeam(l) { const c = camBlock(l, 67, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1250), up = 1;
  let s = wembley(l, { y0: 320, h: 860, jump: 0.9 });
  for (let i = 0; i < 10; i++) { const R = rng(500 + i), x = R() * 1080, y = 900 - ((l * (8 + R() * 6) + R() * 600) % 700); s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="26" ry="10" fill="#4a4030" transform="rotate(${f2(l * 9 + i * 30)} ${f2(x)} ${f2(y)})"/>`; }
  for (const [x, a, b, ph, sc] of [[190, 150, 30, 0, 0.95], [890, 40, 150, 1.4, 0.95]]) s += who("front", { bob: -14 * Math.abs(Math.sin(l * 0.3 + ph)), armL: [a, 14], armR: [b, 14], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.cesare, x, 2000, sc, { shadow: false });
  s += lift(C.cesare, 540, 2080, 1.05, up, true, l);
  return doodle(l, c.open + s + c.close, 1.5); }
// 4 · "His name: Cesare Maldini." close do rosto, orgulho
function shName(l) { const c = camBlock(l, 91, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return doodle(l, c.open + wembley(l, { y0: 200, h: 1300, jump: 0.4 }) + flashes(l, 6, 9, 200, 600) + face(C.cesare, { mouth: "smile", brow: 0.6, eyes: l > 40 ? "happy" : undefined, look: [0, -4] }, 540, 960, 2.5, { rot: -2 }) + c.close, 1.5); }
// cartelas de tempo
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0012 * l;
  return `<rect width="1080" height="1920" fill="#0b1020"/>` + dust(l, 1920, 40) + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4f4f0" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4f4f0" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 5 · 1968: o filho nasce (o pai com o bebê no colo)
function shBorn(l) { const c = camBlock(l, 26, [{ s0: 1.25, s1: 1.3 }], 540, 1150);
  return doodle(l, c.open + home(l) + chair(470, 1560, 0.9) + whoV("side", { ...sitSide(470, { headRot: 22, lean: 10, face: { mouth: "smile", eyes: "happy", look: [3, 6] } }), upN: 40, foreN: -100, upF: 30, foreF: -95 }, C.pai, 470, 1560, 0.9) + tablecloth(420, 760, 1400, 1580) + bundle(560, 1250, 0.9) + c.close, 0.9); }
// 6 · a história de toda noite: o pai conta, o menino ouve (ESPELHO do ritual)
const tablecloth = (x0, x1, y0, y1 = 1620) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="22" rx="5" fill="#6b4424" stroke="#3e2a1a" stroke-width="5"/><path d="M${x0 - 10},${y0 + 18} L${x1 + 10},${y0 + 18} L${x1 + 24},${y1} L${x0 - 24},${y1} Z" fill="#e9dcc0" stroke="#8a7650" stroke-width="5"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x0 + 20 + i * ((x1 - x0 - 40) / 5)},${y0 + 30} L${x0 + 10 + i * ((x1 - x0 - 20) / 5)},${y1 - 6}" stroke="#c9b28a" stroke-width="3"/>`).join("");
const album = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130,-10 L0,10 L130,-10 L130,150 L0,170 L-130,150 Z" fill="#7a2a22" stroke="#3a120e" stroke-width="5"/><path d="M-120,-4 L0,14 L0,160 L-120,142 Z" fill="#f4ecd8" stroke="#8a7650" stroke-width="3"/><path d="M120,-4 L0,14 L0,160 L120,142 Z" fill="#f4ecd8" stroke="#8a7650" stroke-width="3"/>` +
  `<rect x="-104" y="14" width="86" height="110" fill="#bdb29a" stroke="#6e6450" stroke-width="3"/>${cupOld(-61, 62, 0.24)}<circle cx="-61" cy="88" r="8" fill="#6e6450"/><path d="M-72,122 L-72,98 L-50,98 L-50,122 Z" fill="#efe9dc"/><path d="M-72,100 L-80,72 M-50,100 L-42,72" stroke="#6e6450" stroke-width="5" stroke-linecap="round"/>` +
  Array.from({ length: 5 }, (_, i) => `<path d="M14,${30 + i * 22} L104,${24 + i * 22}" stroke="#8a7650" stroke-width="4"/>`).join("") + `</g>`;
function storyRoom(l, gest) {
  const stool = `<rect x="745" y="1500" width="110" height="16" rx="4" fill="#5a3a22"/><rect x="755" y="1516" width="12" height="124" fill="#4a2f1c"/><rect x="833" y="1516" width="12" height="124" fill="#4a2f1c"/>`;
  return home(l) + chair(330, 1600, 0.9) + whoV("side", { ...sitSide(470, { headRot: 8, lean: 10, face: { mouth: Math.floor(l / 6) % 2 ? "o" : "smile", brow: 0.6, look: [3, 3] } }), upN: -40 - 25 * gest, foreN: -45 - 20 * gest, handN: "point" }, C.pai, 330, 1600, 0.9) + tablecloth(300, 690, 1420) +
    stool + whoV("side", { ...sitSide(470, { headRot: 12, lean: 6, face: { mouth: "o", brow: 0.9, look: [2, 5] } }), upN: -50, foreN: -50, upF: -40, foreF: -50 }, C.kid, 800, 1640, 0.66, { mirror: true }) + album(610, 1345, 0.75);
}
function shStory(l) { const g = 0.5 + 0.5 * Math.sin(l * 0.12), c = camBlock(l, 67, [{ s0: 1.0, s1: 1.05, x0: 10, x1: -10 }], 560, 1300);
  return doodle(l, c.open + storyRoom(l, g) + c.close, 0.9); }
// 7 · "The night at Wembley": no balão da imaginação, as torres e a taça
function shDream(l) { const c = camBlock(l, 55, [{ s0: 1.0, s1: 1.04 }], 600, 1200), u = BZ.out(clamp(l / 14));
  const bub = `<g transform="translate(700 760) scale(${f2(u)})"><ellipse rx="300" ry="230" fill="#f4ecd8" stroke="#5e4a2a" stroke-width="7"/><clipPath id="bubC"><ellipse rx="292" ry="222"/></clipPath><g clip-path="url(#bubC)"><g transform="translate(-540 -700) ">${wembley(l, { towers: 1, y0: 760, h: 300, jump: 0.6 })}</g>${cupOld(0, 140, 0.9)}</g></g><circle cx="${f2(820)}" cy="1080" r="${f2(26 * u)}" fill="#f4ecd8" stroke="#5e4a2a" stroke-width="5"/><circle cx="${f2(850)}" cy="1150" r="${f2(14 * u)}" fill="#f4ecd8" stroke="#5e4a2a" stroke-width="4"/>`;
  return doodle(l, c.open + storyRoom(l, 1) + bub + c.close, 0.9); }
// 8 · RITUAL: o mesmo campo, a mesma camisa — 8 anos, 16 anos, adulto
function shRitual(l, M, s, tone) { const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.05 }], 540, 1400); return doodle(l, c.open + field(l, tone) + runner(M, l, s) + c.close, tone === 2 ? 0.5 : 0.9); }
function shShirt(l) { const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.05, y0: 0, y1: -20 }], 540, 1000);
  return doodle(l, c.open + `<rect width="1080" height="1920" fill="#2a2420"/><rect x="0" y="0" width="1080" height="1920" fill="url(#tunG)"/><linearGradient id="tunG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d8" stop-opacity="0.35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>` +
    whoV("back", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: 6 }, C.adult, 540, 2250, 2.0) + c.close, 0.6); }
function shClub(l) { const c = camBlock(l, 34, [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  return doodle(l, c.open + stadium(l, { cols: ["#c8102e", "#151515", "#f4f4f0"], sky: ["#0b1020", "#1c2a4a"], night: true, y0: 420, h: 760, jump: 0.4, standCol: "#0b0d14", gap: 32 }) + grama(1180) + who("front", { bob: -4 * Math.abs(Math.sin(l * 0.3)), armL: [40 + 40 * Math.sin(l * 0.2), 30], armR: [20, 10], handL: "open", face: { mouth: "smile", brow: 0.5 } }, C.adult, 540, 2050, 1.05, { shadow: false }) + c.close, 0.5); }
function shNever(l) { const c = camBlock(l, 31, [{ s0: 1.05, s1: 1.1 }], 540, 1300);
  return doodle(l, c.open + stadium(l, { cols: ["#c8102e", "#151515", "#f4f4f0"], sky: ["#0b1020", "#1c2a4a"], night: true, y0: 420, h: 760, jump: 0.2, standCol: "#0b0d14", gap: 32 }) + grama(1180) + whoV("back", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -8 }, C.adult, 540, 2000, 1.0, { shadow: false }) + c.close, 0.6); }
// 9 · Manchester, 28/05/2003 (traço épico, noite)
function shMan(l) { const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.06, y0: 20, y1: 0 }], 540, 1100);
  return c.open + stadium(l, { ...OT, y0: 520, h: 640, jump: 0.4 }) + grama(1160) + c.close + SHADE(800, 0.5); }
function shLiftB(l) { return mirror(l, false) + SHADE(700, 0.5); }
function shNameB(l) { const c = camBlock(l, 87, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return c.open + stadium(l, { ...OT, y0: 200, h: 1300, jump: 0.8 }) + grama(1500) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 35, 70, 1) + face(C.paolo, { mouth: "smile", brow: 0.6, eyes: l > 40 ? "happy" : undefined, look: [0, -4] }, 540, 960, 2.5, { rot: 2 }) + c.close; }
// 10 · "Father. Son. Same trophy." — a tela dividida volta; as taças se encontram no centro
function shSplit(l) {
  const fa = q(45.4) - S.split, so = q(46.5) - S.split, tr = q(47.6) - S.split;
  const wipe = l < so - 8 ? 1080 : 540 + 540 * (1 - BZ.out(clamp((l - so + 8) / 12)));
  const c = camBlock(l, 100, [{ s0: 1.0, s1: 1.04 }], 540, 1200);
  let s = splitPair(l, 1, { wipe });
  if (l >= tr) { const u = BZ.io(clamp((l - tr) / 16)); s += `<rect width="1080" height="1920" fill="#0b1020" fill-opacity="${f2(0.9 * u)}"/>` + `<g opacity="${f2(u)}">` + cupOld(330, 1080, 2.0) + cupBig(750, 1080, 2.0) + `</g>`; }
  return c.open + s + c.close;
}
// 11 · fecho: o menino ouvindo a história (emoção segurada) — "Who taught you the game?"
function shClose(l) { const c = camBlock(l, 90, [{ s0: 1.0, s1: 1.04 }], 540, 950);
  return doodle(l, c.open + home(l, 1) + face(C.kid, { mouth: "smile", brow: 0.8, eyes: l > 30 ? "happy" : undefined, look: [-4, -3] }, 540, 1230, 2.5, { rot: -3 }) + c.close, 0.7); }

const HOOK = [["SAME CLUB.|SAME ARMBAND.", 3], ["FORTY YEARS|APART.", 2]];
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; BALLN = 0; let sc = "", tx = "";
  if (f < S.wem) { sc = shHook(f) + SHADE(700, 0.55); const h = f < q(3.5) ? HOOK[0] : HOOK[1]; tx = textStatic(h[0], h[1], { size: 120, y: 430 }); }
  else if (f < S.lift) { const l = f - S.wem; sc = shWem(l) + SHADE(700, 0.5); tx = text("WEMBLEY ·|MAY 22, 1963", 1, l - 4, { size: 104, y: 1090, style: "wipe" }); }
  else if (f < S.team) sc = shLift(f - S.lift);
  else if (f < S.name) sc = shTeam(f - S.team);
  else if (f < S.card1) sc = shName(f - S.name);
  else if (f < S.born) sc = card(f - S.card1, "1963", "1968");
  else if (f < S.story) sc = shBorn(f - S.born);
  else if (f < S.dream) sc = shStory(f - S.story);
  else if (f < S.rit) sc = shDream(f - S.dream);
  else if (f < S.season) sc = shRitual(f - S.rit, C.kid, 0.66, 0);
  else if (f < S.shirt) sc = shRitual(f - S.season, C.teen, 0.82, 1);
  else if (f < S.club) sc = shShirt(f - S.shirt);
  else if (f < S.never) sc = shClub(f - S.club);
  else if (f < S.card2) sc = shNever(f - S.never);
  else if (f < S.man) sc = card(f - S.card2, "1963", "2003");
  else if (f < S.liftB) { const l = f - S.man; sc = shMan(l); tx = text("MANCHESTER ·|MAY 28, 2003", 1, l - 2, { size: 104, y: 1260, style: "blur" }); }
  else if (f < S.nameB) sc = shLiftB(f - S.liftB);
  else if (f < S.split) sc = shNameB(f - S.nameB);
  else if (f < S.close) sc = shSplit(f - S.split);
  else sc = shClose(f - S.close);
  const low = false;
  const isCard = (f >= S.card1 && f < S.born) || (f >= S.card2 && f < S.man);
  const titled = (f >= S.wem && f < S.lift) || (f >= S.man && f < S.liftB);
  if (f < N - 50 && f >= S.wem && !titled) { if (!process.env.FM_NOTEXT && !isCard) sc += TOPB; tx += caption(f, low); }
  if (f >= N - 50) { const l = f - (N - 50), u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.45 * u)}"/>`; tx += text("SEND THIS TO|THE PERSON WHO|TAUGHT YOU|THE GAME.", 8, l, { size: 100, y: 600, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}

// ====== brief 05/12: remontagem = capa (CF quadros) + trechos do tempo antigo (KEEP, em segundos de segs.json) + pergunta (QF quadros) ======
// v5: abre na taça com as duas braçadeiras (capa) → Wembley 1963 … Manchester 2003 → "Father. Son. Same trophy." → pergunta
const KEEP = [[6.0, 12.8], [15.6, 28.5], [31.6, 44.6], [45.2, 49.4]], CF = 100, QF = 92, VIRADA = 35.3; // 06/12: capa e pergunta no tamanho das falas gravadas
// fala regravada (Gazzetta 1998): no lugar de "He grows up hearing one story. / The night at Wembley."
TXT[8] = "He grows up with one picture."; TXT[9] = "His father, holding the cup.";
function band(x, y, rot, col, s) { return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-22" y="-36" width="44" height="72" rx="7" fill="${col}" stroke="#2a1e00" stroke-width="${f2(6 / s)}"/>` +
  `<rect x="-22" y="-36" width="44" height="10" rx="4" fill="#fff" fill-opacity="0.25"/><text x="0" y="16" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="46" fill="#2a1e00">C</text></g>`; }
function cupScene(l, o = {}) {
  const c = camBlock(l, o.len ?? CF, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.14, y0: 0, y1: -30 }], 540, 1150), s = 3.3, cx = 540, cy = 1420;
  let bg = `<radialGradient id="cupBg" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stop-color="#5a0b16"/><stop offset="1" stop-color="#0c0204"/></radialGradient><rect width="1080" height="1920" fill="url(#cupBg)"/>`;
  bg += Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130 - 40}" y="0" width="60" height="1920" fill="#000" fill-opacity="0.22"/>`).join("");
  const glint = 0.5 + 0.5 * Math.sin(l * 0.15);
  const cup = cupBig(cx, cy, s) + `<g transform="translate(${cx} ${cy}) scale(${s})">` + band(-98, -100, -12 + 6 * Math.sin(l * 0.13), "#c9a24a", s) + band(98, -100, 12 - 6 * Math.sin(l * 0.13 + 1), "#f2c200", s) + `</g>` +
    `<circle cx="${f2(cx - 70)}" cy="${f2(cy - 480)}" r="${f2(14 + 10 * glint)}" fill="#fff" fill-opacity="${f2(0.5 * glint)}"/>` + `<g clip-path="url(#cupSweep)"><path d="M${f2(-500 + ((l * 24) % 2000))},600 l160,0 l-300,1200 l-160,0 Z" fill="#fff" fill-opacity="0.28"/></g><clipPath id="cupSweep"><rect x="300" y="820" width="480" height="800"/></clipPath>`;
  const sx = -500 + ((l * 22) % 2200);
  const sweep = `<clipPath id="cupClip"><rect x="200" y="760" width="680" height="900"/></clipPath><g clip-path="url(#cupClip)"><path d="M${sx},700 l140,0 l-260,1000 l-140,0 Z" fill="#fff" fill-opacity="0.22"/></g>`;
  return c.open + bg + sweep.slice(0, 0) + `<ellipse cx="540" cy="1640" rx="420" ry="60" fill="#000" fill-opacity="0.45"/>` + cup + c.close;
}
const coverScene = (f) => [cupScene(f) + SHADE(820, 0.7), textStatic("ONE CUP.|TWO MALDINIS.", 2, { size: 150, y: 420, maxW: 900 })];
const questionScene = (l) => [cupScene(l + CF, { len: QF + CF, s0: 1.06, s1: 1.1 }) + darken(0.25 * BZ.out(clamp(l / 10))) + SHADE(900, 0.75),
  text("GREATER CAPTAIN:|CESARE… OR PAOLO?", 2, l, { size: 118, y: 400, maxW: 900, style: "blur", stagger: 1 })];

const KQ = KEEP.map(([a, b]) => [q(a), q(b)]), BODY = KQ.reduce((s, [a, b]) => s + b - a, 0), NN = CF + BODY + QF;
const toNew = (sf) => { let o = CF; for (const [a, b] of KQ) { if (sf >= a && sf < b) return o + sf - a; o += b - a; } return null; };
const srcOf = (f) => { let k = f - CF; for (const [a, b] of KQ) { if (k < b - a) return a + k; k -= b - a; } return KQ[KQ.length - 1][1] - 1; };
const HM = HOLDS0.flatMap(([a, b]) => KQ.flatMap(([x, y]) => { const lo = Math.max(a, x), hi = Math.min(b, y); return hi > lo ? [[toNew(lo), toNew(lo) + hi - lo]] : []; }));
export { NN as N };
export const HOLDS = [...HM, [NN - QF + 30, NN]];
export const TL = { N: NN, starts: [0, ...SEG.map(([a]) => toNew(q(a))).filter((x) => x !== null), NN - QF], qOn: NN - QF, loopAt: NN, virada: toNew(q(VIRADA)) ?? CF, silence: [NN - QF - 12, NN - QF], gaps: [], KEEP };
export function frame(f) {
  if (f >= CF && f < NN - QF) { FR = f; return frameSrc(srcOf(f)); }
  resetSat(); ddN = 0; DOODLE = 0; BALLN = 0; FR = f;
  const [sc0, tx] = f < CF ? coverScene(f) : questionScene(f - (NN - QF)), sc = sc0 + dust(f) + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
// poeira de luz subindo (capa e pergunta nunca ficam paradas)
function dust(l, yMax = 1920, n = 46) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(4200 + i), sp = 3 + R() * 5, x = (R() * 1080 + 40 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 3 + R() * 9;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff6d8" fill-opacity="${f2(0.12 + 0.25 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
// remontagem do som (lote3/tools/som_remonta.py): linha do tempo antiga + capa/pergunta
export const REMIX = { TL0, CF, QF, KEEP };

// ---------- v6 (06/12): bola com gomos e gramado em camadas (critérios 19 e 20; desenho de v3_messi.mjs) ----------
let BALLN = 0;
function bola(x, y, r, o = {}) {
  const id = `bl${BALLN++}`, spin = o.spin ?? (x / r) * 57.3, gy = o.ground ?? null, sq = o.sq ?? 1, ang = o.ang ?? 0;
  const pent = (cx, cy, rr, a0) => "M" + [0, 1, 2, 3, 4].map((i) => { const a = ((a0 + i * 72 - 90) * Math.PI) / 180; return `${f2(cx + Math.cos(a) * rr)},${f2(cy + Math.sin(a) * rr)}`; }).join(" L") + " Z";
  let pan = pent(0, 0, r * 0.3, 0); for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; pan += " " + pent(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.27, 36); }
  let seams = ""; for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; seams += `M${f2(Math.cos(a) * r * 0.3)},${f2(Math.sin(a) * r * 0.3)} L${f2(Math.cos(a) * r * 0.56)},${f2(Math.sin(a) * r * 0.56)} `; }
  let out = "";
  if (gy != null) { const h = Math.max(0, gy - y - r), k = Math.max(0.35, 1 - h / 400); out += `<ellipse cx="${f2(x + h * 0.08)}" cy="${f2(gy)}" rx="${f2(r * 1.05 * k)}" ry="${f2(r * 0.26 * k)}" fill="#000" fill-opacity="${f2(0.32 * k)}"/>`; }
  if (o.trail) for (let j = 1; j <= 3; j++) out += `<circle cx="${f2(x - o.trail[0] * j * 0.35)}" cy="${f2(y - o.trail[1] * j * 0.35)}" r="${f2(r * (1 - j * 0.12))}" fill="#f6f5f0" fill-opacity="${f2(0.22 - j * 0.06)}"/>`;
  return out + `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(ang)}) scale(${f2(1 / sq)} ${f2(sq)}) rotate(${f2(-ang)})"><clipPath id="${id}"><circle r="${f2(r)}"/></clipPath>` +
    `<circle r="${f2(r)}" fill="#f6f5f0"/><g clip-path="url(#${id})"><g transform="rotate(${f2(spin)})"><path d="${pan}" fill="#1f2430"/><path d="${seams}" stroke="#9aa1ad" stroke-width="${f2(Math.max(1.2, r * 0.05))}" fill="none"/></g>` +
    `<circle cx="${f2(-r * 0.32)}" cy="${f2(r * 0.32)}" r="${f2(r * 1.05)}" fill="#2b3d55" fill-opacity="0.22"/><ellipse cx="${f2(-r * 0.38)}" cy="${f2(-r * 0.42)}" rx="${f2(r * 0.32)}" ry="${f2(r * 0.2)}" fill="#fff" fill-opacity="0.55"/></g>` +
    `<circle r="${f2(r)}" fill="none" stroke="#1b1424" stroke-width="${f2(Math.max(2.4, r * 0.08))}"/></g>`;
}
// placas de publicidade lisas (sem marca) + grama com faixas em perspectiva + linhas de cal + tufos
function grama(y0) {
  let s = `<rect y="${y0}" width="1080" height="40" fill="#141a2c"/><rect y="${y0}" width="1080" height="5" fill="#3d4560"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140 + 10}" y="${y0 + 10}" width="120" height="22" fill="${["#24305e", "#f4f4f0"][i % 2]}" fill-opacity="0.35"/>`).join("");
  const g0 = y0 + 40; s += `<rect y="${g0}" width="1080" height="${1920 - g0}" fill="#2f7a33"/>`;
  for (let i = -4; i < 12; i++) { const x0 = i * 180; s += `<path d="M${x0},${g0} L${x0 + 90},${g0} L${x0 + 260},1920 L${x0 + 60},1920 Z" fill="#3a8a3c" fill-opacity="0.5"/>`; }
  s += `<path d="M0,${g0 + 10} L1080,${g0 + 10}" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.7"/>`;
  const R = rng(55 + y0); for (let i = 0; i < 30; i++) { const x = R() * 1080, y = g0 + 40 + R() * (1880 - g0), h = 8 + R() * 10; s += `<path d="M${f2(x)},${f2(y)} l-3,-${f2(h)} M${f2(x + 4)},${f2(y)} l1,-${f2(h * 1.2)} M${f2(x + 8)},${f2(y)} l4,-${f2(h)}" stroke="#4a9c44" stroke-width="2.5"/>`; }
  return s;
}
