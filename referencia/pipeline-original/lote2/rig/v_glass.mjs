// Football Mythos — Jimmy Glass · "A goalkeeper on loan. The last seconds. A whole club's survival." (Parte 2, roteiro 5)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium,
  BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
import { fan, fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";
const C = castL1Plain("p5_glass"), CN = castL1("p5_glass");
export const TL = timeline("glass", { reveal: 7, pre: { 6: 6, 8: 12 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[5];
export const FREEZE = [S[6] + 76, S[6] + 94];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(109, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const EVE = { cols: ["#1d4fa3", "#f4f4f0", "#1d4fa3", "#2a5fb8", "#8a8f9a", "#2a2a2a"], sky: ["#e9a96b", "#fbe8cc"], standCol: "#5a5650" };
const FANC = { shirts: ["#1d4fa3", "#f4f4f0", "#1d4fa3", "#2a5fb8"], scarves: ["#1d4fa3", "#f4f4f0"], hats: 0.2 };
const FANS2 = { shirts: ["#f4f4f0", "#c8202a", "#e3e3e3"], scarves: ["#c8202a", "#f4f4f0"], hats: 0.2 }; // a outra torcida (cores genéricas)
const ground = (y = 1180) => `<rect y="${y}" width="1080" height="${1920 - y}" fill="#3f8f3a"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${y + i * 130}" width="1080" height="65" fill="#47993f" fill-opacity="0.6"/>`).join("");

// 0 · gancho: o goleiro de vermelho atravessa o campo correndo para o ataque, passando pelos companheiros de azul
function shot0(l, t, cam = null) {
  const b = Math.min(2, Math.floor(l / 38)), k = l - 38 * b;
  const gx = 120 + l * 6.2;
  const inner = stadium(l, { ...EVE, y0: 380, h: 560, jump: 0.2 }) + ground(1120) +
    [[300, 1500, 0.55], [620, 1430, 0.5], [860, 1560, 0.58]].map(([x, y, sc], i) => who("back", { bob: 2 * Math.sin(l * 0.2 + i), armL: [8, 6], armR: [8, 6], headRot: -6 }, [C.car4, C.car6, C.dobie][i], x, y, sc)).join("") +
    who("side", runPose((2 * Math.PI * l) / 11, X0, { lean: 16 }), C.glass, gx, 1640, 0.62);
  if (cam != null) return `<g transform="translate(540 1300) scale(${f4(cam)}) translate(-540 -1300)">` + inner + `</g>` + SHADE(800, 0.6);
  const c = b === 0 ? camBlock(k, 38, [{ s0: 1.0, s1: 1.05 }], 540, 1300) : b === 1 ? camBlock(k, 38, [{ s0: 1.45, s1: 1.52, x0: 0, x1: 0 }], clamp(gx, 300, 780), 1450) : camBlock(k, 38, [{ s0: 1.9, s1: 2.0 }], clamp(gx, 300, 860), 1420);
  return c.open + inner + c.close + SHADE(800, 0.6);
}
// placar manual pequeno
function board(l, h = 1, a = 1) { return `<rect x="190" y="780" width="700" height="420" rx="10" fill="#14181f" stroke="#3a3f4a" stroke-width="10"/><rect x="250" y="830" width="260" height="70" fill="#e8e0c0"/><rect x="570" y="830" width="260" height="70" fill="#e8e0c0"/><text x="380" y="882" text-anchor="middle" font-family="Anton" font-size="56" fill="#14181f">HOME</text><text x="700" y="882" text-anchor="middle" font-family="Anton" font-size="56" fill="#14181f">AWAY</text><rect x="290" y="930" width="180" height="230" fill="#f4f4f0"/><rect x="610" y="930" width="180" height="230" fill="#f4f4f0"/><text x="380" y="1125" text-anchor="middle" font-family="Anton" font-size="200" fill="#14181f">${h}</text><text x="700" y="1125" text-anchor="middle" font-family="Anton" font-size="200" fill="#14181f">${a}</text>`; }
// 1 · 8 de maio de 1999: estádio pequeno, torcida apertada, placar manual (3 blocos)
function shot1(l, t) {
  const b = Math.min(2, Math.floor(l / 46)), k = l - 46 * b;
  if (b === 0) { const c = camBlock(k, 46, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -10 }], 540, 1000); return c.open + stadium(l, { ...EVE, y0: 420, h: 620, jump: 0.3 }) + fans(l, "still", { ...FANC, rows: ROWS_FAR, seed: 110 }) + ground(1180) + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(k, 46, [{ s0: 1.0, s1: 1.16, x0: -40, x1: 30, y0: 20, y1: -20 }], 540, 990); const flip = BZ.out(clamp((k - 14) / 8));
    return c.open + `<rect width="1080" height="1920" fill="#2a2e36"/>` + board(l, k < 14 ? 0 : 1, 1) + `<rect x="290" y="930" width="180" height="${f2(230 * (1 - flip) * (k >= 14 ? 1 : 0))}" fill="#d8d0b0"/>` + Array.from({ length: 7 }, (_, i) => { const y = ((i * 300 + k * (14 + i * 3)) % 2100) - 100; return `<path d="M${120 + i * 140},${f2(y)} l-14,60" stroke="#c9d6e8" stroke-width="3" stroke-opacity="0.35"/>`; }).join("") + c.close + SHADE(700, 0.5); }
  const c = camBlock(k, 46, [{ s0: 1.2, s1: 1.27, y0: 0, y1: -20 }], 540, 1300);
  return c.open + stadium(l, { ...EVE, y0: 200, h: 700, jump: 0.1 }) + fans(l, "still", { ...FANC, rows: ROWS_NEAR, seed: 120 }) + c.close + SHADE(800, 0.6);
}
// 2 · a lista do vestiário: um nome riscado, outro escrito à caneta embaixo
function shot2(l, t) {
  const b = l < 48 ? 0 : 1, k = b ? l - 48 : l;
  const c = b === 0 ? camBlock(k, 48, [{ s0: 1.0, s1: 1.06, y0: 40, y1: 0 }], 540, 900) : camBlock(k, 48, [{ s0: 1.7, s1: 1.8, y0: 0, y1: -20 }], 540, 1380);
  let s = `<rect width="1080" height="1920" fill="#5a6272"/>`;
  for (let i = 0; i < 7; i++) s += `<rect x="${20 + i * 150}" y="300" width="130" height="1400" fill="#4a5262" stroke="#3a404c" stroke-width="5"/>`;
  s += `<g transform="rotate(1.5 540 1100)"><rect x="220" y="520" width="640" height="1020" fill="#f6f2e8" stroke="#d8d0bc" stroke-width="6"/><rect x="300" y="600" width="480" height="38" fill="#1a1a1a"/>`;
  const R = rng(51);
  for (let i = 0; i < 18; i++) { const y = 690 + i * 40, w = 180 + R() * 220; s += `<rect x="300" y="${y}" width="30" height="16" fill="#555"/><rect x="350" y="${y}" width="${f2(w)}" height="16" fill="#555"/>`; }
  const st = BZ.out(clamp((l - 8) / 12)), wr = BZ.io(clamp((l - 40) / 30));
  s += `<rect x="300" y="1410" width="30" height="16" fill="#555"/><rect x="350" y="1410" width="300" height="16" fill="#555"/><path d="M290,1418 L${f2(290 + 380 * st)},1418" stroke="#c8202a" stroke-width="12" stroke-linecap="round"/>`;
  s += `<path d="M350,1478 q40,-30 80,0 t80,0 t80,0 t80,0" stroke="#1d3f94" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${f2(420 * wr)} 600"/></g>`;
  return c.open + s + c.close + SHADE(700, 0.4);
}
// 3 · o relógio passa dos 90; torcedores com as mãos na cabeça
function shot3(l, t) {
  if (l < 38) { const c = camBlock(l, 38, [{ s0: 1.0, s1: 1.07 }], 540, 1000); const sec = Math.floor(l * 1.1);
    return c.open + `<rect width="1080" height="1920" fill="#2a2e36"/><rect x="160" y="800" width="760" height="360" rx="20" fill="#0c0e12" stroke="#3a3f4a" stroke-width="10"/><text x="540" y="1060" text-anchor="middle" font-family="Anton" font-size="230" fill="#ff5a3a">90:${String(sec).padStart(2, "0")}</text>` + c.close + SHADE(700, 0.5); }
  const c = camBlock(l - 38, 39, [{ s0: 1.2, s1: 1.28, y0: 20, y1: 0 }], 540, 1300);
  return c.open + stadium(l, { ...EVE, y0: 200, h: 700, jump: 0 }) + fans(l, "cry", { ...FANC, rows: ROWS_NEAR, seed: 140 }) + c.close + SHADE(800, 0.6);
}
// tela dividida em cima/embaixo (ou esquerda/direita)
const half = (id, x, y, w, h, body) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
function invasion(l, seed, cols, mode = "cheer", run = true) {
  let s = stadium(l, { ...EVE, cols, y0: 200, h: 560, jump: mode === "cheer" ? 0.8 : 0 }) + fans(l, mode, { ...FANS2, rows: ROWS_FAR, seed }) + ground(1120);
  if (run) for (let i = 0; i < 6; i++) { const x = ((i * 190 + l * (5 + i)) % 1300) - 120, y = 1300 + (i % 3) * 120; s += who("side", runPose((2 * Math.PI * (l + i * 3)) / 10, X0, { lean: 12, armUp: true }), C.ply2, x, y, 0.4 + 0.05 * (i % 3), { filter: "silDark" }); }
  return s;
}
// 4 · enquanto isso: na outra cidade, a torcida rival já invade o campo
function shot4(l, t) {
  const b = l < 41 ? 0 : 1, k = b ? l - 41 : l;
  const top = `<g transform="translate(0 -420)">` + stadium(l, { ...EVE, y0: 600, h: 600, jump: 0 }) + fans(l, "still", { ...FANC, rows: ROWS_FAR, seed: 160 }) + `</g>`;
  const bot = `<g transform="translate(0 540)">` + invasion(l, 170, ["#f4f4f0", "#c8202a", "#e3e3e3", "#2a2a2a", "#c8202a", "#9a9a9a"]) + `</g>`;
  const c = camBlock(k, 41, [b ? { s0: 1.06, s1: 1.12, x0: -20, x1: 0 } : { s0: 1.0, s1: 1.05 }], 540, 960);
  return c.open + half("h1", 0, 0, 1080, 955, sat(0.6, top)) + half("h2", 0, 965, 1080, 955, bot) + c.close + `<rect y="955" width="1080" height="10" fill="#0c0e12"/>` + SHADE(800, 0.4);
}
// 5 · escanteio: o técnico acena, o goleiro corre para a área, a bola na bandeirinha (3 blocos)
function shot5(l, t) {
  const b = Math.min(2, Math.floor(l / 36)), k = l - 36 * b;
  if (b === 0) { const c = camBlock(k, 36, [{ s0: 1.1, s1: 1.17 }], 540, 1400); const w = Math.sin(k * 0.6);
    return c.open + stadium(l, { ...EVE, y0: 200, h: 700, jump: 0.2 }) + ground(1100) + `<rect x="0" y="1180" width="1080" height="10" fill="#f4f4f0"/><path d="M60,1420 L60,1180 Q540,1080 1020,1180 L1020,1420 Z" fill="#1c2230" fill-opacity="0.9"/><rect x="60" y="1340" width="960" height="40" fill="#2f3a52"/>` + who("front", { armR: [150 + 25 * w, 20], armL: [14, 10], handR: "open", handL: "relax", headRot: 0, face: { mouth: "open", brow: 0.8 } }, C.boss, 540, 2050, 1.25) + c.close + SHADE(800, 0.6); }
  if (b === 1) { const c = camBlock(k, 36, [{ s0: 1.3, s1: 1.36, x0: -20, x1: 20 }], 540, 1450);
    return c.open + stadium(l, { ...EVE, y0: 300, h: 600, jump: 0.3 }) + ground(1100) + who("side", runPose((2 * Math.PI * l) / 10, X0, { lean: 18 }), C.glass, 160 + k * 18, 1700, 0.85) + c.close + SHADE(800, 0.6); }
  const c = camBlock(k, 35, [{ s0: 1.4, s1: 1.48 }], 760, 1450);
  return c.open + stadium(l, { ...EVE, y0: 300, h: 600, jump: 0.3 }) + ground(1100) + `<g transform="translate(900 1620)"><rect x="-5" y="-420" width="10" height="420" fill="#f4f4f0" stroke="#333" stroke-width="3"/><path d="M5,-420 L120,-380 L5,-330 Z" fill="#c8202a"/></g><circle cx="830" cy="1610" r="22" fill="#f4f4f0" stroke="#222" stroke-width="4"/>` + c.close + SHADE(800, 0.6);
}
// 6 · o gol (3D) com câmera lenta e freeze na rede
function shot6(l, t) {
  const pi = l < 77 ? l : l < 94 ? 77 : l - 17;
  const c = camBlock(Math.min(l, 75) % 38 + (l >= 76 ? 0 : 0), 38, [{ s0: 1.0, s1: 1.05 }], 540, 900);
  const fl = l >= 76 && l < 88 ? 0.25 * (1 - Math.abs(l - 79) / 9) : 0;
  const body = l >= 76 && l < 94 ? sat(1 - 0.5 * BZ.out(clamp((l - 76) / 6)), plate(pi)) : plate(pi);
  return c.open + body + c.close + flashRect(clamp(fl)) + SHADE(800, 0.65);
}
// 7 · revelação: tela dividida — invasão de alegria com o goleiro de braços para cima | do outro lado, silêncio no gramado
function shot7(l, t) {
  const b = Math.min(3, Math.floor(l / 37)), k = l - 37 * b;
  const ph = (2 * Math.PI * l) / 18, up = BZ.out(clamp((l - 2) / 10));
  const pose = { bob: -8 * Math.abs(Math.sin(ph)) * up, armL: [12 + 150 * up + 6 * Math.sin(ph), 10 + 10 * up], armR: [12 + 150 * up - 6 * Math.sin(ph), 10 + 10 * up], handL: "fist", handR: "fist", face: { mouth: "open", brow: 0.9 } };
  const left = stadium(l, { ...EVE, y0: 300, h: 600, jump: 1.0 }) + fans(l, "cheer", { ...FANC, rows: ROWS_FAR, seed: 210 }) + ground(1150) + Array.from({ length: 5 }, (_, i) => { const x = ((i * 230 + l * (6 + i)) % 1300) - 120, y = 1320 + (i % 3) * 90; return who("side", runPose((2 * Math.PI * (l + i * 3)) / 10, X0, { lean: 12 }), [C.car4, C.car6, C.dobie][i % 3], x, y, 0.42, { mirror: i % 2 === 1 }); }).join("") + confetti(l, ["#1d4fa3", "#f4f4f0", "#c8202a"], 21, 60, 1) + who("front", pose, CN.glass, 540, 2150, 1.35);
  const right = sat(0.25, invasion(l, 230, ["#f4f4f0", "#c8202a", "#e3e3e3", "#2a2a2a", "#c8202a", "#9a9a9a"], "still", false) + [[300, 1500], [620, 1600], [840, 1450], [460, 1750]].map(([x, y], i) => who("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: -4 }, C.ply2, x, y, 0.55, { filter: "silDark" })).join(""));
  const sh = [0, 1, 0, 1][b];
  const cl = camBlock(k, 37, [{ s0: 1.0 + 0.08 * sh, s1: 1.06 + 0.08 * sh }], 540, 1300), cr = camBlock(k, 37, [{ s0: 1.0, s1: 1.04 }], 540, 1300);
  return half("v1", 0, 0, 535, 1920, `<g transform="translate(-270 0)">` + cl.open + left + cl.close + `</g>`) + half("v2", 545, 0, 535, 1920, `<g transform="translate(270 0)">` + cr.open + right + cr.close + `</g>`) + `<rect x="535" width="10" height="1920" fill="#0c0e12"/>` + SHADE(800, 0.7);
}
const TX = [["10 SECONDS LEFT", 0], ["MAY 8, 1999 ·|WIN OR DROP", 3], ["ON LOAN ·|3 GAMES", 2], ["90' · 1–1", 2], ["MEANWHILE…", 1], ["CORNER ·|10 SECONDS", 1], ["2–1", 0], ["JIMMY GLASS ·|CARLISLE SURVIVE", 2], ["GREATEST|LAST-MINUTE|GOAL EVER?", 1]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 470, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + BAND + textStatic(TX[0][0], TX[0][1], { size: 150, y: 430 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 124, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + BAND + txt(2, f - S[2] - 6, { size: 150, style: "letters" });
  else if (f < S[4]) body = shot3(f - S[3], t) + BAND + txt(3, f - S[3] - 2, { size: 160, style: "blur" });
  else if (f < S[5]) body = shot4(f - S[4], t) + BAND + txt(4, f - S[4] - 2, { size: 130, y: 640, style: "letters" });
  else if (f < S[6]) body = shot5(f - S[5], t) + BAND + txt(5, f - S[5] - 2, { size: 140, style: "blur", stagger: 3 });
  else if (f < S[7]) { const l = f - S[6]; body = shot6(l, t) + (l >= 76 ? txt(6, l - 76, { size: 173, style: "blur" }) : ""); }
  else if (f < TL.qOn) { const l = f - S[7]; body = shot7(l, t) + BAND + txt(7, l - 4, { size: 120, style: "letters" }); }
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + BAND + txt(8, f - TL.qOn, { size: 130, y: 420, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + BAND + textStatic(TX[0][0], TX[0][1], { size: 150, y: 430 })}</g>`; }
  return svgFrame(body + vig());
}
