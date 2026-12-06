// Football Mythos — Zlatan · "Away fans boo him everywhere. This night, they did something else." (roteiro 3, lote 7–18)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, T, who, stadium, floodlights,
  BZ, clamp, rng, ballSvg } from "./fm2.mjs";
import { REST } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r3_zlatan"), CN = castL1("r3_zlatan");
export const TL = timeline("zlatan", { reveal: 6, pre: { 3: 4, 4: 12, 5: 6, 6: 8 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[5];
export const FREEZE = [S[4] + 36, S[4] + 52];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(239, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const PUR = { cols: ["#4b2a7b", "#f4f4f0", "#5e3a96", "#f4f4f0", "#3d2266", "#e9e6f2"], sky: ["#04050c", "#141a33"], standCol: "#0e0c18" };

// ---------- torcida roxa em primeiro plano (vaia, susto, aplauso de pé) ----------
const SKINS = ["#e9b893", "#c98e68", "#8a5a3c", "#f1c9a5", "#a8704c"], SHIRTS = ["#4b2a7b", "#f4f4f0", "#4b2a7b", "#22202a", "#5e3a96"];
function limb(a, b, c, col, w) {
  const d = `M${f2(a[0])},${f2(a[1])} L${f2(b[0])},${f2(b[1])} L${f2(c[0])},${f2(c[1])}`;
  return `<path d="${d}" stroke="#1b1424" stroke-width="${w + 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
// mode: "boo" | "ooh" | "clap"; k = quanto já levantou (0 sentado, 1 de pé)
function fan(x, y, s, mode, l, seed, k = 1) {
  const r = rng(seed), skin = SKINS[Math.floor(r() * 5)], shirt = SHIRTS[Math.floor(r() * 5)], ph = r() * 6.28, kind = r(), wob = 6 * Math.sin(l * 0.35 + ph);
  const lift = (1 - k) * 110, sc = r() > 0.5 ? "#f4f4f0" : "#4b2a7b";
  let a = "", face = "";
  const sh = [[-52, -160], [52, -160]];
  if (mode === "boo") {
    if (kind < 0.55) { // polegar para baixo, braço sacudindo
      const e = [92, -245 + wob], h = [84, -325 + wob];
      a += limb(sh[1], e, h, skin, 24) + `<circle cx="${f2(h[0])}" cy="${f2(h[1])}" r="19" fill="${skin}" stroke="#1b1424" stroke-width="5"/><rect x="${f2(h[0] - 6)}" y="${f2(h[1] + 10)}" width="12" height="30" rx="6" fill="${skin}" stroke="#1b1424" stroke-width="4"/>`;
      a += limb(sh[0], [-72, -90], [-66, -20], skin, 24);
    } else { // mãos em concha na boca
      a += limb(sh[0], [-82, -175 + wob * 0.3], [-24, -218], skin, 24) + limb(sh[1], [82, -175 + wob * 0.3], [24, -218], skin, 24);
    }
    face = `<ellipse cx="0" cy="-218" rx="11" ry="${f2(13 + 2 * Math.sin(l * 0.6 + ph))}" fill="#3a1414"/>`;
  } else if (mode === "ooh") { // mãos na cabeça
    a += limb(sh[0], [-98, -245], [-30, -278], skin, 24) + limb(sh[1], [98, -245], [30, -278], skin, 24);
    face = `<ellipse cx="0" cy="-216" rx="12" ry="16" fill="#3a1414"/>`;
  } else { // aplauso acima da cabeça (de pé)
    const g = 6 + 16 * Math.abs(Math.sin(l * 0.52 + ph)), up = BZ.out(clamp((k - 0.5) * 2));
    const e0 = [-70, -90], e1 = [-78, -270], h0 = [-40, -40], h1 = [-g, -345];
    const L = (p, q) => [p[0] + (q[0] - p[0]) * up, p[1] + (q[1] - p[1]) * up];
    a += limb(sh[0], L(e0, e1), L(h0, h1), skin, 24) + limb(sh[1], L([70, -90], [78, -270]), L([40, -40], [g, -345]), skin, 24);
    face = `<path d="M-14,-222 Q0,-206 14,-222" stroke="#3a1414" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }
  const body = `<path d="M-72,40 L-64,-168 Q0,-204 64,-168 L72,40 Z" fill="${shirt}" stroke="#1b1424" stroke-width="6"/>` +
    `<path d="M-50,-184 Q0,-158 50,-184 L52,-160 Q0,-134 -52,-160 Z" fill="${sc}" stroke="#1b1424" stroke-width="4"/>` +
    `<circle cx="0" cy="-236" r="44" fill="${skin}" stroke="#1b1424" stroke-width="6"/><path d="M-44,-246 Q-40,-288 0,-290 Q40,-288 44,-246 Q20,-262 0,-262 Q-20,-262 -44,-246 Z" fill="#2a1e18"/>` +
    `<circle cx="-15" cy="-244" r="5" fill="#1b1424"/><circle cx="15" cy="-244" r="5" fill="#1b1424"/>` + face;
  return `<g transform="translate(${f2(x)} ${f2(y + lift + wob * 0.4)}) scale(${f4(s)})">${body}${a}</g>`;
}
function fans(l, mode, o = {}) {
  const rows = o.rows ?? [{ y: 900, s: 0.5, n: 9, dk: 0.4 }, { y: 1030, s: 0.62, n: 7, dk: 0.25 }, { y: 1180, s: 0.78, n: 6, dk: 0 }];
  let s = "";
  rows.forEach((rw, ri) => {
    for (let i = 0; i < rw.n; i++) { const x = (i + 0.5 + (ri % 2) * 0.35) * (1080 / rw.n) - 30, k = o.rise ? clamp((o.rise(l) - i * 0.03 - ri * 0.08)) : 1;
      s += fan(x, rw.y, rw.s, mode, l, 300 + ri * 40 + i, k); }
    if (ri < rows.length - 1) s += darken(0.12);
  });
  return s;
}
const BOARDS = (y, l) => `<rect y="${y}" width="1080" height="80" fill="#2a1450"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${f2(((i * 220 + l * 3) % 1320) - 120)}" y="${y + 18}" width="150" height="44" rx="8" fill="#f4f4f0" fill-opacity="0.85"/>`).join("") + `<rect y="${y + 80}" width="1080" height="${1920 - y - 80}" fill="#2f7a33"/>`;

// 0 · de costas, olhando a arquibancada roxa que vaia
function shot0(l, t, cam = null) {
  const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.04 }, { s0: 1.08, s1: 1.13, y0: 0, y1: -30 }, { s0: 1.16, s1: 1.24, x0: 20, x1: -10, y0: -40, y1: -80 }], 540, 1100, 8);
  const z = { bob: 1.5 * Math.sin(t * 3), armL: [12, 8], armR: [12, 8], handL: "relax", handR: "relax", headRot: 6 * Math.sin(t * 0.9) };
  const inner = stadium(l, { ...PUR, y0: 250, h: 600, jump: 0.2 }) + fans(l, "boo") + BOARDS(1200, l) + who("back", z, C.zlatan, 560, 2230, 1.3);
  if (cam != null) return `<g transform="translate(540 1100) scale(${f4(cam)}) translate(-540 -1100)">` + inner + `</g>` + SHADE(800, 0.8);
  return c.open + inner + c.close + SHADE(800, 0.8);
}
// 1 · Bruxelas, outubro de 2013: estádio compacto à noite (3 blocos, cortes a cada ~1,3 s)
function flags(l) {
  let s = "";
  for (let i = 0; i < 5; i++) { const x = 60 + i * 230, w = (j) => 26 * Math.sin(l * 0.22 + i + j * 0.9);
    s += `<rect x="${x - 6}" y="300" width="12" height="1700" fill="#d9d9d9"/>`;
    for (let j = 0; j < 14; j++) s += `<path d="M${x},${360 + j * 70} Q${x + 110},${360 + j * 70 + w(j)} ${x + 220},${360 + j * 70 + w(j + 1)} L${x + 220},${430 + j * 70 + w(j + 1)} Q${x + 110},${430 + j * 70 + w(j)} ${x},${430 + j * 70} Z" fill="${j % 2 ? "#f4f4f0" : "#4b2a7b"}"/>`; }
  return s;
}
function shot1(l, t) {
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.07 }], 540, 900);
    return c.open + stadium(l, { ...PUR, y0: 420, h: 820, jump: 0.3 }) + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.4, s1: 1.46, x0: 20, x1: -20 }], 540, 600);
    return c.open + `<rect width="1080" height="1920" fill="#0d0b16"/>` + floodlights(l, 140, 3, 0.7) + flags(l) + c.close + SHADE(700, 0.4); }
  const c = camBlock(k, L / 3, [{ s0: 1.1, s1: 1.16, y0: 40, y1: 20 }], 540, 1300);
  return c.open + stadium(l, { ...PUR, y0: 380, h: 1300, jump: 0.4 }) + c.close + SHADE(700, 0.5);
}
// 2 · 17': dois gols rápidos (3D) e a torcida vaiando mais alto
function shot2(l, t) {
  if (l < 48) { const c = camBlock(l, 48, [{ s0: 1.0, s1: 1.04 }], 540, 900); return c.open + plate(l) + c.close + flashRect(l >= 34 && l < 42 ? 0.18 * (1 - (l - 34) / 8) : 0) + SHADE(800, 0.65); }
  if (l < 80) { const c = camBlock(l - 48, 32, [{ s0: 1.02, s1: 1.07 }], 540, 900); return c.open + plate(l) + c.close + flashRect(l >= 58 && l < 66 ? 0.18 * (1 - (l - 58) / 8) : 0) + SHADE(800, 0.65); }
  const k = l - 80, c = camBlock(k, 40, [{ s0: 1.25, s1: 1.36, y0: 60, y1: 30 }], 540, 1300);
  return c.open + stadium(l, { ...PUR, y0: 200, h: 700, jump: 0.3 }) + fans(l, "boo", { rows: [{ y: 1150, s: 0.7, n: 7 }, { y: 1450, s: 1.0, n: 5 }, { y: 1820, s: 1.35, n: 4 }] }) + c.close + SHADE(800, 0.7);
}
// 3 · 36': o afastamento sobe, a bola cai do céu, quica uma vez, de primeira
function sky(l) {
  const L = 48, u = clamp(l / L), e = 0.25 * u + 0.75 * u * u, x = 570 - 50 * e + 12 * Math.sin(l * 0.2), y = 300 + 760 * e, r = 14 + 160 * e, tilt = 260 * BZ.io(u);
  let s = `<linearGradient id="skyZ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020309"/><stop offset="1" stop-color="#1a2244"/></linearGradient><rect width="1080" height="1920" fill="url(#skyZ)"/>`;
  s += `<g transform="translate(0 ${f2(-tilt)})">` + [[-60, 520], [1140, 470]].map(([px, py], i) => `<radialGradient id="fl${i}"><stop offset="0" stop-color="#fffbe6" stop-opacity="${f2(0.9 + 0.08 * Math.sin(l * 0.7 + i))}"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient><circle cx="${px}" cy="${py}" r="210" fill="url(#fl${i})" fill-opacity="0.5"/>`).join("") +
    `<path d="M-20,2300 L-20,1500 L260,1640 L820,1640 L1100,1500 L1100,2300 Z" fill="#0e0c18"/>` + crowdRim(l) + `</g>`;
  return s + `<ellipse cx="${f2(x + 8)}" cy="${f2(y + 6)}" rx="${f2(r * 1.05)}" ry="${f2(r * 1.05)}" fill="#000" fill-opacity="0.25"/>` + ballSvg([x, y], r, l * 9, 1, 0, false);
}
function crowdRim(l) { let s = ""; const r = rng(77); for (let i = 0; i < 260; i++) { const x = r() * 1100 - 10, y = 1560 + r() * 700, c = ["#4b2a7b", "#f4f4f0", "#5e3a96"][i % 3]; if (y < 1500 + Math.abs(x - 540) * 0.25 + 120) continue;
  s += `<circle cx="${f2(x)}" cy="${f2(y - 6 * Math.max(0, Math.sin(l * 0.5 + i)))}" r="9" fill="${c}"/>`; } return s; }
function shot3(l, t) {
  if (l < 24) { const c = camBlock(l, 24, [{ s0: 1.18, s1: 1.24 }], 540, 760); return c.open + plate(80 + l) + c.close + SHADE(800, 0.65); }
  if (l < 72) { const c = camBlock(l - 24, 48, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + sky(l - 24) + c.close + SHADE(700, 0.5); }
  const k = l - 72;
  if (l < 105) { const c = camBlock(k, 33, [{ s0: 1.22, s1: 1.3, y0: 0, y1: -10 }], 540, 760); return c.open + plate(114 + k) + c.close + SHADE(800, 0.65); }
  const c = camBlock(l - 105, 33, [{ s0: 1.7, s1: 1.78, x0: 100, x1: 100, y0: 220, y1: 200 }], 440, 760);
  return c.open + plate(114 + k) + c.close + SHADE(800, 0.65);
}
// 4 · o ângulo: o goleiro voa e não alcança; 0–3; a torcida põe as mãos na cabeça
function shot4(l, t) {
  if (l < 60) { const c = camBlock(l, 30, [{ s0: 1.14, s1: 1.18 }, { s0: 1.2, s1: 1.25, y0: 0, y1: 20 }], 540, 640, 6);
    const pl = l < 36 ? l : l < 52 ? 36 : l - 16, fz = l >= 36 && l < 52;
    return c.open + (fz ? sat(1 - 0.6 * BZ.out(clamp((l - 36) / 6)), plate(180 + pl)) : plate(180 + pl)) + c.close + flashRect(l >= 36 && l < 44 ? 0.22 * (1 - (l - 36) / 8) : 0) + SHADE(800, 0.65); }
  const k = l - 60, c = camBlock(k, 24, [{ s0: 1.1, s1: 1.15 }, { s0: 1.2, s1: 1.26, y0: -20, y1: -40 }], 540, 1300, 6);
  return c.open + stadium(l, { ...PUR, y0: 200, h: 700, jump: 0 }) + fans(l, "ooh", { rows: [{ y: 1150, s: 0.7, n: 7 }, { y: 1450, s: 1.0, n: 5 }, { y: 1820, s: 1.35, n: 4 }] }) + c.close + SHADE(800, 0.7);
}
// 5 · a torcida da casa se levanta e aplaude; ele parado, sem saber o que fazer, aplaude de volta
function clapArms(l, ph = 0) { const q = Math.abs(Math.sin(l * 0.5 + ph)); return { armL: [165 - 5 * q, 16 + 12 * q], armR: [165 - 5 * q, 16 + 12 * q], handL: "open", handR: "open" }; }
function shot5(l, t) {
  if (l < 52) { const c = camBlock(l, 26, [{ s0: 1.1, s1: 1.14 }, { s0: 1.18, s1: 1.24, y0: 0, y1: -30 }], 540, 1300, 6);
    return c.open + stadium(l, { ...PUR, y0: 200, h: 700, jump: 0.6 }) + fans(l, "clap", { rise: (q) => BZ.out(clamp((q - 4) / 18)), rows: [{ y: 1150, s: 0.7, n: 7 }, { y: 1450, s: 1.0, n: 5 }, { y: 1820, s: 1.35, n: 4 }] }) + c.close + SHADE(800, 0.6); }
  const k = l - 52, c = camBlock(k, 24, [{ s0: 1.0, s1: 1.04 }, { s0: 1.08, s1: 1.13, y0: 0, y1: -30 }], 540, 1100, 6);
  let pose;
  if (k < 22) { const look = k < 7 ? -14 * BZ.io(k / 7) : k < 14 ? -14 + 26 * BZ.io((k - 7) / 7) : 12 - 12 * BZ.io((k - 14) / 8), sh = -10 * Math.sin(Math.PI * clamp((k - 4) / 12));
    pose = { ...REST, bob: sh, headRot: look, upN: 6, foreN: -10, upF: -6, foreF: -12, handN: "open", handF: "open", face: { eyes: "open", mouth: "press", brow: 0.9 } }; }
  else { const q = (k - 22) % 8, cl = q < 4 ? BZ.io(q / 4) : 1 - BZ.io((q - 4) / 4), up = BZ.out(clamp((k - 22) / 6));
    const A = { upN: -100, foreN: -60, upF: -95, foreF: -70 }, B = { upN: -88, foreN: -28, upF: -108, foreF: -84 }, D = { upN: 6, foreN: -10, upF: -6, foreF: -12 };
    const m = (key) => D[key] + ((B[key] + (A[key] - B[key]) * cl) - D[key]) * up;
    pose = { ...REST, bob: 0, headRot: -4, upN: m("upN"), foreN: m("foreN"), upF: m("upF"), foreF: m("foreF"), handN: "open", handF: "open", face: { eyes: "open", mouth: "smile", brow: 0.4 } }; }
  const dim = `<filter id="rimZ" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.8  0 0 0 0 1  0 0 0 1 0"/></filter><filter id="contra" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.04  0 0 0 0 0.11  0 0 0 1 0"/></filter>`;
  return c.open + stadium(l, { ...PUR, y0: 300, h: 800, jump: 0.8 }) + BOARDS(1150, l) + dim + `<g opacity="0.8" filter="url(#rimZ)">` + who("side", pose, C.zlatan, 477, 1956, 1.4) + `</g>` + who("side", pose, C.zlatan, 470, 1960, 1.4) + `<g opacity="0.74" filter="url(#contra)">` + who("side", pose, C.zlatan, 470, 1960, 1.4) + `</g>` + c.close + SHADE(800, 0.6);
}
// 6 · revelação: de costas (IBRAHIMOVIĆ 10) aplaudindo a torcida rival; depois de frente, meio sorriso
function shot6(l, t) {
  if (l < 59) { const c = camBlock(l, 30, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -40, y1: -80 }], 540, 1300, 8);
    const sw = 4 * Math.sin(l * 0.18), pose = { bob: 2 * Math.sin(l * 0.3), armL: [166 + sw, 14], armR: [166 - sw, 14], handL: "open", handR: "open", headRot: 3 * Math.sin(l * 0.12) };
    return c.open + stadium(l, { ...PUR, y0: 250, h: 950, jump: 1.0 }) + who("back", pose, CN.zlatan, 540, 2440, 2.0) + c.close + SHADE(800, 0.7); }
  const k = l - 59, c = camBlock(k, 26, [{ s0: 1.0, s1: 1.04 }, { s0: 1.08, s1: 1.14, y0: -20, y1: -50 }], 540, 1200, 6), wv = 8 * Math.sin(k * 0.35);
  const pose = { bob: 1.5 * Math.sin(k * 0.25), armL: [12, 8], armR: [146 + wv, 34], handL: "relax", handR: "open", headRot: 6, face: { eyes: "open", mouth: "smile", brow: 0.5, look: [1, 0] } };
  return c.open + stadium(l, { ...PUR, y0: 250, h: 950, jump: 0.6 }) + who("front", pose, CN.zlatan, 540, 2330, 1.6) + c.close + SHADE(800, 0.7);
}
const TX = [["THIS NIGHT|WAS DIFFERENT", 2], ["BRUSSELS · 2013", 1], ["17' · 0–1 · 0–2", 2], ["36'", 0], ["0–3 · HAT-TRICK", 2], null, ["ZLATAN", 0], ['"I DIDN\'T KNOW|HOW TO REACT"', 2], ["WOULD YOUR FANS|DO THIS?", 3]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 140, y: 390 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 140, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + txt(2, f - S[2] - 2, { size: 140, style: "blur", times: [0, 34, 34, 56, 56] });
  else if (f < S[4]) body = shot3(f - S[3], t) + txt(3, f - S[3] - 2, { size: 173, style: "letters", out: 98 });
  else if (f < S[5]) body = shot4(f - S[4], t) + txt(4, f - S[4] - 38, { size: 140, style: "blur", stagger: 2 });
  else if (f < S[6]) body = shot5(f - S[5], t);
  else if (f < TL.qOn) { const l = f - S[6];
    body = shot6(l, t) + BAND + (l < 46 ? txt(6, l - 2, { size: 173, style: "letters", out: 38 }) : txt(7, l - 46, { size: 120, style: "blur", times: [0, 0, 0, 0, 0, 0], y: 400 })); }
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(8, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 140, y: 390 })}</g>`; }
  return svgFrame(body + vig());
}
