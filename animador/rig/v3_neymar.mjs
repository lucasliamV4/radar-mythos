// Football Mythos · brief 05/12 ("alguém perdeu o momento") — Neymar fora do 7 a 1 (Copa 2014)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, board, tv, darken } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { BRA14NEY } from "./kits5.mjs";
import { bola } from "./bola.mjs";   // v3 (06/12): sem bonecos de torcida, arquibancada só de pontinhos (critério 4)

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).neymar, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).neymar;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
export const N = q(42.9) + 48;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(39.06), loopAt: N, virada: q(12.3), silence: [q(12.6), q(13.1)], gaps: [] };
export const FREEZE = [];
export const HOLDS = [[q(42.9), N]];
const B = castL1Plain("p10_neymar"), AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const C = Object.fromEntries(Object.entries(B).map(([k, M]) => [k, adult(M)]));
C.ney = adult(player(BRA14NEY, { skin: "media", hair: "preto", style: "espetado", name: "NEYMAR JR", number: "10" }));
const NONE = { base: "none", sh: "none", line: "none", rim: "none", rimo: 0, shc: "none", sho: 0 };
C.ghost = { ...C.ney, skin: NONE, hair: NONE };
const YEL = { cols: ["#f7d117", "#f7d117", "#009b3a", "#f4f4f0", "#1f3f8a", "#f7d117"], sky: ["#05070d", "#141c30"], night: true, standCol: "#14161c" };
const FANY = { shirts: ["#f7d117", "#f7d117", "#009b3a", "#f4f4f0", "#1f3f8a"], scarves: ["#009b3a", "#f7d117"], hats: 0.1 };
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: o.armL ?? [8, 6], armR: o.armR ?? [8, 6], handL: o.handL, handR: o.handR, headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
const H0 = 1560 - 24 - 335;

// ---------- legenda queimada (todas as falas) ----------
// índice da 1ª palavra em limão por fala (critério 12)
const HL = [4, 12, 3, 8, 7, 10, 3, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/\s+/g, " ").replace(/…(?=\S)/g, "… ");
      return text(t.toUpperCase(), HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;

// ---------- a camisa erguida (capa, quadro 0 e o loop do fim) ----------
// costas de um manequim sem cabeça: só a camisa (nome e número) e duas mãos segurando os ombros
function heldShirt(l, o = {}) {
  const sw = 2.2 * Math.sin(l * 0.11) + 0.8 * Math.sin(l * 0.29) + (o.sway ?? 0);
  const body = who("back", { bob: 0, armL: [62, 0], armR: [62, 0], headRot: 0 }, C.ghost, 540, 2592, 2.7, { shadow: false });
  const clip = `<clipPath id="shirtClip"><rect x="0" y="0" width="1080" height="1490"/></clipPath>`;
  const hand = (x, flip) => `<g transform="translate(${x} 735) scale(${flip} 1)"><path d="M-70,-20 Q-150,-120 -260,-150 L-290,-60 Q-170,-40 -90,40 Z" fill="${o.skin ?? "#9a6a48"}" stroke="#2a1a10" stroke-width="6"/>` +
    `<path d="M-90,-30 q20,-40 60,-36 q26,2 30,26 l-8,70 q-30,16 -66,8 Z" fill="${o.skin ?? "#9a6a48"}" stroke="#2a1a10" stroke-width="6"/>` +
    [0, 1, 2, 3].map((i) => `<path d="M${-52 + i * 18},-34 q4,-34 16,-40 q12,4 10,38" fill="${o.skin ?? "#9a6a48"}" stroke="#2a1a10" stroke-width="5"/>`).join("") + `</g>`;
  return `<g transform="rotate(${f2(sw)} 540 700)">${clip}<g clip-path="url(#shirtClip)">${body}</g>${hand(262, 1)}${hand(818, -1)}</g>`;
}
function shShirt(l, len, o = {}) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.14, y0: 0, y1: -20 }], 540, 1000);
  let s = o.stadium ? stadium(l, { ...YEL, y0: 260, h: 1300, jump: 0.15 }) + darken(0.55) : `<radialGradient id="shBg"><stop offset="0" stop-color="#1c2230"/><stop offset="1" stop-color="#05070b"/></radialGradient><rect width="1080" height="1920" fill="url(#shBg)"/>`;
  s += `<g transform="translate(${f2(8 * Math.sin(l * 0.13))} ${f2(14 * Math.sin(l * 0.17))})">${heldShirt(l, o)}</g>` + `<g opacity="${f2(0.18 + 0.1 * Math.sin(l * 0.21))}"><path d="M540,-100 L240,1920 L840,1920 Z" fill="#fff6d0" fill-opacity="0.25"/></g>`;
  return c.open + s + c.close;
}
// ---------- Copa em casa ----------
function shHome(l) {
  const len = q(9.06) - q(3.26), cut1 = 48, cut2 = 96;
  if (l < cut1) { const c = camBlock(l, cut1, [{ s0: 1.0, s1: 1.08, y0: 0, y1: -30 }], 540, 1200);
    return c.open + stadium(l, { ...YEL, y0: 300, h: 900, jump: 0.5 }) + who("back", { bob: 0, armL: [20, 8], armR: [20, 8] }, C.ney, 540, 1980, 1.05, { shadow: false }) + c.close + SHADE(800, 0.55); }
  if (l < cut2) { const k = l - cut1, c = camBlock(k, cut2 - cut1, [{ s0: 1.04, s1: 1.12 }], 540, 900), up = BZ.out(clamp(k / 14));
    return c.open + stadium(l, { ...YEL, y0: 200, h: 1200, jump: 0.6 }) + darken(0.25) + face(C.ney, { mouth: "smile", brow: 0.4, look: [0, -4] }, 540, 760, 1.9, { armL: [30 + 120 * up, 20], armR: [30 + 120 * up, 20] }) + c.close + SHADE(700, 0.55); }
  const k = l - cut2, c = camBlock(k, len - cut2, [{ s0: 1.0, s1: 1.1, x0: 30, x1: -30 }], 540, 1000);
  let s = stadium(l, { ...YEL, y0: 200, h: 1500, jump: 0.7, dot: 14, gap: 34 });
  return c.open + s + c.close + SHADE(700, 0.55);
}
// ---------- quartas, 88': a joelhada pelas costas ----------
function shKnee(l) {
  const len = q(13.93) - q(9.74), hit = q(12.3) - q(9.74), c = camBlock(l, len, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -30 }, { s0: 1.22, s1: 1.3, x0: -60, x1: -80, y0: -40, y1: -60 }], 540, 1400, 4);
  let s = stadium(l, { ...YEL, y0: 300, h: 700, jump: l < hit ? 0.5 : 0.05 }) + darken(0.1);
  const run = clamp(l / hit), nx = 380 + 220 * BZ.io(run), fall = clamp((l - hit) / 14);
  const neyPose = l < hit ? runPose((2 * Math.PI * l) / 11, X0, { lean: 10 }) : PZ({ ...REST, hip: [X0, H0 + 60 * fall], lean: 10 + 60 * BZ.out(fall), upN: -40 - 60 * fall, foreN: -30, upF: 30 + 50 * fall, foreF: -20, headRot: -20 * fall });
  const jump = clamp((l - hit + 10) / 10), cx = nx - 300 + 230 * BZ.io(jump);
  s += `<g filter="url(#silDark)">` + who("side", l < hit - 10 ? runPose((2 * Math.PI * l) / 10, X0, { lean: 14 }) : PZ({ ...REST, hip: [X0, H0 - 120 * Math.sin(Math.PI * clamp(jump))], lean: 20, footN: [X0 + 190, 1350], footF: [X0 - 40, 1500], upN: -60, foreN: -30, upF: 40, foreF: -40 }), C.col, cx, 1720, 0.92) + `</g>`;
  s += `<g transform="translate(${f2(-230 * BZ.in(clamp((l - hit - 4) / 12)))} 0) rotate(${f2(52 * BZ.in(clamp((l - hit - 4) / 12)))} ${f2(nx)} 1720)">` + who("side", neyPose, C.ney, nx, 1720, 0.92) + `</g>`;
  if (l < hit) s += bola(nx + 150, 1720 - 52, 52, { ground: 1720, ang: -10 });   // r ≈ 57 × 0.92 (critério 19)
  const fl = l >= hit && l < hit + 10 ? 0.45 * (1 - (l - hit) / 10) : 0;
  return c.open + s + c.close + flashRect(fl, "#ffffff") + SHADE(800, 0.55);
}
// ---------- maca, a vértebra, o capitão suspenso ----------
function shStretcher(l) {
  const c = camBlock(l, 60, [{ s0: 1.02, s1: 1.1 }], 540, 1100);
  let s = stadium(l, { ...YEL, y0: 200, h: 700, jump: 0, sky: ["#04060a", "#0c1220"] }) + darken(0.35);
  s += `<rect x="90" y="1180" width="900" height="70" rx="20" fill="#e8e2d0" stroke="#4a4436" stroke-width="6"/><rect x="60" y="1200" width="960" height="24" rx="10" fill="#8a8578"/>`;
  s += `<g transform="rotate(-90 540 1160) translate(0 -40)">` + who("front", { bob: 0, armL: [150, 140], armR: [20, 10], face: { mouth: "sad", brow: -0.7, eyes: "closed" } }, C.ney, 540, 1900, 0.95, { shadow: false }) + `</g>`;
  return c.open + s + c.close + SHADE(800, 0.6);
}
function shSpine(l) {
  const u = BZ.out(clamp(l / 14)), cr = clamp((l - 16) / 10);
  let s = `<rect width="1080" height="1920" fill="#060a12"/><rect width="1080" height="1920" fill="#0e2a44" fill-opacity="0.35"/>`;
  for (let i = 0; i < 7; i++) { const y = 700 + i * 150, w = 210 - Math.abs(i - 3) * 8, red = i === 4;
    s += `<g opacity="${f2(clamp(u * 7 - i * 0.6))}"><rect x="${f2(540 - w / 2)}" y="${y}" width="${w}" height="110" rx="26" fill="${red ? "#f2d8d0" : "#cfe2f2"}" fill-opacity="0.85"/><path d="M${f2(540 - w / 2)},${y + 55} l-80,-30 M${f2(540 + w / 2)},${y + 55} l80,-30" stroke="#cfe2f2" stroke-width="22" stroke-linecap="round" opacity="0.7"/></g>`;
    if (red) s += `<path d="M${f2(540 - w / 2 + 20)},${y + 20} l60,40 l-30,20 l80,30" stroke="#ff3b3b" stroke-width="${f2(10 * cr)}" fill="none" stroke-linecap="round"/><circle cx="540" cy="${y + 55}" r="${f2(150 + 30 * Math.sin(l * 0.3))}" fill="none" stroke="#ff3b3b" stroke-opacity="${f2(0.5 * cr)}" stroke-width="6"/>`; }
  return `<g transform="translate(540 1150) scale(${f2(1 + 0.004 * l)}) translate(-540 -1150)">${s}</g>`;
}
function shCaptain(l) {
  const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.08 }], 540, 1200), card = BZ.out(clamp((l - 6) / 10));
  let s = stadium(l, { ...YEL, y0: 260, h: 900, jump: 0.1 }) + darken(0.3);
  s += who("front", { bob: 0, armL: [10, 6], armR: [60 + 100 * card, 10], handR: "fist" }, C.col, 790, 2150, 0.95, { filter: "silDark", shadow: false });
  s += `<rect x="900" y="${f2(1300 - 190 * card)}" width="74" height="104" rx="8" fill="#f7d117" stroke="#3a2e00" stroke-width="4" opacity="${f2(clamp(card * 2 - 0.4))}" transform="rotate(10 937 ${f2(1350 - 190 * card)})"/>`;
  s += who("back", { bob: 0, armL: [14, 8], armR: [14, 8], headRot: -6 }, C.tsilva, 400, 2380, 1.2, { shadow: false });
  return c.open + s + c.close + SHADE(800, 0.55);
}
// ---------- semifinal: o hino (o mesmo enquadramento da camisa do quadro 0, agora com o estádio) ----------
function shLineup(l) {
  const c = camBlock(l, 64, [{ s0: 1.0, s1: 1.08, x0: 40, x1: -40 }], 540, 1300);
  let s = stadium(l, { ...YEL, y0: 260, h: 1000, jump: 0.2 });
  const row = ["bra", "dluiz", "bra", "jcesar", "bra", "bra"];
  row.forEach((k, i) => { s += who("front", { bob: 0, armL: [12, 6], armR: [12, 6], face: { mouth: "press", brow: -0.3 } }, C[k], 140 + i * 160, 1880, 0.62, { shadow: false }); });
  return c.open + s + c.close + SHADE(800, 0.55);
}
// ---------- Alemanha: placar a cada gol ----------
function shGoals(l) {
  const t = [0, q(28.6) - q(27.0), q(29.6) - q(27.0), q(31.6) - q(27.0)], sc = l >= t[3] ? 5 : l >= t[2] ? 3 : l >= t[1] ? 2 : 1;
  const last = t.filter((x) => l >= x).pop(), k = l - last, pop = 1 + 0.12 * Math.exp(-k / 4) * Math.sin(Math.min(k, 12) * 0.5 + 1.2) + 0.002 * l;
  const crying = l >= t[2] && l < t[3];
  if (crying) { const c = camBlock(k, t[3] - t[2], [{ s0: 1.0, s1: 1.08 }], 540, 1000);
    return c.open + stadium(l, { ...YEL, y0: 200, h: 1400, jump: 0 }) + darken(0.35) + face(C.bra, { mouth: "sad", brow: -0.8, eyes: "cry" }, 540, 900, 2.2, { armL: [150, 150], armR: [150, 150] }) + c.close + SHADE(700, 0.55); }
  let s = stadium(l, { ...YEL, y0: 200, h: 1500, jump: 0, sky: ["#04060a", "#0e1424"] }) + darken(0.55);
  s += `<g transform="translate(540 1000) scale(${f2(pop * 1.5)}) translate(-540 -1000)">` + board(220, 920, "BRA", `0–${sc}`, "GER", { w: 640, h: 150, fs: 80 }) + `</g>`;
  s += flashRect(k < 8 ? 0.25 * (1 - k / 8) : 0, "#c8102e");
  return s + SHADE(700, 0.5);
}
// ---------- em casa, a TV ----------
function shTV(l) {
  const c = camBlock(l, q(38.38) - q(33.94), [{ s0: 1.0, s1: 1.1, x0: 0, x1: -20 }], 540, 1100), fl = 0.5 + 0.15 * Math.sin(l * 0.7) + 0.1 * Math.sin(l * 1.9);
  // sala em 3 camadas (critério 20): parede com janela para a noite da cidade + quadro e luminária → rack com a TV → sofá e tapete
  let s = `<rect width="1080" height="1920" fill="#0b1020"/><rect y="1180" width="1080" height="740" fill="#141a2c"/><rect y="1176" width="1080" height="8" fill="#1f2740"/>`;
  s += `<g transform="translate(${f2(-l * 0.15)} 0)"><rect x="60" y="300" width="300" height="420" fill="#101833" stroke="#1f2740" stroke-width="14"/>` +
    Array.from({ length: 14 }, (_, i) => { const R = rng(300 + i); const x = 80 + R() * 260, y = 520 + R() * 180; return `<rect x="${f2(x)}" y="${f2(y)}" width="10" height="12" fill="#ffcf7a" fill-opacity="${f2(0.5 + 0.4 * Math.abs(Math.sin(l * 0.03 + i)))}"/>`; }).join("") +
    `<path d="M60,640 L120,560 L190,610 L260,520 L360,600 L360,720 L60,720 Z" fill="#0b1226"/><rect x="200" y="300" width="10" height="420" fill="#1f2740"/><rect x="60" y="500" width="300" height="8" fill="#1f2740"/>` +
    `<rect x="560" y="330" width="150" height="190" fill="#1a2238" stroke="#3a3020" stroke-width="10"/><rect x="580" y="350" width="110" height="150" fill="#f7d117" fill-opacity="0.35"/><path d="M600,470 L645,400 L670,440 L690,420 L690,500 L600,500 Z" fill="#009b3a" fill-opacity="0.5"/></g>`;
  s += `<g transform="translate(${f2(-l * 0.4)} 0)"><rect x="560" y="1040" width="520" height="40" fill="#2b2230"/><rect x="580" y="1080" width="480" height="100" fill="#211a26"/><rect x="960" y="520" width="8" height="520" fill="#1f2740"/><path d="M920,520 L1008,520 L990,470 L938,470 Z" fill="#e8c27a"/><circle cx="964" cy="540" r="130" fill="#ffcf7a" fill-opacity="0.06"/></g>`;
  s += `<ellipse cx="420" cy="1780" rx="420" ry="70" fill="#2a2240" fill-opacity="0.8"/>`;
  const scr = `<rect width="1080" height="1920" fill="#0e3a8a"/><text x="540" y="1100" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="420" fill="#f4f4f0">1–7</text>`;
  s += tv(600, 760, 400, 260, `<g transform="translate(600 760) scale(0.37 0.135)">${scr}</g>`, 0.5);
  s += `<radialGradient id="tvL" cx="0.62" cy="0.3" r="0.8"><stop offset="0" stop-color="#3a7ae0" stop-opacity="${f2(0.45 * fl)}"/><stop offset="1" stop-color="#3a7ae0" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#tvL)"/>`;
  s += `<rect x="40" y="1380" width="760" height="260" rx="40" fill="#2a2e3a"/><rect x="40" y="1240" width="760" height="180" rx="40" fill="#343a48"/>`;
  s += face(C.neyhome, { mouth: "press", brow: -0.5, look: [8, -2] }, 360, 1040, 2.3, { armL: [10, 6], armR: [10, 6] });
  s += `<rect width="1080" height="1920" fill="#2a5ad0" fill-opacity="${f2(0.1 * fl)}"/>`;
  return c.open + s + c.close + SHADE(700, 0.5);
}

const S = { shirt: 0, home: q(3.1), knee: q(9.6), stretch: q(14.45), spine: q(16.9), capt: q(19.4), lineup: q(20.85), anthem: q(23.6), goals: q(26.85), tv: q(33.8), end: q(38.95) };
export function frame(f) {
  resetSat(); let sc = "", tx = "", cap = true;
  if (f < S.home) { sc = shShirt(f, S.home, {}) + SHADE(760, 0.7); tx = textStatic("WHERE WAS|NEYMAR?", 2, { size: 150, y: 330, maxW: 900 }); cap = false; }
  else if (f < S.knee) sc = shHome(f - S.home);
  else if (f < S.stretch) { const l = f - S.knee; sc = shKnee(l); if (l < 40) tx = text("QUARTER-FINAL ·|88'", 2, l - 2, { size: 110, y: 1250, style: "wipe" }); }
  else if (f < S.spine) sc = shStretcher(f - S.stretch);
  else if (f < S.capt) { const l = f - S.spine; sc = shSpine(l); tx = text("FRACTURED|VERTEBRA", 1, l - 6, { size: 120, y: 1700, style: "blur" }); cap = false; }
  else if (f < S.lineup) sc = shCaptain(f - S.capt);
  else if (f < S.anthem) { const l = f - S.lineup; sc = shLineup(l); if (l < 44) tx = text("SEMI-FINAL ·|GERMANY", 2, l - 2, { size: 110, y: 1250, style: "wipe" }); }
  else if (f < S.goals) sc = shShirt(f - S.anthem, S.goals - S.anthem, { stadium: true }) + SHADE(700, 0.5);
  else if (f < S.tv) sc = shGoals(f - S.goals);
  else if (f < S.end) sc = shTV(f - S.tv);
  else { const l = f - S.end; sc = shShirt(l, N - S.end, { stadium: true }) + darken(0.25) + SHADE(1000, 0.75); cap = false;
    tx = text("WOULD NEYMAR HAVE|STOPPED IT… OR WAS|IT COMING ANYWAY?", 6, l, { size: 100, y: 330, maxW: 900, style: "blur", stagger: 1 }); }
  if (cap) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
export let DOODLE = 0;
