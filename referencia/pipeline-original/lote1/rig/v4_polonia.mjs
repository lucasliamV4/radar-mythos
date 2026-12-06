// Football Mythos — vídeo 4 · Polônia 22 · Lewandowski. 1080×1920, 24 fps, 720 quadros, 120 BPM.
import { BZ, blurG, f2, E, clamp, spring, rng, LIME, svgFrame, makeText, vig, flashRect, flashAt, emblemEnd, who, crowd, T, ballSvg, floodlights, confetti, kneelBack, runBack } from "./fmkit.mjs";
import { kickBack } from "./poses_fm.mjs";
import { flyingJersey } from "./jersey.mjs";
import { scoped, resetIds } from "./fmkit.mjs";
import { castOf } from "./casts.mjs";
const C = castOf("v4_polonia");
export const PLANES = [[0, 72], [72, 168], [168, 288], [288, 456], [456, 600], [600, 720]];
export const TEXT = [["One of the deadliest strikers alive had 0 World Cup goals.", 7], ["Russia 2018: three games, no goals.", 4], ["Qatar 2022. Penalty. Saved.", 3],
  ["82'. Finally.", 1], ["His first World Cup goal. At 34.", 5], ["Even a Saudi fan had his shirt on underneath.", 6]];
const text = makeText(TEXT);
export let P3DIR = null; export const setP3 = (d) => { P3DIR = d; };
const img = (dir, i) => (P3DIR ? `<image href="${P3DIR}${dir}/f${String(i).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>` : `<rect width="1080" height="1920" fill="#2f6a2c"/>`);
const TOPSHADE = `<linearGradient id="topShade4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d" stop-opacity="0.9"/><stop offset="1" stop-color="#07090d" stop-opacity="0"/></linearGradient><rect width="1080" height="900" fill="url(#topShade4)"/>`;

// ---------------- plano 1 · um 0 gigante tremendo no preto ----------------
function zero(l, t, k = 0) { // k: 0 → número; 1 → vira o círculo central
  const jx = (1 - k) * 4 * Math.sin(t * 37), jy = (1 - k) * 3 * Math.sin(t * 29 + 1);
  if (k <= 0) return `<g filter="url(#fmShadow)">` + T(540 + jx, 1520 + jy, "0", 1050, { anchor: "middle", w: 900, fill: "#ffffff" }) + `</g>`;
  const rx = 230 + 140 * k, ry = 330 - 150 * k;
  return `<ellipse cx="540" cy="${f2(1180 - 80 * k)}" rx="${f2(rx)}" ry="${f2(ry)}" fill="none" stroke="#ffffff" stroke-width="${f2(150 - 138 * k)}"/>`;
}
function plane1(l, t) {
  let s = `<rect width="1080" height="1920" fill="#060709"/>` + zero(l, t);
  return s + text(0, l + 40, { style: "blur", size: 104 });
}

// ---------------- plano 2 · o 0 vira o círculo central; Rússia 2018, três jogos, nenhum gol ----------------
const GAMES = [["POL", "1–2", "SEN"], ["POL", "0–3", "COL"], ["POL", "1–0", "JPN"]];
function plane2(l, t) {
  let s;
  if (l < 12) { const k = BZ.io(l / 12); s = `<rect width="1080" height="1920" fill="${k > 0.5 ? "#2f6f2c" : "#060709"}"/>` + (k > 0.5 ? `<rect width="1080" height="1920" fill="#060709" fill-opacity="${f2(2 - 2 * k)}"/>` : "") + zero(l, t, k); }
  else { const i = l - 12, g = Math.min(2, Math.floor(i / 28)); s = img("a", i) + TOPSHADE;
    s += `<g filter="url(#fmShadow)"><rect x="660" y="300" width="300" height="96" rx="12" fill="#0a0b0d" fill-opacity="0.85"/>` + T(810, 368, GAMES[g].join(" "), 50, { anchor: "middle", w: 800 }) + `</g>`; }
  return s + vig() + text(1, l - 6, { style: "ink", size: 108, maxW: 520 });
}

// ---------------- plano 3 · Catar, estreia: pênalti, o goleiro defende (atrás do batedor) ----------------
function plane3(l, t) {
  let s = `<rect width="1080" height="1920" fill="#0d1426"/>` + crowd(-20, 280, 1120, 560, ["#0f5a3a", "#f4f4f0", "#b81f2b", "#0f5a3a", "#2a2d3a", "#f4f4f0"], 44, l, 0.25, 9, 26);
  s += `<rect y="840" width="1080" height="1080" fill="#2f6f2c"/>`;
  for (let i = -3; i < 9; i++) s += `<path d="M${540 + i * 70},840 L${540 + i * 70 + 35},840 L${540 + i * 260 + 130},1920 L${540 + i * 260},1920 Z" fill="#37802f"/>`;
  s += `<path d="M120,1000 L960,1000" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.8"/>`;
  // gol
  s += `<rect x="250" y="700" width="580" height="300" fill="#ffffff" fill-opacity="0.07"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${250 + i * 48},700 L${250 + i * 48},1000" stroke="#eef3f7" stroke-opacity="0.35" stroke-width="2"/>`;
  for (let j = 0; j <= 6; j++) s += `<path d="M250,${700 + j * 50} L830,${700 + j * 50}" stroke="#eef3f7" stroke-opacity="0.3" stroke-width="2"/>`;
  s += `<path d="M250,1000 L250,700 L830,700 L830,1000" fill="none" stroke="#f7f7f4" stroke-width="16" stroke-linejoin="round"/>`;
  // goleiro (de frente): espera, mergulha para a esquerda e segura
  const dive = BZ.out(clamp((l - 64) / 8));
  const kx = 540 - 190 * dive, ky = 1000 - 40 * dive, rot = -72 * dive;
  s += `<g transform="rotate(${f2(rot)} ${f2(kx)} ${f2(ky - 120)})">${who("front", { bob: -6 * Math.sin(t * 6) * (1 - dive), armL: [40 + 110 * dive, 30], armR: [40 + 120 * dive, 20], handL: "open", handR: "open", stance: 46, face: { mouth: dive > 0.5 ? "press" : "o", brow: -0.6 } }, C.ochoa, kx, ky, 0.46, { shadow: false })}</g>`;
  // bola: na marca; sai no contato (l = 62) e vai às mãos do goleiro (l = 70); depois cai
  const spot = [585, 1700], hand = [kx - 70, ky - 190];
  let b, br;
  if (l < 62) { b = spot; br = 30; } else if (l < 70) { const u = (l - 62) / 8; b = [spot[0] + (hand[0] - spot[0]) * u, spot[1] + (hand[1] - spot[1]) * u - 90 * Math.sin(Math.PI * u)]; br = 30 - 16 * u; }
  else { const u = clamp((l - 70) / 20); b = [hand[0] - 30 * u, hand[1] + 230 * u * u]; br = 16; }
  // batedor de costas: corrida curta (passos) e chute no quadro 62
  const ap = clamp((l - 24) / 34), y = 1990 - 240 * BZ.soft(ap), X = 600 - 54 * BZ.soft(ap), SCK = 1.0 - 0.14 * BZ.soft(ap);
  const pose = l < 24 ? { bob: Math.sin(t * 2.4) * 2, armL: [16, -10], armR: [16, -10], handL: "fist", handR: "fist", stance: 40 } : l < 56 ? runBack((2 * Math.PI * (l - 24)) / 16) : kickBack(clamp((l - 56) / 17));
  const kid = who("back", pose, C.lewandowski, X, y, SCK);
  s += l < 62 ? ballSvg(b, br, 0) + kid : ballSvg(b, br, l * 30) + kid; // a bola está mais longe da câmera que ele
  return s + TOPSHADE + vig() + text(2, l - 66, { style: "wipe", size: 112 });
}

// ---------------- plano 4 · Arábia Saudita, 82': erro, roubada, toque na saída do goleiro (campo 3D) ----------------
function plane4(l, t) { return img("b", l) + TOPSHADE + vig() + text(3, l - 100, { style: "blur", size: 150 }); }

// ---------------- plano 5 · de joelhos, chorando, de costas: LEWANDOWSKI 9 ----------------
function plane5(l, t) {
  const push = 1 + 0.12 * BZ.drift(clamp(l / 144)), dx = -50 * BZ.soft(clamp(l / 144));
  let s = `<rect width="1080" height="1920" fill="#0a0e1a"/>`;
  const r = rng(77); for (let i = 0; i < 40; i++) s += `<circle cx="${f2(r() * 1080 + dx * 0.4)}" cy="${f2(200 + ((r() * 900 - l * 1.6) % 900 + 900) % 900)}" r="${f2(20 + r() * 50)}" fill="${["#f4f4f0", "#d3202e", "#fff3d6"][i % 3]}" fill-opacity="${f2(0.06 + 0.06 * Math.sin(t * 1.2 + i))}"/>`;
  s += `<rect y="1250" width="1080" height="670" fill="#24521f"/><ellipse cx="540" cy="1620" rx="420" ry="90" fill="#fff3d6" fill-opacity="0.12"/>`;
  const sob = 7 * Math.max(0, Math.sin(t * 7)) * (0.6 + 0.4 * Math.sin(t * 1.3));
  s += `<g transform="translate(${f2(540 + dx)} 1500) scale(${f2(push)}) translate(-540 -1500)">${who("back", kneelBack({ bob: sob, lean: 0.9 + 0.1 * Math.sin(t * 1.1) }), C.lewandowski, 540, 1720, 1.0)}</g>`;
  return s + vig() + text(4, l - 10, { style: "ink", size: 112 });
}

// ---------------- plano 6 · na arquibancada, o torcedor de verde revela a camisa da Polônia (plano aberto) ----------------
function plane6(l, t) {
  let s = `<rect width="1080" height="1920" fill="#0d1426"/>`;
  // torcedores ao redor (silhuetas de verde) em fileiras
  const rows = [[960, 0.4, 8, 2.2, 0.6], [1250, 0.5, 6, 1.0, 0.8], [1620, 0.62, 5, 0, 0.95]];
  const r = rng(301), FANS = [C.torcedor, C.almalki, C.albulaihi, C.torcedor];
  for (const [y, sc, n, bl, op] of rows) { let row = "";
    for (let i = 0; i < n; i++) { const x = 70 + i * (940 / (n - 1)) + (r() - 0.5) * 50; if (y === 1250 && Math.abs(x - 540) < 150) continue;
      const M = FANS[Math.floor(r() * FANS.length)], j = Math.max(0, Math.sin(t * 5 + i * 1.7)) * 10, a1 = 20 + 140 * r(), a2 = 20 + 140 * r();
      row += `<g opacity="${op}">${who("front", { bob: -j, armL: [a1, 20], armR: [a2, 20], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, M, x, y + 300 * sc, sc, { shadow: false })}</g>`; }
    s += bl > 0 ? blurG(bl, row) : row; }
  // ele no meio: puxa a camisa verde por cima da cabeça e aparece a da Polônia, depois pula
  const pull = clamp((l - 16) / 18), jump = l > 40 ? Math.max(0, Math.sin((l - 40) * 0.42)) * 50 : 0;
  const M = pull < 0.5 ? C.torcedor : C.torcedorPL, arms = pull > 0 && pull < 1 ? 150 : l > 40 ? 150 : 20;
  s += who("front", { bob: -jump, armL: [arms, 10], armR: [arms, 10], handL: "fist", handR: "fist", face: { eyes: l > 40 ? "happy" : "open", mouth: l > 40 ? "grin" : "smile", brow: 1 } }, M, 540, 1250 + 300 * 0.7, 0.7, { shadow: false });
  if (pull > 0 && pull < 1) { resetIds(); s += scoped(flyingJersey({ x: 540, y: 1250 + 300 * 0.7 - 640 - 160 * pull, s: 0.62, rot: 0, turn: 0, gold: 0, flash: 0, t, J: C.torcedor.jersey, glow: 0 })); }
  s += confetti(l, ["#f4f4f0", "#d3202e"], 9, 40, 0.6);
  return s + vig() + text(5, l - 4, { style: "blur", size: 100, out: 88 }) + emblemEnd(l, 96);
}

export function frame(f) {
  const t = f / 24; let body;
  if (f < 72) body = plane1(f, t); else if (f < 168) body = plane2(f - 72, t); else if (f < 288) body = plane3(f - 168, t);
  else if (f < 456) body = plane4(f - 288, t); else if (f < 600) body = plane5(f - 456, t); else body = plane6(f - 600, t);
  body += flashRect(flashAt(f, 168) * 0.6) + flashRect(flashAt(f, 288) * 0.8) + flashRect(flashAt(f, 456) * 0.5) + flashRect(flashAt(f, 600) * 0.4);
  return svgFrame(body);
}
