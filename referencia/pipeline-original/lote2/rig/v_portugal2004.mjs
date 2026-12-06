// Football Mythos — Portugal 2004 · "Same opponent. The first game and the final. Both lost." (roteiro 8, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, sat, resetSat, whip, svgFrame, vig, flashRect, f2, f4, T, who, crowd, confetti, trophy,
  BZ, E, clamp, rng } from "./fm2.mjs";
import { PZ, REST, X0, kneelBack, walkTense } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r8_portugal");
const FAN = { ...C.costinha, jersey: { ...C.costinha.jersey, number: "" } };
export const TL = timeline("portugal2004", { reveal: 6, pre: { 6: 8 }, gap: 8 });
const S = TL.starts, N = TL.N;
export const FREEZE = [S[6] - 32, S[6] - 12];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const RG = ["#c8102e", "#c8102e", "#00664b", "#a50d26", "#f4f4f0", "#c8102e"];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(93, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.4"/><stop offset="0.75" stop-color="#000" stop-opacity="0.4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="520" fill="url(#band)"/>`;

// placar gigante do estádio com duas linhas de resultado desfocadas (ilegíveis)
function bigBoard(l) {
  const r = rng(3); let s = `<rect x="110" y="880" width="860" height="440" rx="16" fill="#07080a" stroke="#2a2d34" stroke-width="10"/>`;
  for (let row = 0; row < 2; row++) { let g = ""; for (let i = 0; i < 14; i++) { const x = 170 + i * 54, y = 1000 + row * 170; g += `<rect x="${x}" y="${y}" width="${30 + r() * 14}" height="70" rx="6" fill="${i === 6 || i === 7 ? "#ffd84a" : "#f4f4f0"}" fill-opacity="${f2(0.55 + 0.35 * Math.sin(l * 0.15 + i))}"/>`; }
    s += `<g filter="url(#bl14)">${g}</g>`; }
  return s;
}
function shot0(l, t, cam = null) { // gancho: placar com os dois resultados embaçados; jovem de vermelho de costas, olhando
  const br = Math.sin((2 * Math.PI * t) / 3);
  const tf = cam != null ? `translate(540 1300) scale(${f4(cam)}) translate(-540 -1300)` : l < 40 ? `translate(540 1300) scale(${f4(1 + 0.05 * BZ.drift(l / 40))}) translate(-540 -1300)` : l < 80 ? `translate(540 1700) scale(${f4(1.6 + 0.06 * BZ.drift((l - 40) / 40))}) translate(-540 -1700)` : `translate(540 1100) scale(${f4(1.45 + 0.05 * BZ.drift(clamp((l - 80) / 30)))}) translate(-540 -1100)`;
  return `<g transform="${tf}">` + `<rect width="1080" height="1920" fill="#05070f"/>` + crowd(-20, 300, 1120, 560, RG, 11, l, 0.05, 8, 22) +
    `<rect y="860" width="1080" height="1060" fill="#0a0d16"/>` + bigBoard(l) + `<rect y="1460" width="1080" height="460" fill="#1d4d24"/>` +
    who("back", { bob: br * 2, armL: [10, 6], armR: [10, 6], handL: "fist", handR: "fist" }, C.ronaldo, 540, 2060, 0.95) + `</g>` + SHADE(860, 0.8);
}
// ruas em festa: bandeirolas vermelhas e verdes, carros buzinando
function street(l, k = 0) {
  let s = `<linearGradient id="dusk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5d96"/><stop offset="1" stop-color="#f0b070"/></linearGradient><rect width="1080" height="1920" fill="url(#dusk2)"/>`;
  const r = rng(8);
  for (let i = 0; i < 7; i++) { const x = -40 + i * 170, h = 600 + r() * 400; s += `<rect x="${x}" y="${1400 - h}" width="160" height="${h}" fill="${["#c9b49a", "#b89f86", "#d8c6ad"][i % 3]}"/>` + Array.from({ length: Math.floor(h / 140) }, (_, j) => `<rect x="${x + 30}" y="${1400 - h + 40 + j * 140}" width="40" height="70" fill="#5a4a3a"/><rect x="${x + 90}" y="${1400 - h + 40 + j * 140}" width="40" height="70" fill="#5a4a3a"/>`).join(""); }
  for (let row = 0; row < 3; row++) { const y0 = 700 + row * 220; let d = ""; for (let i = 0; i < 18; i++) { const x = -20 + i * 64, sag = 30 * Math.sin((i / 17) * Math.PI) + 6 * Math.sin(l * 0.2 + i);
      d += `<path d="M${x},${f2(y0 + sag)} L${x + 50},${f2(y0 + sag)} L${x + 25},${f2(y0 + sag + 60)} Z" fill="${(i + row) % 2 ? "#c8102e" : "#00664b"}"/>`; } s += `<path d="M-20,${y0} Q540,${y0 + 60} 1100,${y0}" stroke="#333" stroke-width="3" fill="none"/>` + d; }
  for (let i = 0; i < 4; i++) { const fx = 100 + i * 260, w = 8 * Math.sin(l * 0.25 + i); s += `<path d="M${fx},420 L${fx},700" stroke="#555" stroke-width="6"/><path d="M${fx},430 Q${fx + 70},${f2(440 + w)} ${fx + 140},430 L${fx + 140},${f2(540 + w)} Q${fx + 70},${f2(550 - w)} ${fx},540 Z" fill="${i % 2 ? "#00664b" : "#c8102e"}"/>`; }
  s += `<rect y="1400" width="1080" height="520" fill="#3b3f47"/><path d="M0,1650 L1080,1650" stroke="#e8e2c8" stroke-width="8" stroke-dasharray="60 40"/>`;
  for (let i = 0; i < 3; i++) { const x = ((l * (9 + i * 3) + i * 500) % 1500) - 300, y = 1520 + i * 120, c = ["#c8102e", "#e8e2c8", "#00664b"][i];
    s += `<g transform="translate(${f2(x)} ${y})"><rect x="0" y="-60" width="300" height="80" rx="20" fill="${c}"/><rect x="50" y="-110" width="170" height="60" rx="16" fill="${c}"/><rect x="70" y="-100" width="60" height="40" fill="#9cc4ee"/><rect x="140" y="-100" width="60" height="40" fill="#9cc4ee"/><circle cx="70" cy="22" r="30" fill="#1b1d22"/><circle cx="230" cy="22" r="30" fill="#1b1d22"/>` +
      `<path d="M210,-110 L210,-190" stroke="#666" stroke-width="5"/><rect x="210" y="-190" width="80" height="50" fill="${i % 2 ? "#c8102e" : "#00664b"}"/></g>`; }
  return s;
}
function shot1(l, t) {
  const b = Math.floor(l / 34);
  const mv = [{ s0: 1, s1: 1.05 }, { s0: 1.35, s1: 1.4, x0: -100, x1: -60 }, { s0: 1.0, s1: 1.04, y0: -60, y1: -60 }][Math.min(2, b)];
  const c = camBlock(l - Math.min(2, b) * 34, 34, [mv], 540, 1100);
  return c.open + street(l) + c.close + SHADE(1000, 0.85);
}
// estádio de dia, time de branco e azul comemorando
function dayStand(l, jump = 0.2, satv = 1) { return `<rect x="-200" width="1480" height="1920" fill="#8fbcea"/>` + sat(satv, `<rect x="-200" y="300" width="1480" height="900" fill="#3a0a12"/>` + crowd(-200, 320, 1480, 880, RG, 31, l, jump, 10, 28)) + `<rect x="-200" y="1200" width="1480" height="720" fill="#3b8a3a"/>`; }
const greeks = (l, xs = [300, 560, 800], s = 0.62) => xs.map((x, i) => who("front", { bob: -Math.max(0, Math.sin(l * 0.33 + i * 1.3)) * 30, armL: [110 + 10 * i, 10], armR: [120, 8], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, [C.charisteas, C.basinas, C.zagorakis][i], x, 1700 - i * 30, s)).join("");
function shot2(l, t) { // estreia: 1–2 para os de fora; a torcida da casa dá de ombros
  if (l < 44) { const c = camBlock(l, 44, [{ s0: 1, s1: 1.05 }], 540, 1400); return c.open + dayStand(l, 0.1) + greeks(l) + confetti(l, ["#f4f4f0", "#1f4fa3"], 5, 30, 1) + c.close + BAND + SHADE(900, 0.85); }
  const k = l - 44;
  if (k < 36) { const c = camBlock(k, 36, [{ s0: 1.0, s1: 1.05 }], 540, 1200), sh = BZ.io(clamp(k / 12)) * (1 - BZ.io(clamp((k - 26) / 10)));
    return c.open + `<rect x="-200" width="1480" height="1920" fill="#3a0a12"/>` + sat(0.8, crowd(-200, 200, 1480, 1500, RG, 33, l, 0, 10, 28)) + who("front", { armL: [40 + 50 * sh, 90 - 60 * sh], armR: [40 + 50 * sh, 90 - 60 * sh], handL: "open", handR: "open", face: { mouth: "press", brow: 0.6 + 0.4 * sh, look: [0, 0] } }, FAN, 540, 2350, 1.4) + `<rect x="-40" y="1560" width="1160" height="400" fill="#5a0d18"/><rect x="-40" y="1560" width="1160" height="22" fill="#7a1622"/>` + c.close + BAND + SHADE(900, 0.85); }
  const c = camBlock(k - 36, 40, [{ s0: 1.0, s1: 1.06, x0: 30, x1: -10 }], 540, 1100);
  return c.open + dayStand(l, 0.1) + `<rect x="160" y="960" width="600" height="240" rx="10" fill="#07080a" stroke="#2a2d34" stroke-width="8"/>` + T(460, 1100, "1–2", 130, { anchor: "middle", w: 800, fill: "#ffd84a", italic: false }) + T(460, 1170, "90'", 46, { anchor: "middle", w: 700, fill: "#f4f4f0", italic: false, ls: 3 }) + [[C.figo, 330], [C.costinha, 700]].map(([M, x], i) => who("back", { bob: 2 * Math.sin(l * 0.2 + i), armL: [6, 4], armR: [6, 4], headRot: 14 }, M, x, 2120, 0.95)).join("") + c.close + BAND + SHADE(900, 0.85);
}
function shot3(l, t) { // a final em Lisboa: estádio lotado de vermelho, papel picado
  const c = camBlock(l, 44, [{ s0: 1, s1: 1.05 }, { s0: 1.4, s1: 1.45, x0: 60, x1: 20 }], 540, 900);
  return c.open + `<rect width="1080" height="1920" fill="#06080f"/>` + crowd(-20, 250, 1120, 1250, RG, 41, l, 1.4, 11, 28) + `<rect y="1500" width="1080" height="420" fill="#2f7a33"/>` + confetti(l, ["#c8102e", "#00664b", "#f4f4f0"], 13, 90, 0.9) + c.close + BAND + SHADE(900, 0.85);
}
function shot4(l, t) { // o time de branco entra pequeno no meio do mar vermelho
  const c = camBlock(l, 44, [{ s0: 1, s1: 1.05 }, { s0: 1.5, s1: 1.56, y0: -80, y1: -80 }, { s0: 1.0, s1: 1.04 }], 540, 1300);
  let s = `<rect width="1080" height="1920" fill="#06080f"/>` + crowd(-20, 200, 1120, 900, RG, 42, l, 0.6, 10, 26) + `<rect y="1100" width="1080" height="820" fill="#2f7a33"/>` + crowd(-20, 1720, 1120, 200, RG, 43, l, 0.6, 10, 26);
  for (let i = 0; i < 11; i++) { const p = walkTense((2 * Math.PI * (l + i * 3)) / 30); const M0 = [C.charisteas, C.basinas, C.zagorakis, C.dellas][i % 4], M = { ...M0, jersey: { ...M0.jersey, number: ["1", "2", "5", "19", "7", "21", "6", "14", "10", "9", "15"][i] } }; s += who("back", p, M, 200 + i * 62, 1460 - l * 0.6, 0.2); }
  return c.open + s + c.close + BAND + SHADE(900, 0.85);
}
function shot5(l, t) { // 57': escanteio e cabeçada em câmera lenta; freeze no gol; o estádio emudece
  const lf = freezeT(l, 93, 20);
  if (lf < 94) { const k = lf, c = camBlock(lf, 47, [{ s0: 1, s1: 1.04 }, { s0: 1.06, s1: 1.1 }], 540, 760);
    return c.open + plate(k) + c.close + flashRect(lf >= 88 && lf < 96 ? 0.25 * (1 - (lf - 88) / 8) : 0) + SHADE(800, 0.7); }
  if (l < 113) return plate(93) + SHADE(800, 0.7);
  const k = l - 113, c = camBlock(k, 20, [{ s0: 1.1, s1: 1.13 }], 540, 900);
  return c.open + sat(0.6, `<rect width="1080" height="1920" fill="#06080f"/>` + crowd(-20, 250, 1120, 1250, RG, 41, 0, 0, 11, 28) + `<rect y="1500" width="1080" height="420" fill="#2f7a33"/>`) + c.close + SHADE(800, 0.8);
}
function shot6(l, t) { // revelação: o jovem de vermelho chora no gramado; de costas o 17, depois de frente
  if (l < 44) { const c = camBlock(l, 44, [{ s0: 1, s1: 1.05 }], 540, 1400), sob = Math.max(0, Math.sin((l - 2) * 0.6)) * 13;
    return c.open + sat(0.7, dayStand(0, 0, 0.6).replace("#8fbcea", "#1a2238")) + who("back", { ...kneelBack({ bob: sob }), armL: [6, 4], armR: [6, 4], headRot: 18 }, C.ronaldo, 540, 1880, 0.95) + c.close + BAND + SHADE(900, 0.85); }
  const k = l - 44, c = camBlock(k, 46, [{ s0: 1.0, s1: 1.05 }], 540, 1100);
  return c.open + sat(0.7, `<rect width="1080" height="1920" fill="#1a2238"/>` + crowd(-20, 250, 1120, 900, RG, 41, 0, 0, 11, 28)) +
    who("front", { bob: 3 * Math.sin(k * 0.5), armL: [10, 6], armR: [10, 6], face: { eyes: "closed", mouth: "press", brow: -0.9, tears: clamp(k / 16) } }, C.ronaldo, 540, 2600, 1.75) + c.close + BAND + SHADE(900, 0.85);
}
function shot7(l, t) { // 2016: mais velho, de vermelho, ergue uma taça num estádio estrangeiro
  const up = BZ.out(clamp(l / 18)), c = camBlock(l, 37, [{ s0: 1, s1: 1.05 }, { s0: 1.25, s1: 1.3 }, { s0: 1.4, s1: 1.45, x0: 150, x1: 130, y0: -160, y1: -180 }, { s0: 1.1, s1: 1.14 }], 540, 1000);
  const Y = 2050, s = 1.05;
  return c.open + `<rect width="1080" height="1920" fill="#060a18"/>` + crowd(-20, 200, 1120, 1100, ["#1d3f94", "#f4f4f0", "#c8102e", "#16181a", "#1d3f94"], 51, l, 0.3, 10, 26) +
    `<rect y="1300" width="1080" height="620" fill="#2f7a33"/>` + who("front", { armL: [20, 150], armR: [168, 8], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.ronaldo16, 540, Y, s) +
    (() => { const ty = 1614 + 40 * (1 - up) - 4 * Math.sin(l * 0.3); // segura a taça pela alça, ao lado da cabeça; o outro braço comemora
      return trophy(260, ty, 1.45) + `<ellipse cx="400" cy="${f2(ty - 174)}" rx="25" ry="23" fill="#d29c74" stroke="#7a4630" stroke-width="3"/>`; })() + confetti(l, ["#e8c547", "#f4f4f0"], 21, 80, 0.8) + c.close + BAND + SHADE(900, 0.85);
}

const TX = [["SAME TEAM.|TWICE.", 2], ["2004 ·|HOME EURO", 2], ["12 JUNE · 1–2", 3], ["FINAL · LISBON", 2], ["150/1", 0], ["57' · 0–1", 2], ["RONALDO · 19", 2], ["2016", 0], ["WHICH FINAL|HURT MOST?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1], { size: 140, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + txt(2, f - S[2], { size: 150, style: "blur" });
  else if (f < S[4]) body = shot3(f - S[3], t) + txt(3, f - S[3], { size: 160, style: "letters" });
  else if (f < S[5]) body = shot4(f - S[4], t) + txt(4, f - S[4] - 71, { size: 173, style: "wipe" });
  else if (f < S[6]) { const l = f - S[5]; body = shot5(l, t) + (l >= 2 ? txt(5, l - 2, { size: 130, style: "blur", y: 620, times: [0, 76, 76] }) : ""); }
  else if (f < S[7]) body = shot6(f - S[6], t) + txt(6, f - S[6] - 53, { size: 150, style: "letters" });
  else if (f < TL.qOn) body = shot7(f - S[7], t) + txt(7, f - S[7], { size: 173, style: "blur" });
  else { const back = N - 1 - f, k = 1 + 0.06 * BZ.drift(clamp(back / (N - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(8, f - TL.qOn, { size: 140, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 })}</g>`; }
  return svgFrame(body + vig());
}
