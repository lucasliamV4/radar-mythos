// Football Mythos · formato "história afetiva" — Messi e a avó Celia (Rosario → o gesto para o céu)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, stadium, BZ, clamp, rng, spring, flashRect } from "./fm2.mjs";
import { REST, PZ, runPose, X0, walkTense } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR } from "./torcida.mjs";
import { kit, rect } from "./kits2.mjs";
import { player } from "./chars.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi;
export const D0 = 2;
// a narração de 42 s ganha respiros entre os blocos (cartela, olhar, silêncio) → ~50 s
// v7 (brief 05/12): 40–45 s → só fica o respiro da cartela 1998 ↓ 2004; abre na capa (costas, "MESSI 10", apontando para o céu) e fecha com a pergunta
export const GAPS = [[36.2, 0.6]];
// falas novas: abertura no lugar de 0–4.66 e a pergunta no lugar de "Send this to your grandma." — os demais tempos são os de segs.json
// gravadas em 06/12 e emendadas em narr_messi.wav (segs.json/textos.json já trazem os tempos novos)
const QA = SEG[SEG.length - 1][0], QLEN = SEG[SEG.length - 1][1] - QA;
const V = (t) => t + GAPS.reduce((a, [t0, g]) => a + (t >= t0 - 0.05 ? g : 0), 0);
const q = (sec) => Math.round(V(sec) * 24) + D0;
export const N = q(QA) + Math.round((QLEN + 0.47) * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(36.2), silence: [q(39.32), q(QA)], gaps: GAPS };
export const FREEZE = [];
export const HOLDS = [[q(24.5), q(25.6) - 4], [q(35.1), q(36.2) - 36], [q(QA) + 30, N]];
const B0 = castL1Plain("p8_messi"), adult = (M) => ({ ...M, build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } });   // build adulto padrão (critério 4)
const BARN = kit({ base: "#a3123a", line: "#3d0712", shc: "#1a0207", sho: 0.26, hem: "#8e1033", collar: { type: "crew", color: "#1a3f8f", w: 8 }, cuff: "#1a3f8f",
  front: [-1.3, -0.72, -0.14, 0.44, 1.02].map((x) => ({ pts: rect(x, x + 0.29, -0.3, 1.3), fill: "#1a3f8f" })), back: [-1.3, -0.72, -0.14, 0.44, 1.02].map((x) => ({ pts: rect(x, x + 0.29, -0.3, 1.3), fill: "#1a3f8f" })), side: [],
  name: "MESSI", number: "10", nameStyle: { fill: "#f2c200", ls: 0.04, font: "Barlow Condensed", weight: 800 }, numStyle: { fill: "#f2c200", font: "Barlow Condensed", weight: 800 }, numScale: 1.1,
  shorts: { base: "#1a3f8f", sh: "#1a3f8f", line: "#0b1d45", rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim: "#a3123a" }, sock: { base: "#1a3f8f", sh: "#1a3f8f", line: "#0b1d45", band: "#a3123a" } });
const C = { m10: adult(player(BARN, { skin: "clara", hair: "castanho", style: "medio", name: "MESSI", number: "10" })), ...B0, celia: adult(B0.celia), coach: adult(B0.coach), messi: adult(B0.messi), leo10: { ...B0.leo10, build: { head: 0.95 } } };

// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
// v8 (06/12, direção de arte): o traço tremido saiu — fora do estilo publicado. Se um dia o dono pedir, volte com FM_DOODLE_MEMORIA=1.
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
// índice da 1ª palavra em limão por fala (estilo publicado: branco + final em limão)
const HL = [5, 3, 1, 3, 5, 5, 4, 1, 1, 2, 3, 2, 4, 2, 1, 4];
function caption(f, low = false) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/\s+/g, " ").replace(/…(?=\S)/g, "… ").replace(/"/g, "“").replace(/“$/, "”");
      return text(t, HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;



// ---------- cenários ----------
const face = (M, fc, x, hy, s, o = {}) => whoV("front", { face: fc, armL: o.arms ?? [8, 6], armR: o.arms ?? [8, 6], handL: o.hand, handR: o.hand, headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
// rua de Rosario (doodle quente)
// céu azul-noite da marca + poeira de luz subindo (o fundo nunca congela: pose viva sem traço tremido)
const NITE = (l) => `<linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1c2a4a"/></linearGradient><rect width="1080" height="1920" fill="url(#nite)"/>` + dust(l, 1150, 72);
// pose viva: respiração (1,2% de altura, ciclo de 2,6 s, fase pela posição) + piscada de 3 quadros a cada 3 s
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function street(l) {
  let s = NITE(l);
  for (let i = 0; i < 6; i++) s += `<rect x="${-60 + i * 200}" y="${960 + (i % 2) * 50}" width="180" height="${300 - (i % 2) * 50}" fill="${["#e9c79a", "#d8a878", "#f0d8b0"][i % 3]}" stroke="#1b1424" stroke-width="5"/><rect x="${-20 + i * 200}" y="${1040 + (i % 2) * 50}" width="50" height="70" fill="#1b1424" fill-opacity="0.7"/>`;
  s += `<rect y="1250" width="1080" height="670" fill="#2b2f3a"/><rect y="1250" width="1080" height="14" fill="#c9c2b0"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${f2(i * 200 + 40)}" y="1560" width="110" height="10" fill="#c9c2b0" fill-opacity="0.8"/>`).join("");
  return s;
}
// o campinho do clube visto do alambrado: a avó fica à esquerda, do lado de fora (ESPELHO: a mesma câmera em todos os jogos)
function pitch(l, o = {}) {
  let s = NITE(l) + (o.dusk ? `<rect width="1080" height="1150" fill="#000" fill-opacity="0.25"/>` : "") + `<rect y="1150" width="1080" height="770" fill="#2f7a33"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${1150 + i * 130}" width="1080" height="65" fill="#3a8a3c" fill-opacity="0.5"/>`).join("") + `<rect y="1150" width="1080" height="8" fill="#f4f4f0" fill-opacity="0.9"/>`;
  s += `<g transform="translate(940 1250)"><rect x="-4" y="-150" width="8" height="150" fill="#f4f4f0"/><rect x="-4" y="-150" width="120" height="8" fill="#f4f4f0"/><path d="M4,-142 L110,-120 L110,0" stroke="#f4f4f0" stroke-width="2" fill="none" stroke-dasharray="8 6"/></g>`;
  return s;
}
const fence = (x0 = 0, x1 = 360) => { let s = `<g stroke="#8a93a6" stroke-width="3" opacity="0.75">`; for (let x = x0; x <= x1; x += 34) s += `<path d="M${x},1000 L${x + 200},1800 M${x + 200},1000 L${x},1800"/>`; return s + `</g><rect x="${x1}" y="980" width="16" height="840" fill="#8a93a6"/><rect x="${x0}" y="990" width="${x1 - x0}" height="12" fill="#8a93a6"/>`; };
// estrelas (o céu para onde ele aponta)
function sky(l, glow = 0) { let s = `<linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="#3a3060"/></linearGradient><rect width="1080" height="1920" fill="url(#skyM)"/>`;
  for (let i = 0; i < 70; i++) { const R = rng(800 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(R() * 1900)}" r="${f2(1.5 + R() * 3)}" fill="#fff" fill-opacity="${f2(0.3 + 0.6 * Math.abs(Math.sin(l * 0.06 + i)))}"/>`; }
  return s + (glow ? `<radialGradient id="glw"><stop offset="0" stop-color="#fff6d8" stop-opacity="${f2(0.35 * glow)}"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><circle cx="540" cy="520" r="${f2(420 + 20 * Math.sin(l * 0.1))}" fill="url(#glw)"/>` : ""); }
const ballAt = (x, y, r = 18) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
const pointUp = (M, x, y, s, k, o = {}) => who("front", { bob: o.bob ?? 0, armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", headRot: 0, face: { look: [0, -8], mouth: o.mouth ?? "smile", brow: 0.6, eyes: o.eyes } }, M, x, y, s, { shadow: false });
const OTB = { cols: ["#a3123a", "#1a3f8f", "#f2c200", "#f4f4f0"], sky: ["#070a14", "#1a2440"], night: true };

// ---------- planos ----------
const S = { hook: 0, sky: q(3.0), ros: q(6.1) - 22, tiny: q(8.6), walk: q(12.8), short: q(16.3) - 24, tells: q(18.9), scores: q(22.0), never: q(23.4),
  there: q(25.6) - 19, looks: q(27.7), died: q(30.8) - 19, never2: q(33.2), card: q(36.2) - 34, still: q(36.2), point: q(38.6), close: q(39.4), end: q(QA) - 6 };
// 0 · CAPA (quadro 0 = thumb): de costas, "MESSI 10", os dois dedos para o céu estrelado — a mesma imagem volta no fim (loop)
function shCover(l, len, o = {}) { const c = camBlock(l, len, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06, y0: 0, y1: -20 }], 540, 900), sw = 1.2 * Math.sin(l * 0.12) + 0.5 * Math.sin(l * 0.31);
  return c.open + sky(l, 1) + `<g transform="rotate(${f2(sw)} 540 1900)">` + who("back", { bob: 0, armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", headRot: 0 }, C.m10, 540, 3000, 2.25, { shadow: false }) + `</g>` + c.close; }
const COVER = () => textStatic("WHO IS", 99, { size: 120, y: 400, maxW: 900 }) + textStatic("MESSI", 0, { size: 240, y: 610, maxW: 900 }) + textStatic("POINTING AT?", 99, { size: 120, y: 740, maxW: 900 });
// 0b · gancho: ele marca e aponta para o céu (traço épico) → a câmera sobe para as estrelas
function shHook(l) { const c = camBlock(l, S.sky, [{ s0: 1.0, s1: 1.06, y0: 30, y1: 0 }], 540, 1100), up = spring(clamp(l / 18), 2.2, 0.6);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(200 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l, { bob: -6 * Math.abs(Math.sin(l * 0.25)) }) + `</g>` + c.close; }
function shSky(l) { const len = S.ros - S.sky, u = BZ.io(clamp(l / 30)), c = camBlock(l, len, [{ s0: 1.0, s1: 1.2, y0: 0, y1: 40 }], 540, 760);
  // a câmera sobe: o estádio desce e some, o céu desce do alto; depois uma estrela cadente cruza o quadro
  const st = (k, x0, y0) => (k > 0 && k < 22 ? `<path d="M${f2(x0 - k * 34)},${f2(y0 + k * 16)} l60,-28" stroke="#fff8e0" stroke-width="6" stroke-linecap="round" opacity="${f2(Math.sin((k / 22) * Math.PI))}"/>` : ""), star = st(l - 22, 900, 220) + st(l - 38, 1000, 520);
  return c.open + `<g transform="translate(0 ${f2(-1500 * (1 - u))})">${sky(l, u)}${star}${dust(l)}</g><g transform="translate(0 ${f2(1700 * u)})">` + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.6 }) + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close; }
// 1 · Rosario: a avó e o menino de mãos dadas a caminho do treino (RITUAL 1)
const sw = (p) => PZ({ ...REST, footN: [X0 + 60 * Math.sin(p), 1536 - Math.max(0, 22 * Math.cos(p))], footF: [X0 - 60 * Math.sin(p), 1536 - Math.max(0, -22 * Math.cos(p))], upN: -20 * Math.sin(p), foreN: -15, upF: 20 * Math.sin(p), foreF: -15 });
function pair(l, x, y, s) { const w = sw((2 * Math.PI * l) / 22), wk = sw((2 * Math.PI * l) / 16 + 1);
  return whoV("side", { ...w, upN: 10, foreN: -10, handN: "open", face: { mouth: "smile", look: [3, 3] } }, C.celia, x, y, s) +
    whoV("side", { ...wk, upF: -30, foreF: -20, face: { mouth: "smile", look: [-2, -3] } }, C.leo, x + 70 * s, y, s * 0.55); }
function shRos(l) { const c = camBlock(l, S.tiny - S.ros, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1350);
  return doodle(l, c.open + street(l) + pair(l, 300 + l * 2.6, 1700, 0.95) + c.close); }
// "A tiny boy, too small for anyone's team." — o menino ao lado dos maiores
function shTiny(l) { const c = camBlock(l, S.walk - S.tiny, [{ s0: 1.0, s1: 1.05 }], 540, 1400);
  return doodle(l, c.open + pitch(l) + whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "smile" } }, C.k1, 300, 1780, 0.85) + whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -6, face: { look: [-3, 4] } }, C.k2, 800, 1780, 0.88) +
    whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "press", brow: 0.4, look: [0, -4] } }, C.leo, 550, 1780, 0.55) + c.close); }
function shWalk(l) { const c = camBlock(l, S.short - S.walk, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + fence(0, 420) + pair(l, 60 + l * 2.6, 1720, 0.95) + c.close); }
// 2 · faltou um jogador: o técnico conta; ela aponta o neto — "Put him in."
function shShort(l) { const c = camBlock(l, S.tells - S.short, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  let s = pitch(l); for (let i = 0; i < 5; i++) s += whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6] }, i % 2 ? C.k1 : C.k2, 110 + i * 110 + (i > 2 ? 90 : 0), 1600, 0.5);
  s += `<ellipse cx="${f2(600)}" cy="1590" rx="40" ry="10" fill="#000" fill-opacity="0.15"/>` + whoV("side", { ...PZ({ ...REST, upN: -120, foreN: -30, headRot: 6 }), handR: "point", face: { mouth: "press", brow: -0.4 } }, C.coach, 880, 1820, 0.95, { mirror: true });
  return doodle(l, c.open + s + c.close); }
function shTells(l) { const c = camBlock(l, S.scores - S.tells, [{ s0: 1.05, s1: 1.1 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + whoV("side", { ...PZ({ ...REST, upN: -85, foreN: -5, headRot: -4 }), handN: "point", handR: "point", handL: "point", face: { mouth: Math.floor(l / 6) % 2 ? "o" : "press", brow: 0.6 } }, C.celia, 260, 1800, 0.95) +
    whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "o", brow: 0.9, look: [-4, 2] } }, C.leo, 470, 1800, 0.52) + whoV("side", { ...PZ({ ...REST, headRot: -8 }), face: { mouth: "o", brow: 0.8 } }, C.coach, 820, 1800, 0.95, { mirror: true }) + c.close); }
// "He scores." — o pequeno passa por todos e chuta
function shScores(l) { const c = camBlock(l, S.never - S.scores, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1400), k = l;
  const x = 140 + k * 13, kick = k > 18 && k < 26, bx = k < 22 ? x + 50 : x + 50 + (k - 22) * 34, by = k < 22 ? 1750 : 1750 - 100 * Math.sin(clamp((k - 22) / 12) * Math.PI);
  const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 8, X0, { lean: 14 });
  return doodle(l, c.open + pitch(l) + whoV("side", runPose((2 * Math.PI * k) / 10 + 2, X0, { lean: 10 }), C.k1, 60 + k * 8, 1660, 0.72) + whoV("side", pose, C.leo, Math.min(x, 520), 1760, 0.52) + ballAt(Math.min(bx, 1000), by, 14) + c.close); }
// "He never leaves." — abraço na avó, no alambrado
function shNever(l) { const c = camBlock(l, S.there - S.never, [{ s0: 1.0, s1: 1.05 }], 470, 1350);
  return doodle(l, c.open + pitch(l) + whoV("side", { ...PZ({ ...REST, upN: -40, foreN: -70, upF: -30, foreF: -60, headRot: 14, lean: 8 }), face: { mouth: "smile", eyes: "happy" } }, C.celia, 300, 1760, 0.95) +
    whoV("side", { ...PZ({ ...REST, upN: -50, foreN: -40, upF: -40, foreF: -40, headRot: -6 }), face: { mouth: "smile", eyes: "happy" } }, C.leo, 470, 1760, 0.55, { mirror: true }) + c.close); }
// 3 · ESPELHO (a mesma câmera em todos os jogos): ela no alambrado, ele procura por ela
function mirrorCam(l, o) { const c = camBlock(l, o.len, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380);
  let s = pitch(l, { dusk: o.dusk }) + fence(0, 420);
  if (o.gran) s += whoV("side", { ...PZ({ ...REST, upN: -60 + 30 * Math.abs(Math.sin(l * 0.4)), foreN: -100, upF: -50 + 30 * Math.abs(Math.sin(l * 0.4)), foreF: -100, headRot: 4 }), handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, C.celia, 250, 1760, 0.95);
  s += o.kid; return c.open + s + c.close; }
function shThere(l) { return doodle(l, mirrorCam(l, { len: S.looks - S.there, gran: 1, kid: whoV("side", runPose((2 * Math.PI * l) / 9, X0, { lean: 12 }), C.leo, 980 - l * 4, 1720, 0.55, { mirror: true }) })); }
function shLooks(l) { const t = clamp(l / 10); return doodle(l, mirrorCam(l, { len: S.died - S.looks, gran: 1, kid: whoV("front", { bob: 0, armL: [8 + 150 * BZ.out(clamp((l - 12) / 8)), 6], armR: [8, 6], handL: "open", headRot: -18 * t, face: { mouth: "grin", eyes: l > 24 ? "happy" : undefined, look: [-6 * t, 0] } }, C.leo, 700, 1760, 0.55) })); }
// 4 · "He was ten when she died." — a MESMA câmera, o alambrado vazio
function shDied(l) { return doodle(l, mirrorCam(l, { len: S.never2 - S.died, dusk: 1, kid: whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -18, face: { mouth: "sad", brow: -0.5, look: [-6, 2] } }, C.leo10, 700, 1760, 0.68) }), 1.2); }
function shNever2(l) { const c = camBlock(l, S.card - S.never2, [{ s0: 1.0, s1: 1.09 }], 540, 950);
  return doodle(l, c.open + pitch(l, { dusk: 1 }) + face(C.leo10, { mouth: "sad", brow: -0.7, tears: 0.5, look: [-5, 3] }, 540, 960, 2.5, { rot: -4 }) + c.close, 1.2); }
// cartela 1998 ↓ 2004
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#0b1020"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4f4f0" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4f4f0" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 5 · INVERSÃO (traço épico): o gol, e ele procura no mesmo lugar — depois para cima
function shStill(l) { const c = camBlock(l, S.point - S.still, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380), k = l;
  let s = stadium(l, { ...OTB, y0: 400, h: 700, jump: k > 22 ? 0.9 : 0.3 });
  s += `<g transform="translate(760 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="250" height="14" fill="#f4f4f0"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 26},-318 L${4 + i * 26 + (k >= 14 && k < 30 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  if (k < 20) { const x = 140 + k * 12, kick = k > 6 && k < 14, bx = k < 8 ? x + 110 : Math.min(x + 110 + (k - 8) * 46, 880), by = k < 8 ? 1690 : 1690 - 90 * Math.sin(clamp((bx - x - 110) / 500) * Math.PI);
    s += who("side", kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 9, X0, { lean: 14 }), C.messi, x, 1720, 0.95) + ballAt(bx, by, 20); }
  else { const t = BZ.io(clamp((k - 20) / 12)); s += ballAt(880, 1600, 20); const c2 = camBlock(k - 20, 60, [{ s0: 1.18, s1: 1.24 }], 420, 1250); s = c2.open + s + who("front", { bob: 0, armL: [20, 10], armR: [20, 10], headRot: -12 * t, face: { mouth: k > 40 ? "press" : "smile", brow: k > 40 ? 0.6 : 0.3, look: [-8 * t, 0] } }, C.messi, 380, 1760, 0.95) + c2.close; return s + flashRect(0) + SHADE(700, 0.5); }
  return c.open + s + c.close + flashRect(k >= 14 && k < 22 ? 0.25 * (1 - (k - 14) / 8) : 0) + SHADE(700, 0.5); }
function shPoint(l) { const c = camBlock(l, S.close - S.point, [{ s0: 1.0, s1: 1.05, y0: 20, y1: 0 }], 540, 1200), up = spring(clamp(l / 14), 2.2, 0.65);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(160 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close + SHADE(700, 0.5); }
// 6 · fecho: o rosto olhando para cima, as estrelas (emoção segurada), 0,5 s de silêncio antes da última frase
function shClose(l) { const c = camBlock(l, S.end - S.close, [{ s0: 1.0, s1: 1.1, y0: 0, y1: -30 }], 540, 950);
  return c.open + sky(l, 1) + face(C.messi, { mouth: "smile", brow: 0.6, look: [0, -10], eyes: l > 8 ? "closed" : undefined }, 540, 1000, 2.4) + c.close; }

const HOOK = [["EVERY TIME HE SCORES,|HE POINTS UP.", 4], ["HERE'S|WHY.", 1]];
export function frame(f) {
  resetSat(); ddN = 0; DOODLE = 0; FR = f; let sc = "", tx = "";
  if (f < S.sky) { sc = shCover(f, S.sky) + SHADE(900, 0.75); tx = COVER(); }
  else if (f < S.ros) { sc = shSky(f - S.sky) + SHADE(700, 0.6); }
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
  else if (f < S.end) sc = shClose(f - S.close);
  else { const l = f - S.end; sc = shCover(l + 40, N - S.end + 40, { s0: 1.06, s1: 1.1 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.3 * BZ.out(clamp(l / 10)))}"/>` + SHADE(900, 0.75);
    tx = text("GREATEST CELEBRATION|EVER… OR|RONALDO'S SIUUU?", 4, l, { size: 104, y: 400, maxW: 900, style: "blur", stagger: 1 }); }
  const low = false, isCard = f >= S.card && f < S.still;
  if (f < S.end && (f >= S.sky && f < S.ros || f >= S.tiny) && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f, low); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
// poeira de luz subindo (o céu nunca fica parado)
function dust(l, yMax = 1920, n = 46) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(4200 + i), sp = 7 + R() * 8, x = (R() * 1080 + 40 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 3 + R() * 9;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff6d8" fill-opacity="${f2(0.12 + 0.25 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
