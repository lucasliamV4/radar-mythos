// Football Mythos · #52 "Why Do Footballers Swap Shirts?" — série "Why football has…" #4 (LEVE, ~20 s)
// França 5–2 Inglaterra (Colombes, Paris, 14/05/1931): os franceses pedem as camisas inglesas como lembrança (1ª troca registrada, FIFA) ·
// Pelé e Bobby Moore trocam camisas (Guadalajara, 1970) e a foto corre o mundo.
// v1 (09/12, animador-lote3) nos critérios v2.1: cenário em 3 camadas, legenda com limão, build adulto, sem bonecos de torcida, pose viva, loop.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { REST, PZ, X0, scoped, shirtless } from "./fmkit.mjs";
import { flyingJersey } from "./jersey.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["It started with a humiliation.", "Paris, 1931. France beat England 5–2.", "The French players ask for the English shirts.", "As souvenirs.",
  "1970. Pelé and Bobby Moore swap shirts.", "The photo goes everywhere.", "Whose shirt would you want: Pelé's, or Messi's?"];
export const PLAN = [[0.08, 2.28], [2.58, 6.58], [6.88, 9.24], [9.54, 10.34], [10.64, 14.12], [14.42, 16.22], [16.52, 19.38]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).troca, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).troca; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.45 * 24);
export let TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), loopAt: N };
export const FREEZE = [];
export const HOLDS = [];
export let DOODLE = 0;

const C = castL1Plain("p52_troca");
const J = { eng: C.en1.jersey, fra: C.fr1.jersey, bra: C.pele.jersey, e70: C.moore.jersey };

// ---------- pose viva ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const shirt = (x, y, s, rot, Jm, t, turn = 0) => scoped(flyingJersey({ x, y, s, rot, turn, gold: 0, flash: 0, t, J: Jm, glow: 0 }));

// ---------- legenda ----------
const HL = [99, 5, 6, 1, 5, 3, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;

// ---------- 0 · gancho: as duas camisas (Inglaterra branca, França azul) cruzando no ar, trocando de mão ----------
// fundo: parede escura com a luz de dois refletores · meio: feixes de luz e poeira · frente: as camisas e as duas mãos que as seguram
function hookBg(l) {
  let s = `<radialGradient id="hkG" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stop-color="#22305a"/><stop offset="1" stop-color="#070a14"/></radialGradient><rect width="1080" height="1920" fill="url(#hkG)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${i * 130 - 40}" y="0" width="6" height="1920" fill="#0b1022" fill-opacity="0.6"/>`;     // painéis da parede (fundo)
  for (const [x, a] of [[220, 0.16], [860, 0.14]]) s += `<path d="M${x - 40},0 L${x + 40},0 L${x + 260},1920 L${x - 260},1920 Z" fill="#fff2c8" fill-opacity="${f2(a + 0.03 * Math.sin(l * 0.07 + x))}"/>`;  // feixes (meio)
  return s + `<rect y="1640" width="1080" height="280" fill="#05070e" fill-opacity="0.55"/>` + dust(l, 1920, 22);
}
const arm = (x0, y0, x1, y1, sleeve, cuff, skin = "#c98e6a") => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), d = (a * 180) / Math.PI;
  return `<g transform="translate(${f2(x0)} ${f2(y0)}) rotate(${f2(d)})"><rect x="0" y="-46" width="${f2(L - 60)}" height="92" rx="40" fill="${sleeve}" stroke="#0b0d14" stroke-width="7"/>` +
    `<rect x="${f2(L - 96)}" y="-48" width="26" height="96" fill="${cuff}"/><ellipse cx="${f2(L - 20)}" cy="0" rx="62" ry="50" fill="${skin}" stroke="#0b0d14" stroke-width="7"/><path d="M${f2(L - 30)},-30 q30,-14 46,6" fill="none" stroke="#0b0d14" stroke-width="6" stroke-linecap="round" stroke-opacity="0.6"/></g>`; };
// th: 0 = cruzadas como no quadro 0 (branca à esquerda subindo, azul à direita descendo)
function shirtsPair(l, th, s = 1.42) {
  const cx = 540, cy = 1080, R = 190, A = { x: cx - R * Math.cos(th), y: cy + 70 - 160 * Math.sin(th) }, B = { x: cx + R * Math.cos(th), y: cy - 70 + 160 * Math.sin(th) };
  const t = l / 24, wa = 4 * Math.sin(l * 0.11), wb = 4 * Math.sin(l * 0.11 + 2);
  let o = shirt(A.x, A.y, s, -16 + wa, J.eng, t) + shirt(B.x, B.y, s, 14 + wb, J.fra, t + 1);
  o += arm(-160, 1900, A.x - 70, A.y + 250, "#1f3f9a", "#f4f4f0") + arm(1240, 1840, B.x + 70, B.y + 230, "#f4f2ea", "#1b2a4e", "#e2b48c");
  return o;
}
function shHook(l, len, th0, th1) { const c = camBlock(l, len, [{ s0: th0 === 0 ? 1.0 : 1.05, s1: th0 === 0 ? 1.05 : 1.0 }], 540, 1080), th = th0 + (th1 - th0) * BZ.io(clamp(l / len));
  return hookBg(l) + c.open + shirtsPair(l, th) + c.close + SHADE(760, 0.6); }

// ---------- 1 · Paris, 1931: o estádio de Colombes (fundo: arquibancada de pontinhos sob o telhado · meio: placar de madeira e a cerca · chão: gramado) ----------
const OLD = ["#2b2620", "#4a3f33", "#6b5d4a", "#1f3f9a", "#f4f2ea", "#3a3a3a", "#8a7a62"];
function colombes(l, jump = 0.4) {
  let s = `<linearGradient id="sk31" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f93a8"/><stop offset="1" stop-color="#bfc6bb"/></linearGradient><rect width="1080" height="1920" fill="url(#sk31)"/>`;
  s += `<path d="M-40,330 L1120,290 L1120,360 L-40,400 Z" fill="#3a332a"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 135}" y="${f2(330 - i * 4)}" width="10" height="520" fill="#3a332a"/>`).join("");
  s += `<rect y="390" width="1080" height="470" fill="#2a251e"/>` + crowd(-20, 400, 1120, 440, OLD, 31, l, jump, 10, 26);
  s += `<rect y="840" width="1080" height="26" fill="#6b5d4a"/>` + Array.from({ length: 28 }, (_, i) => `<rect x="${i * 40}" y="820" width="8" height="46" fill="#4a3f33"/>`).join("");
  s += `<rect y="866" width="1080" height="1054" fill="#3f8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${866 + i * 160}" width="1080" height="80" fill="#5c8844" fill-opacity="0.5"/>`).join("");
  return s;
}
function oldBoard(x, y, l) { const u = BZ.out(clamp(l / 10));
  return `<g transform="translate(${x} ${y}) scale(${f2(0.9 + 0.1 * u)})" opacity="${f2(u)}"><rect x="-230" y="-120" width="460" height="230" fill="#3d2f22" stroke="#1d150e" stroke-width="10"/>` +
    `<text x="-130" y="-40" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#f1e6cc">FRANCE</text><text x="130" y="-40" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#f1e6cc">ENGLAND</text>` +
    `<rect x="-200" y="-6" width="140" height="96" fill="#1d150e"/><rect x="60" y="-6" width="140" height="96" fill="#1d150e"/>` +
    `<text x="-130" y="74" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="#b8f135">5</text><text x="130" y="74" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="#f1e6cc">2</text></g>`; }
function shParis(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06, y0: 0, y1: -20 }], 540, 1200), ph = (2 * Math.PI * l) / 16, up = BZ.out(clamp(l / 8));
  let s = colombes(l, 1.1) + oldBoard(540, 640, l - 4);
  const jump = (k, x, y, sc, M) => whoV("front", { bob: -10 * Math.abs(Math.sin(ph + k)) * up, armL: [12 + 150 * up, 14], armR: [12 + 140 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, M, x, y, sc);
  s += jump(1, 200, 1980, 0.9, C.fr2) + jump(2.2, 880, 1990, 0.9, C.fr3) + jump(0, 540, 2110, 1.1, C.fr1);
  return c.open + sat(0.85, s) + c.close + `<rect width="1080" height="1920" fill="#7a5a2a" fill-opacity="0.06"/>` + SHADE(800, 0.55); }

// ---------- 2 · o pedido: o inglês (sem camisa) entrega a camisa branca ao francês; 3 · lembrança: o francês ergue a camisa ----------
function shAsk(l, len, kSouv) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, x0: 0, x1: 0 }], 540, 1250), give = BZ.io(clamp((l - 16) / 22));
  let s = colombes(l, 0.3);
  // inglês à esquerda (de perfil, olhando para a direita), francês à direita (espelhado)
  const rch = BZ.out(clamp(l / 12));
  s += whoV("front", { armL: [10, 8], armR: [70 - 20 * give, 30], headRot: 5, face: { mouth: "smile", brow: 0.2, look: [4, 0] } }, shirtless(C.en1), 300, 2000, 1.15);
  s += whoV("front", { armL: [20 + 50 * rch, 30], armR: [10, 8], headRot: -5, face: { mouth: l > 20 ? "grin" : "smile", brow: 0.6, look: [-4, 0] } }, C.fr1, 780, 2000, 1.15);
  const sx = 470 + 140 * give, sy = 1330 - 30 * Math.sin(Math.PI * give);
  s += shirt(sx, sy, 0.6, -6 + 10 * give, J.eng, l / 24);
  if (l >= kSouv) {   // 3 · lembrança: close do francês de frente, erguendo a camisa inglesa
    const k = l - kSouv, cc = camBlock(k, len - kSouv, [{ s0: 1.04, s1: 1.1 }], 540, 1000), up = BZ.out(clamp(k / 8));
    let z = colombes(l, 0.2) + whoV("front", { armL: [60 + 95 * up, 25], armR: [60 + 95 * up, 25], face: { mouth: "grin", eyes: "happy", brow: 0.8 } }, C.fr1, 540, 2500, 1.9, { close: true });
    z += shirt(540, 830 - 30 * up, 1.45, 0, J.eng, l / 24);
    return cc.open + sat(0.85, z) + cc.close + `<rect width="1080" height="1920" fill="#7a5a2a" fill-opacity="0.06"/>` + SHADE(800, 0.55);
  }
  return c.open + sat(0.85, s) + c.close + `<rect width="1080" height="1920" fill="#7a5a2a" fill-opacity="0.06"/>` + SHADE(800, 0.55);
}

// ---------- 4 · 1970, Guadalajara: Pelé e Bobby Moore, sem camisa, trocam as camisas no gramado (sol do meio-dia) ----------
const MEX = ["#f7d117", "#f4f4f0", "#1f3f8a", "#d0213a", "#0b5a3c", "#16181a"];
function jalisco(l, jump = 0.5) {
  let s = `<linearGradient id="sk70" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f82bd"/><stop offset="1" stop-color="#94c4de"/></linearGradient><rect width="1080" height="1920" fill="url(#sk70)"/>`;
  s += `<circle cx="900" cy="170" r="70" fill="#fff6d8" fill-opacity="0.9"/><circle cx="900" cy="170" r="140" fill="#fff6d8" fill-opacity="0.18"/>`;
  s += `<rect y="380" width="1080" height="480" fill="#7a7466"/>` + crowd(-20, 390, 1120, 450, MEX, 70, l, jump, 10, 26);
  s += `<rect y="840" width="1080" height="22" fill="#d9d3c4"/><rect y="862" width="1080" height="1058" fill="#3f8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${862 + i * 160}" width="1080" height="80" fill="#4c9a44" fill-opacity="0.5"/>`).join("");
  return s + `<path d="M0,880 L1080,880" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.7"/>`;
}
function shSwap(l, len) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1250), sw = BZ.io(clamp((l - 18) / 26));
  let s = jalisco(l, 0.4);
  s += whoV("front", { armL: [10, 8], armR: [65, 30], headRot: 5, face: { mouth: "smile", brow: 0.5, look: [4, 0] } }, shirtless(C.pele), 300, 2000, 1.15);
  s += whoV("front", { armL: [65, 30], armR: [10, 8], headRot: -5, face: { mouth: "smile", brow: 0.5, look: [-4, 0] } }, shirtless(C.moore), 780, 2000, 1.15);
  // as camisas trocam de mão em arco (amarela vai para a direita por cima, branca para a esquerda por baixo)
  const ya = 1300 - 120 * Math.sin(Math.PI * sw), yb = 1360 + 40 * Math.sin(Math.PI * sw);
  s += shirt(470 + 150 * sw, ya, 0.62, -8 + 16 * sw, J.bra, l / 24) + shirt(620 - 150 * sw, yb, 0.62, 8 - 16 * sw, J.e70, l / 24 + 1);
  return c.open + s + c.close + SHADE(800, 0.5);
}

// ---------- 5 · a foto: os dois com a camisa trocada, flash; vira foto impressa e se multiplica (jornais pelo mundo) ----------
function photoScene(l) { return jalisco(l, 0.3) +
  whoV("front", { armL: [14, 10], armR: [70, 40], headRot: 4, face: { mouth: "grin", eyes: "happy", brow: 0.8 } }, C.peleT, 380, 2080, 1.15) +
  whoV("front", { armL: [70, 40], armR: [14, 10], headRot: -4, face: { mouth: "grin", brow: 0.7 } }, C.mooreT, 700, 2080, 1.15); }
function shPhoto(l, len) {
  const fr = 10, fl = l < fr ? 0 : Math.max(0, 1 - (l - fr) / 8), pr = BZ.io(clamp((l - fr - 4) / 12));   // flash, depois a foto encolhe e vira impressa
  let scene = photoScene(Math.min(l, fr));
  const sc = 1 - 0.46 * pr, rot = -4 * pr;
  let s = `<rect width="1080" height="1920" fill="#1a1712"/>`;
  // cópias espalhadas (jornais) entram depois da foto pousar
  const copies = [[200, 520, -14], [880, 560, 11], [170, 1460, 9], [900, 1500, -8], [540, 330, 4], [540, 1700, -5]];
  copies.forEach(([x, y, r], i) => { const u = BZ.out(clamp((l - fr - 14 - i * 3) / 8)); if (u <= 0) return;
    s += `<g transform="translate(${f2(x + (1 - u) * (x < 540 ? -400 : 400))} ${y}) rotate(${r}) scale(0.34)" opacity="${f2(u)}"><rect x="-560" y="-760" width="1120" height="1520" fill="#ece5d2"/><rect x="-500" y="-700" width="1000" height="80" fill="#2a2620"/><rect x="-500" y="-590" width="1000" height="700" fill="#57503f"/>` +
      Array.from({ length: 6 }, (_, k) => `<rect x="-500" y="${150 + k * 80}" width="${k % 3 === 2 ? 600 : 1000}" height="30" fill="#8a826e"/>`).join("") + `</g>`; });
  s += `<g transform="translate(540 1000) rotate(${f2(rot)}) scale(${f2(sc)}) translate(-540 -1000)"><rect x="-40" y="-40" width="1160" height="2000" fill="#f4f0e4"/><clipPath id="phC"><rect width="1080" height="1920"/></clipPath><g clip-path="url(#phC)">${pr > 0 ? sat(1 - 0.35 * pr, scene) : scene}</g></g>`;
  return s + flashRect(fl) + SHADE(700, 0.5);
}

const HOOK = ["IT STARTED IN|PARIS", 3];
const S = {};
function plan() { S.paris = q(SEG[1][0]) - 4; S.ask = q(SEG[2][0]) - 3; S.souv = q(SEG[3][0]) - 2; S.swap = q(SEG[4][0]) - 3; S.photo = q(SEG[5][0]) - 4; S.end = q(SEG[6][0]) - 4; }
plan();
TL = { ...TL, qOn: q(QA) - 6, virada: S.swap, silence: [S.photo + 8, S.photo + 9] };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.paris) { sc = shHook(f, S.paris, 0, 0.18); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.ask) sc = shParis(f - S.paris, S.ask - S.paris);
  else if (f < S.swap) sc = shAsk(f - S.ask, S.swap - S.ask, S.souv - S.ask);
  else if (f < S.photo) sc = shSwap(f - S.swap, S.photo - S.swap);
  else if (f < S.end) sc = shPhoto(f - S.photo, S.end - S.photo);
  else { const l = f - S.end; sc = shHook(l, N - S.end, -0.22, 0); }   // volta às camisas do quadro 0 (loop)
  if (f < S.end && f >= S.paris) { sc += darken(0.07); if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("WHOSE SHIRT?|PELÉ'S OR MESSI'S?", 2, l, { size: 110, y: 430, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
