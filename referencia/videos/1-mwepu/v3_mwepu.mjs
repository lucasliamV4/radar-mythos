// Football Mythos · formato "história afetiva" — Mwepu Ilunga, Zaire 1974 ("He wasn't stupid. He was scared.")
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, spring, board, tv } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { SHIRT_DAD } from "./kits5.mjs";
import { fans, ROWS_NEAR, ROWS_FAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).mwepu, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).mwepu;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const N = q(55.3) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(34.5), silence: [q(52.2), q(52.9)] };
export const FREEZE = [];
const HOLDS0 = [[q(21.6), q(22.8)], [q(49.0), N]];
const B = castL1Plain("p2_mwepu"), AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const C = Object.fromEntries(Object.entries(B).map(([k, M]) => [k, adult(M)]));
C.old = adult(player(SHIRT_DAD, { skin: "negra", hair: "grisalho", style: "curto" }));
const DAY = { cols: ["#f7d117", "#0e8a3e", "#f4f4f0", "#c9c2b0", "#2a2a2a", "#e86f2a"], sky: ["#7fb3df", "#e2eef8"], night: false, standCol: "#8e8a80", grass: "#3f8f3a" };
const FAN74 = { shirts: ["#f7d117", "#f4f4f0", "#e86f2a", "#2a2a2a", "#0e8a3e"], scarves: null, hats: 0.1 };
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

// ---------- ESPELHO: a mesma câmera da barreira — no gancho todos riem dele; no fim ele está sozinho, sério ----------
function wallCam(l, o) { const c = camBlock(l, o.len, o.moves ?? [{ s0: 1.02, s1: 1.07 }], 540, 1250);
  let s = stadium(l, { ...DAY, y0: 260, h: 760, jump: o.laugh ? 0.5 : 0 }) + (o.laugh ? fans(l, "laugh", { ...FAN74, rows: ROWS_FAR, seed: 820 }) : "") + `<rect y="1020" width="1080" height="900" fill="#3f8f3a"/>`;
  if (o.wall) [["z5", 250], ["z8", 830], ["z10", 1000]].forEach(([m, x], i) => { s += who("front", { bob: 0, armL: [14, -35], armR: [14, -35], headRot: 3 * Math.sin(l * 0.1 + i), face: { mouth: "smile", brow: 0.2, look: [3 * (540 - x) / 300, 0] } }, C[m], x, 2330, 1.2, { shadow: false }); });
  s += who("front", { bob: 0, armL: [14, -35], armR: [14, -35], headRot: o.head ?? 0, face: { mouth: o.mouth ?? "press", brow: o.brow ?? -0.6, look: o.look ?? [0, 2] } }, C.mwepu, 560, 2350, 1.3, { shadow: false });
  return c.open + (o.sat != null ? sat(o.sat, s) : s) + c.close + SHADE(800, 0.6); }
function shHook(l) { return wallCam(l, { len: q(7.4), laugh: 1, wall: 1, moves: [{ s0: 1.02, s1: 1.04 }, { s0: 1.06, s1: 1.18, y0: 0, y1: -60 }], mouth: l < q(3.8) ? "press" : "wobble", brow: l < q(3.8) ? -0.3 : -0.8, look: [0, 3] }); }
// 1 · Alemanha Ocidental, 1974: a foto posada do time (sépia, doodle)
const TEAM = ["mwepu", "z5", "z6", "z8", "z10", "kazadi"];
function shGermany(l) { const c = camBlock(l, q(10.8) - q(7.4), [{ s0: 1.0, s1: 1.06 }], 540, 1100);
  let s = `<rect width="1080" height="1920" fill="#2a241c"/><rect x="60" y="560" width="960" height="1100" fill="#f1ead8"/>`;
  let ph = stadium(0, { ...DAY, y0: 600, h: 380, jump: 0 }) + `<rect y="980" width="1080" height="700" fill="#3f8f3a"/>`;
  TEAM.slice(0, 3).forEach((m, i) => { ph += who("front", { ...REST, armL: [12, 8], armR: [12, 8], face: { mouth: "smile", brow: 0.2 } }, C[m], 400 + i * 280, 1420, 0.55); });
  TEAM.slice(3).forEach((m, i) => { ph += who("front", { ...REST, armL: [12, 8], armR: [12, 8], face: { mouth: "smile", brow: 0.2 } }, C[m], 260 + i * 280, 1680, 0.6); });
  s += `<g transform="translate(90 590) scale(0.833) translate(0 -560)"><clipPath id="ph"><rect x="0" y="560" width="1080" height="1240"/></clipPath><g clip-path="url(#ph)">${ph}</g></g>`;
  return doodle(l, c.open + s + c.close, 1.3); }
// 2 · a primeira da África subsaariana numa Copa: o time perfilado para o hino
function shAnthem(l) { if (l >= q(13.3) - q(10.6)) { const k = l - (q(13.3) - q(10.6)), c = camBlock(k, 80, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 960);
    return doodle(l, c.open + stadium(l, { ...DAY, y0: 200, h: 900, jump: 0.2 }) + ["z5", "mwepu", "z10"].map((m, i) => face(C[m], { mouth: "press", brow: 0.3 + 0.2 * i, look: [0, -2] }, 220 + i * 320, 1100, 1.15)).join("") + c.close, 0.9); }
  const c = camBlock(l, q(16.2) - q(10.8), [{ s0: 1.0, s1: 1.04, x0: 30, x1: -30 }], 540, 1250);
  let s = stadium(l, { ...DAY, y0: 260, h: 760, jump: 0.2 }) + `<rect y="1020" width="1080" height="900" fill="#3f8f3a"/>`;
  TEAM.forEach((m, i) => { s += who("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: 2 * Math.sin(l * 0.05 + i), face: { mouth: "press", brow: 0.3, look: [0, -2] } }, C[m], 110 + i * 172, 1940, 0.82, { shadow: false }); });
  return doodle(l, c.open + s + c.close, 0.9); }
// 3 · "They lose two-nil. Then nine-nil." — o placar (RITUAL: o mesmo placar, cada vez pior)
function shScore(l) { const k = l, second = l >= q(18.1) - q(16.2) - 2, c = camBlock(k, 46, [{ s0: 1.0, s1: 1.06 }], 540, 960), on = BZ.out(clamp((second ? k - (q(18.1) - q(16.2) - 2) : k) / 6));
  let s = `<rect width="1080" height="1920" fill="#08090c"/><rect x="100" y="640" width="880" height="560" rx="20" fill="#111317" stroke="#2a2d33" stroke-width="10"/>`;
  s += `<text x="540" y="1120" text-anchor="middle" font-family="Anton" font-size="${second ? 420 : 380}" fill="#f2b233" fill-opacity="${f2(on)}">${second ? "0–9" : "0–2"}</text>`;
  for (let i = 0; i < 60; i++) s += `<circle cx="${f2(130 + (i % 15) * 59)}" cy="${f2(670 + Math.floor(i / 15) * 30)}" r="6" fill="#f2b233" fill-opacity="${f2(0.1 + 0.5 * (0.5 + 0.5 * Math.sin(k * 0.45 + i * 1.7)))}"/>`;
  return doodle(l, c.open + s + c.close, 0.6); }
// 4 · os guardas no hotel; o rosto dele com medo
function shScared(l) { if (l >= q(26.7) - q(24.0)) return shHotel(l + 40);
  const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.05 }], 540, 950);
  return doodle(l, c.open + `<rect width="1080" height="1920" fill="#1d2028"/><rect x="0" y="0" width="1080" height="1920" fill="#f3d9a0" fill-opacity="0.08"/>` + face(C.mwepu, { mouth: "press", brow: -0.8, look: [-6, 0] }, 540, 960, 2.5, { rot: 2 }) + c.close, 0.8); }
// 5 · a falta: os brasileiros diante da bola, a barreira do Zaire (traço épico)
function freeKickBase(l, o = {}) {
  let s = stadium(l, { ...DAY, y0: 200, h: 700, jump: o.jump ?? 0.3 }) + `<rect y="900" width="1080" height="1020" fill="#3f8f3a"/>`;
  // a barreira ao fundo (de frente), os cobradores à frente (de costas)
  ["z5", "mwepu", "z8", "z10"].forEach((m, i) => { if (o.skip === m) return; s += who("front", { bob: 0, armL: [14, -35], armR: [14, -35], face: { mouth: "press", brow: 0.2 } }, C[m], 300 + i * 150, 1330, 0.5, { shadow: false }); });
  return s; }
function shFreeKick(l) { const c = camBlock(l, q(34.4) - q(29.2), [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.15, y0: 0, y1: -30 }], 540, 1300);
  let s = freeKickBase(l) + `<circle cx="540" cy="1640" r="22" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
  s += who("back", { bob: 0, armL: [10, 6], armR: [10, 6], headRot: 4 }, C.rivellino, 330, 2150, 1.05, { shadow: false }) + who("back", { bob: 0, armL: [10, 6], armR: [10, 6], headRot: -6 }, C.jairzinho, 780, 2150, 1.05, { shadow: false });
  if (l > 60) s += who("front", { armL: [12, 8], armR: [20 + 120 * clamp((l - 60) / 8), 20], handR: "point", face: { mouth: "o" } }, C.ref, 960, 1700, 0.75);
  return c.open + s + c.close + SHADE(800, 0.55); }
// "The whistle blows… and a defender runs out of the wall and kicks the ball away." (de lado: a barreira à direita, a bola no meio)
function shRun(l) { const c = camBlock(l, q(40.0) - q(34.4), [{ s0: 1.0, s1: 1.04 }], 540, 1300), t0 = 60, k = l - t0;
  let s = stadium(l, { ...DAY, y0: 260, h: 700, jump: 0.2 }) + `<rect y="960" width="1080" height="960" fill="#3f8f3a"/>`;
  ["z5", "z8", "z10"].forEach((m, i) => { s += who("side", PZ({ ...REST, upN: 0, foreN: -40, upF: 0, foreF: -40 }), C[m], 860 + i * 70, 1700, 0.85, { mirror: true }); });
  s += who("side", PZ({ ...REST, headRot: 10 }), C.rivellino, 180, 1700, 0.85);
  const x = k < 0 ? 830 : 830 - Math.min(k, 22) * 14, kick = k >= 22 && k < 30, bx = k < 26 ? 520 : 520 - (k - 26) * 46, by = k < 26 ? 1690 : 1690 - 220 * Math.sin(clamp((k - 26) / 18) * Math.PI);
  s += who("side", k < 0 ? PZ({ ...REST, upN: 0, foreN: -40, upF: 0, foreF: -40 }) : kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 9, X0, { lean: 16 }), C.mwepu, Math.max(x, 520 + 100), 1700, 0.9, { mirror: true });
  s += `<circle cx="${f2(Math.max(bx, -40))}" cy="${f2(by)}" r="22" fill="#f4f4f0" stroke="#222" stroke-width="4"/>`;
  return c.open + s + c.close + flashRect(k >= 0 && k < 6 ? 0.15 : 0) + SHADE(800, 0.55); }
// 6 · o estádio ri; a TV ri; anos de piada
function shLaugh(l) { const c = camBlock(l, q(41.9) - q(40.0), [{ s0: 1.2, s1: 1.26, y0: 30, y1: 10 }], 540, 1300);
  return c.open + stadium(l, { ...DAY, y0: 200, h: 700, jump: 0.6 }) + fans(l, "laugh", { ...FAN74, rows: ROWS_NEAR, seed: 820 }) + c.close + SHADE(800, 0.6); }
function shTV(l, years = 0) { const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.05 }], 540, 1000);
  const scr = stadium(l, { ...DAY, y0: 200, h: 500, jump: 0.2 }) + `<rect y="700" width="1080" height="1300" fill="#3f8f3a"/>` + who("side", runPose((2 * Math.PI * l) / 9, X0, { lean: 16 }), C.mwepu, 540, 1500, 0.9, { mirror: true });
  let s = `<rect width="1080" height="1920" fill="${years ? "#3a2c3c" : "#2a2420"}"/>` + tv(150, 640, 780, 600, `<g transform="translate(150 640) scale(0.722 0.3125)">${scr}</g>`, 0.5);
  s += `<rect x="120" y="1290" width="840" height="40" fill="#4a3424"/>`;
  if (years) for (let i = 0; i < 3; i++) s += `<text x="${200 + i * 300}" y="${1500 - ((l * 3 + i * 60) % 200)}" font-family="Barlow Condensed" font-weight="800" font-size="90" fill="#f4ecd8" fill-opacity="${f2(0.25 + 0.2 * Math.sin(l * 0.2 + i))}">HA</text>`;
  return doodle(l, c.open + s + c.close, 0.6); }
// cartela 1974 → 2002 (a entrevista à BBC)
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#14110d"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4ecd8" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 7 · anos depois, ele explica (mais velho, sentado; um microfone)
function shOld(l) { const c = camBlock(l, q(49.0) - q(46.95), [{ s0: 1.0, s1: 1.05 }], 540, 1250), g = Math.sin(l * 0.18);
  return doodle(l, c.open + `<rect width="1080" height="1920" fill="#c39058"/><rect y="1480" width="1080" height="440" fill="#7a5233"/><rect x="620" y="560" width="300" height="420" fill="#f3d9a0" stroke="#5e3e26" stroke-width="16"/>` +
    `<g transform="translate(400 1620) scale(0.95)"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="340" fill="#4a2f1c"/></g>` +
    who("side", { ...sitSide(470, { headRot: 6, lean: 6, face: { mouth: Math.floor(l / 6) % 2 ? "o" : "press", brow: 0.2 } }), upN: -50 - 20 * g, foreN: -70 - 20 * g, handN: "open" }, C.old, 400, 1620, 0.95) +
    `<g transform="translate(760 1180)"><rect x="-6" y="0" width="12" height="440" fill="#2a2a2a"/><rect x="-22" y="-60" width="44" height="70" rx="20" fill="#3a3a3a"/></g>` + c.close, 0.8); }
// ESPELHO B: a mesma câmera do gancho — sem risadas, ele sozinho, sério
function shMirB(l) { const p = q(50.9) - q(48.9), back = q(53.0) - q(48.9);
  if (l >= p && l < back) { const u = BZ.out(clamp((l - p) / 12)), c = camBlock(0, 1, [{ s0: 1.0, s1: 1.0 }], 540, 1250);
    return `<g transform="translate(560 1050) scale(${f2(1 + 0.6 * u)}) translate(-560 -1050)">` + wallCam(l, { len: 200, laugh: 0, mouth: "press", brow: 0.3, look: [0, 0], sat: 0.85 }) + `</g>`; }
  return wallCam(l, { len: 200, laugh: 0, mouth: "press", brow: 0.3, look: [0, 0], sat: 0.85 }); }

const S = { hook: 0, ger: q(7.4), anthem: q(10.6), score: q(16.0), hotel: q(20.0), scared: q(24.0), fk: q(29.2), run: q(34.4), laugh: q(40.0), tv: q(41.9), tv2: q(43.8), card: q(45.75), old: q(45.75) + 30, mirB: q(48.9) };
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "", cap = true;
  if (f < S.ger) { sc = shHook(f); const h = f < q(3.7) ? ["THE WORLD LAUGHED|FOR 28 YEARS.", 3] : f < q(5.5) ? ["HE WASN'T|STUPID.", 1] : ["HE WAS|SCARED.", 2]; tx = textStatic(h[0], h[1], { size: 110, y: 430 }); cap = false; }
  else if (f < S.anthem) { const l = f - S.ger; sc = shGermany(l); tx = text("WEST GERMANY ·|1974", 2, l - 2, { size: 110, y: 1180, style: "wipe" }); cap = false; }
  else if (f < S.score) { const l = f - S.anthem; sc = shAnthem(l); if (l < 60) tx = text("WORLD CUP ·|1974", 2, l - 2, { size: 110, y: 1180, style: "wipe" }); }
  else if (f < S.hotel) sc = shScore(f - S.score);
  else if (f < S.scared) sc = shHotel(f - S.hotel);
  else if (f < S.fk) sc = shScared(f - S.scared);
  else if (f < S.run) sc = shFreeKick(f - S.fk);
  else if (f < S.laugh) sc = shRun(f - S.run);
  else if (f < S.tv) sc = shLaugh(f - S.laugh);
  else if (f < S.tv2) sc = shTV(f - S.tv);
  else if (f < S.card) sc = shTV(f - S.tv2, 1);
  else if (f < S.old) sc = card(f - S.card, "1974", "2002");
  else if (f < S.mirB) sc = shOld(f - S.old);
  else sc = shMirB(f - S.mirB);
  const isCard = f >= S.card && f < S.old;
  const END = q(53.0);
  if (f < END && cap && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= END) { const l = f - END, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.6 * u)}"/>`; tx += text("SEND THIS TO|SOMEONE WHO|JUDGED TOO FAST.", 4, l, { size: 100, y: 600, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}

// ====== brief 05/12: remontagem = capa (CF quadros) + trechos do tempo antigo (KEEP, em segundos de segs.json) + pergunta (QF quadros) ======
// v4: abre na bola parada diante da barreira (capa) → Zaire na Copa → ameaça → a falta → o chute → "A protest." → pergunta
const KEEP = [[10.6, 32.1], [34.4, 43.8], [45.75, 52.2]], CF = 72, QF = 88, VIRADA = 34.5;
function pent(cx, cy, r, rot) { return `<path d="${Array.from({ length: 5 }, (_, i) => { const a = (rot + i * 72 - 90) * Math.PI / 180; return `${i ? "L" : "M"}${f2(cx + r * Math.cos(a))},${f2(cy + r * Math.sin(a))}`; }).join("")}Z" fill="#151515"/>`; }
function bigBall(cx, cy, R, rot) {
  let s = `<clipPath id="ballC"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R}" fill="#f4f4f0"/><g clip-path="url(#ballC)">` + pent(cx, cy, R * 0.26, rot);
  for (let i = 0; i < 5; i++) { const a = (rot + i * 72 + 90) * Math.PI / 180; s += pent(cx + R * 0.78 * Math.cos(a), cy + R * 0.78 * Math.sin(a), R * 0.24, rot + 36); }
  for (let i = 0; i < 5; i++) { const a = (rot + i * 72 + 90) * Math.PI / 180, b = a + Math.PI / 5; s += `<path d="M${f2(cx + R * 0.26 * Math.cos(a))},${f2(cy + R * 0.26 * Math.sin(a))} L${f2(cx + R * 0.6 * Math.cos(a))},${f2(cy + R * 0.6 * Math.sin(a))}" stroke="#555" stroke-width="5"/>`; }
  s += `<circle cx="${f2(cx + R * 0.35)}" cy="${f2(cy + R * 0.35)}" r="${R}" fill="#000" fill-opacity="0.18"/></g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#1a1a1a" stroke-width="10"/>` +
    `<ellipse cx="${f2(cx - R * 0.35)}" cy="${f2(cy - R * 0.4)}" rx="${f2(R * 0.22)}" ry="${f2(R * 0.12)}" fill="#fff" fill-opacity="0.7" transform="rotate(-30 ${f2(cx - R * 0.35)} ${f2(cy - R * 0.4)})"/>`;
  return s;
}
function ballScene(l, o = {}) {
  const c = camBlock(l, o.len ?? 72, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.07, y0: 0, y1: -20 }], 540, 1300);
  let s = stadium(l, { ...DAY, y0: 200, h: 640, jump: 0.15 }) + `<rect y="840" width="1080" height="1080" fill="#3f8f3a"/>`;
  ["z5", "z8", "mwepu", "z10", "z6"].forEach((m, i) => { s += who("front", { bob: 0, armL: [14, -35], armR: [14, -35], headRot: 2 * Math.sin(l * 0.1 + i), face: { mouth: "press", brow: m === "mwepu" ? -0.6 : 0.1, look: [0, 3] } }, C[m], 170 + i * 185, 1640, 0.62, { shadow: false }); });
  s = `<filter id="dof"><feGaussianBlur stdDeviation="3"/></filter><g filter="url(#dof)">${s}</g>` + darken(0.45);
  s += `<radialGradient id="spotB" cx="0.5" cy="0.72" r="0.45"><stop offset="0" stop-color="#fff6d0" stop-opacity="0.35"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#spotB)"/>`;
  s += `<ellipse cx="540" cy="1730" rx="300" ry="40" fill="#000" fill-opacity="0.5"/>` + bigBall(540, 1440, 290, 8 + 0.6 * Math.sin(l * 0.05));
  return c.open + s + c.close;
}
const coverScene = (f) => [ballScene(f) + SHADE(820, 0.75), textStatic("EVERYONE LAUGHED|AT THIS KICK.", 3, { size: 136, y: 420, maxW: 900 })];
const questionScene = (l) => [ballScene(l + 72, { len: QF + 72, s0: 1.07, s1: 1.11 }) + darken(0.25 * BZ.out(clamp(l / 10))) + SHADE(900, 0.75),
  text("A JOKE… OR THE|BRAVEST MAN|ON THE PITCH?", 2, l, { size: 116, y: 400, maxW: 900, style: "blur", stagger: 1 })];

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
