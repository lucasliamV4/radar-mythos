// Football Mythos — Mwepu Ilunga · "Everyone laughed at this free kick. They had no idea why." (Parte 2, roteiro 2)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium,
  BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
import { fan, fans, ROWS_NEAR } from "./torcida.mjs";
const C = castL1Plain("p2_mwepu");
export const TL = timeline("mwepu", { reveal: 7, pre: { 5: 12, 7: 34, 8: 6 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[6];
export const FREEZE = [S[6] + 46, S[6] + 64];
export const HOLDS = [[S[0] + 24, S[1]], FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3n/f${String(Math.max(0, Math.min(164, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const DAY = { cols: ["#f7d117", "#0e8a3e", "#f4f4f0", "#c9c2b0", "#2a2a2a", "#e86f2a"], sky: ["#7fb3df", "#e2eef8"], night: false, standCol: "#8e8a80", grass: "#3f8f3a" };
const FAN74 = { shirts: ["#f7d117", "#f4f4f0", "#e86f2a", "#2a2a2a", "#0e8a3e"], scarves: null, hats: 0.1 };
const Z = (k = 0) => 1.3 + 0.0 * k;

// 0 · ele sai correndo da barreira em direção à bola; congela no meio da corrida (a câmera continua)
function shot0(l, t, cam = null) {
  const c = camBlock(l, 36, [{ s0: 1.3, s1: 1.34 }, { s0: 1.38, s1: 1.43, y0: 0, y1: -20 }, { s0: 1.48, s1: 1.55, x0: 20, x1: 0, y0: -30, y1: -50 }], 540, 620, 8);
  const fz = clamp((l - 24) / 8), body = sat(1 - 0.7 * BZ.io(fz), plate(cam != null ? Math.min(Math.max(l - 12, 0), 24) : Math.min(l, 24)));
  if (cam != null) return `<g transform="translate(540 620) scale(${f4(1.3 * cam)}) translate(-540 -620)">` + body + `</g>` + SHADE(800, 0.65);
  return c.open + body + c.close + SHADE(800, 0.65);
}
// 1 · Alemanha Ocidental, 1974: foto posada do time, o estádio, rostos da época (3 blocos)
const sepia = (s) => `<filter id="sep" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0"/></filter><g filter="url(#sep)">${s}</g>`;
const TEAM = ["mwepu", "z5", "z6", "z8", "z10", "kazadi"];
function shot1(l, t) {
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.06 }], 540, 1100);
    let s = `<rect width="1080" height="1920" fill="#2a241c"/><rect x="60" y="560" width="960" height="1100" fill="#f1ead8"/>`;
    let ph = stadium(0, { ...DAY, y0: 600, h: 380, jump: 0 }) + `<rect y="980" width="1080" height="700" fill="#3f8f3a"/>`;
    TEAM.slice(0, 3).forEach((m, i) => { ph += who("front", { ...REST, armL: [12, 8], armR: [12, 8], face: { eyes: "open", mouth: "smile", brow: 0.2 } }, C[m], 400 + i * 280, 1400, 0.6); });
    TEAM.slice(3).forEach((m, i) => { ph += who("front", { ...REST, armL: [12, 8], armR: [12, 8], face: { eyes: "open", mouth: "smile", brow: 0.2 } }, C[m], 260 + i * 280, 1660, 0.68); });
    s += `<g transform="translate(90 590) scale(0.833) translate(0 -560)"><clipPath id="ph"><rect x="0" y="560" width="1080" height="1240"/></clipPath><g clip-path="url(#ph)">${sepia(ph)}</g></g>`;
    return c.open + s + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.05, s1: 1.12, x0: 0, x1: -20 }], 540, 900);
    return c.open + stadium(l, { ...DAY, y0: 380, h: 1100, jump: 0.4 }) + c.close + SHADE(700, 0.5); }
  const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.06, y0: 20, y1: 0 }], 540, 1100);
  let s = stadium(l, { ...DAY, y0: 200, h: 700, jump: 0.2 }) + `<rect y="900" width="1080" height="1020" fill="#3f8f3a"/>`;
  [["z5", 230], ["mwepu", 540], ["z10", 850]].forEach(([m, x], i) => { s += who("front", { ...REST, bob: 2 * Math.sin(l * 0.2 + i), armL: [12, 8], armR: [12, 8], headRot: 3 * Math.sin(l * 0.1 + i), face: { eyes: "open", mouth: i === 1 ? "smile" : "press", brow: 0.3 } }, C[m], x, 2550, 1.5); });
  return c.open + s + c.close + SHADE(700, 0.5);
}
// 2 · a primeira da África subsaariana: chaves de casa e de carro caindo nas mãos; um retrato oficial na parede
function hands(y) {
  const sk = "#7a4b2e", d = "#3a2214";
  return [-1, 1].map((sd) => `<g transform="translate(${540 + sd * 150} ${f2(y)}) scale(${sd} 1) rotate(-14)">` +
    `<path d="M-40,60 L-60,420 L60,420 L44,60 Z" fill="${sk}" stroke="${d}" stroke-width="7"/>` +
    `<path d="M-70,-40 C-80,40 -50,80 0,84 C50,80 76,40 70,-40 C40,-20 -40,-20 -70,-40 Z" fill="${sk}" stroke="${d}" stroke-width="7"/>` +
    [0, 1, 2, 3].map((i) => `<path d="M${-54 + i * 34},-34 q-4,-40 10,-62" stroke="${d}" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M${-54 + i * 34},-34 q-4,-40 10,-62" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>`).join("") +
    `<path d="M70,10 q40,-10 52,-56" stroke="${d}" stroke-width="32" stroke-linecap="round" fill="none"/><path d="M70,10 q40,-10 52,-56" stroke="${sk}" stroke-width="24" stroke-linecap="round" fill="none"/></g>`).join("");
}
function keyIcon(x, y, r, kind) {
  const g = kind ? "#c9a227" : "#b8b8bc", d = "#5a4810";
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)})"><circle cx="0" cy="0" r="34" fill="none" stroke="${g}" stroke-width="16"/><rect x="26" y="-9" width="110" height="18" fill="${g}" stroke="${d}" stroke-width="3"/><rect x="104" y="9" width="12" height="22" fill="${g}"/><rect x="122" y="9" width="12" height="16" fill="${g}"/>` +
    `<g transform="translate(-10 70)"><rect x="-56" y="-30" width="112" height="60" rx="14" fill="#f4f4f0" stroke="#5a5a5a" stroke-width="4"/>${kind ? `<path d="M-40,10 L-28,-14 L28,-14 L40,10 Z M-32,10 h64" stroke="#333" stroke-width="6" fill="none"/><circle cx="-24" cy="14" r="8" fill="#333"/><circle cx="24" cy="14" r="8" fill="#333"/>` : `<path d="M-30,16 V-6 L0,-24 L30,-6 V16 Z" stroke="#333" stroke-width="6" fill="none"/>`}</g></g>`;
}
function shot2(l, t) {
  const c = camBlock(l, 44, [{ s0: 1.0, s1: 1.06 }, { s0: 1.1, s1: 1.17, y0: -20, y1: -50 }, { s0: 1.22, s1: 1.32, x0: 30, x1: -10, y0: -60, y1: -90 }], 540, 1200, 8);
  let s = `<rect width="1080" height="1920" fill="#5a3d2a"/><rect y="0" width="1080" height="1920" fill="#000" fill-opacity="0.15"/>`;
  s += `<g transform="translate(260 380) scale(0.7)"><rect x="300" y="340" width="480" height="600" fill="#c9a227" stroke="#5a4810" stroke-width="10"/><rect x="330" y="370" width="420" height="540" fill="#2b3a2f"/><path d="M380,910 C380,780 450,720 540,720 C630,720 700,780 700,910 Z" fill="#14110d"/><circle cx="540" cy="620" r="92" fill="#14110d"/></g>`;
  s += `<rect y="1250" width="1080" height="670" fill="#3a2a1d"/>`;
  const tk = (i) => clamp((l - 6 - i * 16) / 22), land = (i) => 1240 - 40 * i;
  for (let i = 0; i < 3; i++) { const u = tk(i), y = -200 + (land(i) + 200) * BZ.in(Math.min(1, u)) - (u >= 1 ? 30 * Math.exp(-(l - 28 - i * 16) / 4) * Math.abs(Math.sin((l - 28 - i * 16) * 0.8)) : 0);
    s += keyIcon(420 + i * 120, y, (1 - u) * 260 + i * 25 - 20, i % 2); }
  s += hands(1450 - 16 * Math.sin(l * 0.22));
  return c.open + s + c.close + SHADE(700, 0.5);
}
// 3 · o dinheiro some (envelope vazio) e eles perdem de 9 a 0 (placar gigante)
function shot3(l, t) {
  if (l < 50) { const c = camBlock(l, 25, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: 0, y1: -30 }], 540, 1000, 6), u = BZ.out(clamp((l - 6) / 14));
    let s = `<rect width="1080" height="1920" fill="#2a2620"/><rect x="200" y="800" width="680" height="440" fill="#c8a878" stroke="#6b5434" stroke-width="8"/><path d="M200,800 L540,1040 L880,800" stroke="#6b5434" stroke-width="6" fill="none"/>`;
    s += `<path d="M200,800 L540,${f2(800 + 240 * (1 - 2 * u))} L880,800 Z" fill="#b89868" stroke="#6b5434" stroke-width="8"/><rect x="230" y="820" width="620" height="20" fill="#14110d" fill-opacity="${f2(0.5 * u)}"/>`;
    const r = rng(3); for (let i = 0; i < 14; i++) s += `<circle cx="${f2(300 + r() * 480)}" cy="${f2(780 - (l - 10) * (1 + r()) - r() * 60)}" r="${f2(2 + r() * 3)}" fill="#e8d8b8" fill-opacity="${f2(0.6 * u)}"/>`;
    return c.open + s + c.close + SHADE(700, 0.4); }
  const k = l - 50, c = camBlock(k, 27, [{ s0: 1.0, s1: 1.08 }, { s0: 1.12, s1: 1.22, y0: 0, y1: -30 }], 540, 1000, 6), on = BZ.out(clamp(k / 6));
  let s = `<rect width="1080" height="1920" fill="#08090c"/><rect x="100" y="640" width="880" height="560" rx="20" fill="#111317" stroke="#2a2d33" stroke-width="10"/>`;
  s += `<text x="540" y="1120" text-anchor="middle" font-family="Anton" font-size="420" fill="#f2b233" fill-opacity="${f2(on)}">0–9</text>`;
  const r = rng(8); for (let i = 0; i < 60; i++) s += `<circle cx="${f2(130 + (i % 15) * 59)}" cy="${f2(670 + Math.floor(i / 15) * 30)}" r="6" fill="#f2b233" fill-opacity="${f2(0.1 + 0.5 * (0.5 + 0.5 * Math.sin(k * 0.45 + i * 1.7 + r() * 6)))}"/>`;
  s += `<rect x="100" y="${f2(640 + ((k * 14) % 560))}" width="880" height="30" fill="#f2b233" fill-opacity="0.08"/>`;
  return c.open + s + c.close + SHADE(700, 0.4);
}
// 4 · a mensagem: corredor de hotel à noite, guardas fecham a porta
function shot4(l, t) {
  const L = S[5] - S[4], c = camBlock(l, 36, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -10 }, { s0: 1.1, s1: 1.17, y0: 0, y1: -30 }, { s0: 1.22, s1: 1.3, y0: -40, y1: -60 }, { s0: 1.34, s1: 1.42, x0: -20, x1: 10, y0: -70, y1: -90 }], 540, 1000, 8);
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
// 5 · fim de jogo, falta para o Brasil: os dois craques diante da bola, a barreira montada (3D)
function shot5(l, t) {
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.04 }, { s0: 1.07, s1: 1.11, y0: 0, y1: -20 }, { s0: 1.14, s1: 1.2, y0: -20, y1: -40 }], 540, 900, 8);
  return c.open + plate(25 + l) + c.close + SHADE(800, 0.65);
}
// 6 · ele dispara da barreira e chuta a bola para longe; freeze; o árbitro mostra o amarelo, os craques não entendem, a arquibancada ri
function shot6(l, t) {
  if (l < 24) { const c = camBlock(l, 24, [{ s0: 1.3, s1: 1.36 }], 540, 620); return c.open + plate(l) + c.close + SHADE(800, 0.65); }
  if (l < 72) { const c = camBlock(l - 24, 24, [{ s0: 1.15, s1: 1.2 }, { s0: 1.25, s1: 1.32, y0: 0, y1: -20 }], 540, 760, 6), fz = l >= 46 && l < 64;
    const pi = l < 46 ? 133 + (l - 24) : l < 64 ? 155 : 156 + (l - 64);
    return c.open + (fz ? sat(1 - 0.6 * BZ.out(clamp((l - 46) / 6)), plate(pi)) : plate(pi)) + c.close + flashRect(l >= 46 && l < 52 ? 0.18 * (1 - (l - 46) / 6) : 0) + SHADE(800, 0.65); }
  const k = l - 72;
  if (k < 18) { const c = camBlock(k, 18, [{ s0: 1.0, s1: 1.06 }], 540, 1100), up = BZ.out(clamp(k / 6));
    let s = stadium(l, { ...DAY, y0: 260, h: 760, jump: 0.3 }) + `<rect y="1020" width="1080" height="900" fill="#3f8f3a"/>`;
    s += who("front", { ...REST, armL: [12, 8], armR: [20 + 140 * up, 30], handL: "relax", handR: "fist", headRot: -6, face: { eyes: "open", mouth: "press", brow: -0.4 } }, C.ref, 540, 2300, 1.5);
    s += `<rect x="${f2(600 + 30 * up)}" y="${f2(1260 - 290 * up)}" width="90" height="130" rx="8" fill="#f7d117" stroke="#5a4810" stroke-width="5" transform="rotate(${f2(8 - 10 * up)} ${f2(645 + 30 * up)} ${f2(1325 - 290 * up)})"/>`;
    return c.open + s + c.close + SHADE(800, 0.6); }
  const c = camBlock(k - 18, 20, [{ s0: 1.2, s1: 1.26, y0: 30, y1: 10 }, { s0: 1.3, s1: 1.36, y0: 0, y1: -20 }], 540, 1300, 6);
  return c.open + stadium(l, { ...DAY, y0: 200, h: 700, jump: 0.6 }) + fans(l, "laugh", { ...FAN74, rows: ROWS_NEAR, seed: 820 }) + c.close + SHADE(800, 0.7);
}
// 7 · revelação: de costas, número 2, olhando para o banco; a risada some
function shot7(l, t) {
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -30, y1: -60 }, { s0: 1.2, s1: 1.26, x0: 20, x1: 0, y0: -70, y1: -90 }, { s0: 1.3, s1: 1.36, x0: -10, x1: 10, y0: -100, y1: -110 }], 540, 1200, 10);
  const look = -18 * BZ.io(clamp((l - 20) / 16)) + 10 * BZ.io(clamp((l - 96) / 14)) - 12 * BZ.io(clamp((l - 118) / 12)), pose = { ...REST, bob: 2 * Math.sin(l * 0.12), armL: [12, 10], armR: [12, 10], handL: "relax", handR: "relax", headRot: look };
  const s = stadium(l, { ...DAY, y0: 260, h: 900, jump: Math.max(0, 0.6 - l / 60) }) + `<rect y="1160" width="1080" height="760" fill="#3f8f3a"/>` + who("back", pose, C.mwepu, 540, 2480, 2.0);
  return c.open + sat(0.7, s) + c.close + SHADE(800, 0.7);
}
const TX = [["EVERYONE|LAUGHED", 1], ["1974 ·|GELSENKIRCHEN", 2], ["FIRST|SUB-SAHARAN TEAM", 1], ["0–9", 0], ["4 GOALS =|NO WAY HOME", 3], ["FREE KICK ·|BRAZIL", 2], null, ["MWEPU|ILUNGA", 1], ['"I WANTED|A RED CARD"', 2], ["IGNORANCE|OR PROTEST?", 1]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 470, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 400 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 130, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + BAND + txt(2, f - S[2] - 4, { size: 120, style: "blur", stagger: 3 });
  else if (f < S[4]) { const l = f - S[3]; body = shot3(l, t) + (l >= 50 ? "" : ""); }
  else if (f < S[5]) body = shot4(f - S[4], t) + BAND + txt(4, f - S[4] - 30, { size: 150, style: "letters" });
  else if (f < S[6]) body = shot5(f - S[5], t) + txt(5, f - S[5] - 4, { size: 140, style: "blur" });
  else if (f < S[7]) body = shot6(f - S[6], t);
  else if (f < TL.qOn) { const l = f - S[7];
    body = shot7(l, t) + BAND + (l < 44 ? txt(7, l - 2, { size: 150, style: "letters", out: 38 }) : txt(8, l - 44, { size: 150, style: "blur", times: [0, 0, 0, 0, 0] })); }
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(9, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 2 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 400 })}</g>`; }
  return svgFrame(body + vig());
}
