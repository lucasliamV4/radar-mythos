// Football Mythos — vídeo 2 · Leicester 15-16 · Vardy. 1080×1920, 24 fps, 720 quadros, 120 BPM (batida = 12 quadros).
import { BZ, blurG, f2, E, clamp, spring, rng, mixHex, LIME, svgFrame, makeText, vig, flashRect, flashAt, emblemEnd, who, confetti, crowd, trophy, rain, floodlights, T,
  runPose, track, ANT, CONT, KICK, CELEB, PZ, REST, X0, ballSvg, runBack, walkTense } from "./fmkit.mjs";
import { castOf } from "./casts.mjs";
import { kickBack, KICK_CONTACT } from "./poses_fm.mjs";
const C = castOf("v2_leicester");
export const PLANES = [[0, 72], [72, 216], [216, 360], [360, 528], [528, 648], [648, 720]];
export const TEXT = [["5000/1.", 0], ["2011: he played non-league, in front of fewer than 1,000 fans.", 7], ["Leicester City, 2015-16.", 2],
  ["11 games in a row. A Premier League record.", 5], ["Champions of England.", 0], ["The most unlikely title ever.", 2]];
const text = makeText(TEXT);
const LB = "#1d4fd8", LBD = "#0b2466";

// ---------- bilhete de aposta amassado ----------
function slip(cx, cy, rot, s = 1) {
  const P = (pts) => "M" + pts.map(([x, y]) => `${f2(cx + x * s)},${f2(cy + y * s)}`).join(" L") + " Z";
  const outline = [[-250, -380], [-90, -392], [60, -372], [240, -388], [262, -200], [238, -10], [258, 190], [236, 384], [60, 366], [-120, 392], [-252, 372], [-236, 180], [-262, -10], [-240, -200]];
  let g = `<g transform="rotate(${f2(rot)} ${f2(cx)} ${f2(cy)})" filter="url(#fmShadow)"><path d="${P(outline)}" fill="#f3efe2" stroke="#b9b29c" stroke-width="${f2(3 * s)}" stroke-linejoin="round"/>`;
  // dobras (facetas de luz e sombra)
  for (const [pts, c, o] of [[[[-250, -380], [60, -372], [-30, 20], [-262, -10]], "#000", 0.06], [[[60, -372], [262, -200], [238, -10], [-30, 20]], "#fff", 0.25], [[[-262, -10], [-30, 20], [60, 366], [-252, 372]], "#000", 0.1], [[[-30, 20], [258, 190], [236, 384], [60, 366]], "#000", 0.04]])
    g += `<path d="${P(pts)}" fill="${c}" fill-opacity="${o}"/>`;
  g += `<path d="M${f2(cx - 262 * s)},${f2(cy - 10 * s)} L${f2(cx - 30 * s)},${f2(cy + 20 * s)} L${f2(cx + 258 * s)},${f2(cy + 190 * s)} M${f2(cx + 60 * s)},${f2(cy - 372 * s)} L${f2(cx - 30 * s)},${f2(cy + 20 * s)} L${f2(cx + 60 * s)},${f2(cy + 366 * s)}" stroke="#b9b29c" stroke-width="${f2(2 * s)}" fill="none"/>`;
  // linhas impressas
  for (let i = 0; i < 6; i++) g += `<rect x="${f2(cx - 190 * s)}" y="${f2(cy + (-300 + i * 44) * s)}" width="${f2((i % 2 ? 260 : 340) * s)}" height="${f2(14 * s)}" rx="${f2(4 * s)}" fill="#8f8a7a" fill-opacity="0.55"/>`;
  g += T(cx - 190 * s, cy + 40 * s, "ODDS", 44 * s, { font: "Inter, sans-serif", italic: false, w: 800, fill: "#55524a" });
  g += `<g transform="rotate(-4 ${f2(cx)} ${f2(cy + 200 * s)})">` + T(cx, cy + 230 * s, "5000/1", 170 * s, { anchor: "middle", w: 900, fill: LIME }) + `</g>`;
  for (let i = 0; i < 3; i++) g += `<rect x="${f2(cx - 190 * s)}" y="${f2(cy + (290 + i * 26) * s)}" width="${f2(380 * s)}" height="${f2(8 * s)}" fill="#8f8a7a" fill-opacity="0.4"/>`;
  return g + `</g>`;
}
// estádio pequeno à noite (fundo do bilhete e da várzea)
function smallGround(l, camX = 0, people = 0.12, blueCrowd = false) {
  let s = `<rect x="-300" width="1680" height="1920" fill="#0b1220"/><rect x="-300" y="0" width="1680" height="700" fill="#101a2e"/>`;
  s += floodlights(l, 120, 3, 0.95);
  const cols = blueCrowd ? ["#1d4fd8", "#2a5be0", "#f4f4f0", "#1d4fd8", "#0b2466"] : [...Array(Math.round(5 / people)).fill("#161d2b"), "#c9b28a", "#3a5fb0", "#b5222c", "#e8e2d0"];
  s += `<g transform="translate(${f2(-camX * 0.3 % 52)} 0)"><rect x="-200" y="640" width="1500" height="460" fill="#161d2b"/>${crowd(-160, 660, 1460, 420, cols, 21, l, blueCrowd ? 1 : 0.2, 9, 26)}</g>`;
  s += `<rect x="-300" y="1100" width="1680" height="70" fill="#22293a"/><rect x="-300" y="1170" width="1680" height="750" fill="#2f6f2c"/>`;
  for (let i = -6; i < 14; i++) { const x0 = i * 220 - (camX % 440); s += `<path d="M${f2(x0)},1170 L${f2(x0 + 110)},1170 L${f2(x0 + 170)},1920 L${f2(x0 + 30)},1920 Z" fill="#37802f"/>`; }
  return s;
}

// ---------------- plano 1 · bilhete "5000/1", foco abrindo no estádio ----------------
function plane1(l, t) {
  const b = 16 - 13 * BZ.out(l / 72);
  let s = blurG(b, smallGround(l, 0, 0.12, true)) + rain(l, 5, 60, 0.18);
  const imp = l < 6 ? 1 + 0.08 * (1 - l / 6) : 1; // impacto seco no quadro 0
  s += slip(560, 1230, -7 + 1.5 * Math.sin(t * 1.3), 0.95 * imp);
  return s + vig() + text(0, l + 40, { style: "blur", size: 150 });
}

// ---------------- plano 2 · 2011, várzea na chuva: corre, chuta, gol ----------------
const sim2 = { run: (l) => runPose((2 * Math.PI * l) / 13, X0, { lean: 13 }) };
const kick2 = track([[0, sim2.run(70)], [8, ANT, "io"], [12, CONT, "in"], [18, KICK, "out"], [30, KICK], [40, CELEB, "out"], [80, CELEB]]);
function plane2(l, t) {
  const xr = 140 + 460 * BZ.soft(clamp(l / 74)), camX = xr - 300;
  const shake = [3.5 * Math.sin(t * 13.1) + 2 * Math.sin(t * 7.3), 2.5 * Math.sin(t * 11.7)];
  let s = `<g transform="translate(${f2(shake[0])} ${f2(shake[1])}) rotate(${f2(0.4 * Math.sin(t * 3.1))} 540 960)">` + smallGround(l, camX * 0.6, 0.12);
  const SC = 0.78, GY = 1720;
  // gol pequeno à direita
  const gx = 980 - (camX - 300) * 0.2;
  s += `<path d="M${f2(gx)},${GY} L${f2(gx)},${GY - 420} L${f2(gx + 160)},${GY - 380} L${f2(gx + 160)},${GY}" fill="#ffffff" fill-opacity="0.06" stroke="#f4f4f0" stroke-width="12"/>`;
  for (let i = 0; i < 8; i++) s += `<path d="M${f2(gx + i * 20)},${GY - 420 + i * 5} L${f2(gx + i * 20)},${GY}" stroke="#e9eef2" stroke-opacity="0.35" stroke-width="2"/>`;
  // zagueiro rival atrás, perdendo a corrida
  const xd = xr - 260 + 60 * Math.sin(l / 30);
  s += who("side", runPose((2 * Math.PI * l) / 14 + 1.3, X0, { lean: 10 }), C.rival2, xd, GY - 30, SC * 0.92);
  const p = l < 70 ? sim2.run(l) : kick2(l - 70);
  s += who("side", p, C.vardy11, xr, GY, SC);
  // bola: conduzida até 70, desacelera até parar à frente do pé de apoio, sai do pé no contato (l = 82) e voa para o gol
  let b; const rest = [xr + 70 * SC, GY - 46 * SC];
  if (l < 70) b = [xr + 92 * SC + 8 * Math.sin(l * 0.8), GY - 46 * SC];
  else if (l < 83) { const u = BZ.out(clamp((l - 70) / 8)), p0 = [xr + 92 * SC + 8 * Math.sin(70 * 0.8), GY - 46 * SC]; b = [p0[0] + (rest[0] - p0[0]) * u, GY - 46 * SC]; }
  else { const u = clamp((l - 83) / 9), tx = gx + 60; b = [rest[0] + (tx - rest[0]) * u, rest[1] - 240 * Math.sin(Math.PI * u * 0.85) * u - 40 * u]; }
  s += ballSvg(b, 46 * SC, l * 18) + `</g>`;
  s += rain(l, 9, 120, 0.3) + vig();
  return s + text(1, l - 6, { style: "ink", size: 96, maxW: 860 });
}

// ---------------- plano 3 · ele gira e a camisa lisa vira a do Leicester ----------------
function plane3(l, t) {
  const orbit = -120 * BZ.io(clamp((l - 36) / 40));
  let s = `<g transform="translate(${f2(orbit)} 0)">${smallGround(l, 0, 0.12, true)}</g>`;
  const br = Math.sin((2 * Math.PI * t) / 2.4);
  const X = 540, Y = 1760, S = 1.0;
  const k1 = clamp((l - 36) / 10), k2 = clamp((l - 46) / 10), k3 = clamp((l - 56) / 10);
  let w;
  if (l < 46) { const sx = 1 - 0.8 * BZ.in(k1); w = `<g transform="translate(${X} 0) scale(${f2(sx)} 1) translate(${-X} 0)">` + blurG(6 * k1 * k1, `${who("front", { bob: br * 2, armL: [10 + br, 6], armR: [10 - br, 6], face: { mouth: "press", brow: -0.6 } }, C.vardy11, X, Y, S)}`) + `</g>`; }
  else if (l < 56) { const sx = 0.2 + 0.8 * Math.sin(Math.PI * k2); w = `<g transform="translate(${X} 0) scale(${f2(sx)} 1) translate(${-X} 0)">` + blurG(6 - 3 * Math.sin(Math.PI * k2), who("side", PZ({ ...REST }), k2 < 0.5 ? C.vardy11 : C.vardy, X, Y, S)) + `</g>`; }
  else { const sx = 0.2 + 0.8 * BZ.out(k3); w = `<g transform="translate(${X} 0) scale(${f2(sx)} 1) translate(${-X} 0)">` + blurG(6 * (1 - k3) ** 2, `${who("back", { bob: br * 2, armL: [16 + br, -12], armR: [16 - br, -12], handL: "fist", handR: "fist" }, C.vardy, X, Y, S)}`) + `</g>`; }
  s += w;
  // rastro de luz no giro
  const wk = Math.sin(Math.PI * clamp((l - 38) / 26));
  if (wk > 0) s += blurG(12, `<ellipse cx="540" cy="1250" rx="${f2(420 * wk)}" ry="60" fill="#9cbcff" fill-opacity="${f2(0.25 * wk)}"/>`);
  return s + vig() + text(2, l - 64, { style: "letters" });
}

// ---------------- plano 4 · 11 jogos seguidos: um gol por batida ----------------
const DAY = [["#7fb3e8", "#3f8a3a"], ["#0b1220", "#2f6f2c"], ["#c58b5a", "#3f8a3a"], ["#101a2e", "#2a6a28"]];
function goalShot(c, lc, t) {
  const [sky, grass] = DAY[c % 4], r = rng(100 + c), side = r() < 0.5 ? -1 : 1, tx = 540 + side * (80 + r() * 160), ty = 820 + r() * 60;
  let s = `<rect width="1080" height="1920" fill="${sky}"/>${crowd(-40, 520, 1160, 300, ["#1d4fd8", "#f4f4f0", "#0b2466", "#2a5be0"], 40 + c, lc, 0.6, 8, 22)}`;
  s += `<rect y="820" width="1080" height="1100" fill="${grass}"/><rect y="820" width="1080" height="10" fill="#f4f4f0" fill-opacity="0.8"/>`;
  // gol ao fundo (rede estufa no quadro 8)
  const nb = lc >= 9 ? 40 * Math.exp(-(lc - 9) / 3) : 0;
  s += `<rect x="290" y="560" width="500" height="270" fill="#ffffff" fill-opacity="0.08"/>`;
  for (let i = 0; i <= 10; i++) s += `<path d="M${290 + i * 50},560 Q${f2(290 + i * 50 + (tx - 540) * 0.05)},${f2(700 + nb * (1 - Math.abs(i - 5) / 5))} ${290 + i * 50},830" stroke="#eef3f7" stroke-opacity="0.45" stroke-width="2"/>`;
  s += `<path d="M290,830 L290,560 L790,560 L790,830" fill="none" stroke="#f7f7f4" stroke-width="14" stroke-linejoin="round"/>`;
  // ele de costas: armação, contato no quadro 3, acompanhamento; a bola está parada à frente do pé direito e sai no contato
  const VX = 540 + side * -60, VS = 1.05, k = clamp(lc / 8.6);
  const foot = [VX + 40 * VS, 1930 - 44], tgt = [tx, ty];
  const u = clamp((lc - 3) / 6), fly = lc >= 3;
  const bx = fly ? foot[0] + (tgt[0] - foot[0]) * u : foot[0], by = fly ? foot[1] + (tgt[1] - foot[1]) * u - 130 * Math.sin(Math.PI * u) : foot[1], br = fly ? 44 - 32 * u : 44;
  const kid = who("back", kickBack(k), C.vardy, VX, 1930, VS);
  // bola atrás do pé antes do contato (mais perto da câmera que o gol, mais longe que o corpo)
  if (lc < 10) s += lc < 3 ? kid + ballSvg([bx, by], br, 0) : ballSvg([bx, by], br, lc * 40) + kid; else s += kid;
  return s;
}
function plane4(l, t) {
  const c = Math.min(10, Math.floor(l / 12)), lc = l - c * 12;
  let s = "";
  if (l < 132) s += goalShot(c, lc, t);
  else { // segura: braços abertos, o 11 aceso
    s += `<rect width="1080" height="1920" fill="#0b1220"/>${crowd(-40, 520, 1160, 300, ["#1d4fd8", "#f4f4f0", "#0b2466", "#2a5be0"], 99, l, 1, 8, 22)}<rect y="820" width="1080" height="1100" fill="#2f6f2c"/>`;
    s += who("back", { bob: -6, armL: [96, 8], armR: [96, 8], handL: "open", handR: "open", stance: 44 }, C.vardy, 540, 1930 + 20 * (1 - BZ.out(clamp((l - 132) / 12))), 1.05);
  }
  const fl = l < 132 ? flashAt(lc, 9) * 0.3 : 0;
  s += flashRect(fl) + vig();
  // contador 1→11 (muda quando a bola entra)
  const n = l < 132 ? (lc >= 9 ? c + 1 : c) : 11, pop = l < 132 && lc >= 9 ? 1 + 0.2 * Math.exp(-(lc - 9) / 2) : 1;
  if (n > 0) s += `<g filter="url(#fmShadow)" transform="translate(960 330) scale(${f2(pop)})">${T(0, 0, String(n), 220, { anchor: "end", w: 900, fill: LIME })}</g>`;
  return s + text(3, l - 4, { style: "wipe", size: 92, maxW: 620, y: 300 });
}

// ---------------- plano 5 · a taça, de baixo para cima, confete azul ----------------
function plane5(l, t) {
  const rise = 180 * (1 - BZ.out(clamp(l / 60)));
  let s = `<rect width="1080" height="1920" fill="#070c1c"/><ellipse cx="540" cy="700" rx="760" ry="900" fill="#1d4fd8" fill-opacity="0.35"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${180 + i * 180},-50 L${120 + i * 180 + 40 * Math.sin(t + i)},1300 L${240 + i * 180 + 40 * Math.sin(t + i)},1300 Z" fill="#cfe0ff" fill-opacity="0.06"/>`;
  const up = spring(clamp((l - 8) / 30), 2.2, 0.6);
  const team = [[180, C.okazaki, [150, 20], [40, 20]], [360, C.mahrez, [160, 10], [150, 20]], [720, C.kante, [150, 10], [160, 15]], [900, C.drinkwater, [35, 20], [150, 20]]];
  s += `<g transform="translate(0 ${f2(rise + 230)})">`;
  for (const [x, M, aL, aR] of team) s += `<g filter="url(#rimL)">${who("front", { bob: -4 * up, armL: [10 + (aL[0] - 10) * up, aL[1]], armR: [10 + (aR[0] - 10) * up, aR[1]], handL: "fist", handR: "fist" }, M, x, 2080, 1.2, { shadow: false })}</g>`;
  // Morgan no meio com a taça acima da cabeça
  const ty = 1150 - 110 * up;
  s += trophy(540, ty, 1.6, "#d9dfe8", "#ffffff", "#5b6676");
  s += `<g filter="url(#rimR)">${who("front", { bob: -8 * up, armL: [168 * up + 10 * (1 - up), 6], armR: [168 * up + 10 * (1 - up), 6], handL: "fist", handR: "fist" }, C.morgan, 540, 2100, 1.32, { shadow: false })}</g></g>`;
  s += confetti(l, ["#1d4fd8", "#f4f4f0", "#2a5be0", "#9cbcff"], 11, 110, 1);
  return s + vig() + text(4, l - 10, { style: "blur", size: 130 });
}

// ---------------- plano 6 · o confete assenta no gramado vazio e o bilhete pousa; emblema ----------------
function plane6(l, t) {
  let s = `<rect width="1080" height="1920" fill="#0a1118"/><path d="M0,900 L1080,900 L1080,1920 L0,1920 Z" fill="#2a5f28"/>`;
  for (let i = -3; i < 8; i++) s += `<path d="M${540 + i * 60},900 L${540 + i * 60 + 30},900 L${540 + i * 300 + 150},1920 L${540 + i * 300},1920 Z" fill="#336f2f"/>`;
  s += `<ellipse cx="540" cy="1300" rx="600" ry="260" fill="#fff3d6" fill-opacity="0.08"/>`;
  const r = rng(61); for (let i = 0; i < 160; i++) { const x = r() * 1080, y = 920 + r() * 1000, c = ["#1d4fd8", "#f4f4f0", "#2a5be0"][i % 3]; s += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(10 + r() * 8)}" height="6" fill="${c}" transform="rotate(${f2(r() * 360)} ${f2(x)} ${f2(y)})" opacity="0.9"/>`; }
  s += confetti(l + 200, ["#1d4fd8", "#f4f4f0"], 12, 30, 0.5);
  // bilhete cai como folha e pousa
  const u = clamp(l / 36), y = -300 + (1330 + 300) * BZ.out(u), x = 540 + 120 * Math.sin(u * 7) * (1 - u), rot = -30 + 40 * Math.sin(u * 6) * (1 - u) + 8;
  s += slip(x, y, rot, 0.62);
  return s + vig() + text(5, l, { style: "blur", size: 112, out: 44 }) + emblemEnd(l, 50);
}

export function frame(f) {
  const t = f / 24; let body;
  if (f < 72) body = plane1(f, t);
  else if (f < 216) body = plane2(f - 72, t);
  else if (f < 360) body = plane3(f - 216, t);
  else if (f < 528) body = plane4(f - 360, t);
  else if (f < 648) body = plane5(f - 528, t);
  else body = plane6(f - 648, t);
  // transições: clarão no corte para o Leicester, chicote no corte da montagem, flash azul na taça
  body += flashRect(flashAt(f, 216) * 0.9) + flashRect(flashAt(f, 360) * 0.6) + flashRect(flashAt(f, 528) * 0.8, "#dbe6ff") + flashRect(flashAt(f, 648) * 0.5);
  return svgFrame(body);
}
