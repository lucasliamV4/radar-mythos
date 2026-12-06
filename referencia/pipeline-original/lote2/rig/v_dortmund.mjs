// Football Mythos — Dortmund 2023 · "The champions' T-shirts were already printed." (roteiro 5, lote 7–18)
import { timeline, camBlock, push, freezeT, text, textStatic, SHADE, darken, sat, resetSat, shake, whip, stadium, svgFrame, vig, flashRect, f2, T, who, crowd, confetti,
  BZ, blurG, blurX, E, clamp, spring, rng, LIME } from "./fm2.mjs";
import { sitSide, PZ, REST, X0, characterOrdered, resetIds, runPose } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
import { kneelBack } from "./fmkit.mjs";
import { f4 } from "./fm2.mjs";
const C = castL1Plain("r5_dortmund"), CR = castL1("r5_dortmund");
export const TL = timeline("dortmund", { reveal: 7, pre: { 3: 6, 7: 8, 8: 4 } });
const S = TL.starts, N = TL.N; export const NF = N;
export const FREEZE = [S[7] - 20, S[7]];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const P3 = "p3";
const YW = ["#f2d200", "#e8cf00", "#141414", "#f2d200", "#c4ae00", "#2a2a2a", "#fde100"];
const RD = ["#d00027", "#b0001f", "#f4f4f0", "#d00027", "#7a0014"];

// ---------- peças ----------
function tee(x, y, w, col = "#fde100", line = "#8a7400", rot = 0) { // camiseta dobrada vista de cima
  const h = w * 0.62;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${rot})"><path d="M${-w / 2},${-h / 2 + 10} L${-w / 2 - 16},${-h / 2 + 34} L${-w / 2 + 2},${-h / 2 + 46} L${-w / 2},${h / 2} L${w / 2},${h / 2} L${w / 2 - 2},${-h / 2 + 46} L${w / 2 + 16},${-h / 2 + 34} L${w / 2},${-h / 2 + 10} L${w * 0.16},${-h / 2} C${w * 0.08},${-h / 2 + 18} ${-w * 0.08},${-h / 2 + 18} ${-w * 0.16},${-h / 2} Z" fill="${col}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M${-w * 0.16},${-h / 2} C${-w * 0.08},${-h / 2 + 18} ${w * 0.08},${-h / 2 + 18} ${w * 0.16},${-h / 2}" fill="none" stroke="#141414" stroke-width="7"/>` +
    `<path d="M${-w / 2 + 6},${h / 2 - 10} L${w / 2 - 6},${h / 2 - 10}" stroke="${line}" stroke-opacity="0.35" stroke-width="3"/></g>`;
}
function stall(l) { // banca fora do estádio, fim de tarde; pilhas de camisetas amarelas lisas
  const r = rng(5);
  let s = `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2440"/><stop offset="0.55" stop-color="#c47a3a"/><stop offset="1" stop-color="#f0b560"/></linearGradient><rect width="1080" height="1920" fill="url(#dusk)"/>`;
  // fachada do estádio (massa escura com faixas e luzes)
  s += `<path d="M-60,760 L1140,700 L1140,1220 L-60,1220 Z" fill="#20232b"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-40 + i * 130}" y="${730 - i * 6}" width="22" height="490" fill="#2e323c"/>`).join("") +
    `<path d="M-60,800 L1140,744" stroke="#fde100" stroke-width="10" stroke-opacity="0.85"/>` +
    Array.from({ length: 18 }, (_, i) => `<circle cx="${30 + i * 62}" cy="${f2(830 - i * 3.3)}" r="5" fill="#fff3c4" fill-opacity="${f2(0.5 + 0.5 * Math.sin(l * 0.2 + i))}"/>`).join("");
  // gente passando ao fundo (silhuetas)
  for (let i = 0; i < 14; i++) { const x = (r() * 1300 + l * (r() < 0.5 ? 3 : -2.5)) % 1300 - 110, h = 150 + r() * 60, c = r() < 0.6 ? "#c9a400" : "#2a2a2a";
    s += `<g opacity="0.75"><circle cx="${f2(x)}" cy="${f2(1210 - h)}" r="18" fill="#1b1d22"/><rect x="${f2(x - 24)}" y="${f2(1226 - h)}" width="48" height="${f2(h - 30)}" rx="20" fill="${c}"/></g>`; }
  // barraca: toldo listrado amarelo e preto, mesa
  s += `<rect x="40" y="1180" width="1000" height="60" fill="#141414"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${40 + i * 100},1180 L${140 + i * 100},1180 L${130 + i * 100},1260 L${50 + i * 100},1260 Z" fill="${i % 2 ? "#141414" : "#fde100"}"/>`).join("");
  s += `<rect x="20" y="1500" width="1040" height="420" fill="#2b2f37"/><rect x="20" y="1490" width="1040" height="26" fill="#3b404a"/>`;
  // pilhas de camisetas (três montes) + uma aberta em cima
  const pile = (cx, cy, n, w) => { let p = ""; for (let i = 0; i < n; i++) p += tee(cx + ((i * 7) % 11) - 5, cy - i * 22, w, i % 2 ? "#f7da00" : "#fde100", "#8a7400", ((i * 3) % 5) - 2); return p; };
  s += pile(220, 1560, 9, 260) + pile(520, 1580, 11, 270) + pile(830, 1560, 8, 250);
  return s;
}
function fanTee(l, x, y, sc, t) { // torcedor já vestindo a camiseta de campeão
  const br = Math.sin((2 * Math.PI * t) / 2.6);
  return who("front", { bob: br * 2, armL: [26 + 8 * Math.sin(l * 0.12), 70], armR: [18, -8], handL: "fist", handR: "relax", face: { eyes: "happy", mouth: "grin", brow: 0.8, look: [-2, 0] } }, C.fa, x, y, sc);
}
function wall(l, jump = 1, y = 520, h = 900, satv = 1) { return `<rect width="1080" height="1920" fill="#120f05"/><rect y="${y - 40}" width="1080" height="${h + 80}" fill="#1c1806"/>` + crowd(-20, y, 1120, h, YW, 55, l, jump, 11, 30); }
function flag(x, y, l, w = 300, c1 = "#fde100", c2 = "#141414", ph = 0) { // bandeira lisa em listras, ondulando
  let d = `M${x},${y}`; for (let k = 0; k <= 10; k++) { const xx = x + (w * k) / 10; d += ` L${f2(xx)},${f2(y + 18 * Math.sin(l * 0.25 + k * 0.6 + ph))}`; }
  let d2 = ""; for (let k = 10; k >= 0; k--) { const xx = x + (w * k) / 10; d2 += ` L${f2(xx)},${f2(y + w * 0.6 + 18 * Math.sin(l * 0.25 + k * 0.6 + ph))}`; }
  const id = `fl${Math.round(x)}_${Math.round(y)}`;
  return `<clipPath id="${id}"><path d="${d}${d2} Z"/></clipPath><g clip-path="url(#${id})"><rect x="${x - 10}" y="${y - 40}" width="${w + 20}" height="${w * 0.7 + 80}" fill="${c1}"/>` +
    [0.2, 0.6].map((k) => `<rect x="${x - 10}" y="${y + w * 0.6 * k}" width="${w + 20}" height="${w * 0.6 * 0.2}" fill="${c2}"/>`).join("") + `</g><path d="M${x},${y - 30} L${x},${y + w + 40}" stroke="#6b5a3a" stroke-width="8"/>`;
}
function led(x, y, score, sub, o = {}) { // placar de LED do estádio (sem nome de time)
  return `<g><rect x="${x}" y="${y}" width="${o.w ?? 520}" height="${o.h ?? 230}" rx="10" fill="#07080a" stroke="#2a2d34" stroke-width="8"/>` +
    T(x + (o.w ?? 520) / 2, y + 140, score, o.fs ?? 120, { anchor: "middle", w: 800, fill: "#ffd84a", font: "Barlow Condensed", italic: false }) +
    T(x + (o.w ?? 520) / 2, y + 205, sub, 44, { anchor: "middle", w: 700, fill: "#f4f4f0", italic: false, ls: 3 }) + `</g>`;
}
function bandageAt(pose, M, x, y, s) {
  resetIds(); const j = characterOrdered(pose, M).joints, k = j.lN.knee, hx = pose.hip[0];
  const cx = x + (k[0] - hx) * s, cy = y + (k[1] - 1560) * s;
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})"><rect x="-30" y="-26" width="60" height="52" rx="16" fill="#f4f4f0" stroke="#b9bec8" stroke-width="3"/>` +
    [-12, 0, 12].map((d) => `<path d="M-28,${d} L28,${d + 4}" stroke="#c9ced8" stroke-width="2.4"/>`).join("") + `</g>`;
}
function bench(y) { return `<rect x="-40" y="${y - 230}" width="1160" height="40" fill="#2a2f38"/><rect x="-40" y="${y - 190}" width="1160" height="150" fill="#1b1f27" fill-opacity="0.9"/><rect x="-40" y="${y - 60}" width="1160" height="60" rx="8" fill="#3a404c"/><rect x="-40" y="${y - 60}" width="1160" height="12" fill="#596172"/><rect x="-40" y="${y}" width="1160" height="40" fill="#14171d"/>`; }
function seated(t, x, y, s, look = 18, mood = 0) {
  const br = Math.sin((2 * Math.PI * t) / 3);
  const pose = sitSide(X0, { headRot: look + 4 * br, upN: 30, foreN: -70, upF: 24, foreF: -64, face: { mouth: "press", brow: 0.9 - mood * 1.6, look: [3, -1 + mood * 3] }, dy: br * 2 });
  return who("side", pose, C.bellingham, x, y, s, { shadow: false }) + bandageAt(pose, C.bellingham, x, y, s);
}
const plate = (i) => `<image href="${P3}/f${String(Math.max(0, Math.min(799, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const scoreTag = (txt, op = 1) => `<g opacity="${f2(op)}"><rect x="600" y="1640" width="370" height="104" rx="14" fill="#0a0b0d" fill-opacity="0.85"/>` + T(785, 1712, txt, 60, { anchor: "middle", w: 800 }) + `</g>`;
function lying(x, y, s, rot, M, face) { resetIds(); const pose = PZ({ ...REST, face: face ?? { eyes: "closed", mouth: "press", brow: -0.6 } });
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${who("side", pose, M, 0, 0, s, { shadow: false })}</g><ellipse cx="${x}" cy="${y + 10}" rx="${200 * s}" ry="${16 * s}" fill="#000" fill-opacity="0.35"/>`; }

// ---------- planos ----------
function shot0(l, t) { // camisetas prontas; torcedor com uma
  const c = l < 40 ? camBlock(l, 40, [{ s0: 1, s1: 1.05 }], 700, 1500) : camBlock(l - 40, 40, [{ s0: 1.85, s1: 1.92, x0: -140, x1: -150, y0: -20, y1: -40 }], 860, 1300);
  return c.open + stall(l) + fanTee(l, 860, 2060, 1.0, t) + c.close + SHADE(900, 0.8);
}
function shot1(l, t) { // muro amarelo pulando; bandeiras; placar de LED 0–0 com a data
  const b = Math.floor(l / 40);
  let s;
  if (b % 3 === 0) { const c = camBlock(l % 40, 40, [{ s0: 1.0, s1: 1.04 }]); s = c.open + wall(l, 1.3) + flag(80, 1250, l, 330) + flag(660, 1300, l, 360, "#141414", "#fde100", 2) + led(160, 960, "0–0", "27.05.2023", { w: 600, h: 240, fs: 130 }) + c.close; }
  else if (b % 3 === 1) { const c = camBlock(l % 40, 40, [{ s0: 1.25, s1: 1.18, x0: 40, x1: -40 }], 540, 900); s = c.open + wall(l, 1.6, 380, 1200) + flag(-40, 700, l, 520, "#fde100", "#141414", 1) + flag(560, 980, l, 520, "#141414", "#fde100", 3) + c.close + led(160, 960, "0–0", "27.05.2023", { w: 600, h: 240, fs: 130 }); }
  else { const c = camBlock(l % 40, 40, [{ s0: 1.0, s1: 1.03, y0: 0, y1: -20 }]); s = c.open + wall(l, 1.1, 500, 760) + `<rect y="1300" width="1080" height="620" fill="#2f7a33"/>` + led(160, 960, "0–0", "27.05.2023", { w: 600, h: 260, fs: 150 }) + c.close; }
  return s + SHADE(1100, 0.95);
}
function shot2(l, t) { // no banco, joelho enfaixado; depois de costas, o 22 sem nome
  if (l < 32) { const c = camBlock(l, 32, [{ s0: 1, s1: 1.04 }], 330, 1500); return c.open + wall(l, 0.4) + bench(1700) + seated(t, 330, 1700, 0.95) + c.close + SHADE(1000, 0.85); }
  const k = l - 32, c = camBlock(k, 40, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1400), br = Math.sin((2 * Math.PI * t) / 3);
  return c.open + wall(l, 0.5, 380, 900) + `<rect y="1280" width="1080" height="640" fill="#2f7a33"/><rect y="1280" width="1080" height="70" fill="#1b1f27"/>` +
    who("back", { bob: br * 2, armL: [12, 10], armR: [14, 8], handL: "relax", handR: "relax" }, C.bellingham, 560, 1900, 1.05) +
    `<rect x="-40" y="1560" width="1160" height="40" rx="12" fill="#2a2e36"/><rect x="-40" y="1600" width="1160" height="340" fill="#1b1f27"/>` + c.close + SHADE(1000, 0.85);
}
function penalty(g) { // pênalti contínuo (jogada B, quadros p3 700–779): geral até g=30, depois fechado no goleiro; contato nas mãos em g=46 ("Saved.")
  if (g < 30) return whip(g, 200, plate(700 + g)) + SHADE(900, 0.75);
  const c = camBlock(g - 30, 24, [{ s0: 1.6, s1: 1.66 }, { s0: 1.66, s1: 1.74, x0: 0, x1: 40, y0: 0, y1: -30 }], 230, 520, 8); // 2º movimento acompanha o rebote
  return c.open + plate(700 + Math.min(79, g)) + c.close + SHADE(900, 0.75);
}
function shot3(l, t) { // 3D: 15' gol de cabeça (play A 0–47) → reação no banco → 19' pênalti (play B 0–25 em câmera lenta)
  if (l < 48) return plate(560 + l)  + SHADE(900, 0.75) + flashRect(l >= 36 && l < 44 ? 0.35 * (1 - (l - 36) / 8) : 0);
  if (l < 72) { const c = camBlock(l - 48, 24, [{ s0: 1.6, s1: 1.66 }], 520, 1500); return c.open + wall(l, 0.2) + bench(1700) + seated(t, 330, 1700, 0.95, 30, 1) + c.close + SHADE(1000, 0.85); }
  return penalty(l - 72)  + SHADE(900, 0.75);
}
function shot4(l, t) { // defendido (B 26–47 lento) → 24' 0–2 (play C)
  if (l < 34) return penalty(S[4] - S[3] - 72 + l);
  const k = l - 34; return whip(k, 52, `<g transform="translate(540 0) scale(${f4(1.35 + 0.006 * Math.max(0, k - 24))}) translate(-540 0)">${plate(450 + Math.min(55, k))}</g>`)  + SHADE(900, 0.75) + flashRect(k >= 21 && k < 29 ? 0.3 * (1 - (k - 21) / 8) : 0);
}
function shot5(l, t) { // placar 1–2 → 2–2; 3D empate 96' (play D); rugido curto
  if (l < 32) { const c = camBlock(l, 32, [{ s0: 1.1, s1: 1.16 }], 540, 1080);
    return c.open + wall(l, 0.6, 400, 800) + `<rect y="1200" width="1080" height="720" fill="#2f7a33"/>` + led(160, 960, "1–2", "69'", { w: 600, h: 260, fs: 150 }) + c.close + SHADE(1000, 0.85); }
  const k = l - 32; if (k < 60) return `<g transform="translate(540 700) scale(${f4(1 + 0.1 * BZ.io(clamp((k - 14) / 40)))}) translate(-540 -700)">${plate(620 + Math.min(59, k))}</g>`  + SHADE(900, 0.75) + flashRect(k >= 11 && k < 19 ? 0.4 * (1 - (k - 11) / 8) : 0);
  const c = camBlock(k - 60, 40, [{ s0: 1.0, s1: 1.05 }]); return c.open + sat(0.4, wall(l, 1.8 * Math.max(0, 1 - (k - 60) / 30))) + `<rect x="-100" y="1360" width="1280" height="700" fill="#2f7a33"/>` + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.22"/>` + c.close + SHADE(1000, 0.85);
}
function shot6(l, t) { // tela dividida; cortes/movimentos a cada ~44 q; freeze no fim
  const lf = freezeT(l, FREEZE[0] - S[6], 40);
  const a = 1;
  const jump = Math.max(0, Math.sin(lf * 0.33 + 4.29)) * 34, br = Math.sin(lf * 0.26);
  const left = `<rect x="0" y="0" width="540" height="1920" fill="#160406"/>` + crowd(-20, 520, 580, 700, RD, 77, lf, 1.6, 10, 28) + `<rect y="1220" width="540" height="700" fill="#2f7a33"/>` +
    who("front", { bob: -jump, armL: [120 + 10 * Math.sin(lf * 0.4), 10], armR: [120, 10], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.musiala, 250, 1720, 0.56) +
    who("front", { bob: -Math.max(0, Math.sin(lf * 0.33 + 1.6)) * 26, armL: [90, 30], armR: [100, 10], handL: "fist", handR: "open", face: { eyes: "happy", mouth: "o", brow: 1 } }, C.musiala, 350, 1660, 0.48) +
    confetti(lf, ["#d00027", "#f4f4f0"], 31, 40, 1.1);
  const right = `<rect x="540" y="0" width="540" height="1920" fill="#120f05"/>` + crowd(520, 520, 600, 700, YW, 55, 0, 0, 10, 28) + `<rect x="540" y="1220" width="540" height="700" fill="#2f7a33"/>` +
    lying(990, 1700 + br * 2, 0.4, -90, C.reus) + who("back", { ...kneelBack({ bob: br * 3 }), armL: [160, 150], armR: [160, 150], handL: "open", handR: "open", headRot: 16 }, C.haller, 800, 1520, 0.55);
  const blk = lf < 44 ? 0 : lf < 88 ? 1 : 2, u = blk === 0 ? lf / 44 : blk === 1 ? (lf - 44) / 44 : clamp((lf - 88) / 40);
  const tf = blk === 0 ? `translate(540 1200) scale(${f4(1 + 0.04 * BZ.drift(u))}) translate(-540 -1200)` : blk === 1 ? `translate(540 1500) scale(${f4(1.12 + 0.04 * BZ.drift(u))}) translate(-540 -1500)` : `translate(540 1100) scale(${f4(1.08 + 0.05 * BZ.drift(u))}) translate(-540 -1100)`;
  return `<g transform="${tf}"><g transform="translate(${f2(-540 * (1 - a))} 0)"><clipPath id="cl6"><rect width="540" height="1920"/></clipPath><g clip-path="url(#cl6)">${left}</g></g>` +
    `<g transform="translate(${f2(540 * (1 - a))} 0)"><clipPath id="cr6"><rect x="540" width="540" height="1920"/></clipPath><g clip-path="url(#cr6)">${sat(0.78, right)}</g></g>` +
    `<path d="M540,0 L540,1920" stroke="#0a0b0d" stroke-width="10"/></g>` + SHADE(1000, 0.85);
}
function scarves(l) { // cachecóis erguidos balançando devagar na arquibancada
  let s = ""; const r = rng(17);
  for (let i = 0; i < 16; i++) { const x = 40 + r() * 1000, y = 420 + r() * 640, w = 120 + r() * 80, a = 10 * Math.sin(l * 0.12 + i);
    s += `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" fill="#fde100"/>` + [0, 1, 2].map((k) => `<rect x="${f2(-w / 2 + (k + 0.5) * w / 3 - 8)}" y="-14" width="16" height="28" fill="#141414"/>`).join("") + `</g>`; }
  return s;
}
function shot7(l, t) { // revelação: estádio parado; técnico chorando; costas com o nome
  const b = l < 34 ? 0 : l < 70 ? 1 : 2;
  if (b === 0) { const c = camBlock(l, 34, [{ s0: 1.0, s1: 1.05 }]); return c.open + sat(0.7, wall(0, 0, 420, 1100)) + c.close + SHADE(1000, 0.85); }
  if (b === 1) { const k = l - 34, c = camBlock(k, 36, [{ s0: 1.12, s1: 1.18 }], 540, 1100);
    return c.open + sat(0.75, wall(0, 0.05, 300, 1000)) + `<rect y="1300" width="1080" height="620" fill="#2f7a33"/>` +
      scarves(k) + who("front", { bob: 4 * Math.sin(k * 0.5) + 3 * Math.max(0, Math.sin(k * 0.9)), armL: [16, 10], armR: [16, 10], handL: "fist", handR: "fist", face: { eyes: "closed", mouth: "press", brow: -0.9, tears: clamp(k / 20) } }, CR.terzic, 540, 2500, 1.6) + c.close + SHADE(1000, 0.85); }
  const k = l - 70, c = camBlock(k, 40, [{ s0: 1.0, s1: 1.04 }], 540, 1500);
  return c.open + sat(0.75, wall(0, 0.05, 360, 900)) + `<rect y="1260" width="1080" height="660" fill="#2f7a33"/>` +
    who("back", { armL: [14, 6], armR: [14, 6] }, C.reus, 260, 1760, 0.66) + who("back", { armL: [14, 6], armR: [16, 8] }, C.sule, 540, 1800, 0.7) + who("back", { armL: [14, 6], armR: [14, 6] }, C.haller, 820, 1760, 0.66) + c.close + SHADE(1000, 0.85);
}

// ---------- textos (exatamente do roteiro) ----------
const TX = [["ALREADY PRINTED", 1], ["WIN = CHAMPIONS ·|11 YEARS", 2], ["INJURED", 0], ["15' · 0–1 · 19'", 2], ["SAVED · 24' · 0–2", 0], ["96' · 2–2", 2], ["89' ·|BAYERN WIN", 2], ["81,000|IN TEARS", 1], ["WHICH LOSS HURT YOU MOST?", 3]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 140, y: 470, ...o });

export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 });
  else if (f < S[2]) body = shot1(f - S[1], t) + txt(1, f - S[1], { size: 116, style: "blur", maxW: 768, times: [56, 58, 86, 127, 129] });
  else if (f < S[3]) body = shot2(f - S[2], t) + (f - S[2] >= 46 ? txt(2, f - S[2] - 46, { size: 160, style: "blur", times: [0] }) : "");
  else if (f < S[4]) body = shot3(f - S[3], t) + txt(3, f - S[3], { size: 140, style: "blur", y: 620, times: [7, 37, 37, 61, 61], out: 98 });
  else if (f < S[5] + 3) body = shot4(f - S[4], t) + txt(4, f - S[4], { size: 140, style: "blur", y: 1100, times: [6, 30, 30, 55, 55] });
  else if (f < S[6]) body = shot5(f - S[5], t) + (f - S[5] >= 37 ? txt(5, f - S[5] - 41, { size: 170, style: "wipe", y: 460 }) : "");
  else if (f < S[7]) body = shot6(f - S[6], t) + txt(6, f - S[6], { size: 132, style: "blur", maxW: 760, times: [54, 80, 82] });
  else if (f < TL.qOn) body = shot7(f - S[7], t) + txt(7, f - S[7], { size: 150, style: "blur", times: [32, 74, 76] });
  else { // pergunta: o plano do quadro 0 com afastamento contínuo terminando exatamente no enquadramento do quadro 0
    const back = N - 1 - f, k = 1 + 0.05 * BZ.drift(clamp(back / (N - TL.qOn)));
    body = `<g transform="translate(700 1500) scale(${f4(k)}) translate(-700 -1500)">` + stall(back) + fanTee(back, 860, 2060, 1.0, back / 24) + `</g>` + SHADE(900, 0.8);
    body += txt(8, f - TL.qOn, { size: 132, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt + 5) body += `<g opacity="${f2(clamp((f - TL.loopAt - 4) / (N - TL.loopAt - 5)))}">${textStatic(TX[0][0], TX[0][1], { size: 160, y: 480 })}</g>`;
  }
  // flash no corte para o 3D e para a revelação
  return svgFrame(body + vig());
}
