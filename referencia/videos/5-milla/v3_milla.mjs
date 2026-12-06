// Football Mythos · formato "história afetiva" — Roger Milla, 1990 (o ritual da bandeirinha)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, spring, darken } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide, shirtless } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { TEE_CREAM } from "./kits5.mjs";
import { gk } from "./kits4.mjs";
import { fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).milla, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).milla;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const N = q(50.8) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(21.5), silence: [q(47.6), q(48.3)] };
export const FREEZE = [];
const HOLDS0 = [[q(46.9), N]];
const B = castL1Plain("p4_milla"), AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const C = Object.fromEntries(Object.entries(B).map(([k, M]) => [k, adult(M)]));
C.local = adult(player(TEE_CREAM, { skin: "negra", hair: "preto", style: "raspado", beard: "bigode" }));
C.rusgk = adult(player(gk("#3a5aa8", "#141414", " "), { skin: "clara", hair: "loiro", style: "curto" }));
const G = 1560, H = G - 24 - 335;
const FAN90 = { shirts: ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0"], scarves: ["#0c7a3a", "#f6d21a"], hats: 0.1 };
const DAY = { cols: ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0", "#c9c2b0", "#2a2a2a"], sky: ["#7fb3df", "#e2eef8"], standCol: "#8e8a80", night: false };
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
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

function shHotel(l) {
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -10 }, { s0: 1.1, s1: 1.17, y0: 0, y1: -30 }, { s0: 1.22, s1: 1.3, y0: -40, y1: -60 }, { s0: 1.34, s1: 1.42, x0: -20, x1: 10, y0: -70, y1: -90 }], 540, 1000, 8);
  let s = `<rect width="1080" height="1920" fill="#0c0d12"/><path d="M0,0 L420,700 L660,700 L1080,0 Z" fill="#1a1c24"/><path d="M0,1920 L420,1240 L660,1240 L1080,1920 Z" fill="#3a1e1e"/>`;
  s += `<path d="M0,0 L420,700 L420,1240 L0,1920 Z" fill="#22252e"/><path d="M1080,0 L660,700 L660,1240 L1080,1920 Z" fill="#1d2028"/><rect x="420" y="700" width="240" height="540" fill="#0a0b0f"/>`;
  for (let i = 0; i < 3; i++) { const z = 1 - i * 0.28, x0 = 420 * (1 - z), y0 = 700 * (1 - z), lt = 0.5 + 0.3 * Math.sin(l * 0.3 + i);
    s += `<rect x="${f2(540 - 30 * z)}" y="${f2(y0 + 60)}" width="${f2(60 * z)}" height="${f2(16 * z)}" fill="#f8e6b0" fill-opacity="${f2(lt)}"/>`; }
  const close = BZ.io(clamp((l - 50) / 64)), dw = 300 * (1 - close);
  s += `<path d="M150,330 L330,560 L330,1360 L150,1620 Z" fill="#4a3424" stroke="#1a120c" stroke-width="6"/><path d="M150,330 L${f2(150 + dw * 0.6)},${f2(330 + dw * 0.3)} L${f2(150 + dw * 0.6)},${f2(1620 - dw * 0.4)} L150,1620 Z" fill="#f3d9a0" fill-opacity="${f2(0.5 * (1 - close))}"/>`;
  const gx = (sd) => 540 + sd * (420 - 200 * BZ.io(clamp(l / 60)));
  for (const sd of [-1, 1]) s += `<g transform="translate(${f2(gx(sd))} 1500) scale(1.6)"><path d="M-70,0 L-64,-210 Q0,-240 64,-210 L70,0 Z" fill="#050507"/><circle cx="0" cy="-262" r="46" fill="#050507"/><path d="M-50,-292 L50,-292 L58,-318 Q0,-346 -58,-318 Z M-56,-292 L70,-290 L60,-280 L-56,-282 Z" fill="#050507"/></g>`;
  s += `<path d="M150,1622 L330,1362" stroke="#f3d9a0" stroke-width="${f2(6 * (0.6 + 0.4 * Math.sin(l * 0.9)))}" stroke-opacity="${f2(close * (0.5 + 0.5 * Math.sin(l * 0.37)))}"/>`;
  const fl = l > 80 ? 0.32 * (0.5 + 0.5 * Math.sin((l - 80) * 0.33)) * clamp((l - 80) / 10) : 0;
  return c.open + s + c.close + darken(0.15 * close + fl) + SHADE(700, 0.5);
}

function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#14110d"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="170" fill="#f4ecd8" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="170" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// cenário: bar de praia ao entardecer (mar, sol, coqueiro), mesa de madeira
function beach(l, o = {}) {
  let s = `<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a65a"/><stop offset="0.6" stop-color="#ffd59a"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient><rect width="1080" height="1920" fill="url(#bsky)"/>`;
  s += `<circle cx="760" cy="760" r="120" fill="#fff3c8"/><circle cx="760" cy="760" r="190" fill="#fff3c8" fill-opacity="0.25"/>`;
  s += `<rect y="860" width="1080" height="360" fill="#2c7fa6"/>`;
  for (let i = 0; i < 9; i++) { const y = 880 + i * 38, x = ((i * 137 + l * (2 + i * 0.4)) % 1300) - 200; s += `<path d="M${f2(x)},${y} q30,-10 60,0 t60,0" stroke="#bfe6f5" stroke-width="5" fill="none" stroke-opacity="0.6"/>`; }
  s += `<rect y="1220" width="1080" height="700" fill="#e8cf9a"/>`;
  const sw = 4 * Math.sin(l * 0.08);
  s += `<g transform="rotate(${f2(sw)} 120 1260)"><path d="M110,1260 Q90,900 150,620" stroke="#6b4a2a" stroke-width="34" fill="none"/>` + [0, 60, 120, 200, 260].map((a) => `<path d="M150,620 q${f2(140 * Math.cos(a * Math.PI / 180))},${f2(-60 + 120 * Math.sin(a * Math.PI / 180))} ${f2(260 * Math.cos(a * Math.PI / 180))},${f2(80 + 140 * Math.sin(a * Math.PI / 180))}" stroke="#2f7a3a" stroke-width="30" fill="none" stroke-linecap="round"/>`).join("") + `</g>`;
  if (o.man !== false) s += who("back", { bob: 2 * Math.sin(l * 0.2), armL: [8, 6], armR: [8, 6], headRot: 3 * Math.sin(l * 0.05) }, shirtless(C.milla), 780, 1250, 0.42);
  s += `<rect x="-20" y="1420" width="1120" height="70" rx="10" fill="#8a5a32"/><rect x="-20" y="1490" width="1120" height="430" fill="#6b4424"/>`;
  return s;
}
// telefone antigo de disco; ring = 0..1 (balanço do fone)
function phone(x, y, s, ring, off = false) {
  const j = ring * 7 * Math.sin(ring * 40), up = off ? -1 : 0;
  let g = `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})"><ellipse cx="0" cy="8" rx="190" ry="22" fill="#000" fill-opacity="0.25"/>`;
  g += `<path d="M-160,0 L-120,-150 L120,-150 L160,0 Z" fill="#c8202a" stroke="#4a0a0e" stroke-width="8"/><circle cx="0" cy="-70" r="62" fill="#f4e9d8" stroke="#4a0a0e" stroke-width="6"/>`;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 1.6 + 0.9; g += `<circle cx="${f2(42 * Math.cos(a))}" cy="${f2(-70 + 42 * Math.sin(a))}" r="9" fill="#4a0a0e"/>`; }
  if (!off) g += `<g transform="rotate(${f2(j)} 0 -160)"><path d="M-150,-150 q-10,-40 30,-50 h240 q40,10 30,50 q-30,10 -60,-10 h-180 q-30,20 -60,10 Z" fill="#c8202a" stroke="#4a0a0e" stroke-width="8"/></g>`;
  if (ring > 0.05 && !off) for (let k = 1; k <= 2; k++) g += `<path d="M${-190 - k * 30},-200 q-20,${-30 - k * 10} 0,${-70 - k * 20}" stroke="#4a0a0e" stroke-width="7" fill="none" stroke-opacity="${f2(ring)}"/><path d="M${190 + k * 30},-200 q20,${-30 - k * 10} 0,${-70 - k * 20}" stroke="#4a0a0e" stroke-width="7" fill="none" stroke-opacity="${f2(ring)}"/>`;
  return g + `</g>`;
}
const ringAt = (l) => { const p = l % 24; return p < 12 ? Math.sin((p / 12) * Math.PI) : 0; };

// pose de dança na bandeirinha: uma mão para o céu, a outra na barriga, quadril solto
const dance = (k, o = {}) => { const w = Math.sin((2 * Math.PI * k) / 12), w2 = Math.sin((2 * Math.PI * k) / 6);
  return PZ({ ...REST, hip: [X0 + 30 * w, H + 14 + 8 * Math.abs(w2)], lean: 10 * w, footN: [X0 + 70, G], footF: [X0 - 70, G], upN: -146 + 6 * w2, foreN: -28, upF: 18, foreF: -96, handN: "open", handF: "open", headRot: 6 * w, face: { mouth: "smile", brow: 0.6, look: [3, -2] }, ...o }); };
function cornerFlag(x, y, s, l) { const w = 10 * Math.sin(l * 0.4); return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-560" width="12" height="560" fill="#f4f4f0" stroke="#333" stroke-width="3"/><path d="M6,-560 L${f2(150 + w)},${f2(-510 + w * 0.5)} L6,-450 Z" fill="#f6d21a" stroke="#6b5600" stroke-width="4"/></g>`; }
function pitchBg(l, o = {}) { return stadium(l, { ...DAY, y0: o.y0 ?? 300, h: o.h ?? 700, jump: o.jump ?? 0.6, cols: o.cols ?? DAY.cols, sky: o.sky ?? DAY.sky, night: o.night ?? false }) + (o.fans ? fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: o.seed ?? 500 }) : "") + `<rect y="1180" width="1080" height="740" fill="#3f8f3a"/><path d="M0,1500 L1080,1360" stroke="#f4f4f0" stroke-width="10"/>`; }


// 0 · gancho: a praia, o telefone tocando (doodle quente)
function shHook(l) { const c = l < 60 ? camBlock(l, 60, [{ s0: 1.0, s1: 1.05 }], 540, 1420) : camBlock(l - 60, q(7.0) - 60, [{ s0: 1.6, s1: 1.7, x0: 30, x1: -20 }], 330, 1380);
  return doodle(l, c.open + beach(l) + phone(330, 1450, 1.1, l > q(4.8) ? ringAt(l) : 0) + c.close, 1.0); }
// 1 · Reunião, 1990: o campinho entre coqueiros; ele joga num time pequeno
function shIsland(l) { const c = camBlock(l, q(10.5) - q(7.0), [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1300);
  let s = `<rect width="1080" height="1920" fill="#f3c27a"/><rect y="900" width="1080" height="200" fill="#2c7fa6"/><rect y="1100" width="1080" height="820" fill="#8fae5a"/>`;
  for (let i = 0; i < 4; i++) s += `<g transform="translate(${100 + i * 300} 1100)"><path d="M0,0 Q-20,-260 30,-480" stroke="#6b4a2a" stroke-width="22" fill="none"/>` + [0, 70, 140, 210].map((a) => `<path d="M30,-480 q${f2(100 * Math.cos(a * Math.PI / 180))},-40 ${f2(180 * Math.cos(a * Math.PI / 180))},${f2(60 + 60 * Math.sin(a * Math.PI / 180))}" stroke="#2f7a3a" stroke-width="22" fill="none" stroke-linecap="round"/>`).join("") + `</g>`;
  s += who("side", runPose((2 * Math.PI * l) / 11, X0, { lean: 10 }), C.local, 200 + l * 5, 1700, 0.85) + `<circle cx="${f2(300 + l * 5)}" cy="1690" r="18" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
  return doodle(l, c.open + s + c.close, 1.0); }
function shOver(l) { const c = camBlock(l, q(12.3) - q(10.5), [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return doodle(l, c.open + `<rect width="1080" height="1920" fill="#f3c27a"/><rect y="1100" width="1080" height="820" fill="#8fae5a"/>` + face(C.local, { mouth: "press", brow: -0.3, look: [-4, 4] }, 540, 960, 2.3) + c.close, 1.0); }
function shList(l) { const c = camBlock(l, q(15.5) - q(12.3), [{ s0: 1.0, s1: 1.07, y0: 30, y1: 0 }], 540, 960);
  let s = `<rect width="1080" height="1920" fill="#3a3028"/><g transform="rotate(2 540 960)"><rect x="170" y="430" width="740" height="1080" fill="#efe7d4" stroke="#8a7650" stroke-width="6"/><text x="540" y="560" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="86" fill="#2a2018">ITALIA 90 · SQUAD</text><rect x="210" y="600" width="660" height="6" fill="#2a2018"/>`;
  const R = rng(12); for (let i = 0; i < 18; i++) s += `<text x="220" y="${670 + i * 44}" font-family="Barlow Condensed" font-weight="700" font-size="36" fill="#5a4e3a">${i + 1}.</text><rect x="280" y="${646 + i * 44}" width="${f2(240 + R() * 260)}" height="22" fill="#8a7e66"/>`;
  return doodle(l, c.open + s + `</g>` + c.close, 0.9); }
// a ligação do presidente: ele atende, o rosto muda
function shCall(l) { const k = l, c = k < 60 ? camBlock(k, 60, [{ s0: 1.0, s1: 1.05 }], 540, 1300) : camBlock(k - 60, 80, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  if (k < 60) return doodle(l, c.open + beach(l, { man: false }) + phone(330, 1450, 1.1, 0, true) + who("front", { bob: 0, armL: [8, 6], armR: [150, 80], handR: "open", face: { mouth: "o", brow: 0.8, look: [-3, 0] } }, shirtless(C.milla), 620, 2150, 0.95, { shadow: false }) + c.close, 1.0);
  return doodle(l, c.open + beach(l, { man: false }) + who("front", { face: { mouth: k > 100 ? "grin" : "o", brow: 0.9, eyes: k > 110 ? "happy" : undefined }, armL: [8, 6], armR: [150, 80], handR: "open", bob: 0 }, shirtless(C.milla), 540, 960 + 700 * 2.0, 2.0, { close: true }) + c.close, 1.0); }
// Itália 90 (traço épico): sai do banco
function shBench(l) { const c = camBlock(l, q(24.7) - q(21.4), [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  let s = stadium(l, { ...DAY, y0: 300, h: 700, jump: 0.5 }) + fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: 501 }) + `<rect y="1000" width="1080" height="920" fill="#3f8f3a"/>`;
  s += who("side", runPose((2 * Math.PI * l) / 10, X0, { lean: 12 }), C.milla, 100 + l * 7, 1720, 0.9);
  return c.open + s + c.close + SHADE(800, 0.55); }
function goal(l, M, GK, o = {}) { const c = camBlock(l, o.len, [{ s0: 1.0, s1: 1.05, x0: 15, x1: -15 }], 540, 1350), k = l, t = o.t ?? 10;
  let s = stadium(l, { ...DAY, ...(o.sky ? { sky: o.sky, night: o.night } : {}), y0: 300, h: 640, jump: k > t + 10 ? 1 : 0.4 }) + fans(l, k > t + 10 ? "cheer" : "ooh", { ...FAN90, rows: ROWS_FAR, seed: 502 }) + `<rect y="1000" width="1080" height="920" fill="#3f8f3a"/>`;
  s += `<g transform="translate(780 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="250" height="14" fill="#f4f4f0"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${4 + i * 24},-318 L${4 + i * 24 + (k > t + 8 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  const dive = clamp((k - t + 2) / 8);
  s += who("side", PZ({ ...REST, lean: -14 * dive, upN: -40 - 100 * dive, foreN: -10, upF: -30 - 100 * dive, foreF: -10 }), GK, 740 - 30 * dive, 1690, 0.76, { mirror: true });
  const x = Math.min(160 + k * 10, 330), kick = k >= t - 4 && k < t + 4;
  s += who("side", kick ? PZ({ ...REST, hip: [X0, H + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, G], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 10, X0, { lean: 12 }), M, x, 1720, 0.82);
  let bx = x + 120, by = 1690; if (k >= t) { const u = clamp((k - t) / 12); bx = x + 120 + (900 - x - 120) * u; by = 1690 - 160 * Math.sin(u * Math.PI * 0.85); }
  s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="20" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
  return c.open + s + c.close + flashRect(k >= t + 10 && k < t + 20 ? 0.25 * (1 - (k - t - 10) / 10) : 0) + SHADE(800, 0.55); }
// RITUAL (a mesma câmera): a bandeirinha de escanteio e a dança
function flagCam(l, M, o = {}) { const c = camBlock(l, o.len ?? 80, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  let s = stadium(l, { ...DAY, ...(o.sky ? { sky: o.sky, night: o.night } : {}), y0: 300, h: 700, jump: 1 }) + fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: o.seed ?? 503 }) + `<rect y="1000" width="1080" height="920" fill="#3f8f3a"/><path d="M0,1760 L1080,1620" stroke="#f4f4f0" stroke-width="10"/><path d="M820,1660 L820,1920" stroke="#f4f4f0" stroke-width="10"/>`;
  s += cornerFlag(820, 1660, 1.0, l) + who("side", o.noDance ? PZ({ ...REST, upN: -150, foreN: -20, upF: -140, foreF: -20, handN: "fist", handF: "fist", face: { mouth: "grin", eyes: "happy" } }) : dance(l), M, 560, 1760, 0.95);
  return c.open + s + c.close + SHADE(800, 0.55); }
function shFour(l) { const k = Math.min(3, Math.floor(l / 9)), skies = [DAY.sky, ["#0b1020", "#1c2a4a"], ["#7fb3df", "#e2eef8"], ["#0b1020", "#1c2a4a"]];
  let s = ""; for (let i = 0; i <= k; i++) { const x = (i % 2) * 540, y = Math.floor(i / 2) * 960; s += `<svg x="${x}" y="${y}" width="540" height="960" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">${flagCam(l + i * 7, C.milla, { len: 200, sky: skies[i], night: i % 2 === 1, seed: 503 + i })}</svg>`; }
  return `<rect width="1080" height="1920" fill="#0b0d12"/>` + s + `<g font-family="Anton" font-size="120" fill="#b8f135" stroke="#0b0d12" stroke-width="8" paint-order="stroke">` + Array.from({ length: k + 1 }, (_, i) => `<text x="${(i % 2) * 540 + 40}" y="${Math.floor(i / 2) * 960 + 900}">${i + 1}</text>`).join("") + `</g>`; }
function shQuarter(l) { const c = camBlock(l, q(41.3) - q(38.5), [{ s0: 1.0, s1: 1.06 }], 540, 1250), ph = l * 0.3;
  let s = stadium(l, { ...DAY, y0: 300, h: 700, jump: 1 }) + fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: 504 }) + `<rect y="1000" width="1080" height="920" fill="#3f8f3a"/>`;
  [["c4", 200], ["omam", 860], ["milla", 540]].forEach(([m, x], i) => { s += who("front", { bob: -12 * Math.abs(Math.sin(ph + i)), armL: [160, 10], armR: [160, 10], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, C[m], x, 2100 + (m === "milla" ? 60 : 0), m === "milla" ? 1.05 : 0.9, { shadow: false }); });
  return c.open + s + c.close + SHADE(800, 0.55); }
function shOld(l) { const c = camBlock(l, 80, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return c.open + stadium(l, { ...DAY, y0: 200, h: 1300, jump: 0.8 }) + face(C.millaold, { mouth: "smile", brow: 0.4, eyes: l > 20 ? "happy" : undefined }, 540, 980, 2.4) + c.close + SHADE(700, 0.5); }

const S = { hook: 0, island: q(7.0), over: q(10.5), list: q(12.3), call: q(15.5), card: q(20.6), bench: q(21.4) + 4, g1: q(24.7), d1: q(25.8), g2: q(29.8), d2: q(31.0), four: q(34.2), quarter: q(38.5), card2: q(41.0), g94: q(42.6), f94: q(44.6), old: q(46.8) };
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "", cap = true;
  if (f < S.island) { sc = shHook(f) + SHADE(900, 0.6); const h = f < q(4.7) ? ["HE WAS 38,|RETIRED, AND PLAYING|ON AN ISLAND.", 5] : ["THEN THE|PHONE RANG.", 2]; tx = textStatic(h[0], h[1], { size: 100, y: 362 }); cap = false; }
  else if (f < S.over) { const l = f - S.island; sc = shIsland(l); tx = text("RÉUNION ISLAND ·|1990", 2, l - 2, { size: 104, y: 1000, style: "wipe" }); }
  else if (f < S.list) sc = shOver(f - S.over);
  else if (f < S.call) sc = shList(f - S.list);
  else if (f < S.card) sc = shCall(f - S.call);
  else if (f < S.bench) sc = card(f - S.card, "RÉUNION", "ITALY");
  else if (f < S.g1) sc = shBench(f - S.bench);
  else if (f < S.d1) sc = goal(f - S.g1, C.milla, C.higuita, { len: S.d1 - S.g1, t: 10 });
  else if (f < S.g2) sc = flagCam(f - S.d1, C.milla, { len: S.g2 - S.d1 });
  else if (f < S.d2) sc = goal(f - S.g2, C.milla, C.higuita, { len: S.d2 - S.g2, t: 8 });
  else if (f < S.four) sc = flagCam(f - S.d2, C.milla, { len: S.four - S.d2 });
  else if (f < S.quarter) sc = shFour(f - S.four);
  else if (f < S.card2) sc = shQuarter(f - S.quarter);
  else if (f < S.g94) sc = card(f - S.card2, "1990", "1994");
  else if (f < S.f94) sc = goal(f - S.g94, C.millaold, C.rusgk, { len: S.f94 - S.g94, t: 16, sky: ["#0b1020", "#1c2a4a"], night: true });
  else if (f < S.old) sc = flagCam(f - S.f94, C.millaold, { len: S.old - S.f94, noDance: true, sky: ["#0b1020", "#1c2a4a"], night: true });
  else sc = shOld(f - S.old);
  const isCard = (f >= S.card && f < S.bench) || (f >= S.card2 && f < S.g94), END = q(48.3);
  if (f < END && cap && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= END) { const l = f - END, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.55 * u)}"/>`; tx += text("SEND THIS TO|SOMEONE WHO THINKS|IT'S TOO LATE.", 5, l, { size: 100, y: 600, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}

// ====== brief 05/12: remontagem = capa (CF quadros) + trechos do tempo antigo (KEEP, em segundos de segs.json) + pergunta (QF quadros) ======
// v5: abre na bandeirinha de escanteio (capa) → Réunion → o telefonema → Itália 1990 → a dança → 1994 aos 42 → pergunta
const KEEP = [[7.0, 29.8], [34.2, 46.8]], CF = 72, QF = 92, VIRADA = 24.7;
function bigFlag(x, y, l) { const top = 640, w = 22 * Math.sin(l * 0.25), w2 = 14 * Math.sin(l * 0.25 + 1.3);
  return `<rect x="${x - 16}" y="${top}" width="32" height="${y - top}" rx="8" fill="#f4f4f0" stroke="#2a2a2a" stroke-width="6"/><rect x="${x - 8}" y="${top}" width="8" height="${y - top}" fill="#fff" fill-opacity="0.6"/>` +
    `<path d="M${x + 14},${top + 10} C${f2(x + 160)},${f2(top - 20 + w)} ${f2(x + 300)},${f2(top + 40 - w)} ${f2(x + 470 + w2)},${f2(top + 20 + w)} L${f2(x + 450 + w2)},${f2(top + 300 + w)} C${f2(x + 300)},${f2(top + 320 - w)} ${f2(x + 160)},${f2(top + 280 + w)} ${x + 14},${top + 310} Z" fill="#f6d21a" stroke="#6b5600" stroke-width="7"/>` +
    `<path d="M${x + 14},${top + 160} C${f2(x + 160)},${f2(top + 130 + w)} ${f2(x + 300)},${f2(top + 190 - w)} ${f2(x + 460 + w2)},${f2(top + 160 + w)}" stroke="#c8202a" stroke-width="0" fill="none"/>` +
    `<circle cx="${x}" cy="${top - 6}" r="20" fill="#f4f4f0" stroke="#2a2a2a" stroke-width="6"/>`; }
function flagScene(l, o = {}) {
  const c = camBlock(l, o.len ?? CF, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06, y0: 0, y1: -20 }], 540, 1100);
  let s = stadium(l, { ...DAY, y0: 220, h: 900, jump: 0.7, sky: ["#0b1020", "#1c2a4a"], night: true }) + fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: 505 }) + darken(0.62);
  s += `<rect y="1250" width="1080" height="670" fill="#2f7a2c"/><path d="M-20,1900 Q260,1520 760,1540" stroke="#f4f4f0" stroke-width="16" fill="none"/><path d="M-20,1560 L1100,1500" stroke="#f4f4f0" stroke-width="14"/>`;
  s += `<radialGradient id="flSpot" cx="0.45" cy="0.55" r="0.5"><stop offset="0" stop-color="#fff6d0" stop-opacity="0.25"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#flSpot)"/>`;
  s += `<ellipse cx="420" cy="1560" rx="80" ry="16" fill="#000" fill-opacity="0.4"/>` + bigFlag(360, 1640, l);
  return c.open + s + c.close;
}
const coverScene = (f) => [flagScene(f) + SHADE(760, 0.75), textStatic("ROGER MILLA:|TOO OLD?", 2, { size: 150, y: 420, maxW: 900 })];
const questionScene = (l) => [flagScene(l + CF, { len: QF + CF, s0: 1.06, s1: 1.1 }) + darken(0.25 * BZ.out(clamp(l / 10))) + SHADE(900, 0.75),
  text("GREATEST COMEBACK:|MILLA 1990… OR|RONALDO 2002?", 2, l, { size: 110, y: 400, maxW: 900, style: "blur", stagger: 1 })];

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
