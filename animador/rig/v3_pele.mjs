// Football Mythos · formato "história afetiva" — Pelé e a promessa ao pai (1950 → 1958)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).pele, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).pele;
export const D0 = 2;                                   // a narração entra no quadro 2
const q = (sec) => Math.round(sec * 24) + D0;          // segundo da narração → quadro
export const N = q(62.8) + 36;                         // + cartão final de 2 s
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(39.6), silence: [q(55.65), q(56.75)] };
export const FREEZE = [q(48.2), q(48.2) + 1];
export const HOLDS = [[q(20.2), q(22.0)], [q(49.4), q(51.0)], [q(56.8), N]];
const base = castL1Plain("p6_pele");
const bare = (M) => ({ ...M, boot: { base: M.skin.base, line: M.skin.line, rim: M.skin.rim, rimo: 0.3, shc: M.skin.shc, sho: 0.3, sole: M.skin.sh }, sock: { base: M.skin.base, sh: M.skin.sh, line: M.skin.line, band: M.skin.base } });
const adult = (M, beard) => ({ ...M, build: { head: 0.8, arm: 1.2 }, ...(beard ? { beard } : {}) });
const C = { ...base, dico: bare(base.dico), dad: adult(base.dad, "barba"), viz1: adult(base.viz1), viz2: adult(base.viz2), p17: { ...base.p17, build: { head: 0.9 } }, gk58: adult(base.gk58) };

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
      return text(t.toUpperCase(), 99, f - a, { size: 84, x: 130, y: 330, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;

// ---------- cenário 1950: sala da casa ----------
function room(l, o = {}) {
  const gold = o.gold ?? 0;
  let s = `<rect width="1080" height="1920" fill="${gold ? "#d9a45a" : "#b98a52"}"/><rect y="1480" width="1080" height="440" fill="#7a5233"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="0" y="${1500 + i * 48}" width="1080" height="3" fill="#5e3e26" fill-opacity="0.6"/>`;
  s += `<rect x="640" y="520" width="300" height="420" fill="${gold ? "#ffe7a8" : "#f3d9a0"}" stroke="#5e3e26" stroke-width="16"/><rect x="784" y="520" width="12" height="420" fill="#5e3e26"/><rect x="640" y="720" width="300" height="12" fill="#5e3e26"/>`;
  s += `<path d="M640,940 L560,1480 L1080,1480 L1080,1300 L940,940 Z" fill="#fff2c8" fill-opacity="${f2(0.12 + 0.25 * gold)}"/>`;
  if (o.photo) s += `<g transform="translate(150 560)"><rect width="230" height="290" fill="#3e2a1a"/><rect x="14" y="14" width="202" height="262" fill="#f1e3c4"/>` + `<g transform="translate(14 14)"><clipPath id="phc"><rect width="202" height="262"/></clipPath><g clip-path="url(#phc)">` + who("front", { face: { mouth: "smile" }, armL: [8, 6], armR: [24, 30] }, C.dad, 70, 330, 0.36) + who("front", { face: { mouth: "smile" }, armL: [24, 30], armR: [8, 6] }, C.dico, 150, 330, 0.27) + `</g></g></g>`;
  return s;
}
function table(x, y, w = 360) { return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="#6b4424" stroke="#3e2a1a" stroke-width="5"/><rect x="${x - w / 2 + 24}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/><rect x="${x + w / 2 - 42}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/>`; }
function radio(x, y, s = 1, glow = 1, l = 0) {
  const g = 0.55 + 0.15 * Math.sin(l * 0.4) * glow;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="170" ry="16" fill="#000" fill-opacity="0.25"/><path d="M-150,0 L-150,-170 Q-150,-250 0,-250 Q150,-250 150,-170 L150,0 Z" fill="#8a5630" stroke="#3e2410" stroke-width="8"/>` +
    `<path d="M-115,-20 L-115,-160 Q-115,-215 0,-215 Q115,-215 115,-160 L115,-20 Z" fill="#d7b57a" stroke="#3e2410" stroke-width="5"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M${-95 + i * 38},-35 L${-95 + i * 38},-170" stroke="#8a5630" stroke-width="7"/>`).join("") +
    `<rect x="-80" y="-60" width="160" height="34" rx="8" fill="#ffd36b" fill-opacity="${f2(g)}" stroke="#3e2410" stroke-width="4"/><circle cx="-110" cy="-10" r="0" /><circle cx="-60" cy="22" r="18" fill="#5e3a1e"/><circle cx="60" cy="22" r="18" fill="#5e3a1e"/></g>`;
}
function chair(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="350" fill="#4a2f1c"/></g>`; }
// close do rosto (de frente): cabeça centrada em (x, hy)
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s);
const sock = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${f2(rot)}) scale(${s})"><circle r="46" fill="#cfc2a6" stroke="#5e4a2a" stroke-width="6"/><path d="M-40,-14 Q0,-30 40,-12 M-44,12 Q0,-4 42,16 M-20,-42 Q-6,0 -18,44" stroke="#8a7650" stroke-width="5" fill="none"/><path d="M30,-34 q22,-16 30,-2 q-10,8 -24,10" fill="#cfc2a6" stroke="#5e4a2a" stroke-width="5"/></g>`;

// ---------- planos ----------
const S = { hook: 0, radio: q(4.0), uru: q(10.6), mara: q(12.6), mirA: q(15.6), walk: q(23.0), rit: q(29.6), card: q(38.4), swe: q(39.6), mirB: q(48.4), room: q(51.4), end: q(56.8) };
// 0 · gancho: close do pai chorando; depois o menino de costas na porta
function shHook(l) {
  if (l < 48) { const c = camBlock(l, 48, [{ s0: 1.0, s1: 1.05 }], 540, 900);
    return doodle(l, c.open + room(l) + radio(860, 1500, 0.9, 1, l) + face(C.dad, { tears: 0.75 + 0.1 * Math.sin(l * 0.2), mouth: "wobble", brow: -0.8, look: [0, 5] }, 520, 1000, 2.5, { rot: -3 + 2 * Math.sin(l * 0.08) }) + c.close); }
  const k = l - 48, c = camBlock(k, 50, [{ s0: 1.0, s1: 1.06, x0: 10, x1: -10 }], 540, 1300);
  return doodle(l, c.open + room(l) + table(820, 1290, 300) + radio(820, 1290, 0.75, 1, l) + chair(470, 1500, 0.85) + who("side", sitSide(470, { headRot: 24 + 2 * Math.sin(l * 0.1), face: { look: [2, 6] } }), C.dad, 470, 1500, 0.85) +
    `<rect x="0" y="300" width="230" height="1300" fill="#2a1a10" fill-opacity="0.85"/>` + who("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: 4 }, C.dico, 170, 1880, 0.95) + c.close);
}
// 1 · Bauru, julho de 1950: o rádio, a sala cheia
function shRadio(l) {
  if (l < 54) { const c = camBlock(l, 54, [{ s0: 1.25, s1: 1.33 }], 540, 1150); return doodle(l, c.open + room(l) + table(540, 1300, 560) + radio(540, 1300, 1.5, 1, l) + c.close); }
  const k = l - 54, c = camBlock(k, 52, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.15, x0: -20, x1: 0 }], 540, 1250);
  const lean = 6 + 2 * Math.sin(l * 0.07);
  return doodle(l, c.open + room(l) + table(560, 1290, 300) + radio(560, 1290, 0.75, 1, l) +
    chair(260, 1560, 0.8) + who("side", sitSide(470, { headRot: 8, lean }), C.dad, 260, 1560, 0.8) +
    who("side", PZ({ ...REST, upN: -20, foreN: -90, headRot: 6 }), C.viz1, 880, 1600, 1.0, { mirror: true }) +
    who("front", { armL: [20, 40], armR: [20, 40], headRot: 6, face: { look: [3, 2] } }, C.viz2, 700, 1740, 1.02) +
    who("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: -6 }, C.dico, 470, 1820, 0.62) + c.close);
}
// 2 · "Uruguay score": a sala congela, mãos na cabeça
function shUru(l) { const c = camBlock(l, 48, [{ s0: 1.12, s1: 1.2, y0: 0, y1: -20, ease: "out" }], 540, 1250);
  return doodle(l, c.open + room(l) + table(560, 1290, 300) + radio(560, 1290, 0.75, 0.2, l) + chair(260, 1560, 0.8) + who("side", sitSide(470, { headRot: 26, lean: 14 }), C.dad, 260, 1560, 0.8) +
    who("front", { armL: [150, 150], armR: [150, 150], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.viz1, 870, 1620, 0.98) +
    who("front", { armL: [140, 160], armR: [140, 160], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.viz2, 660, 1760, 1.04) + c.close); }
// 3 · o Maracanã em silêncio (doodle sépia)
function shMara(l) { const c = camBlock(l, 72, [{ s0: 1.0, s1: 1.06 }], 540, 1000);
  // o Maracanã visto do alto: o anel da arquibancada lotada e parada, o campo vazio
  let s = `<rect width="1080" height="1920" fill="#d9ccb0"/><ellipse cx="540" cy="1020" rx="700" ry="470" fill="#8c8474" stroke="#4e463a" stroke-width="8"/>`;
  s += `<clipPath id="mrR"><path d="M-160,1020 a700,470 0 1,0 1400,0 a700,470 0 1,0 -1400,0 Z M150,1020 a390,240 0 1,1 780,0 a390,240 0 1,1 -780,0 Z" clip-rule="evenodd"/></clipPath><g clip-path="url(#mrR)">`;
  for (let r = 0; r < 26; r++) { const R = rng(70 + r), rx = 400 + r * 12, ry = 248 + r * 8.6; for (let a = 0; a < 90; a++) { const t = (a / 90) * 2 * Math.PI + R() * 0.05; s += `<circle cx="${f2(540 + rx * Math.cos(t))}" cy="${f2(1020 + ry * Math.sin(t))}" r="4.5" fill="${["#efe9dc", "#bcb4a2", "#d8d2c2", "#6e665a"][(a + r) % 4]}"/>`; } }
  s += `</g><ellipse cx="540" cy="1020" rx="390" ry="240" fill="none" stroke="#4e463a" stroke-width="7"/><ellipse cx="540" cy="1020" rx="360" ry="215" fill="#8a9a62"/>`;
  s += `<rect x="290" y="890" width="500" height="260" fill="none" stroke="#f4efe2" stroke-width="5"/><path d="M540,890 L540,1150" stroke="#f4efe2" stroke-width="5"/><ellipse cx="540" cy="1020" rx="52" ry="34" fill="none" stroke="#f4efe2" stroke-width="5"/>`;
  s += `<ellipse cx="540" cy="1020" rx="700" ry="470" fill="none" stroke="#4e463a" stroke-width="14"/>`;
  return doodle(l, c.open + s + c.close, 1.4); }
// 4 · ESPELHO A: o pai sentado chorando, o menino em pé ao lado
const mirrorA = (l, o = {}) => room(l) + table(860, 1290, 260) + radio(860, 1290, 0.65, 0.4, l) + chair(380, 1720, 1.0) +
  who("side", sitSide(470, { headRot: 28 + 2 * Math.sin(l * 0.1), lean: 16, face: { look: [2, 6] } }), C.dad, 380, 1720, 1.0) +
  who("side", PZ({ ...REST, upN: o.reach ? -55 * o.reach : 0, foreN: o.reach ? -15 * o.reach : 0, headRot: -4, face: { look: [-2, 2], mouth: "sad", brow: -0.5 } }), C.dico, o.bx ?? 800, 1720, 0.64, { mirror: true });
function shMirA(l) {
  if (l < 48) { const c = camBlock(l, 48, [{ s0: 1.0, s1: 1.04 }], 540, 1300); return doodle(l, c.open + mirrorA(l) + c.close); }
  if (l < 96) { const c = camBlock(l - 48, 48, [{ s0: 1.0, s1: 1.03 }], 540, 950); return doodle(l, c.open + room(l) + face(C.dad, { tears: 0.9, mouth: "wobble", brow: -0.9, look: [0, 6] }, 540, 960, 2.6, { rot: -4 }) + c.close); }
  const k = l - 96, c = camBlock(k, 41, [{ s0: 1.04, s1: 1.09, x0: 0, x1: -10 }, { s0: 1.12, s1: 1.18, x0: -20, x1: -30, y0: 0, y1: -20 }], 560, 1300);
  return doodle(l, c.open + mirrorA(l) + c.close);
}
// 5 · ele vai até o pai: "Don't cry, Dad…" (mão no joelho; close no rosto decidido)
function shWalk(l) {
  if (l < 48) { const u = BZ.io(clamp(l / 30)), c = camBlock(l, 48, [{ s0: 1.08, s1: 1.13 }], 560, 1300); return doodle(l, c.open + mirrorA(l, { bx: 800 - 180 * u, reach: clamp((l - 26) / 12) }) + c.close); }
  if (l < 104) { const c = camBlock(l - 48, 56, [{ s0: 1.0, s1: 1.04 }], 540, 950);
    return doodle(l, c.open + room(l) + face(C.dico, { mouth: (l - 48) % 20 < 10 ? "o" : "press", brow: 0.8, look: [-3, 1] }, 540, 960, 2.4) + c.close); }
  const c = camBlock(l - 104, 54, [{ s0: 1.15, s1: 1.22, x0: -20, x1: -30 }], 560, 1300); return doodle(l, c.open + mirrorA(l, { bx: 620, reach: 1 }) + c.close);
}
// 6 · RITUAL ×3: a bola de meia · a rua de terra · o mesmo sonho · descalço
function street(l, dusk = 0) {
  let s = `<linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk ? "#3b3260" : "#f3c27a"}"/><stop offset="1" stop-color="${dusk ? "#e08a5a" : "#f8e2b4"}"/></linearGradient><rect width="1080" height="1920" fill="url(#stSky)"/>`;
  if (dusk) for (let i = 0; i < 26; i++) { const R = rng(400 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(250 + R() * 600)}" r="${f2(2 + R() * 3)}" fill="#fff" fill-opacity="${f2(0.4 + 0.5 * Math.abs(Math.sin(l * 0.1 + i)))}"/>`; }
  for (let i = 0; i < 5; i++) s += `<rect x="${-40 + i * 240}" y="${900 + (i % 2) * 40}" width="210" height="${330 - (i % 2) * 40}" fill="${["#e7c48e", "#d9a873", "#efd3a3"][i % 3]}" stroke="#7a5233" stroke-width="6"/><path d="M${-50 + i * 240},${905 + (i % 2) * 40} L${65 + i * 240},${820 + (i % 2) * 40} L${180 + i * 240},${905 + (i % 2) * 40}" fill="#a8583a" stroke="#6b3a24" stroke-width="6"/>`;
  s += `<rect y="1230" width="1080" height="690" fill="#c99560"/>` + Array.from({ length: 14 }, (_, i) => { const R = rng(90 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1280 + R() * 600)}" rx="${f2(20 + R() * 40)}" ry="6" fill="#a87a48" fill-opacity="0.6"/>`; }).join("");
  return s;
}
function shRit(l) {
  if (l < 98) { // a bola de meia: a meia enche de trapos e vira bola
    const c = camBlock(l, 49, [{ s0: 1.0, s1: 1.05 }, { s0: 1.25, s1: 1.32 }], 540, 1100), u = clamp(l / 80);
    let s = `<rect width="1080" height="1920" fill="#b98a52"/><rect y="1180" width="1080" height="740" fill="#7a5233"/>`;
    const L = 420 - 220 * BZ.io(u), W = 110 + 40 * BZ.io(u);
    s += `<g transform="translate(540 1180)"><path d="M${-L / 2},${-W / 2} L${L / 2 - 60},${-W / 2} Q${L / 2 + 40},${-W / 2} ${L / 2 + 40},0 Q${L / 2 + 40},${W / 2} ${L / 2 - 60},${W / 2} L${-L / 2},${W / 2} Z" fill="#e8dcc0" stroke="#5e4a2a" stroke-width="7"/>`;
    for (let i = 0; i < 4; i++) { const v = clamp((l - i * 10) / 24); if (v < 1) s += `<path d="M${f2(-L / 2 - 160 + 160 * v)},${-20 + i * 14} q30,-20 60,0 q30,20 60,0" stroke="${["#b24a3a", "#3a6aa8", "#6a8a3a", "#c9a23a"][i]}" stroke-width="14" fill="none" stroke-linecap="round" opacity="${f2(1 - v * 0.6)}"/>`; }
    s += `</g>` + (u > 0.9 ? sock(540, 1180, 1.6 * BZ.out(clamp((l - 72) / 10)) + 0.01) : "") +
      who("front", { armL: [40, 60], armR: [40, 60], handL: "open", handR: "open", face: { mouth: "press", brow: 0.6, look: [0, 8] } }, C.dico, 540, 2350, 1.2);
    return doodle(l, c.open + s + c.close);
  }
  if (l < 142) { const k = l - 98, c = camBlock(k, 44, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -20 }], 540, 1400), x = 220 + k * 9;
    const kick = k > 26 && k < 36, bx = k < 30 ? x + 90 : x + 90 + (k - 30) * 30, by = k < 30 ? 1690 : 1690 - 120 * Math.sin(clamp((k - 30) / 14) * Math.PI);
    const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 10, X0, { lean: 12 });
    return doodle(l, c.open + street(l) + who("side", pose, C.dico, x, 1720, 0.85) + sock(bx, by, 0.55, k * 20) + c.close); }
  if (l < 186) { const k = l - 142, c = camBlock(k, 44, [{ s0: 1.0, s1: 1.07, y0: 30, y1: 0 }], 540, 1100);
    return doodle(l, c.open + street(l, 1) + who("back", { bob: 0, armL: [10, 6], armR: [10, 6], headRot: -12 + 4 * Math.sin(k * 0.06) }, C.dico, 540, 1800, 0.95) + sock(640, 1790, 0.55) + c.close); }
  const k = l - 186, c = camBlock(k, 25, [{ s0: 1.0, s1: 1.05 }], 540, 1500);
  return doodle(l, c.open + street(l) + who("side", runPose((2 * Math.PI * k) / 12, X0, { lean: 8 }), C.dico, 470, 1760, 2.4) + sock(760 + k * 4, 1700, 1.2, k * 8) + c.close);
}
// 7 · cartela de tempo: 1950 → 1958
function shCard(l) {
  const u = BZ.out(clamp(l / 16)), v = BZ.out(clamp((l - 8) / 14));
  return `<rect width="1080" height="1920" fill="#14110d"/>` + paper(l) +
    `<g font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4ecd8" opacity="${f2(u)}">1950</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">1958</text></g>`;
}
// 8 · Suécia 1958 (traço épico): o nº 10 de azul, dois gols na final, campeões
function shSwe(l) {
  const SWC = { cols: ["#f2cf1a", "#1f4fb8", "#f4f4f0", "#2a2a2a", "#f2cf1a", "#e3e3e3"], sky: ["#9cc6e8", "#eef5fb"], night: false };
  if (l < 50) { const c = camBlock(l, 50, [{ s0: 1.0, s1: 1.06 }], 540, 1000);
    return c.open + stadium(l, { ...SWC, y0: 380, h: 640, jump: 0.3 }) + who("back", { bob: 3 * Math.abs(Math.sin(l * 0.3)), armL: [10, 8], armR: [10, 8], headRot: 0 }, C.p17, 560 + l * 0.6, 2100, 1.35) + c.close + SHADE(800, 0.55); }
  if (l < 96) { const k = l - 50, c = camBlock(k, 46, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1300), x = 200 + k * 10;
    const shot = k >= 22, bx = shot ? Math.min(380 + (k - 22) * 34, 800) : x + 110, by = shot ? (bx >= 800 ? 1560 + Math.min(40, (k - 35) * 6) : 1640 - 120 * Math.sin(clamp((bx - 380) / 420) * Math.PI)) : 1640;
    let s = stadium(l, { ...SWC, y0: 300, h: 640, jump: 0.4 }) + `<g transform="translate(700 1660)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="260" height="14" fill="#f4f4f0"/><path d="M0,-320 L200,-300 L200,0" stroke="#f4f4f0" stroke-width="3" fill="none" stroke-dasharray="10 8"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 22},-318 L${4 + i * 22 + (k >= 34 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L200,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
    s += who("side", k < 22 ? runPose((2 * Math.PI * k) / 10, X0, { lean: 14 }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -8, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -40, foreF: -30 }), C.p17, Math.min(x, 300), 1700, 0.95) + who("side", runPose((2 * Math.PI * k) / 11, X0, { lean: 10 }), C.swe, Math.min(x, 300) - 200, 1660, 0.85);
    s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="22" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
    return c.open + s + c.close + flashRect(k >= 35 && k < 45 ? 0.3 * (k < 38 ? (k - 34) / 4 : 1 - (k - 38) / 7) : 0) + SHADE(800, 0.55); }
  const k = l - 96, c = camBlock(k, 44, [{ s0: 1.0, s1: 1.06 }, { s0: 1.12, s1: 1.18, y0: -20, y1: -40 }], 540, 1250);
  const ph = (2 * Math.PI * k) / 18, up = BZ.out(clamp(k / 8));
  return c.open + stadium(l, { ...SWC, y0: 260, h: 640, jump: 1.0 }) + fans(l, "cheer", { shirts: ["#1f4fb8", "#f2cf1a", "#f4f4f0"], scarves: ["#1f4fb8", "#f2cf1a"], hats: 0.3, rows: ROWS_FAR, seed: 58 }) + `<rect y="1160" width="1080" height="760" fill="#3f8f3a"/>` +
    confetti(l, ["#1f4fb8", "#f2cf1a", "#f4f4f0"], 58, 60, 1) +
    who("front", { bob: -8 * Math.abs(Math.sin(ph)) * up, armL: [12 + 150 * up, 14], armR: [12 + 150 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.bra2, 230, 1980, 0.95) +
    who("front", { bob: -8 * Math.abs(Math.sin(ph + 1)) * up, armL: [12 + 140 * up, 14], armR: [12 + 140 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, { ...C.bra2, skin: C.dad.skin, hair: C.dad.hair }, 850, 1990, 0.95) +
    who("front", { bob: -10 * Math.abs(Math.sin(ph + 2)) * up, armL: [12 + 160 * up, 8], armR: [12 + 160 * up, 8], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.p17, 540, 2120, 1.18) + c.close + SHADE(800, 0.55);
}
// 9 · ESPELHO B: o mesmo enquadramento do espelho A — agora é o garoto de 17 que chora; o goleiro o consola
function shMirB(l) {
  if (l < 34) { const c = camBlock(l, 34, [{ s0: 1.0, s1: 1.04 }], 540, 1300);
    return c.open + `<linearGradient id="mbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc6e8"/><stop offset="1" stop-color="#eef5fb"/></linearGradient><rect width="1080" height="1920" fill="url(#mbS)"/>` + stadium(l, { cols: ["#f2cf1a", "#1f4fb8", "#f4f4f0", "#2a2a2a"], sky: ["#9cc6e8", "#eef5fb"], night: false, y0: 300, h: 1000, jump: 0.6 }) + `<rect y="1300" width="1080" height="620" fill="#3f8f3a"/>` +
      who("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 30], lean: 24, upN: 20, foreN: -120, upF: 10, foreF: -110, headRot: 30 }), C.p17, 380, 1720, 1.0) +
      who("side", PZ({ ...REST, upN: -60, foreN: -12, headRot: -6 }), C.gk58, 800, 1720, 1.0, { mirror: true }) + c.close; }
  const c = camBlock(l - 34, 38, [{ s0: 1.0, s1: 1.03 }], 540, 950);
  return c.open + `<rect width="1080" height="1920" fill="#9cc6e8"/>` + sat(0.6, stadium(l, { cols: ["#f2cf1a", "#1f4fb8", "#f4f4f0", "#2a2a2a"], sky: ["#9cc6e8", "#eef5fb"], night: false, y0: 200, h: 1200, jump: 0.6 })) + face(C.p17, { tears: 0.9, mouth: "grin", brow: -0.6, eyes: "closed" }, 540, 960, 2.6, { rot: 4 }) + c.close;
}
// 10 · "Eight years. One promise. Kept." — a sala de 1950, vazia, luz dourada; o retrato na parede
function shRoom(l) {
  const c = l < 44 ? camBlock(l, 44, [{ s0: 1.0, s1: 1.05 }], 540, 1300) : l < 88 ? camBlock(l - 44, 44, [{ s0: 1.5, s1: 1.58 }], 540, 1560) : camBlock(l - 88, 60, [{ s0: 1.12, s1: 1.18 }], 400, 800);
  return doodle(l, c.open + room(l, { gold: 1, photo: true }) + table(860, 1290, 260) + radio(860, 1290, 0.65, 1, l) + chair(380, 1720, 1.0) + sock(520, 1640, 0.8) + c.close, 0.7);
}
function shEnd(l) {
  const c = camBlock(Math.min(l, 80), 90, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
  return doodle(l, c.open + room(l, { gold: 1, photo: true }) + mirrorA(l, { bx: 620, reach: 1 }).replace(/^[\s\S]*?(?=<g)/, "") + c.close, 0.7);
}
const HOOK = ["PELÉ'S FATHER|WAS CRYING.", 3];
export function frame(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "";
  if (f < S.radio) { sc = shHook(f) + SHADE(700, 0.55); const h = HOOK; tx = textStatic(h[0], h[1], { size: 120, y: 430 }); }
  else if (f < S.uru) { const l = f - S.radio; sc = shRadio(l) + SHADE(700, 0.5); tx = text("BAURU, BRAZIL ·|JULY 16, 1950", 2, l - 4, { size: 104, y: 700, style: "wipe" }); }
  else if (f < S.mara) sc = shUru(f - S.uru);
  else if (f < S.mirA) sc = shMara(f - S.mara);
  else if (f < S.walk) sc = shMirA(f - S.mirA);
  else if (f < S.rit) sc = shWalk(f - S.walk);
  else if (f < S.card) sc = shRit(f - S.rit);
  else if (f < S.swe) sc = shCard(f - S.card);
  else if (f < S.mirB) { const l = f - S.swe; sc = shSwe(l); if (l < 50) tx = text("SWEDEN ·|1958 FINAL", 2, l - 2, { size: 110, y: 700, style: "blur", out: 44 }); }
  else if (f < S.room) sc = shMirB(f - S.mirB);
  else sc = shRoom(f - S.room);
  const low = false, isCard = f >= S.card && f < S.swe;
  if (f < S.end && f >= S.radio && !isCard && !(f >= S.swe && f < S.swe + 50)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f, low); }
  if (f >= S.end) { const l = f - S.end, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.45 * u)}"/>`; tx += text("GREATEST WORLD|CUP STORY EVER…|OR NOT EVEN TOP 3?", 5, l, { size: 100, y: 600, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
