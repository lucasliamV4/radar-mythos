// Football Mythos · formato "história afetiva" — Cesare e Paolo Maldini (Wembley 1963 → Old Trafford 2003)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti, spring, darken } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).maldini, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).maldini;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const N = q(52.74) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(35.3), silence: [q(50.6), q(51.4)] };
export const FREEZE = [];
const HOLDS0 = [[q(16.2), q(19.4)], [q(42.0), q(45.0)], [q(49.4), q(51.4)], [N - 50, N]];
const B0 = castL1Plain("p7_maldini"), adult = (M, o = {}) => ({ ...M, ...o, build: { head: 0.82, arm: 1.15, sx: 1.06, sy: 1.22, adult: 1 } });
const TROUSERS = { sock: { base: "#4a4a52", sh: "#3a3a42", line: "#22222a", band: "#4a4a52" }, boot: { base: "#5a3a22", line: "#2a1a10", rim: "#8a5a3a", rimo: 0.3, shc: "#000", sho: 0.3, sole: "#2a1a10" } };
const C = { ...B0, cesare: adult(B0.cesare), pai: adult(B0.pai, TROUSERS), adult: adult(B0.adult), paolo: adult(B0.paolo), teen: { ...B0.teen, build: { head: 0.9 } } };

// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
function doodle(f, content, warm = 1) {
  if (process.env.FM_POST) { DOODLE = warm; return content; }
  const id = `dd${ddN++}`, seed = Math.floor(f / 3) % 6;
  return `<filter id="${id}" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="tex/disp${seed}.png" x="0" y="0" width="1080" height="1920" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>` +
    `<feColorMatrix in="d" type="matrix" values="${f2(1 - 0.12 * warm)} ${f2(0.18 * warm)} ${f2(0.06 * warm)} 0 ${f2(0.03 * warm)}  ${f2(0.1 * warm)} ${f2(0.92)} ${f2(0.04 * warm)} 0 ${f2(0.015 * warm)}  ${f2(0.06 * warm)} ${f2(0.12 * warm)} ${f2(0.74 + 0.1 * (1 - warm))} 0 0  0 0 0 1 0"/></filter>` +
    `<g filter="url(#${id})">${content}</g>` + paper(f);
}
const paper = (f) => `<image href="tex/paper${Math.floor(f / 3) % 4}.png" x="0" y="0" width="1080" height="1920" opacity="0.7"/>`;

// ---------- legenda queimada (todas as falas) ----------
function caption(f, low = false) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/"/g, "“").replace(/“$/, "”");
      return text(t.toUpperCase(), 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;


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
  let s = stadium(l, { cols: ["#e9e2d0", "#c9bfa6", "#a89d84", "#f4efe2"], sky: ["#cdbf9f", "#efe5cc"], night: false, y0: o.y0 ?? 560, h: o.h ?? 620, jump: o.jump ?? 0.5, standCol: "#8c8474", grass: "#7f8a5a" });
  if (o.towers) { const tw = (x) => `<g transform="translate(${x} ${(o.y0 ?? 560) - 40})"><rect x="-38" y="-300" width="76" height="300" fill="#efe7d4" stroke="#6e6450" stroke-width="5"/><path d="M-46,-300 L46,-300 L34,-360 L-34,-360 Z" fill="#e2d8c2" stroke="#6e6450" stroke-width="5"/><path d="M-20,-360 Q0,-420 20,-360 Z" fill="#d6ccb4" stroke="#6e6450" stroke-width="5"/><rect x="-2" y="-470" width="4" height="70" fill="#6e6450"/><path d="M2,-470 L44,-458 L2,-446 Z" fill="#b8ad94"/></g>`;
    s += tw(300) + tw(780) + `<rect x="300" y="${(o.y0 ?? 560) - 120}" width="480" height="80" fill="#e6dcc6" stroke="#6e6450" stroke-width="5"/>`; }
  return s;
}
// Old Trafford 2003 (noite, cor): torcida rossonera
const OT = { cols: ["#c8102e", "#151515", "#f4f4f0", "#c8102e", "#151515", "#e3e3e3"], sky: ["#070a14", "#1a2440"], night: true };
// sala dos anos 70 (doodle quente)
function home(l, gold = 0) {
  let s = `<rect width="1080" height="1920" fill="${gold ? "#d9a45a" : "#c39058"}"/><rect y="1480" width="1080" height="440" fill="#7a5233"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="0" y="${1500 + i * 48}" width="1080" height="3" fill="#5e3e26" fill-opacity="0.6"/>`;
  s += `<rect x="120" y="560" width="250" height="330" fill="#3e2a1a"/><rect x="134" y="574" width="222" height="302" fill="#e9dcc0"/>` + `<g opacity="0.85">${cupOld(245, 800, 0.9)}</g>`;
  s += `<circle cx="820" cy="640" r="70" fill="#ffe7a8" fill-opacity="0.8"/><path d="M780,700 L700,1480 L1080,1480 L1080,1100 L860,700 Z" fill="#fff2c8" fill-opacity="0.18"/>`;
  return s;
}
const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="340" fill="#4a2f1c"/></g>`;
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
const bundle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="62" fill="#f3ead6" stroke="#7a6a4a" stroke-width="6"/><circle cx="-62" cy="-6" r="40" fill="#f0c9a6" stroke="#7a4630" stroke-width="5"/><path d="M-74,-8 q6,-5 12,0 M-56,-8 q6,-5 12,0" stroke="#5a3424" stroke-width="4" fill="none"/><path d="M-40,40 Q20,20 100,30" stroke="#d6c7a4" stroke-width="8" fill="none"/></g>`;
// campo de treino (ritual: mesmo enquadramento nas três idades)
function field(l, tone = 0) {
  const sky = ["#f3d9a0", "#e8b07a", "#cfd8e4"][tone], grass = ["#8fae5a", "#9a9a52", "#5f9a48"][tone];
  let s = `<rect width="1080" height="1920" fill="${sky}"/><rect y="1180" width="1080" height="740" fill="${grass}"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1210 + i * 140}" width="1080" height="60" fill="#fff" fill-opacity="0.06"/>`).join("");
  s += `<g transform="translate(900 1260)"><rect x="-4" y="-170" width="8" height="170" fill="#f4f4f0"/><rect x="-4" y="-170" width="150" height="8" fill="#f4f4f0"/></g>`;
  if (tone === 1) for (let i = 0; i < 16; i++) { const R = rng(70 + i), y = (R() * 1900 + l * (4 + R() * 4)) % 1900, x = R() * 1080 + 30 * Math.sin(l * 0.08 + i); s += `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="12" ry="6" fill="${["#c2642a", "#d9932e", "#a8452a"][i % 3]}" transform="rotate(${f2(l * 6 + i * 40)} ${f2(x)} ${f2(y)})"/>`; }
  if (tone === 2) s += stadium(l, { ...OT, night: false, sky: ["#cfd8e4", "#eef2f6"], y0: 640, h: 520, jump: 0.2 });
  return s;
}
function runner(M, l, s, ballCol = "#f4f4f0") {
  const x = 160 + l * 11, kick = l > 22 && l < 32;
  const bx = l < 26 ? x + 90 * s : x + 90 * s + (l - 26) * 32, by = l < 26 ? 1700 : 1700 - 140 * Math.sin(clamp((l - 26) / 14) * Math.PI);
  const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 12 });
  return who("side", pose, M, Math.min(x, 470), 1720, s) + `<circle cx="${f2(Math.min(bx, 1060))}" cy="${f2(by)}" r="${f2(20)}" fill="${ballCol}" stroke="#222" stroke-width="4"/>`;
}

// ---------- planos ----------
const S = { hook: 0, wem: q(6.0), lift: q(8.9), team: q(12.8), name: q(15.6), card1: q(19.4), born: q(20.9), story: q(22.0), dream: q(24.8), rit: q(27.1),
  season: q(28.5), shirt: q(30.1), club: q(31.6), never: q(33.0), card2: q(34.3), man: q(35.6), liftB: q(38.1), nameB: q(41.6), split: q(45.2), close: q(49.3), end: N - 50 };
// 0 · gancho: tela dividida — 1963 (sépia) | 2003 (cor), o mesmo gesto
function splitPair(l, up, o = {}) {
  const sc = o.s ?? 0.82, y = o.y ?? 1960, wipe = o.wipe ?? 540;
  const L = doodle(l, `<rect width="1080" height="1920" fill="#cdbf9f"/>` + wembley(l, { y0: 380, h: 760, jump: 0.6 }) + flashes(l, 8, 3) + lift(C.cesare, 300 + (wipe - 540) / 2, y, sc, up, true, l), 1.5);
  const R = stadium(l, { ...OT, y0: 380, h: 760, jump: 0.8 }) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 31, 50, 1) + lift(C.paolo, 810 + (wipe - 540) / 2, y, sc, up, false, l + 7);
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
  const bg = old ? wembley(l, { y0: 300, h: 900, jump: 0.3 + 0.6 * up }) + flashes(l, 10, 5, 300, 900) : stadium(l, { ...OT, y0: 300, h: 900, jump: 0.3 + 0.7 * up }) + flashes(l, 10, 5, 300, 900) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 33, 90, up);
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
  return `<rect width="1080" height="1920" fill="#14110d"/>` + paper(l) + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4ecd8" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 5 · 1968: o filho nasce (o pai com o bebê no colo)
function shBorn(l) { const c = camBlock(l, 26, [{ s0: 1.25, s1: 1.3 }], 540, 1150);
  return doodle(l, c.open + home(l) + chair(470, 1560, 0.9) + who("side", { ...sitSide(470, { headRot: 22, lean: 10, face: { mouth: "smile", eyes: "happy", look: [3, 6] } }), upN: 40, foreN: -100, upF: 30, foreF: -95 }, C.pai, 470, 1560, 0.9) + tablecloth(420, 760, 1400, 1580) + bundle(560, 1250, 0.9) + c.close, 0.9); }
// 6 · a história de toda noite: o pai conta, o menino ouve (ESPELHO do ritual)
const tablecloth = (x0, x1, y0, y1 = 1620) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="22" rx="5" fill="#6b4424" stroke="#3e2a1a" stroke-width="5"/><path d="M${x0 - 10},${y0 + 18} L${x1 + 10},${y0 + 18} L${x1 + 24},${y1} L${x0 - 24},${y1} Z" fill="#e9dcc0" stroke="#8a7650" stroke-width="5"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x0 + 20 + i * ((x1 - x0 - 40) / 5)},${y0 + 30} L${x0 + 10 + i * ((x1 - x0 - 20) / 5)},${y1 - 6}" stroke="#c9b28a" stroke-width="3"/>`).join("");
const album = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130,-10 L0,10 L130,-10 L130,150 L0,170 L-130,150 Z" fill="#7a2a22" stroke="#3a120e" stroke-width="5"/><path d="M-120,-4 L0,14 L0,160 L-120,142 Z" fill="#f4ecd8" stroke="#8a7650" stroke-width="3"/><path d="M120,-4 L0,14 L0,160 L120,142 Z" fill="#f4ecd8" stroke="#8a7650" stroke-width="3"/>` +
  `<rect x="-104" y="14" width="86" height="110" fill="#bdb29a" stroke="#6e6450" stroke-width="3"/>${cupOld(-61, 62, 0.24)}<circle cx="-61" cy="88" r="8" fill="#6e6450"/><path d="M-72,122 L-72,98 L-50,98 L-50,122 Z" fill="#efe9dc"/><path d="M-72,100 L-80,72 M-50,100 L-42,72" stroke="#6e6450" stroke-width="5" stroke-linecap="round"/>` +
  Array.from({ length: 5 }, (_, i) => `<path d="M14,${30 + i * 22} L104,${24 + i * 22}" stroke="#8a7650" stroke-width="4"/>`).join("") + `</g>`;
function storyRoom(l, gest) {
  const stool = `<rect x="745" y="1500" width="110" height="16" rx="4" fill="#5a3a22"/><rect x="755" y="1516" width="12" height="124" fill="#4a2f1c"/><rect x="833" y="1516" width="12" height="124" fill="#4a2f1c"/>`;
  return home(l) + chair(330, 1600, 0.9) + who("side", { ...sitSide(470, { headRot: 8, lean: 10, face: { mouth: Math.floor(l / 6) % 2 ? "o" : "smile", brow: 0.6, look: [3, 3] } }), upN: -40 - 25 * gest, foreN: -45 - 20 * gest, handN: "point" }, C.pai, 330, 1600, 0.9) + tablecloth(300, 690, 1420) +
    stool + who("side", { ...sitSide(470, { headRot: 12, lean: 6, face: { mouth: "o", brow: 0.9, look: [2, 5] } }), upN: -50, foreN: -50, upF: -40, foreF: -50 }, C.kid, 800, 1640, 0.66, { mirror: true }) + album(610, 1345, 0.75);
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
    who("back", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: 6 }, C.adult, 540, 2250, 2.0) + c.close, 0.6); }
function shClub(l) { const c = camBlock(l, 34, [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  return doodle(l, c.open + stadium(l, { cols: ["#c8102e", "#151515", "#f4f4f0"], sky: ["#cfd8e4", "#eef2f6"], night: false, y0: 420, h: 760, jump: 0.8 }) + who("front", { bob: -4 * Math.abs(Math.sin(l * 0.3)), armL: [40 + 40 * Math.sin(l * 0.2), 30], armR: [20, 10], handL: "open", face: { mouth: "smile", brow: 0.5 } }, C.adult, 540, 2050, 1.05, { shadow: false }) + c.close, 0.5); }
function shNever(l) { const c = camBlock(l, 31, [{ s0: 1.05, s1: 1.1 }], 540, 1300);
  return doodle(l, c.open + stadium(l, { cols: ["#c8102e", "#151515", "#f4f4f0"], sky: ["#c9a37a", "#f0d8b4"], night: false, y0: 420, h: 760, jump: 0.2 }) + who("back", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -8 }, C.adult, 540, 2000, 1.0, { shadow: false }) + c.close, 0.6); }
// 9 · Manchester, 28/05/2003 (traço épico, noite)
function shMan(l) { const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.06, y0: 20, y1: 0 }], 540, 1100);
  return c.open + stadium(l, { ...OT, y0: 520, h: 640, jump: 0.5 }) + fans(l, "cheer", { shirts: ["#c8102e", "#151515", "#f4f4f0"], scarves: ["#c8102e", "#151515"], hats: 0.2, rows: ROWS_FAR, seed: 3 }) + c.close + SHADE(800, 0.55); }
function shLiftB(l) { return mirror(l, false) + SHADE(700, 0.5); }
function shNameB(l) { const c = camBlock(l, 87, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return c.open + stadium(l, { ...OT, y0: 200, h: 1300, jump: 0.8 }) + confetti(l, ["#c8102e", "#f4f4f0", "#151515"], 35, 70, 1) + face(C.paolo, { mouth: "smile", brow: 0.6, eyes: l > 40 ? "happy" : undefined, look: [0, -4] }, 540, 960, 2.5, { rot: 2 }) + c.close; }
// 10 · "Father. Son. Same trophy." — a tela dividida volta; as taças se encontram no centro
function shSplit(l) {
  const fa = q(45.4) - S.split, so = q(46.5) - S.split, tr = q(47.6) - S.split;
  const wipe = l < so - 8 ? 1080 : 540 + 540 * (1 - BZ.out(clamp((l - so + 8) / 12)));
  const c = camBlock(l, 100, [{ s0: 1.0, s1: 1.04 }], 540, 1200);
  let s = splitPair(l, 1, { wipe });
  if (l >= tr) { const u = BZ.io(clamp((l - tr) / 16)); s += `<rect width="1080" height="1920" fill="#14110d" fill-opacity="${f2(0.9 * u)}"/>` + `<g opacity="${f2(u)}">` + cupOld(330, 1080, 2.0) + cupBig(750, 1080, 2.0) + `</g>`; }
  return c.open + s + c.close;
}
// 11 · fecho: o menino ouvindo a história (emoção segurada) — "Who taught you the game?"
function shClose(l) { const c = camBlock(l, 90, [{ s0: 1.0, s1: 1.04 }], 540, 950);
  return doodle(l, c.open + home(l, 1) + face(C.kid, { mouth: "smile", brow: 0.8, eyes: l > 30 ? "happy" : undefined, look: [-4, -3] }, 540, 1230, 2.5, { rot: -3 }) + c.close, 0.7); }

const HOOK = [["SAME CLUB.|SAME ARMBAND.", 3], ["FORTY YEARS|APART.", 2]];
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "";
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
  if (f >= CF && f < NN - QF) return frameSrc(srcOf(f));
  resetSat(); ddN = 0; DOODLE = 0;
  const [sc0, tx] = f < CF ? coverScene(f) : questionScene(f - (NN - QF)), sc = sc0 + dust(f) + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
// poeira de luz subindo (capa e pergunta nunca ficam paradas)
function dust(l) { let s = ""; for (let i = 0; i < 46; i++) { const R = rng(4200 + i), sp = 3 + R() * 5, x = (R() * 1080 + 40 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 3 + R() * 9;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff6d8" fill-opacity="${f2(0.12 + 0.25 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
// remontagem do som (lote3/tools/som_remonta.py): linha do tempo antiga + capa/pergunta
export const REMIX = { TL0, CF, QF, KEEP };
