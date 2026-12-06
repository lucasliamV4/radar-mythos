// Football Mythos · formato "história afetiva" — Jimmy Glass, Carlisle 1999, contado em 2ª pessoa pelo torcedor
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, spring } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { kit } from "./kits2.mjs";
import { CAR99 } from "./kits5.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).glass, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).glass;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const N = q(53.6) + 50;
const TL0 = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(29.1), silence: [q(50.2), q(50.9)] };
export const FREEZE = [];
const HOLDS0 = [[q(46.0), N]];
const B = castL1Plain("p5_glass"), AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const C = Object.fromEntries(Object.entries(B).map(([k, M]) => [k, adult(M)]));
const crew = (color, w = 9) => ({ type: "crew", color, w });
const JACKET = kit({ base: "#2a3448", line: "#0c1018", shc: "#05070c", sho: 0.28, hem: "#232c3e", collar: { type: "v", color: "#1d4fa3", deep: 10 }, cuff: "#2a3448", name: "", number: "",
  shorts: { base: "#3a3a42", sh: "#3a3a42", line: "#1a1a20", rim: "#fff", rimo: 0.3, shc: "#000", sho: 0.3, trim: "#3a3a42" }, sock: { base: "#2a2a30", sh: "#2a2a30", line: "#111", band: "#2a2a30" } });
C.dad = adult(player(JACKET, { skin: "clara", hair: "castanho", style: "curto", beard: "rala" }));
C.kid = player(CAR99, { skin: "clara", hair: "loiro", style: "curto" });
const LEAVERS = [["escuro", "clara", "curto"], ["grisalho", "clara", "calvo"], ["preto", "media", "curto"], ["castanho", "clara", "medio"]].map(([h, sk, st]) => adult(player(JACKET, { skin: sk, hair: h, style: st })));
const EVE = { cols: ["#1d4fa3", "#f4f4f0", "#1d4fa3", "#2a5fb8", "#8a8f9a", "#2a2a2a"], sky: ["#0b1020", "#1c2a4a"], standCol: "#141822", night: true };
const FANC = { shirts: ["#1d4fa3", "#f4f4f0", "#1d4fa3", "#2a5fb8"], scarves: ["#1d4fa3", "#f4f4f0"], hats: 0.2 };
const ground = (y = 1180) => grama(y);
const NITE = (l, n = 72) => `<linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1c2a4a"/></linearGradient><rect width="1080" height="1920" fill="url(#nite)"/>` + (n ? dust(l, 1150, n) : "");
// pose viva (modelo v3_messi.mjs): respiração 1,2% em 62 q + piscada de 3 q a cada 72 q
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
const face = (M, fc, x, hy, s, o = {}) => whoV("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
// v5: índice da 1ª palavra em limão por fala (critério 12)
const HL = [1, 3, 7, 2, 2, 1, 2, 1, 6, 0, 2, 2, 0, 1, 14, 0, 0, 2, 3, 1, 1, 99];
// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
// v5 (06/12): traço tremido e sépia desligados (critérios 1 e 2); só volta com FM_DOODLE_MEMORIA=1 e pedido do dono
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

function mboard(l, h = 1, a = 1) { return `<rect x="190" y="780" width="700" height="420" rx="10" fill="#14181f" stroke="#3a3f4a" stroke-width="10"/><rect x="250" y="830" width="260" height="70" fill="#e8e0c0"/><rect x="570" y="830" width="260" height="70" fill="#e8e0c0"/><text x="380" y="882" text-anchor="middle" font-family="Anton" font-size="56" fill="#14181f">HOME</text><text x="700" y="882" text-anchor="middle" font-family="Anton" font-size="56" fill="#14181f">AWAY</text><rect x="290" y="930" width="180" height="230" fill="#f4f4f0"/><rect x="610" y="930" width="180" height="230" fill="#f4f4f0"/><text x="380" y="1125" text-anchor="middle" font-family="Anton" font-size="200" fill="#14181f">${h}</text><text x="700" y="1125" text-anchor="middle" font-family="Anton" font-size="200" fill="#14181f">${a}</text>`; }


// ---------- ESPELHO: os dois lugares na arquibancada (a mesma câmera: rotina no começo, abraço no fim) ----------
const scarf = (x, y, s, col = "#1d4fa3") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70,0 Q0,30 70,0 L70,30 Q0,60 -70,30 Z" fill="${col}"/><path d="M-40,14 L-40,44 M0,22 L0,52 M40,14 L40,44" stroke="#f4f4f0" stroke-width="10"/><rect x="34" y="20" width="30" height="170" fill="${col}"/><rect x="34" y="60" width="30" height="20" fill="#f4f4f0"/><rect x="34" y="120" width="30" height="20" fill="#f4f4f0"/></g>`;
function seats(l, o = {}) { const c = camBlock(l, o.len ?? 80, o.moves ?? [{ s0: 1.0, s1: 1.05 }], 540, 1250);
  let s = `<linearGradient id="skG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.rain ? "#0a0e18" : "#0b1020"}"/><stop offset="1" stop-color="${o.rain ? "#1a2236" : "#1c2a4a"}"/></linearGradient><rect width="1080" height="1920" fill="url(#skG)"/>`;
  s += `<rect y="380" width="1080" height="1540" fill="#0e1119"/>` + [[90, 1], [990, -1]].map(([x, d]) => `<path d="M${x},120 L${x + d * 160},380 L${x + d * 520},380 Z" fill="#fff6d8" fill-opacity="0.08"/><rect x="${x - 40}" y="90" width="80" height="34" rx="5" fill="#0d1322"/>` + [-20, 0, 20].map((dx) => `<circle cx="${x + dx}" cy="107" r="7" fill="#fff6d8"/>`).join("")).join("");
  for (let r = 0; r < 4; r++) s += `<rect y="${520 + r * 260}" width="1080" height="26" fill="#0f121a"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 125 + (r % 2) * 60 - 20}" y="${470 + r * 260}" width="100" height="70" rx="12" fill="#1d4fa3" fill-opacity="0.85"/>`).join("");
  const up = o.up ?? 0, ph = l * 0.3;
  if (o.leaving) for (let i = 0; i < 4; i++) { const x = [120, 260, 800, 960][i] - (l * (3 + i)) % 400 * (i < 2 ? 1 : -1); s += `<g filter="url(#silDark)">` + who("back", { bob: 3 * Math.abs(Math.sin(l * 0.3 + i)), armL: [8, 6], armR: [8, 6] }, LEAVERS[i], x, 1900, 0.8, { shadow: false }) + `</g>`; }
  s += whoV("front", { bob: -10 * up * Math.abs(Math.sin(ph)), armL: [12 + 150 * up, 10], armR: [12 + (o.hug ? 60 : 150 * up), o.hug ? 40 : 10], handL: up ? "fist" : "relax", handR: o.pie ? "relax" : up ? "fist" : "relax", headRot: o.dadHead ?? 0, face: o.dadFace ?? { mouth: "smile", brow: 0.3 } }, C.dad, 380, 2180, 1.05, { shadow: false });
  s += whoV("front", { bob: -12 * up * Math.abs(Math.sin(ph + 1)), armL: [12 + (o.hug ? 70 : 160 * up), o.hug ? 40 : 10], armR: [12 + 160 * up, 10], handL: up ? "fist" : "relax", handR: up ? "fist" : "relax", headRot: o.kidHead ?? 0, face: o.kidFace ?? { mouth: "smile", brow: 0.4, look: [-3, -2] } }, C.kid, 680, 2120, 0.82, { shadow: false });
  s += scarf(380, 1580, 0.9) + scarf(680, 1640, 0.75);
  if (o.pie) s += `<g transform="translate(560 1720)"><ellipse rx="56" ry="26" fill="#c8893a" stroke="#6a4210" stroke-width="6"/><path d="M-50,-6 Q0,-30 50,-6" stroke="#e0a858" stroke-width="8" fill="none"/></g>`;
  s += `<rect y="1760" width="1080" height="160" fill="#141822"/><rect y="1750" width="1080" height="14" fill="#0b1020"/>`;
  if (o.rain) for (let i = 0; i < 70; i++) { const R = rng(900 + i), y = (R() * 1920 + l * 40) % 1920, x = R() * 1080; s += `<path d="M${f2(x)},${f2(y)} l-8,30" stroke="#b8c8e0" stroke-width="3" stroke-opacity="0.45"/>`; }
  return c.open + s + c.close; }
function shHook(l) { return doodle(l, seats(l, { len: q(5.5), moves: [{ s0: 1.0, s1: 1.04 }, { s0: 1.12, s1: 1.18, y0: -40, y1: -60 }], dadFace: { mouth: l > q(1.6) ? "o" : "smile", brow: 0.4, look: [4, 0] }, dadHead: 6 }), 1.0); }
// RITUAL ×3 — sábado sim, sábado não: sol · chuva com a torta · a volta para casa
function shRitual(l) { const a = q(9.4) - q(5.3), b = q(11.1) - q(5.3);
  if (l < a) return doodle(l, seats(l, { len: a, mode: "cheer" }), 1.0);
  if (l < b) return doodle(l, seats(l - a, { len: b - a, rain: 1, pie: 1, moves: [{ s0: 1.05, s1: 1.1 }] }), 1.0);
  const k = l - b, c = camBlock(k, q(13.4) - q(11.1), [{ s0: 1.0, s1: 1.05 }], 540, 1300);
  let s = NITE(k) + `<rect y="1240" width="1080" height="680" fill="#2b2f3a"/><rect y="1240" width="1080" height="10" fill="#3d4560"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 150 - 40}" y="1560" width="90" height="12" fill="#f4f4f0" fill-opacity="0.35"/>`).join("");
  for (let i = 0; i < 6; i++) s += `<rect x="${-40 + i * 200}" y="${700 + (i % 2) * 60}" width="190" height="${560 - (i % 2) * 60}" fill="${["#5a2e22", "#4e2a20", "#62342a"][i % 3]}" stroke="#1b1424" stroke-width="6"/>` + Array.from({ length: 4 }, (_, j) => `<rect x="${-10 + i * 200 + (j % 2) * 80}" y="${780 + (i % 2) * 60 + Math.floor(j / 2) * 160}" width="50" height="70" fill="#ffcf7a" fill-opacity="0.8"/>`).join("");
  s += who("back", { bob: 3 * Math.abs(Math.sin(k * 0.3)), armL: [8, 6], armR: [30, 20] }, C.dad, 470 - k * 0.6, 2000 - k * 2, 0.95 - k * 0.002, { shadow: false }) + who("back", { bob: 3 * Math.abs(Math.sin(k * 0.3 + 1)), armL: [30, 20], armR: [8, 6] }, C.kid, 620 - k * 0.6, 2000 - k * 2, 0.75 - k * 0.0016, { shadow: false });
  return doodle(l, c.open + s + c.close, 0.9); }
// "Carlisle lose a lot." — os mesmos lugares, os dois desanimados (placar manual 0–2)
function shLose(l) { return doodle(l, seats(l, { len: 40, mode: "still", dadFace: { mouth: "sad", brow: -0.4 }, kidFace: { mouth: "sad", brow: -0.5, look: [0, 3] } }) + `<g transform="translate(540 600) scale(0.55) translate(-540 -990)">${mboard(l, 0, 2)}</g>`, 1.0); }
// cartela de tempo
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#0b1020"/>` + dust(l, 1920, 40) + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="170" fill="#f4f4f0" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4f4f0" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="170" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 8 de maio de 1999 (traço épico): o estádio cheio, o placar manual 1–1, o relógio, gente indo embora
function shStadium(l) { const c = camBlock(l % 96, 96, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -10 }], 540, 1000);
  return c.open + stadium(l, { ...EVE, y0: 420, h: 620, jump: 0.3 }) + ground(1180) + c.close + SHADE(800, 0.5); }
function shBoard(l, h, a) { const c = camBlock(l, 32, [{ s0: 1.0, s1: 1.16, y0: 30, y1: -10 }], 540, 990); return c.open + `<rect width="1080" height="1920" fill="#2a2e36"/>` + mboard(l, h, a) + c.close + SHADE(700, 0.4); }
function shClock(l) { const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.07 }], 540, 1000), sec = Math.min(59, Math.floor(l * 0.9));
  return c.open + `<rect width="1080" height="1920" fill="#2a2e36"/><rect x="160" y="800" width="760" height="360" rx="20" fill="#0c0e12" stroke="#3a3f4a" stroke-width="10"/><text x="540" y="1060" text-anchor="middle" font-family="Anton" font-size="230" fill="#f2b233">90:${String(sec).padStart(2, "0")}</text>` + c.close + SHADE(700, 0.4); }
function shLeaving(l) { return seats(l, { len: q(29.0) - q(26.8), mode: "still", leaving: 1, dadFace: { mouth: "press", brow: 0.2 }, kidFace: { mouth: "o", brow: 0.6, look: [-5, 0] }, kidHead: -10 }) + SHADE(700, 0.4); }
// escanteio; o goleiro de vermelho atravessa o campo
function shCorner(l) { const c = camBlock(l, 60, [{ s0: 1.0, s1: 1.06 }], 540, 1300);
  let s = stadium(l, { ...EVE, y0: 300, h: 640, jump: 0.4 }) + ground(1000);
  s += `<path d="M880,1700 L880,1380" stroke="#f4f4f0" stroke-width="8"/><path d="M880,1380 L960,1410 L880,1440 Z" fill="#e8c21a"/>` + bola(840, 1666, 30, { ground: 1696 }) + `<path d="M1080,1720 Q900,1700 780,1760" stroke="#f4f4f0" stroke-width="6" fill="none"/>`;
  return c.open + s + c.close + SHADE(800, 0.5); }
function shKeeperRun(l) { const c = camBlock(l, q(39.4) - q(32.8), [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1350);
  let s = stadium(l, { ...EVE, y0: 300, h: 640, jump: 0.4 }) + ground(1000);
  ["car4", "car6"].forEach((m, i) => { s += who("side", PZ({ ...REST, headRot: -10 }), C[m], 760 + i * 170, 1640, 0.8); });
  s += who("side", runPose((2 * Math.PI * l) / 9, X0, { lean: 16 }), C.glass, -60 + l * 6, 1760, 0.95);
  return c.open + s + c.close + SHADE(800, 0.5); }
// o lance: cabeceio · defesa · a bola cai · o goleiro marca (traço épico)
function shGoal(l) { const t1 = q(40.6) - q(39.4), t2 = q(42.2) - q(39.4), t3 = q(43.9) - q(39.4), c = camBlock(l, q(46.0) - q(39.4), [{ s0: 1.0, s1: 1.06, x0: 10, x1: -10 }], 540, 1350);
  let s = stadium(l, { ...EVE, y0: 300, h: 640, jump: l > t3 + 12 ? 1.0 : 0.4 }) + ground(1000);
  s += `<g transform="translate(760 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="260" height="14" fill="#f4f4f0"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${4 + i * 24},-318 L${4 + i * 24 + (l > t3 + 8 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L250,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  // goleiro do Plymouth na frente do gol: defende o cabeceio
  const dive = clamp((l - t1 + 6) / 8);
  s += who("side", PZ({ ...REST, lean: -20 * dive, upN: -60 - 100 * dive, foreN: -10, upF: -50 - 100 * dive, foreF: -10, hip: [X0, 1560 - 24 - 335 - 40 * dive] }), C.plygk, 700 + 10 * dive, 1690, 0.78, { mirror: true });
  // o cabeceio (Dobie) e o goleiro de vermelho chegando
  const jump = l < t1 ? Math.sin(clamp(l / (t1 * 0.9)) * Math.PI) : 0;
  s += who("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 - 60 * jump], upN: -40 * jump, upF: -40 * jump, headRot: -14 * jump }), C.dobie, 440, 1720 - 60 * jump, 0.78);
  const gx = Math.min(20 + l * 3, 200), kick = l >= t3 && l < t3 + 8;
  s += who("side", kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * l) / 12, X0, { lean: 10 }), C.glass, gx, 1740, 0.8);
  // a bola: do cruzamento à cabeça, ao goleiro, cai, e o chute para a rede
  let bx, by;
  if (l < t1) { const u = clamp(l / t1); bx = 1100 - 640 * u; by = 1200 - 260 * Math.sin(u * Math.PI) - 140 * u; }
  else if (l < t2) { const u = clamp((l - t1) / (t2 - t1)); bx = u < 0.4 ? 460 + 520 * u : 668 - 328 * (u - 0.4) / 0.6; by = u < 0.4 ? 1060 : 1060 - 120 * Math.sin(((u - 0.4) / 0.6) * Math.PI) + 380 * (u - 0.4); }
  else if (l < t3) { const u = clamp((l - t2) / (t3 - t2)); bx = 340; by = 1288 + 412 * u * u; }
  else { const u = clamp((l - t3) / 10); bx = 340 + 560 * u; by = 1700 - 140 * Math.sin(u * Math.PI * 0.8); }
  const hit = (l >= t1 - 1 && l < t1 + 2) || (l >= t3 - 1 && l < t3 + 2); s += bola(bx, by, 48, { ground: 1740, sq: hit ? 0.84 : 1 });
  return c.open + s + c.close + flashRect(l >= t3 + 8 && l < t3 + 18 ? 0.3 * (1 - (l - t3 - 8) / 10) : 0) + SHADE(800, 0.5); }
// "Carlisle stay up." — a invasão de campo
function shInvasion(l) { const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.06 }], 540, 1200);
  let s = stadium(l, { ...EVE, y0: 300, h: 640, jump: 1.0 }) + ground(1000);
  for (let i = 0; i < 7; i++) { const R = rng(70 + i); s += who("side", runPose((2 * Math.PI * l) / (8 + i % 3) + i, X0, { lean: 14 }), i % 2 ? C.dad : C.kid, (R() * 1200 + l * (10 + 4 * R())) % 1300 - 100, 1300 + R() * 500, 0.5 + R() * 0.35, { shadow: false }); }
  s += who("front", { bob: -10 * Math.abs(Math.sin(l * 0.3)), armL: [165, 10], armR: [165, 10], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, C.glass, 540, 2100, 1.0, { shadow: false });
  return c.open + s + c.close + SHADE(800, 0.5); }
// ESPELHO B: os mesmos lugares — de pé, abraçados
function shMirB(l) { return doodle(l, seats(l, { len: 120, mode: "cheer", up: 0.6, hug: 1, moves: [{ s0: 1.0, s1: 1.06 }], dadFace: { mouth: "grin", eyes: "happy", tears: 0.4 }, kidFace: { mouth: "grin", eyes: "happy" }, dadHead: 8, kidHead: -8 }), 1.0); }

const S = { hook: 0, rit: q(5.3), lose: q(13.4), card: q(15.0), stad: q(15.0) + 30, board: q(23.6), clock: q(24.9), leave: q(26.8), corner: q(29.0), run: q(32.8), goal: q(39.4), inv: q(46.0), mirB: q(48.0) };
function frameSrc(f) {
  resetSat(); ddN = 0; DOODLE = 0; BALLN = 0; let sc = "", tx = "", cap = true;
  if (f < S.rit) { sc = shHook(f) + SHADE(900, 0.6); const h = f < q(1.4) ? ["YOU'RE|TWELVE.", 1] : ["YOUR DAD SAYS:|“WE NEVER|LEAVE EARLY.”", 3]; tx = textStatic(h[0], h[1], { size: 110, y: 430 }); cap = false; }
  else if (f < S.lose) sc = shRitual(f - S.rit);
  else if (f < S.card) sc = shLose(f - S.lose);
  else if (f < S.stad) sc = card(f - S.card, "MAY 8", "1999");
  else if (f < S.board) { const l = f - S.stad, t2 = q(18.6) - S.stad; sc = l < t2 ? shStadium(l) : doodle(l, seats(l - t2, { len: S.board - S.stad - t2, mode: "still", moves: [{ s0: 1.0, s1: 1.12, y0: 0, y1: -60 }], dadFace: { mouth: "press", brow: -0.2, look: [0, -3] }, kidFace: { mouth: "press", brow: -0.4, look: [-4, -2] }, kidHead: -6 }), 0.5); }
  else if (f < S.clock) sc = shBoard(f - S.board, 1, 1);
  else if (f < S.leave) sc = shClock(f - S.clock);
  else if (f < S.corner) sc = doodle(f - S.leave, shLeaving(f - S.leave), 0.5);
  else if (f < S.run) sc = shCorner(f - S.corner);
  else if (f < S.goal) sc = shKeeperRun(f - S.run);
  else if (f < S.inv) sc = shGoal(f - S.goal);
  else if (f < S.mirB) sc = shInvasion(f - S.inv);
  else sc = shMirB(f - S.mirB);
  const isCard = f >= S.card && f < S.stad, END = q(51.0);
  if (f < END && cap && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= END) { const l = f - END, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.55 * u)}"/>`; tx += text("SEND THIS TO|THE PERSON WHO|TOOK YOU TO YOUR|FIRST GAME.", 9, l, { size: 100, y: 600, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}

// ====== brief 05/12: remontagem = capa (CF quadros) + trechos do tempo antigo (KEEP, em segundos de segs.json) + pergunta (QF quadros) ======
// v4: abre no relógio do estádio no 90' (capa) → o ritual pai e filho → o último jogo → o goleiro marca → "We never leave early." → pergunta
const KEEP = [[5.4, 9.2], [15.8, 31.8], [32.85, 50.2]], CF = 84, QF = 102, VIRADA = 29.1; // 06/12: capa e pergunta no tamanho das falas gravadas
function clockScene(l, o = {}) {
  const c = camBlock(l, o.len ?? CF, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.12, y0: 0, y1: -30 }], 540, 1150);
  const sec = o.tick ? Math.min(59, Math.floor(l / 24)) : 0, blink = o.tick && Math.floor(l / 12) % 2 ? 0.35 : 1;
  let s = `<radialGradient id="clkBg" cx="0.5" cy="0.6" r="0.75"><stop offset="0" stop-color="#16306a"/><stop offset="1" stop-color="#03060f"/></radialGradient><rect width="1080" height="1920" fill="url(#clkBg)"/>`;
  s += Array.from({ length: 16 }, (_, i) => { const R = rng(900 + i), x = (i % 8) * 140 + 40 + R() * 40, y = 1560 + Math.floor(i / 8) * 150 + R() * 40, d = (o.tick ? l : 0) * (0.6 + R() * 0.6) * (i % 2 ? 1 : -1); return `<g transform="translate(${f2(x + d)} ${f2(y)})" fill="#04060b"><circle cx="0" cy="-60" r="34"/><path d="M-80,40 Q-78,-20 0,-22 Q78,-20 80,40 L80,260 L-80,260 Z"/></g>`; }).join("");
  s += `<rect x="180" y="760" width="16" height="1200" fill="#1a1d24"/><rect x="884" y="760" width="16" height="1200" fill="#1a1d24"/>`;
  s += `<rect x="110" y="760" width="860" height="620" rx="30" fill="#0a0b0e" stroke="#4a505c" stroke-width="14"/><rect x="150" y="800" width="780" height="540" rx="16" fill="#111318"/>`;
  s += `<text x="540" y="1180" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="400" fill="#f2b233" letter-spacing="6">90<tspan fill-opacity="${blink}">:</tspan>${String(sec).padStart(2, "0")}</text>`;
  s += `<text x="540" y="1300" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="96" fill="#f2b233" fill-opacity="0.85">1 – 1</text>`;
  s += `<radialGradient id="clkGl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#f2b233" stop-opacity="${f2(0.16 + 0.04 * Math.sin(l * 0.2))}"/><stop offset="1" stop-color="#f2b233" stop-opacity="0"/></radialGradient><ellipse cx="540" cy="1070" rx="620" ry="460" fill="url(#clkGl)"/>`;
  return c.open + s + c.close;
}
const coverScene = (f) => [clockScene(f) + SHADE(760, 0.7), textStatic("DON'T LEAVE|EARLY.", 2, { size: 170, y: 440, maxW: 900 })];
const questionScene = (l) => [clockScene(l + CF, { len: QF + CF, s0: 1.07, s1: 1.11, tick: 1 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.25 * BZ.out(clamp(l / 10)))}"/>` + SHADE(900, 0.75),
  text("GREATEST LAST-MINUTE|GOAL EVER… OR|AGÜERO 2012?", 4, l, { size: 108, y: 400, maxW: 900, style: "blur", stagger: 1 })];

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

// ---------- v5 (06/12): bola com gomos e gramado em camadas (critérios 19 e 20; desenho de v3_messi.mjs) ----------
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
