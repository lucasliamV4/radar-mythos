// Football Mythos — Man Utd × Bayern 1999 · "He left his seat to hand over the trophy." (roteiro 2, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, sat, resetSat, whip, svgFrame, vig, flashRect, f2, f4, T, who, crowd, confetti, trophy,
  BZ, E, clamp, rng } from "./fm2.mjs";
import { PZ, REST, X0, HIP0, runPose, sitSide, kneelBack } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r2_united99");
export const TL = timeline("united99", { reveal: 7, pre: { 4: 8, 6: 20 }, gap: 8 });
const S = TL.starts, N = TL.N;
const G2 = 48;                                    // gol de 93' no quadro local 40 do plano 5
export const FREEZE = [S[5] + G2 + 1, S[5] + G2 + 21];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const RW = ["#d6121f", "#f6f6f3", "#b9bcc2", "#6e1527", "#d6121f", "#1a1a1a", "#f6f6f3"];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(143, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;

// ---------- tribuna de honra ----------
function vip(l, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#0a0d16"/>` + crowd(-20, 160, 1120, 760, RW, 61, l, 0.15, 9, 26) + `<rect y="900" width="1080" height="1020" fill="#141a28"/>`;
  for (let r = 0; r < 3; r++) { const y = 1080 + r * 300; s += `<rect x="-20" y="${y + 140}" width="1120" height="40" fill="#1c2436"/>`;
    for (let i = 0; i < 6; i++) { const x = 60 + i * 180 + (r % 2) * 60, empty = r === 0 && i === 1; s += `<rect x="${x}" y="${y}" width="120" height="150" rx="16" fill="${empty ? "#3a4a72" : "#27324a"}"/><rect x="${x}" y="${y + 110}" width="120" height="46" rx="10" fill="#33405e"/>`;
      if (!empty) s += `<g fill="#0d111b"><circle cx="${x + 60}" cy="${y - 40 + 4 * Math.sin(l * 0.05 + i + r)}" r="42"/><rect x="${x + 10}" y="${y + 0 + 4 * Math.sin(l * 0.05 + i + r)}" width="100" height="150" rx="40"/></g>`; } }
  return s;
}
const charlton = (l, t, happy = false) => who("side", sitSide(X0, { headRot: 4 + 2 * Math.sin(t * 1.7), upN: 34, foreN: -64, upF: 26, foreF: -58, face: happy ? { eyes: "happy", mouth: "smile", brow: 0.7, look: [2, 0] } : { mouth: "press", brow: -0.4, look: [2, 1] }, dy: Math.sin((2 * Math.PI * t) / 3) * 2 }), C.charlton, 680, 1800, 1.3, { shadow: false });
const walkSide = (ph, x) => PZ({ hip: [x, HIP0 + 4 - 5 * Math.abs(Math.sin(ph))], lean: 2, footN: [x + 70 * Math.cos(ph) + 10, 1560 - 24 - Math.max(0, -Math.sin(ph)) * 40], footF: [x + 70 * Math.cos(ph + Math.PI) + 10, 1560 - 24 - Math.max(0, -Math.sin(ph + Math.PI)) * 40],
  upN: 16 * Math.cos(ph), foreN: -12, upF: -16 * Math.cos(ph), foreF: -12, handN: "relax", handF: "relax", headRot: 2, face: { mouth: "press", brow: 0.2, look: [3, 1] } });
function johansson(l, t, phase) { // phase 0: mão no ombro do vizinho; 1: solta a mão (0–7), vira de frente (7–10), sai andando para a esquerda (10+)
  if (phase === 0 || l < 7) { const r = phase === 0 ? 0 : BZ.io(l / 7);
    const pose = PZ({ ...REST, lean: 10 * (1 - r), headRot: 10 * (1 - r), upN: (-64 - 3 * Math.sin(l * 0.3)) * (1 - r) + 6 * r, foreN: -18 * (1 - r) - 8 * r, upF: 18 - 10 * r, foreF: -20 + 8 * r, handN: r > 0.5 ? "relax" : "open", handF: "relax", face: { mouth: "press", brow: 0.6 - 0.4 * r, look: [3, 2] } });
    return who("side", pose, C.johansson, 330, 1990, 1.36); }
  if (l < 11) { const sx = [0.86, 0.66, -0.66, -0.86][l - 7]; // virada: o perfil comprime e abre do outro lado, pés no lugar
    const pose = PZ({ ...REST, lean: 0, headRot: 0, upN: 6, foreN: -8, upF: 8, foreF: -12, handN: "relax", handF: "relax", face: { mouth: "press", brow: 0.2, look: [3, 1] } });
    return `<g transform="translate(330 0) scale(${sx} 1) translate(-330 0)">${who("side", pose, C.johansson, 330, 1990, 1.36)}</g>`; }
  if (l < 14) { const k = (l - 11) / 3; // antecipação: peso no pé de trás antes do primeiro passo
    return who("side", PZ({ ...REST, lean: -3 * k, upN: 6, foreN: -8, upF: 8, foreF: -12, handN: "relax", handF: "relax", face: { mouth: "press", brow: 0.2, look: [3, 1] } }), C.johansson, 330, 1990 + 3 * k, 1.36, { mirror: true }); }
  const k = l - 14;
  return who("side", walkSide((2 * Math.PI * k) / 22, X0), C.johansson, 330 - k * 8, 1990, 1.36, { mirror: true });
}
function shot0(l, t, cam = null, happy = false) { // gancho: o senhor alto de pé, mão no ombro do vizinho; a cadeira dele vazia
  const c = cam != null ? { open: `<g transform="translate(520 1500) scale(${f4(cam)}) translate(-520 -1500)">`, close: "</g>" } : camBlock(l, 40, [{ s0: 1, s1: 1.04 }, { s0: 1.16, s1: 1.2, x0: 30, x1: 10 }, { s0: 1.1, s1: 1.14 }], 520, 1500);
  const ph = l < 40 ? 0 : 1, k = Math.max(0, l - 40);
  return c.open + vip(l) + charlton(l, t, happy) + (ph === 0 || k < 60 ? johansson(k, t, ph) : "") + PARA + c.close + SHADE(900, 0.85);
}
const PARA = `<rect x="-40" y="1430" width="1160" height="46" fill="#5a6478"/><rect x="-40" y="1476" width="1160" height="600" fill="#202838"/><rect x="-40" y="1476" width="1160" height="10" fill="#000" fill-opacity="0.3"/>`; // parapeito esconde as pernas
// placar de LED sem nome de time
const led = (x, y, sc, sub, w = 600) => `<g><rect x="${x}" y="${y}" width="${w}" height="240" rx="10" fill="#07080a" stroke="#2a2d34" stroke-width="8"/>` + T(x + w / 2, y + 140, sc, 130, { anchor: "middle", w: 800, fill: "#f4f4f0", italic: false }) + T(x + w / 2, y + 214, sub, 56, { anchor: "middle", w: 700, fill: "#b8f135", italic: false, ls: 3 }) +
  // cor de cada time ao lado do número: 1 = cinza e vinho, 0 = vermelho
  `<rect x="${x + 70}" y="${y + 50}" width="46" height="96" rx="8" fill="#8a8f98"/><rect x="${x + 70}" y="${y + 86}" width="46" height="24" fill="#7a1c2b"/><rect x="${x + w - 116}" y="${y + 50}" width="46" height="96" rx="8" fill="#d00027"/>` + `</g>`;
function shot1(l, t) { // Barcelona, maio de 1999: estádio gigante à noite; 1–0 para o time de cinza; relógio em 90'
  const b = Math.min(3, Math.floor(l / 37)), k = l - b * 37;
  if (b === 0) { const c = camBlock(k, 37, [{ s0: 1, s1: 1.05 }]); return c.open + `<rect width="1080" height="1920" fill="#05070f"/>` + crowd(-20, 520, 1120, 900, RW, 71, l, 0.5, 9, 24) + `<rect y="1400" width="1080" height="520" fill="#2f7a33"/>` + c.close + led(160, 960, "1–0", "90'") + SHADE(900, 0.85); }
  if (b === 1) { const c = camBlock(k, 37, [{ s0: 1.3, s1: 1.24, x0: -50, x1: 50 }], 540, 900); return c.open + `<rect width="1080" height="1920" fill="#120a0e"/>` + crowd(-20, 150, 1120, 1700, ["#b9bcc2", "#6e1527", "#d9dbe0", "#6e1527", "#8a8f98"], 72, l, 1.2, 13, 34) + c.close + SHADE(900, 0.85); }
  if (b === 2) { const c = camBlock(k, 37, [{ s0: 1.0, s1: 1.06 }], 540, 1100); return c.open + `<rect width="1080" height="1920" fill="#05070f"/>` + crowd(-20, 400, 1120, 600, RW, 73, l, 0.3, 9, 24) + `<rect y="1000" width="1080" height="920" fill="#2f7a33"/>` + led(160, 960, "1–0", "90'") + c.close + SHADE(900, 0.85); }
  const c = camBlock(k, 40, [{ s0: 1.04, s1: 1.1, ease: "out" }], 460, 1080);   // aproxima no placar inteiro (os dois chips dentro da área segura)
  const sw = -300 + 1600 * clamp(k / 30);
  return c.open + `<rect width="1080" height="1920" fill="#05070f"/>` + crowd(-20, 1260, 1120, 300, RW, 74, l, 0.8, 9, 24) + led(190, 960, "1–0", "90'", 540) +
    `<clipPath id="ledc"><rect x="190" y="960" width="540" height="240" rx="10"/></clipPath><g clip-path="url(#ledc)"><path d="M${f2(sw)},940 l120,0 l-160,280 l-120,0 Z" fill="#fff" fill-opacity="0.12"/></g>` + c.close + SHADE(700, 0.7);
}
function ribbonHands(l) { // mãos de terno amarrando fitas vermelha e branca na alça da taça
  const tie = BZ.io(clamp(l / 50)), sway = Math.sin(l * 0.15);
  let s = "";
  for (const [x0, col, ph] of [[-40, "#d00027", 0], [0, "#f4f4f0", 1], [40, "#d00027", 2]]) {
    const L = 120 + 380 * tie; let d = `M${700 + x0 * 0.3},640`;
    for (let k = 1; k <= 10; k++) d += ` L${f2(700 + x0 + 14 * Math.sin(l * 0.2 + k * 0.7 + ph) * (k / 10))},${f2(640 + (L * k) / 10)}`;
    s += `<path d="${d}" stroke="${col}" stroke-width="34" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="#000" stroke-opacity="0.15" stroke-width="34" fill="none" transform="translate(6 4)"/>`;
  }
  s += `<ellipse cx="700" cy="640" rx="44" ry="30" fill="#d00027"/><ellipse cx="700" cy="640" rx="20" ry="14" fill="#f4f4f0"/>`;
  const hx = 640 + 30 * Math.sin(l * 0.35) * (1 - tie), hy = 640 + 10 * sway;
  s += `<g><rect x="-60" y="${f2(hy - 40)}" width="${f2(hx - 40 + 60)}" height="90" rx="30" fill="#8a8f98"/><rect x="${f2(hx - 60)}" y="${f2(hy - 36)}" width="30" height="82" fill="#7a1c2b"/><ellipse cx="${f2(hx)}" cy="${f2(hy)}" rx="56" ry="46" fill="#e8b48f" stroke="#8c5a3c" stroke-width="4"/></g>`;
  s += `<g><rect x="${f2(860 + 20 * Math.sin(l * 0.3))}" y="${f2(hy - 10)}" width="260" height="90" rx="30" fill="#8a8f98"/><ellipse cx="${f2(840 + 20 * Math.sin(l * 0.3))}" cy="${f2(hy + 30)}" rx="56" ry="46" fill="#e8b48f" stroke="#8c5a3c" stroke-width="4"/></g>`;
  return s;
}
function shot2(l, t) { // close na taça: as fitas do vencedor já amarradas (vermelha e branca)
  const c = l < 52 ? camBlock(l, 26, [{ s0: 1.0, s1: 1.05 }, { s0: 1.35, s1: 1.4, x0: -60, x1: -80 }], 600, 900) : camBlock(l - 52, 44, [{ s0: 1.9, s1: 2.0, y0: -40, y1: -80 }], 700, 1020);
  return c.open + `<radialGradient id="tg" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#2b3550"/><stop offset="1" stop-color="#07090f"/></radialGradient><rect width="1080" height="1920" fill="url(#tg)"/>` +
    trophy(540, 1180, 4.2) + ribbonHands(l) + c.close + SHADE(800, 0.7);
}
function elevator(l, t, closeK, o = {}) { // elevador: paredes de aço, ele de frente, portas fechando (closeK 0 aberta → 1 fechada)
  let s = `<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b616b"/><stop offset="0.5" stop-color="#9aa1ab"/><stop offset="1" stop-color="#5b616b"/></linearGradient>` +
    `<rect width="1080" height="1920" fill="#1a1d22"/><rect x="140" y="420" width="800" height="1500" fill="url(#steel)"/><rect x="140" y="420" width="800" height="40" fill="#e9e3c8" fill-opacity="0.8"/>`;
  s += who("front", { bob: Math.sin(t * 2) * 1.5, armL: [12, 6], armR: [12, 6], handL: "relax", handR: "relax", face: { mouth: o.mouth ?? "press", brow: o.brow ?? -0.3, look: o.look ?? [0, 1] } }, C.johansson, 540, 2560, 1.7);
  const dw = 400 * closeK; s += `<rect x="${f2(140 - 400 + dw)}" y="420" width="400" height="1500" fill="#6b717b"/><rect x="${f2(940 - dw)}" y="420" width="400" height="1500" fill="#6b717b"/>` +
    `<path d="M${f2(140 + dw - 3)},420 L${f2(140 + dw - 3)},1920 M${f2(940 - dw + 3)},420 L${f2(940 - dw + 3)},1920" stroke="#2a2d33" stroke-width="6"/>`;
  s += `<rect x="440" y="300" width="200" height="100" rx="10" fill="#07080a"/>` + T(540, 380, o.floor ?? "4", 86, { anchor: "middle", w: 800, fill: "#ff5a3c", italic: false });
  return s;
}
function inside(l, t, o = {}) { // dentro do elevador, portas fechadas: ele em plano médio, luz do teto, mostrador do andar
  const fl = o.flicker ? 1 - 0.35 * o.flicker * (0.5 + 0.5 * Math.sin(l * 2.3)) : 1, br = Math.sin((2 * Math.PI * t) / 3);
  let s = `<rect width="1080" height="1920" fill="#2a2e35"/><rect x="60" y="300" width="960" height="1620" fill="url(#steel)"/>` +
    `<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b616b"/><stop offset="0.5" stop-color="#9aa1ab"/><stop offset="1" stop-color="#5b616b"/></linearGradient>` +
    Array.from({ length: 4 }, (_, i) => `<path d="M${260 + i * 190},300 L${260 + i * 190},1920" stroke="#4a4f58" stroke-width="4"/>`).join("") +
    `<rect x="60" y="1380" width="960" height="22" rx="11" fill="#c9ced6"/><rect x="60" y="260" width="960" height="40" fill="#fff6dc" fill-opacity="${f2(0.9 * fl)}"/>`;
  s += who("front", { bob: br * 2 + (o.jolt ?? 0), armL: [12, 6], armR: [12, 6], handL: "relax", handR: "relax", face: { mouth: o.mouth ?? "press", brow: o.brow ?? -0.2, look: o.look ?? [2, 1] } }, C.johansson, 560, 2560, 1.7);
  s += `<rect x="800" y="360" width="160" height="100" rx="10" fill="#07080a"/>` + T(880, 440, o.floor ?? "3", 86, { anchor: "middle", w: 800, fill: "#ff5a3c", italic: false });
  return s + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.25 * (1 - fl))}"/>`;
}
function shot3(l, t) { // ele entra no elevador, as portas fecham, o andar desce
  if (l < 46) { const close = BZ.soft(clamp((l - 1) / 43)), c = camBlock(l, 46, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + elevator(l, t, close, { floor: "4" }) + c.close + SHADE(700, 0.7); }
  const k = l - 46, c = camBlock(k, 40, [{ s0: 1.0, s1: 1.05 }], 560, 1100);
  return c.open + inside(k, t, { floor: k < 18 ? "4" : "3", look: [-2 + k * 0.1, 0] }) + c.close + SHADE(700, 0.7);
}
function shot4(l, t) { // 91': escanteio, rebote, chute rasteiro, rede (play 1) → corte para o elevador (o rugido do outro lado da parede)
  if (l < 62) return plate(10 + l) + flashRect(l >= 46 && l < 54 ? 0.3 * (1 - (l - 46) / 8) : 0) + SHADE(800, 0.7);
  const k = l - 62, c = camBlock(k, 46, [{ s0: 1.08, s1: 1.14 }], 560, 1000), fl = Math.exp(-k / 14);
  return c.open + inside(k, t, { floor: "2", look: [0, -4 * fl - 1], brow: 0.6 * fl, flicker: fl, jolt: 6 * fl * Math.sin(k * 1.5) }) + c.close + SHADE(700, 0.7);
}
function shot5(l, t) { // 93': outro escanteio, desvio, alguém estica a perna, 2–1 (play 2); freeze no gol; elevador de novo
  const lf = freezeT(l, G2 + 1, 20);
  if (lf < 62) return plate(72 + 10 + lf) + flashRect(lf >= G2 && lf < G2 + 8 && l === lf ? 0.35 * (1 - (lf - G2) / 8) : 0) + SHADE(800, 0.7);
  const k = lf - 62, c = camBlock(k, 46, [{ s0: 1.18, s1: 1.26 }], 560, 900), fl = Math.exp(-k / 14);
  return c.open + inside(k, t, { floor: "1", look: [3, -4 * fl], brow: 0.8 * fl, mouth: "o", flicker: fl, jolt: 6 * fl * Math.sin(k * 1.5) }) + c.close + SHADE(700, 0.7);
}
function lying(x, y, s, rot, M) { const pose = PZ({ ...REST, face: { eyes: "closed", mouth: "press", brow: -0.8 } }); return `<g transform="translate(${x} ${y}) rotate(${rot})">${who("side", pose, M, 0, 0, s, { shadow: false })}</g>`; }
function shot6(l, t) { // as portas abrem para o gramado: cinza deitados chorando, vermelho pulando; ele de boca aberta
  const open = BZ.io(clamp(l / 24));
  const b = l < 44 ? 0 : l < 88 ? 1 : 2;
  const pitch = (k) => `<rect width="1080" height="1920" fill="#05070f"/>` + crowd(-20, 300, 1120, 700, RW, 81, k, 1.5, 9, 24) + `<rect y="980" width="1080" height="940" fill="#2f7a33"/>` +
    lying(560, 1560, 0.5, -90, C.kuffour) + lying(330, 1300, 0.42, -90, C.basler) +
    who("front", { bob: -Math.max(0, Math.sin(k * 0.35)) * 30, armL: [120, 8], armR: [120, 8], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.solskjaer, 720, 1640, 0.55) +
    who("front", { bob: -Math.max(0, Math.sin(k * 0.35 + 1.7)) * 26, armL: [90, 40], armR: [130, 6], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.sheringham, 900, 1520, 0.48) +
    confetti(k, ["#d6121f", "#f6f6f3"], 9, 50, 1);
  if (b === 0) { const c = camBlock(l, 44, [{ s0: 1.0, s1: 1.05 }], 540, 1200);
    return c.open + pitch(l) + `<rect x="${f2(140 - 420 * open)}" y="0" width="420" height="1920" fill="#6b717b"/><rect x="${f2(520 + 420 * open)}" y="0" width="420" height="1920" fill="#6b717b"/>` +
      `<rect x="-60" y="0" width="200" height="1920" fill="#3c4048"/><rect x="940" y="0" width="200" height="1920" fill="#3c4048"/><rect x="132" y="0" width="10" height="1920" fill="#22252b"/><rect x="938" y="0" width="10" height="1920" fill="#22252b"/>` +
      who("back", { armL: [10, 4], armR: [10, 4] }, C.johansson, 540, 2500, 1.45) + c.close + SHADE(800, 0.8); }
  if (b === 1) { const k = l - 44, c = camBlock(k, 44, [{ s0: 1.0, s1: 1.06 }], 540, 1300); return c.open + pitch(l) + c.close + SHADE(800, 0.8); }
  const k = l - 88, c = camBlock(k, 44, [{ s0: 1.0, s1: 1.05 }], 560, 900); // contraplano: o mesmo interior do elevador, mostrador em 1
  return c.open + inside(k, t, { floor: "1", mouth: "o", brow: 1, look: [0, 2] }) + c.close + SHADE(800, 0.8);
}
function shot7(l, t, f) { // a cadeira dele vazia (drift lento); nos últimos quadros funde no quadro 0
  const back = N - 1 - f, k = 1 + 0.06 * BZ.drift(clamp(back / (N - TL.qOn)));
  let s = shot0(110 + l * 0.1, (110 + l * 0.1) / 24, k, true);
  if (f >= TL.loopAt) s += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0)}</g>`;
  return s;
}
const TX = [["HE LEFT HIS SEAT", 3], ["BARCELONA · 1999 · 1–0", 2], ["91' · 1–1", 2], ["93' · 2–1", 2], ["\"THE WINNERS|ARE CRYING…\"", 2], ["GREATEST COMEBACK EVER?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 500 });
  else if (f < S[2]) body = shot1(f - S[1], t) + txt(1, f - S[1], { size: 130, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t);
  else if (f < S[4]) body = shot3(f - S[3], t);
  else if (f < S[5]) body = whip(f - S[4], S[5] - S[4], shot4(f - S[4], t)) + (f - S[4] >= 46 && f - S[4] < 62 ? txt(2, f - S[4] - 46, { size: 170, style: "wipe", y: 1120 }) : f - S[4] >= 62 ? txt(2, 30, { size: 170, y: 1120 }) : "");
  else if (f < S[6]) { const l = f - S[5]; body = shot5(l, t) + (l >= G2 - 8 ? txt(3, l - G2 + 8, { size: 170, style: "wipe", y: 1238 }) : ""); }
  else if (f < TL.qOn) body = shot6(f - S[6], t) + txt(4, f - S[6] - 25, { size: 120, style: "ink", maxW: 768 });
  else { const back = N - 1 - f; body = shot7(f - TL.qOn, t, f) + txt(5, f - TL.qOn, { size: 140, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${textStatic(TX[0][0], TX[0][1], { size: 160, y: 500 })}</g>`; }
  return svgFrame(body + vig());
}
