// Football Mythos · formato "história afetiva" — Del Piero aplaudido no Bernabéu (05/11/2008)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, spring, board, darken } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).delpiero, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).delpiero;
export const D0 = 2;
export const GAPS = [[23.5, 0.4]]; // o aplauso respira 0,4 s a mais antes de "Why him?" (06/12: era 1 s; corte para caber em 45 s)
const V = (t) => t + GAPS.reduce((a, [t0, g]) => a + (t >= t0 - 0.05 ? g : 0), 0);
const q = (sec) => Math.round(V(sec) * 24) + D0;
const N = q(47.0) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(23.6), silence: [q(43.0), q(43.7)], gaps: GAPS };
export const FREEZE = [];
const HOLDS0 = [[q(41.0), N]];
const B = castL1Plain("p3_delpiero"), AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const C = Object.fromEntries(Object.entries(B).map(([k, M]) => [k, adult(M)]));
const RMA = { cols: ["#f7f7f4", "#e3e3e0", "#f7f7f4", "#24305e", "#c9c6bf", "#f7f7f4"], sky: ["#070a14", "#1a2440"], night: true, standCol: "#1a1c22" };
const FANR = { shirts: ["#f7f7f4", "#e8e8e4", "#24305e", "#f7f7f4"], scarves: ["#f7f7f4", "#24305e"], hats: 0.15 };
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

// ESPELHO: a mesma câmera da arquibancada — de pé aplaudindo (gancho e fim) · vaiando (meio)
function standCam(l, o) { const c = camBlock(l, o.len ?? 120, o.moves ?? [{ s0: 1.0, s1: 1.05 }], 540, 1250);
  let s = stadium(l, { ...RMA, y0: 240, h: 1000, jump: o.mode === "boo" ? 0.3 : 0.8 }) + fans(l, o.mode, { ...FANR, rows: ROWS_NEAR, seed: 300 });
  s += `<rect y="1500" width="1080" height="420" fill="#2f7a33"/>`;
  if (o.player !== false) s += who(o.front ? "front" : "back", o.back ? clapBack(l) : o.front ? { bob: 0, armL: [40 + 20 * Math.sin(l * 0.5), -30], armR: [40 + 20 * Math.sin(l * 0.5 + 1), -30], handL: "open", handR: "open", face: { mouth: "smile", brow: 0.4, eyes: "happy" } } : { bob: 0, armL: [10, 6], armR: [10, 6], headRot: 4 }, C.delpieroC, 540, 2450, 1.2, { shadow: false });
  return c.open + s + c.close + SHADE(800, 0.55); }
const clapBack = (l) => ({ bob: 0, armL: [60 + 12 * Math.abs(Math.sin(l * 0.5)), -60], armR: [60 + 12 * Math.abs(Math.sin(l * 0.5)), -60], headRot: 4 });
function shHook(l) { return standCam(l, { len: q(5.0), mode: "clap", moves: [{ s0: 1.0, s1: 1.04 }, { s0: 1.1, s1: 1.16, y0: 0, y1: -40 }] }); }
function shMadrid(l) { const c = camBlock(l, q(8.6) - q(5.0), [{ s0: 1.0, s1: 1.06, x0: 20, x1: -20 }], 540, 1000);
  return c.open + stadium(l, { ...RMA, y0: 380, h: 760, jump: 0.3 }) + fans(l, "still", { ...FANR, rows: ROWS_FAR, seed: 301 }) + `<rect y="1140" width="1080" height="780" fill="#2f7a33"/>` + c.close + SHADE(800, 0.55); }
function shBoo(l) { return standCam(l, { len: q(12.2) - q(8.6), mode: "boo" }) + `<circle cx="620" cy="1850" r="30" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`; }
// os gols (traço épico): de lado, o gol à direita
function goalSide(l, o) { const c = camBlock(l, o.len, [{ s0: 1.0, s1: 1.06, x0: 15, x1: -15 }], 540, 1350), k = l, t = o.t;
  let s = stadium(l, { ...RMA, y0: 300, h: 640, jump: 0.3 }) + fans(l, k > t + 12 ? "still" : "boo", { ...FANR, rows: ROWS_FAR, seed: 302 }) + `<rect width="1080" height="1000" fill="#000" fill-opacity="0.3"/><rect y="1000" width="1080" height="920" fill="#2f7a33"/>`;
  const bulge = k > t + 12 && k < t + 20 ? 1 : 0;
  s += `<g transform="translate(780 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="250" height="14" fill="#f4f4f0"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${4 + i * 24},-318 L${4 + i * 24 + bulge * 18 * Math.sin(i)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L${240 + bulge * 20},${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  if (o.wall) { const jmp = k >= t - 2 && k < t + 10 ? Math.sin(clamp((k - t + 2) / 12) * Math.PI) : 0; ["rm4", "rm3", "rm5"].forEach((m, i) => { s += who("side", PZ({ ...REST, hip: [X0, H0 - 50 * jmp], upN: 0, foreN: -40, upF: 0, foreF: -40 }), C[m], 560 + i * 52, 1660 - 50 * jmp, 0.72, { mirror: true }); }); }
  else s += who("side", runPose((2 * Math.PI * k) / 10, X0, { lean: 10 }), C.rm4, Math.min(120 + k * 9, 300) - 170, 1680, 0.78);
  const dive = clamp((k - t - 2) / 8);
  s += who("side", PZ({ ...REST, lean: -16 * dive, upN: -40 - 110 * dive, foreN: -10, upF: -30 - 110 * dive, foreF: -10 }), C.casillas, 900 - 10 * dive, 1690, 0.74, { mirror: true });
  const x = o.wall ? 200 : Math.min(120 + k * 9, 330), kick = k >= t - 2 && k < t + 4, anti = k >= t - 6 && k < t - 2;
  s += who("side", kick ? PZ({ ...REST, hip: [X0, H0 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : anti ? PZ({ ...REST, hip: [X0, H0 + 14], lean: 8, footN: [X0 - 90, 1470], footF: [X0 + 20, 1536], upN: -30, foreN: -30, upF: 30, foreF: -30 }) : o.wall && k < t - 6 ? PZ({ ...REST, headRot: -6 }) : runPose((2 * Math.PI * k) / 10, X0, { lean: 12 }), C.delpiero, x, 1720, 0.82);
  let bx, by, trail = "";
  if (k < t) { bx = x + 120; by = 1690; } else { const u = clamp((k - t) / 12), ex = 965, ey = o.wall ? 1390 : 1650; bx = x + 120 + (ex - x - 120) * u; by = 1690 + (ey - 1690) * u - (o.wall ? 520 : 40) * Math.sin(u * Math.PI);
    if (u < 1) for (let j = 1; j <= 3; j++) { const v = Math.max(0, u - j * 0.06), px = x + 120 + (ex - x - 120) * v, py = 1690 + (ey - 1690) * v - (o.wall ? 520 : 40) * Math.sin(v * Math.PI); trail += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(18 - j * 4)}" fill="#f4f4f0" fill-opacity="${f2(0.5 - j * 0.12)}"/>`; } }
  s += trail + `<circle cx="${f2(bx)}" cy="${f2(by)}" r="20" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
  return c.open + s + c.close + flashRect(k >= t + 12 && k < t + 20 ? 0.3 * (1 - (k - t - 12) / 8) : 0, "#e9ffb0") + SHADE(800, 0.55); }
const H0 = 1560 - 24 - 335;
function shScore(l) { const c = camBlock(l, S.walk - S.score, [{ s0: 1.0, s1: 1.22 }], 540, 975), two = l >= q(15.7) - S.score, p = two ? 1 + 0.08 * Math.sin(clamp((l - (q(15.7) - S.score)) / 6) * Math.PI) : 1;
  return c.open + stadium(l, { ...RMA, y0: 150, h: 1700, jump: 0.7 }) + `<rect width="1080" height="1920" fill="#0b0d12" fill-opacity="0.62"/><g transform="translate(540 975) scale(${f2(p)}) translate(-540 -975)">` + board(220, 900, "RMA", two ? "0–2" : "0–1", "JUV", { w: 640, h: 150, fs: 76 }) + `</g>` + c.close; }
// ele sai de campo, cabeça baixa; o estádio se cala
function shWalkOff(l) { const c = camBlock(l, q(21.6) - q(17.2), [{ s0: 1.0, s1: 1.08, y0: 20, y1: -20 }], 540, 1250);
  return c.open + stadium(l, { ...RMA, y0: 240, h: 900, jump: 0 }) + fans(l, "still", { ...FANR, rows: ROWS_FAR, seed: 303 }) + `<rect y="1140" width="1080" height="780" fill="#2f7a33"/>` +
    who("front", { bob: 2 * Math.abs(Math.sin(l * 0.3)), ...walkLike(l), armL: [10, 6], armR: [10, 6], headRot: 0, face: { mouth: "press", brow: 0.2, look: [0, 6] } }, C.delpieroC, 540, 2120 - l * 0.8, 1.0, { shadow: false }) + c.close + SHADE(800, 0.55); }
const walkLike = (l) => ({});
function shApplause(l) { return standCam(l, { len: q(23.5) - 2 - q(21.6), mode: "clap", moves: [{ s0: 1.05, s1: 1.12 }] }); }
function shWhy(l) { const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.06 }], 540, 1100);
  return c.open + stadium(l, { ...RMA, y0: 200, h: 1300, jump: 0.2 }) + `<radialGradient id="whyG"><stop offset="0" stop-color="#fff6d8" stop-opacity="0.8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><circle cx="540" cy="700" r="700" fill="url(#whyG)"/>` + who("back", { bob: 0, armL: [10, 6], armR: [10, 6], headRot: 0 }, C.delpieroC, 540, 3100, 2.1, { shadow: false, filter: "silDark" }) + c.close + SHADE(700, 0.5); }
// 2006 (doodle): rebaixado · as estrelas vão embora · ele fica · segunda divisão · capitão
function locker(l) { let s = `<rect width="1080" height="1920" fill="#5a6272"/>`; for (let i = 0; i < 7; i++) s += `<rect x="${20 + i * 150}" y="300" width="130" height="1100" fill="#4a5262" stroke="#3a404c" stroke-width="5"/><circle cx="${125 + i * 150}" cy="820" r="8" fill="#2a2e36"/>`;
  return s + `<rect y="1400" width="1080" height="520" fill="#6b5a48"/><rect x="0" y="1360" width="1080" height="40" fill="#8a7458"/>`; }
function shDown(l) { const c = camBlock(l, q(28.8) - q(25.4), [{ s0: 1.0, s1: 1.06 }], 540, 960);
  let s = `<rect width="1080" height="1920" fill="#3a3028"/><g transform="rotate(-3 540 960)"><rect x="160" y="520" width="760" height="900" fill="#efe7d4" stroke="#8a7650" stroke-width="6"/><text x="540" y="660" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="110" fill="#2a2018">SERIE B</text><rect x="200" y="700" width="680" height="6" fill="#2a2018"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="200" y="${760 + i * 58}" width="${680 - (i % 3) * 120}" height="22" fill="#8a7e66"/>`).join("") + `</g>`;
  return doodle(l, c.open + s + c.close, 0.8); }
function shLeft(l) { const c = camBlock(l, q(30.6) - q(28.8), [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  let s = locker(l); for (let i = 0; i < 3; i++) s += who("back", { bob: 3 * Math.abs(Math.sin(l * 0.3 + i)), armL: [8, 6], armR: [25, 30] }, { ...C[["juv8", "juv9", "juv8"][i]], jersey: { ...C.juv8.jersey, number: " ", name: "" } }, 260 + i * 280 - l * 2, 2050 - l * 1.5, 0.9, { shadow: false }) + `<rect x="${f2(300 + i * 280 - l * 2)}" y="${f2(1660 - l * 1.5)}" width="90" height="60" rx="10" fill="#2a2a2e"/>`;
  return doodle(l, c.open + s + c.close, 0.8); }
function shStayed(l) { const c = camBlock(l, q(32.1) - q(30.6), [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  return doodle(l, c.open + locker(l) + `<rect x="300" y="1500" width="480" height="30" fill="#6b4424"/>` + who("side", sitSide(470, { headRot: 8, lean: 12, face: { mouth: "press", brow: 0.3, look: [2, 4] } }), C.delpiero, 520, 1720, 0.95) + c.close, 0.8); }
function shSerieB(l) { const c = camBlock(l, q(33.8) - q(32.1), [{ s0: 1.0, s1: 1.05, x0: 15, x1: -15 }], 540, 1300);
  let s = `<rect width="1080" height="1920" fill="#9aa4ae"/><rect y="700" width="1080" height="300" fill="#6a6e72"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${30 + (i % 20) * 54}" cy="${780 + Math.floor(i / 20) * 80}" r="12" fill="${["#f4f4f0", "#2a2a2a"][i % 2]}" fill-opacity="0.7"/>`).join("") + `<rect y="1000" width="1080" height="920" fill="#4f8a3c"/>`;
  s += who("side", runPose((2 * Math.PI * l) / 10, X0, { lean: 12 }), C.delpieroC, 200 + l * 6, 1700, 0.85);
  for (let i = 0; i < 60; i++) { const R = rng(500 + i), y = (R() * 1920 + l * 40) % 1920, x = R() * 1080; s += `<path d="M${f2(x)},${f2(y)} l-8,30" stroke="#e8edf2" stroke-width="3" stroke-opacity="0.6"/>`; }
  return doodle(l, c.open + s + c.close, 0.6); }
function shCaptain(l) { const c = camBlock(l, q(35.4) - q(33.8), [{ s0: 1.6, s1: 1.7 }], 640, 1080);
  return doodle(l, c.open + `<rect width="1080" height="1920" fill="#6a6e72"/>` + who("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "press", brow: 0.4 } }, C.delpieroC, 540, 2000, 1.0, { shadow: false }) + c.close, 0.6); }
// o nome (de volta ao Bernabéu, traço épico)
function shName(l) { const c = camBlock(l, q(38.0) - q(35.4), [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return c.open + stadium(l, { ...RMA, y0: 200, h: 1300, jump: 0.8 }) + face(C.delpieroC, { mouth: "smile", brow: 0.4 }, 540, 1000, 2.4) + c.close + SHADE(700, 0.5); }
function shYears(l) { const k = l % 30, n = Math.floor(l / 30), c = camBlock(k, 30, [{ s0: 1.05, s1: 1.1 }], 540, 1300);
  const bg = [["#0b0d12", "#1a2440"], ["#7fb3df", "#e2eef8"], ["#0b0d12", "#3a2a40"], ["#cfd8e4", "#eef2f6"]][n % 4];
  return c.open + stadium(l, { cols: ["#f4f4f0", "#1a1a1a", "#f4f4f0", "#c9c6bf"], sky: bg, night: n % 2 === 0, y0: 300, h: 800, jump: 1.0 }) + `<rect y="1100" width="1080" height="820" fill="#2f7a33"/>` +
    who("front", { bob: -8 * Math.abs(Math.sin(k * 0.4)), armL: [90 + 20 * n, 10], armR: [90 + 20 * n, 10], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, n % 2 ? C.delpiero : C.delpieroC, 540, 2200, 1.05, { shadow: false }) + c.close + SHADE(800, 0.55); }
function shEnd(l) { return standCam(l, { len: 200, mode: "clap", back: true, moves: [{ s0: 1.0, s1: 1.08 }] }); }

const S = { hook: 0, madrid: q(5.0), boo: q(8.6), g1: q(12.2), fk: q(14.0), score: q(15.6), walk: q(17.2), clap: q(21.6), why: q(23.5) - 2, card: q(24.6), down: q(24.6) + 30, left: q(28.8), stayed: q(30.6), b: q(32.1), cap: q(33.8), name: q(35.4), years: q(38.0), end: q(41.0) };
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "", cap = true;
  if (f < S.madrid) { sc = shHook(f) + SHADE(900, 0.6); const h = f < q(3.5) ? ["EIGHTY THOUSAND|RIVAL FANS|STOOD UP.", 4] : ["FOR|HIM.", 1]; tx = textStatic(h[0], h[1], { size: 110, y: 430 }); cap = false; }
  else if (f < S.boo) { const l = f - S.madrid; sc = shMadrid(l); tx = text("BERNABÉU ·|NOVEMBER 5, 2008", 1, l - 2, { size: 100, y: 1000, style: "wipe" }); }
  else if (f < S.g1) sc = shBoo(f - S.boo);
  else if (f < S.fk) sc = goalSide(f - S.g1, { len: S.fk - S.g1, t: 18 });
  else if (f < S.score) sc = goalSide(f - S.fk, { len: S.score - S.fk, t: 14, wall: 1 });
  else if (f < S.walk) sc = shScore(f - S.score);
  else if (f < S.clap) sc = shWalkOff(f - S.walk);
  else if (f < S.why) sc = shApplause(f - S.clap);
  else if (f < S.card) sc = shWhy(f - S.why);
  else if (f < S.down) sc = card(f - S.card, "2008", "2006");
  else if (f < S.left) sc = shDown(f - S.down);
  else if (f < S.stayed) sc = shLeft(f - S.left);
  else if (f < S.b) sc = shStayed(f - S.stayed);
  else if (f < S.cap) sc = shSerieB(f - S.b);
  else if (f < S.name) sc = shCaptain(f - S.cap);
  else if (f < S.years) { const l = f - S.name; sc = shName(l); tx = text("ALESSANDRO|DEL PIERO.", 1, l - 3, { size: 140, y: 420, style: "blur" }); cap = false; }
  else if (f < S.end) sc = shYears(f - S.years);
  else sc = shEnd(f - S.end);
  const isCard = f >= S.card && f < S.down, END = q(43.7);
  if (f < END && cap && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= END) { const l = f - END, u = BZ.out(clamp(l / 10));
    sc += `<linearGradient id="ctaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="${f2(0.7 * u)}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect width="1080" height="1200" fill="url(#ctaG)"/>`; tx += text("SEND THIS TO|A RIVAL FAN WHO'S|STILL YOUR FRIEND.", 4, l, { size: 100, y: 600, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}

// ====== brief 05/12: remontagem = capa (CF quadros) + trechos do tempo antigo (KEEP, em segundos de segs.json) + pergunta (QF quadros) ======
// v8: abre na camisa 10 de costas diante do Bernabéu de pé (capa) → as vaias → os dois gols → o aplauso → por quê (2006) → pergunta
import { kit as mkKit, rect as kRect } from "./kits2.mjs";
const jS = [-1.3, -0.82, -0.34, 0.14, 0.62, 1.1].map((x) => ({ pts: kRect(x, x + 0.24, -0.3, 1.3), fill: "#111111" }));
const JUVN = mkKit({ base: "#f6f6f2", line: "#2a2a2a", shc: "#000", sho: 0.2, hem: "#e6e6e2", collar: { type: "crew", color: "#111111", w: 9 }, cuff: "#111111", front: jS, back: jS, side: jS, armband: "#e8b400",
  name: "DEL PIERO", number: "10", nameStyle: { fill: "#f6f6f2", stroke: "#111", sw: 0.09, font: "Barlow Condensed", weight: 800, ls: 0.04 }, numStyle: { fill: "#f6f6f2", stroke: "#111", sw: 0.06, font: "Barlow Condensed", weight: 800 }, numScale: 1.1,
  shorts: { base: "#f6f6f2", sh: "#f6f6f2", line: "#7a7f86", rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim: "#111111" }, sock: { base: "#f6f6f2", sh: "#f6f6f2", line: "#7a7f86", band: "#111111" } });
import { player } from "./chars.mjs";
const DPN = adult(player(JUVN, { skin: "clara", hair: "escuro", style: "curto", beard: "rala", name: "DEL PIERO", number: "10" }));
const KEEP = [[5.1, 37.6], [41.0, 43.0]], CF = 100, QF = 140, VIRADA = 21.6; // 06/12: capa e pergunta no tamanho das falas gravadas
function bernabeu(l, o = {}) {
  const c = camBlock(l, o.len ?? CF, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06, y0: 0, y1: -20 }], 540, 1000);
  let s = stadium(l, { ...RMA, y0: 200, h: 1100, jump: 0.8 }) + fans(l, "clap", { ...FANR, rows: ROWS_NEAR, seed: 301 }) + darken(0.5);
  s += `<radialGradient id="dpSpot" cx="0.5" cy="0.75" r="0.5"><stop offset="0" stop-color="#fff" stop-opacity="0.18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#dpSpot)"/>`;
  s += who("back", { bob: 0, armL: [16, 8], armR: [16, 8], headRot: 4 * Math.sin(l * 0.05) }, DPN, 540, 2780, 2.0, { shadow: false });
  return c.open + s + c.close;
}
const coverScene = (f) => [bernabeu(f) + SHADE(820, 0.75), textStatic("80,000 RIVALS.|ONE MAN.", 2, { size: 140, y: 420, maxW: 900 })];
const questionScene = (l) => [bernabeu(l + CF, { len: QF + CF, s0: 1.06, s1: 1.1 }) + darken(0.25 * BZ.out(clamp(l / 10))) + SHADE(900, 0.75),
  text("GREATEST AWAY|OVATION EVER… OR|RONALDINHO 2005?", 4, l, { size: 110, y: 400, maxW: 900, style: "blur", stagger: 1 })];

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
