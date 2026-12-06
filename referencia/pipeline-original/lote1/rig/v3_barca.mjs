// Football Mythos — vídeo 3 · Barça 16-17 · Messi (Real Madrid 2–3 Barcelona, 92'). 1080×1920, 24 fps, 720 quadros.
import { BZ, f2, E, clamp, spring, rng, LIME, svgFrame, makeText, vig, flashRect, flashAt, emblemEnd, who, crowd, T, shirtless, scoped, resetIds } from "./fmkit.mjs";
import { flyingJersey } from "./jersey.mjs";
import { castOf } from "./casts.mjs";
import { player } from "./chars.mjs";
import { gk } from "./kits3.mjs";
const C = castOf("v3_barca");
const REF = player(gk("#1b1d22", "#2fc3c7"), { skin: "clara", hair: "escuro", style: "calvo" }); // árbitro genérico
export const PLANES = [[0, 72], [72, 144], [144, 264], [264, 432], [432, 552], [552, 648], [648, 720]];
export const TEXT = [["Minute 92. The Bernabéu went silent.", 4], ["How did we get here?", 3], ["2–2. 90 minutes gone.", 1], ["92'.", 0],
  ["His 500th goal for Barça.", 1], ["He got a yellow card for it.", 3], ["Worth it.", 0]];
const text = makeText(TEXT);
export let P3DIR = null; export const setP3 = (d) => { P3DIR = d; };
const WHITE_CROWD = ["#c9ccd4", "#b9bcc5", "#d4d6dc", "#a9adb8", "#4a3270", "#2a2d3a", "#c9ccd4"];

// estádio branco visto do gramado (torcida em pé, congelada ou não)
function bernabeu(l, jump = 0, dim = 1) {
  let s = `<rect width="1080" height="1920" fill="#0a0e1a"/><rect y="0" width="1080" height="380" fill="#141b2e"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${60 + i * 260}" y="90" width="150" height="40" rx="8" fill="#20283a"/>` + `<ellipse cx="${135 + i * 260}" cy="110" rx="190" ry="110" fill="url(#glow)" fill-opacity="${f2(0.3 * dim)}"/>`;
  s += `<rect x="0" y="300" width="1080" height="1000" fill="#1c2232"/>` + crowd(-20, 320, 1120, 960, WHITE_CROWD, 92, l, jump, 10, 28);
  s += `<rect y="1290" width="1080" height="70" fill="#2b2f3a"/><rect y="1360" width="1080" height="560" fill="#2f6f2c"/>`;
  for (let i = -2; i < 8; i++) s += `<path d="M${i * 220},1360 L${i * 220 + 110},1360 L${i * 220 + 200},1920 L${i * 220 + 60},1920 Z" fill="#37802f"/>`;
  return s + TOPSHADE;
}
const TOPSHADE = `<linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d" stop-opacity="0.92"/><stop offset="0.75" stop-color="#07090d" stop-opacity="0.55"/><stop offset="1" stop-color="#07090d" stop-opacity="0"/></linearGradient><rect width="1080" height="1000" fill="url(#topShade)"/>`;
function clockBoard(x, y, txt, glow = 1) {
  return `<g filter="url(#fmShadow)"><rect x="${x}" y="${y}" width="250" height="120" rx="14" fill="#0a0b0d" fill-opacity="0.9" stroke="${LIME}" stroke-opacity="${f2(0.6 * glow)}" stroke-width="3"/>` + T(x + 125, y + 92, txt, 92, { anchor: "middle", w: 900, fill: LIME }) + `</g>`;
}

// ---------------- plano 1 · minuto 92, o Bernabéu em silêncio; ele de costas, braços abertos ----------------
function scene1(l, t, k = 1) {
  const push = 1 + 0.06 * BZ.drift(clamp(l / 72));
  let s = `<g transform="translate(540 1200) scale(${f2(push)}) translate(-540 -1200)">${bernabeu(l, 0)}`;
  s += `<ellipse cx="540" cy="1640" rx="300" ry="60" fill="#fff6dc" fill-opacity="0.12"/>`;
  const open = k * (80 + 6 * Math.sin(t * 1.4));
  s += who("back", { bob: -2 + 2 * Math.sin(t * 2.4), armL: [open, 6 + 3 * Math.sin(t * 2.4)], armR: [open, 6 + 3 * Math.sin(t * 2.4 + 0.4)], handL: "open", handR: "open", stance: 40 }, C.messi, 540, 1790, 0.62, { filter: "backlit" });
  s += clockBoard(760, 1150, "92'") + `</g>`;
  return s + vig();
}
function plane1(l, t) { return scene1(l, t) + text(0, l + 40, { style: "blur", size: 104 }); }

// ---------------- plano 2 · rebobina como fita até o placar ----------------
function plane2(l, t) {
  const back = 72 - l * 0.9; // a cena volta no tempo
  let s = scene1(Math.max(0, back), t, clamp(1 - l / 40));
  // faixas de fita, deslocamento de cor e linhas de varredura
  const r = rng(200 + Math.floor(l / 2));
  for (let i = 0; i < 6; i++) { const y = r() * 1920, h = 20 + r() * 80; s += `<rect x="0" y="${f2(y)}" width="1080" height="${f2(h)}" fill="#ffffff" fill-opacity="${f2(0.06 + r() * 0.08)}" transform="translate(${f2((r() - 0.5) * 60)} 0)"/>`; }
  s += `<rect width="1080" height="1920" fill="#ff2e6a" fill-opacity="0.05" transform="translate(6 0)"/><rect width="1080" height="1920" fill="#2ee6ff" fill-opacity="0.05" transform="translate(-6 0)"/>`;
  for (let y = 0; y < 1920; y += 6) s += `<rect y="${y}" width="1080" height="2" fill="#000" fill-opacity="0.18"/>`;
  s += `<g filter="url(#fmShadow)">` + T(960, 300, "◀◀", 90, { anchor: "end", w: 900, fill: "#ffffff", italic: false, font: "Inter, sans-serif" }) + `</g>`;
  if (l > 60) s += flashRect(BZ.io((l - 60) / 12) * 0.9, "#0a0b0d");
  return s + text(1, l - 4, { style: "wipe", size: 110 });
}

// ---------------- plano 3 · 2–2, relógio em 90:00; os dois times em silhueta ----------------
function plane3(l, t) {
  const push = 1 + 0.14 * BZ.drift(clamp(l / 120));
  let s = `<rect width="1080" height="1920" fill="#07090d"/><ellipse cx="540" cy="900" rx="700" ry="600" fill="#1d2a44" fill-opacity="0.5"/>`;
  s += `<g transform="translate(540 900) scale(${f2(push)}) translate(-540 -900)">`;
  const sec = Math.floor(l / 24), clock = `90:${String(sec).padStart(2, "0")}`;
  s += `<g filter="url(#fmShadow)"><rect x="90" y="700" width="900" height="260" rx="20" fill="#0a0b0d" fill-opacity="0.92"/>` +
    T(300, 860, "REAL MADRID", 54, { anchor: "middle", w: 800 }) + T(540, 875, "2–2", 150, { anchor: "middle", w: 900, fill: LIME }) + T(780, 860, "BARCELONA", 54, { anchor: "middle", w: 800 }) +
    `<rect x="420" y="980" width="240" height="90" rx="12" fill="#0a0b0d" fill-opacity="0.92"/>` + T(540, 1048, clock, 66, { anchor: "middle", w: 900 }) + `</g></g>`;
  // luz de refletor varrendo devagar a arquibancada atrás do placar
  { const x = -500 + (l * 14) % 2100; s += `<path d="M${x},300 L${x + 260},300 L${x + 60},1500 L${x - 200},1500 Z" fill="#cfe0ff" fill-opacity="0.07"/>`; }
  // silhuetas: brancos à esquerda, Barça à direita, olhando o placar
  const left = [C.marcelo, C.carvajal, C.casemiro, C.kroos], right = [C.messi, C.alba, C.suarez, C.pique];
  left.forEach((M, i) => { s += `<g filter="url(#rimL)">${who("back", { bob: Math.sin(t * 2.2 + i) * 5, hipX: 3 * Math.sin(t * 1.1 + i), armL: [14, -10], armR: [14, -10], handL: "fist", handR: "fist" }, M, 120 + i * 105, 1990 + (i % 2) * 40, 0.78, { shadow: false })}</g>`; });
  right.forEach((M, i) => { s += `<g filter="url(#rimR)">${who("back", { bob: Math.sin(t * 2.2 + i + 2) * 5, hipX: 3 * Math.sin(t * 1.1 + i + 2), armL: [14, -10], armR: [14, -10], handL: "fist", handR: "fist" }, M, 960 - i * 105, 1990 + (i % 2) * 40, 0.78, { shadow: false })}</g>`; });
  return s + vig() + text(2, l - 6, { style: "ink", size: 116, y: 380 });
}

// ---------------- plano 4 · campo 3D: lateral vai à linha, toca para trás; o 10 bate de canhota ----------------
function plane4(l, t) {
  let s = P3DIR ? `<image href="${P3DIR}/f${String(l).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>` : `<rect width="1080" height="1920" fill="#2f6a2c"/>`;
  s += `<rect x="0" y="0" width="1080" height="700" fill="url(#fadeDown)" transform="rotate(180 540 350)"/>`;
  return s + vig() + text(3, l - 4, { style: "blur", size: 220 });
}

// ---------------- plano 5 · sem camisa, de costas, ele ergue a camisa para a torcida ----------------
function plane5(l, t) {
  const push = 1 + 0.05 * BZ.drift(clamp(l / 120)), up = spring(clamp((l - 4) / 26), 2.2, 0.65);
  let s = `<g transform="translate(540 1300) scale(${f2(push)}) translate(-540 -1300)">${bernabeu(l, 0.4, 1)}`;
  // flashes de câmera na arquibancada
  const r = rng(500 + Math.floor(l / 3)); for (let i = 0; i < 7; i++) s += `<circle cx="${f2(r() * 1080)}" cy="${f2(340 + r() * 900)}" r="${f2(8 + r() * 10)}" fill="#ffffff" fill-opacity="${f2(0.5 + r() * 0.5)}"/>`;
  const X = 540, Y = 1900, S = 0.95, arm = 18 + 142 * up;
  // a camisa fica à frente dele (virada para a torcida): de costas, a cabeça e as mãos dele passam por cima dela
  resetIds();
  const sy = 1110 - 70 * up;
  s += scoped(flyingJersey({ x: X, y: sy, s: 1.35 * (0.6 + 0.4 * up), rot: 0, turn: 0, gold: 0, flash: 0, t: t * 0.6, J: C.messi.jersey, glow: 0 }));
  s += who("back", { bob: -4 * up, armL: [arm, 8], armR: [arm, 8], handL: "fist", handR: "fist", stance: 40, armLenL: 1.2, armLenR: 1.2 }, shirtless(C.messi), X, Y, S) + `</g>`;
  return s + vig() + text(4, l - 20, { style: "blur", size: 112 });
}

// ---------------- plano 6 · o árbitro ergue o amarelo; o cartão sobe e assenta ----------------
function card(cx, cy, s, rot = 0, sx = 1) {
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(s * sx)} ${f2(s)})" filter="url(#fmShadow)"><rect x="-60" y="-85" width="120" height="170" rx="10" fill="#f6d21e" stroke="#b39400" stroke-width="4"/><rect x="-52" y="-77" width="40" height="154" fill="#fff6a8" fill-opacity="0.35"/></g>`;
}
function plane6(l, t) {
  const up = spring(clamp((l - 6) / 24), 2.4, 0.55), zoom = 1 + 1.6 * BZ.io(clamp((l - 40) / 24));
  const cx = 612, cy = 1475 - 420 * up;
  let s = `<g transform="translate(${cx} ${f2(cy)}) scale(${f2(zoom)}) translate(${-cx} ${f2(-cy)})">${bernabeu(l, 0.2, 0.8)}`;
  s += who("front", { bob: -2, armL: [14, 8], armR: [14 + 150 * up, 6], handL: "fist", handR: "fist", face: { mouth: "press", brow: -0.8 } }, REF, 540, 1880, 0.92);
  s += card(cx, cy, 0.9, -8 + 8 * up) + `</g>`;
  return s + vig() + text(5, l - 30, { style: "wipe", size: 104 });
}

// ---------------- plano 7 · o cartão girando no escuro; emblema ----------------
function plane7(l, t) {
  let s = `<rect width="1080" height="1920" fill="#07090d"/><ellipse cx="540" cy="1150" rx="420" ry="420" fill="url(#glow)" fill-opacity="0.35"/>`;
  s += card(540, 1150, 2.2, 6 * Math.sin(t), Math.cos(l * 0.09));
  return s + vig() + text(6, l, { style: "blur", size: 180, out: 38 }) + emblemEnd(l, 44);
}

export function frame(f) {
  const t = f / 24; let body;
  if (f < 72) body = plane1(f, t); else if (f < 144) body = plane2(f - 72, t); else if (f < 264) body = plane3(f - 144, t);
  else if (f < 432) body = plane4(f - 264, t); else if (f < 552) body = plane5(f - 432, t); else if (f < 648) body = plane6(f - 552, t); else body = plane7(f - 648, t);
  body += flashRect(flashAt(f, 264) * 0.8) + flashRect(flashAt(f, 432) * 0.7) + flashRect(flashAt(f, 552) * 0.5, "#fff6a8") + flashRect(flashAt(f, 648) * 0.4);
  return svgFrame(body);
}
