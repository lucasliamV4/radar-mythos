// Football Mythos · formato "história afetiva" — Messi e a avó Celia (Rosario → o gesto para o céu)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, stadium, BZ, clamp, rng, spring, flashRect } from "./fm2.mjs";
import { REST, PZ, runPose, X0, walkTense } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi;
export const D0 = 2;
// a narração de 42 s ganha respiros entre os blocos (cartela, olhar, silêncio) → ~50 s
export const GAPS = [[4.0, 0.7], [6.1, 0.4], [16.3, 1.0], [25.6, 0.8], [30.8, 1.4], [36.2, 1.5], [40.4, 0.6]];
const V = (t) => t + GAPS.reduce((a, [t0, g]) => a + (t >= t0 - 0.05 ? g : 0), 0);
const q = (sec) => Math.round(V(sec) * 24) + D0;
export const N = q(41.6) + 50;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(36.2), silence: [q(40.4) - 16, q(40.4) - 2], gaps: GAPS };
export const FREEZE = [];
export const HOLDS = [[q(2.6) + 30, q(6.1) - 24], [q(24.5), q(25.6) - 4], [q(35.1), q(36.2) - 36], [q(39.3), N]];
const B0 = castL1Plain("p8_messi"), adult = (M) => ({ ...M, build: { head: 0.82, arm: 1.15, sx: 1.06, sy: 1.22, adult: 1 } });
const C = { ...B0, celia: adult(B0.celia), coach: adult(B0.coach), messi: adult(B0.messi), leo10: { ...B0.leo10, build: { head: 0.95 } } };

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
    if (f >= a && f < b) { const t = TXT[i].replace(/\s+/g, " ").replace(/…(?=\S)/g, "… ").replace(/"/g, "“").replace(/“$/, "”");
      return text(t.toUpperCase(), 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;



// ---------- cenários ----------
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: o.arms ?? [8, 6], armR: o.arms ?? [8, 6], handL: o.hand, handR: o.hand, headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
// rua de Rosario (doodle quente)
function street(l) {
  let s = `<rect width="1080" height="1920" fill="#f1cf96"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${-60 + i * 200}" y="${960 + (i % 2) * 50}" width="180" height="${300 - (i % 2) * 50}" fill="${["#e9c79a", "#d8a878", "#f0d8b0"][i % 3]}" stroke="#7a5233" stroke-width="6"/><rect x="${-20 + i * 200}" y="${1040 + (i % 2) * 50}" width="50" height="70" fill="#7a5233" fill-opacity="0.5"/>`;
  s += `<rect y="1250" width="1080" height="670" fill="#b9a07a"/><rect y="1250" width="1080" height="14" fill="#8a7050"/>` + Array.from({ length: 10 }, (_, i) => { const R = rng(30 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1300 + R() * 600)}" rx="${f2(20 + R() * 40)}" ry="5" fill="#9a8460" fill-opacity="0.6"/>`; }).join("");
  return s;
}
// o campinho do clube visto do alambrado: a avó fica à esquerda, do lado de fora (ESPELHO: a mesma câmera em todos os jogos)
function pitch(l, o = {}) {
  let s = `<rect width="1080" height="1920" fill="${o.dusk ? "#d9a070" : "#f3d9a0"}"/><rect y="1150" width="1080" height="770" fill="#8fae5a"/><rect y="1150" width="1080" height="10" fill="#f4f4f0" fill-opacity="0.6"/>`;
  s += `<g transform="translate(940 1250)"><rect x="-4" y="-150" width="8" height="150" fill="#f4f4f0"/><rect x="-4" y="-150" width="120" height="8" fill="#f4f4f0"/><path d="M4,-142 L110,-120 L110,0" stroke="#f4f4f0" stroke-width="2" fill="none" stroke-dasharray="8 6"/></g>`;
  return s;
}
const fence = (x0 = 0, x1 = 360) => { let s = `<g stroke="#5e5a52" stroke-width="3" opacity="0.75">`; for (let x = x0; x <= x1; x += 34) s += `<path d="M${x},1000 L${x + 200},1800 M${x + 200},1000 L${x},1800"/>`; return s + `</g><rect x="${x1}" y="980" width="16" height="840" fill="#5e5a52"/><rect x="${x0}" y="990" width="${x1 - x0}" height="12" fill="#5e5a52"/>`; };
// estrelas (o céu para onde ele aponta)
function sky(l, glow = 0) { let s = `<linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="#3a3060"/></linearGradient><rect width="1080" height="1920" fill="url(#skyM)"/>`;
  for (let i = 0; i < 70; i++) { const R = rng(800 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(R() * 1900)}" r="${f2(1.5 + R() * 3)}" fill="#fff" fill-opacity="${f2(0.3 + 0.6 * Math.abs(Math.sin(l * 0.06 + i)))}"/>`; }
  return s + (glow ? `<radialGradient id="glw"><stop offset="0" stop-color="#fff6d8" stop-opacity="${f2(0.35 * glow)}"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><circle cx="540" cy="520" r="${f2(420 + 20 * Math.sin(l * 0.1))}" fill="url(#glw)"/>` : ""); }
const ballAt = (x, y, r = 18) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
const pointUp = (M, x, y, s, k, o = {}) => who("front", { bob: o.bob ?? 0, armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", headRot: 0, face: { look: [0, -8], mouth: o.mouth ?? "smile", brow: 0.6, eyes: o.eyes } }, M, x, y, s, { shadow: false });
const OTB = { cols: ["#a3123a", "#1a3f8f", "#f2c200", "#f4f4f0"], sky: ["#070a14", "#1a2440"], night: true };

// ---------- planos ----------
const S = { hook: 0, sky: q(2.6), ros: q(6.1) - 24, tiny: q(8.6), walk: q(12.8), short: q(16.3) - 24, tells: q(18.9), scores: q(22.0), never: q(23.4),
  there: q(25.6) - 19, looks: q(27.7), died: q(30.8) - 19, never2: q(33.2), card: q(36.2) - 34, still: q(36.2), point: q(38.6), close: q(39.4), end: N - 50 };
// 0 · gancho: ele marca e aponta para o céu (traço épico) → a câmera sobe para as estrelas
function shHook(l) { const c = camBlock(l, S.sky, [{ s0: 1.0, s1: 1.06, y0: 30, y1: 0 }], 540, 1100), up = spring(clamp(l / 18), 2.2, 0.6);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(200 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l, { bob: -6 * Math.abs(Math.sin(l * 0.25)) }) + `</g>` + c.close; }
function shSky(l) { const len = S.ros - S.sky, u = BZ.io(clamp(l / 30)), c = camBlock(l, len, [{ s0: 1.0, s1: 1.12 }], 540, 760);
  // a câmera sobe: o estádio desce e some, o céu desce do alto; depois uma estrela cadente cruza o quadro
  const k = l - 44, star = k > 0 && k < 22 ? `<path d="M${f2(900 - k * 34)},${f2(220 + k * 16)} l60,-28" stroke="#fff8e0" stroke-width="5" stroke-linecap="round" opacity="${f2(Math.sin((k / 22) * Math.PI))}"/>` : "";
  return c.open + `<g transform="translate(0 ${f2(-1500 * (1 - u))})">${sky(l, u)}${star}</g><g transform="translate(0 ${f2(1700 * u)})">` + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.6 }) + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close; }
// 1 · Rosario: a avó e o menino de mãos dadas a caminho do treino (RITUAL 1)
const sw = (p) => PZ({ ...REST, footN: [X0 + 60 * Math.sin(p), 1536 - Math.max(0, 22 * Math.cos(p))], footF: [X0 - 60 * Math.sin(p), 1536 - Math.max(0, -22 * Math.cos(p))], upN: -20 * Math.sin(p), foreN: -15, upF: 20 * Math.sin(p), foreF: -15 });
function pair(l, x, y, s) { const w = sw((2 * Math.PI * l) / 22), wk = sw((2 * Math.PI * l) / 16 + 1);
  return who("side", { ...w, upN: 10, foreN: -10, handN: "open", face: { mouth: "smile", look: [3, 3] } }, C.celia, x, y, s) +
    who("side", { ...wk, upF: -30, foreF: -20, face: { mouth: "smile", look: [-2, -3] } }, C.leo, x + 70 * s, y, s * 0.55); }
function shRos(l) { const c = camBlock(l, S.tiny - S.ros, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1350);
  return doodle(l, c.open + street(l) + pair(l, 300 + l * 2.6, 1700, 0.95) + c.close); }
// "A tiny boy, too small for anyone's team." — o menino ao lado dos maiores
function shTiny(l) { const c = camBlock(l, S.walk - S.tiny, [{ s0: 1.0, s1: 1.05 }], 540, 1400);
  return doodle(l, c.open + pitch(l) + who("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "smile" } }, C.k1, 300, 1780, 0.85) + who("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -6, face: { look: [-3, 4] } }, C.k2, 800, 1780, 0.88) +
    who("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "press", brow: 0.4, look: [0, -4] } }, C.leo, 550, 1780, 0.55) + c.close); }
function shWalk(l) { const c = camBlock(l, S.short - S.walk, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + fence(0, 420) + pair(l, 60 + l * 2.6, 1720, 0.95) + c.close); }
// 2 · faltou um jogador: o técnico conta; ela aponta o neto — "Put him in."
function shShort(l) { const c = camBlock(l, S.tells - S.short, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  let s = pitch(l); for (let i = 0; i < 5; i++) s += who("front", { bob: 0, armL: [8, 6], armR: [8, 6] }, i % 2 ? C.k1 : C.k2, 110 + i * 110 + (i > 2 ? 90 : 0), 1600, 0.5);
  s += `<ellipse cx="${f2(600)}" cy="1590" rx="40" ry="10" fill="#000" fill-opacity="0.15"/>` + who("side", { ...PZ({ ...REST, upN: -120, foreN: -30, headRot: 6 }), handR: "point", face: { mouth: "press", brow: -0.4 } }, C.coach, 880, 1820, 0.95, { mirror: true });
  return doodle(l, c.open + s + c.close); }
function shTells(l) { const c = camBlock(l, S.scores - S.tells, [{ s0: 1.05, s1: 1.1 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + who("side", { ...PZ({ ...REST, upN: -85, foreN: -5, headRot: -4 }), handN: "point", handR: "point", handL: "point", face: { mouth: Math.floor(l / 6) % 2 ? "o" : "press", brow: 0.6 } }, C.celia, 260, 1800, 0.95) +
    who("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "o", brow: 0.9, look: [-4, 2] } }, C.leo, 470, 1800, 0.52) + who("side", { ...PZ({ ...REST, headRot: -8 }), face: { mouth: "o", brow: 0.8 } }, C.coach, 820, 1800, 0.95, { mirror: true }) + c.close); }
// "He scores." — o pequeno passa por todos e chuta
function shScores(l) { const c = camBlock(l, S.never - S.scores, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1400), k = l;
  const x = 140 + k * 13, kick = k > 18 && k < 26, bx = k < 22 ? x + 50 : x + 50 + (k - 22) * 34, by = k < 22 ? 1750 : 1750 - 100 * Math.sin(clamp((k - 22) / 12) * Math.PI);
  const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 8, X0, { lean: 14 });
  return doodle(l, c.open + pitch(l) + who("side", runPose((2 * Math.PI * k) / 10 + 2, X0, { lean: 10 }), C.k1, 60 + k * 8, 1660, 0.72) + who("side", pose, C.leo, Math.min(x, 520), 1760, 0.52) + ballAt(Math.min(bx, 1000), by, 14) + c.close); }
// "He never leaves." — abraço na avó, no alambrado
function shNever(l) { const c = camBlock(l, S.there - S.never, [{ s0: 1.0, s1: 1.05 }], 470, 1350);
  return doodle(l, c.open + pitch(l) + who("side", { ...PZ({ ...REST, upN: -40, foreN: -70, upF: -30, foreF: -60, headRot: 14, lean: 8 }), face: { mouth: "smile", eyes: "happy" } }, C.celia, 300, 1760, 0.95) +
    who("side", { ...PZ({ ...REST, upN: -50, foreN: -40, upF: -40, foreF: -40, headRot: -6 }), face: { mouth: "smile", eyes: "happy" } }, C.leo, 470, 1760, 0.55, { mirror: true }) + c.close); }
// 3 · ESPELHO (a mesma câmera em todos os jogos): ela no alambrado, ele procura por ela
function mirrorCam(l, o) { const c = camBlock(l, o.len, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380);
  let s = pitch(l, { dusk: o.dusk }) + fence(0, 420);
  if (o.gran) s += who("side", { ...PZ({ ...REST, upN: -60 + 30 * Math.abs(Math.sin(l * 0.4)), foreN: -100, upF: -50 + 30 * Math.abs(Math.sin(l * 0.4)), foreF: -100, headRot: 4 }), handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, C.celia, 250, 1760, 0.95);
  s += o.kid; return c.open + s + c.close; }
function shThere(l) { return doodle(l, mirrorCam(l, { len: S.looks - S.there, gran: 1, kid: who("side", runPose((2 * Math.PI * l) / 9, X0, { lean: 12 }), C.leo, 980 - l * 4, 1720, 0.55, { mirror: true }) })); }
function shLooks(l) { const t = clamp(l / 10); return doodle(l, mirrorCam(l, { len: S.died - S.looks, gran: 1, kid: who("front", { bob: 0, armL: [8 + 150 * BZ.out(clamp((l - 12) / 8)), 6], armR: [8, 6], handL: "open", headRot: -18 * t, face: { mouth: "grin", eyes: l > 24 ? "happy" : undefined, look: [-6 * t, 0] } }, C.leo, 700, 1760, 0.55) })); }
// 4 · "He was ten when she died." — a MESMA câmera, o alambrado vazio
function shDied(l) { return doodle(l, mirrorCam(l, { len: S.never2 - S.died, dusk: 1, kid: who("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -18, face: { mouth: "sad", brow: -0.5, look: [-6, 2] } }, C.leo10, 700, 1760, 0.68) }), 1.2); }
function shNever2(l) { const c = camBlock(l, S.card - S.never2, [{ s0: 1.0, s1: 1.04 }], 540, 950);
  return doodle(l, c.open + pitch(l, { dusk: 1 }) + face(C.leo10, { mouth: "sad", brow: -0.7, tears: 0.5, look: [-5, 3] }, 540, 960, 2.5, { rot: -4 }) + c.close, 1.2); }
// cartela 1998 ↓ 2004
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#14110d"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4ecd8" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 5 · INVERSÃO (traço épico): o gol, e ele procura no mesmo lugar — depois para cima
function shStill(l) { const c = camBlock(l, S.point - S.still, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380), k = l;
  let s = stadium(l, { ...OTB, y0: 400, h: 700, jump: k > 22 ? 0.9 : 0.3 }) + fans(l, k > 22 ? "cheer" : "idle", { shirts: ["#a3123a", "#1a3f8f", "#f4f4f0"], scarves: ["#a3123a", "#1a3f8f"], hats: 0.2, rows: ROWS_FAR, seed: 10 });
  s += `<g transform="translate(760 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="250" height="14" fill="#f4f4f0"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 26},-318 L${4 + i * 26 + (k >= 14 && k < 30 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  if (k < 20) { const x = 140 + k * 12, kick = k > 6 && k < 14, bx = k < 8 ? x + 110 : Math.min(x + 110 + (k - 8) * 46, 880), by = k < 8 ? 1690 : 1690 - 90 * Math.sin(clamp((bx - x - 110) / 500) * Math.PI);
    s += who("side", kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 9, X0, { lean: 14 }), C.messi, x, 1720, 0.95) + ballAt(bx, by, 20); }
  else { const t = BZ.io(clamp((k - 20) / 12)); s += ballAt(880, 1600, 20); const c2 = camBlock(k - 20, 60, [{ s0: 1.18, s1: 1.24 }], 420, 1250); s = c2.open + s + who("front", { bob: 0, armL: [20, 10], armR: [20, 10], headRot: -12 * t, face: { mouth: k > 40 ? "press" : "smile", brow: k > 40 ? 0.6 : 0.3, look: [-8 * t, 0] } }, C.messi, 380, 1760, 0.95) + c2.close; return s + flashRect(0) + SHADE(700, 0.5); }
  return c.open + s + c.close + flashRect(k >= 14 && k < 22 ? 0.25 * (1 - (k - 14) / 8) : 0) + SHADE(700, 0.5); }
function shPoint(l) { const c = camBlock(l, S.close - S.point, [{ s0: 1.0, s1: 1.05, y0: 20, y1: 0 }], 540, 1200), up = spring(clamp(l / 14), 2.2, 0.65);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(160 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close + SHADE(700, 0.5); }
// 6 · fecho: o rosto olhando para cima, as estrelas (emoção segurada), 0,5 s de silêncio antes da última frase
function shClose(l) { const c = camBlock(l, N - S.close, [{ s0: 1.0, s1: 1.1, y0: 0, y1: -30 }], 540, 950);
  return c.open + sky(l, 1) + face(C.messi, { mouth: "smile", brow: 0.6, look: [0, -10], eyes: l > q(40.4) - S.close ? "closed" : undefined }, 540, 1000, 2.4) + c.close; }

const HOOK = [["EVERY TIME HE SCORES,|HE POINTS UP.", 4], ["HERE'S|WHY.", 1]];
export function frame(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "";
  if (f < S.ros) { sc = (f < S.sky ? shHook(f) : shSky(f - S.sky)) + SHADE(950, 0.8) + `<rect y="300" width="1080" height="340" fill="#000" fill-opacity="0.3"/>`; const h = f < q(4.0) - 6 ? HOOK[0] : HOOK[1]; tx = textStatic(h[0], h[1], { size: h === HOOK[0] ? 100 : 120, y: 430 }); }
  else if (f < S.tiny) { const l = f - S.ros; sc = shRos(l) + SHADE(700, 0.5); tx = text("ROSARIO,|ARGENTINA", 1, l - 2, { size: 110, y: 700, style: "wipe" }); }
  else if (f < S.walk) sc = shTiny(f - S.tiny);
  else if (f < S.short) sc = shWalk(f - S.walk);
  else if (f < S.tells) sc = shShort(f - S.short);
  else if (f < S.scores) sc = shTells(f - S.tells);
  else if (f < S.never) sc = shScores(f - S.scores);
  else if (f < S.there) sc = shNever(f - S.never);
  else if (f < S.looks) sc = shThere(f - S.there);
  else if (f < S.died) sc = shLooks(f - S.looks);
  else if (f < S.never2) sc = shDied(f - S.died);
  else if (f < S.card) sc = shNever2(f - S.never2);
  else if (f < S.still) sc = card(f - S.card, "1998", "2004");
  else if (f < S.point) sc = shStill(f - S.still);
  else if (f < S.close) sc = shPoint(f - S.point);
  else sc = shClose(f - S.close);
  const low = false, isCard = f >= S.card && f < S.still;
  if (f < N - 50 && f >= S.tiny && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f, low); }
  if (f >= N - 50) { const l = f - (N - 50), u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.45 * u)}"/>`; tx += text("SEND THIS TO|YOUR GRANDMA.", 4, l, { size: 110, y: 640, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
