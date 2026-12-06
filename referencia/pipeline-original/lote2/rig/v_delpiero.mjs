// Football Mythos — Del Piero · "80,000 rivals stood up. For the man who just beat them." (Parte 2, roteiro 3)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium,
  BZ, clamp, rng } from "./fm2.mjs";
import { REST, sitSide, rain, floodlights } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
import { fan, fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";
const C = castL1Plain("p3_delpiero"), CN = castL1("p3_delpiero");
export const TL = timeline("delpiero", { reveal: 6, pre: { 3: 4, 4: 4, 6: 36, 7: 6 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[4];
export const FREEZE = [S[5] + 140, S[6] - 12];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(198, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const WHITE = { cols: ["#f7f7f4", "#e9e9e4", "#d9d9d4", "#f7f7f4", "#c9c9c4", "#24305e"], sky: ["#04050c", "#141a33"], standCol: "#0e0f18" };
const FANW = { shirts: ["#f7f7f4", "#e9e9e4", "#24305e", "#f7f7f4"], scarves: ["#f7f7f4", "#24305e"], hats: 0 };
const BOARDS = (y, l) => `<rect y="${y}" width="1080" height="80" fill="#1c2a52"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${f2(((i * 220 + l * 3) % 1320) - 120)}" y="${y + 18}" width="150" height="44" rx="8" fill="#f4c400" fill-opacity="0.85"/>`).join("") + `<rect y="${y + 80}" width="1080" height="${1920 - y - 80}" fill="#2f7a33"/>`;

// 0 · a arquibancada branca se levanta e aplaude; de costas, o 10 de listras sai de campo
function shot0(l, t, cam = null) {
  const c = camBlock(l, 38, [{ s0: 1.0, s1: 1.04 }, { s0: 1.08, s1: 1.13, y0: 0, y1: -30 }, { s0: 1.16, s1: 1.23, x0: 20, x1: -10, y0: -40, y1: -80 }], 540, 1100, 8);
  const ph = (2 * Math.PI * l) / 22, step = Math.abs(Math.sin(ph));
  const z = { bob: 4 * step, armL: [10 + 6 * Math.sin(ph), 10], armR: [10 - 6 * Math.sin(ph), 10], handL: "relax", handR: "relax", headRot: 4 * Math.sin(t * 0.8) };
  const inner = stadium(l, { ...WHITE, y0: 250, h: 600, jump: 0.5 }) + fans(l, "clap", { ...FANW, rise: (q) => BZ.out(clamp((q - 4) / 40)) }) + BOARDS(1200, l) + who("back", z, C.delpiero, 560 - 0.4 * l, 2230, 1.3);
  if (cam != null) return `<g transform="translate(540 1100) scale(${f4(cam)}) translate(-540 -1100)">` + inner + `</g>` + SHADE(800, 0.8);
  return c.open + inner + c.close + SHADE(800, 0.8);
}
// 1 · 2006: estádio pequeno na chuva, arquibancada meio vazia, placar simples (2 blocos)
function shot1(l, t) {
  const b = Math.min(2, Math.floor(l / 35)), k = l - 35 * b;
  const grey = { cols: ["#5a6070", "#3a3f4a", "#3a3f4a", "#2a2e36", "#3a3f4a", "#8a8f9a"], sky: ["#2a3040", "#5a6478"], standCol: "#2a2e36" };
  if (b < 2) { const c = b === 0 ? camBlock(k, 35, [{ s0: 1.0, s1: 1.06 }], 540, 1000) : camBlock(k, 35, [{ s0: 1.35, s1: 1.42, x0: 30, x1: 0 }], 420, 1500);
    const G = { shirts: ["#5a6070", "#3a3f4a", "#6b4f34"], scarves: null, hats: 0.6 };
    const few = [[180, 1150, 0.7, 11], [700, 1150, 0.7, 12], [420, 1450, 1.0, 13], [900, 1450, 1.0, 14], [120, 1820, 1.35, 15]].map(([x, y, sc, sd]) => fan(x, y, sc, "still", l, sd, G)).join("");
    return c.open + sat(0.4, stadium(l, { ...grey, y0: 520, h: 640, jump: 0 }) + `<rect y="1160" width="1080" height="760" fill="#3a3f4a"/>` + few) + rain(l, 3, 140, 0.45) + c.close + SHADE(700, 0.5); }
  const c = camBlock(k, 40, [{ s0: 1.0, s1: 1.07 }], 540, 1100);
  let s = `<rect width="1080" height="1920" fill="#2a2e36"/><rect x="140" y="900" width="800" height="380" rx="12" fill="#111317" stroke="#3a3f4a" stroke-width="10"/>`;
  s += `<rect x="200" y="960" width="300" height="110" fill="#1c1f26"/><rect x="580" y="960" width="300" height="110" fill="#1c1f26"/><text x="350" y="1220" text-anchor="middle" font-family="Anton" font-size="150" fill="#e8e0c0">0</text><text x="730" y="1220" text-anchor="middle" font-family="Anton" font-size="150" fill="#e8e0c0">0</text>`;
  return c.open + sat(0.4, s) + rain(l, 5, 160, 0.5) + c.close + SHADE(700, 0.5);
}
// 2 · os craques vão embora; ele fica, sentado no banco do vestiário
function shot2(l, t) {
  const c = l < 45 ? camBlock(l, 45, [{ s0: 1.0, s1: 1.06 }], 540, 1200) : camBlock(l - 45, 45, [{ s0: 1.7, s1: 1.86, x0: 0, x1: -20 }], 330, 1420);
  let s = `<rect width="1080" height="1920" fill="#1b1d22"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${30 + i * 140}" y="520" width="120" height="760" fill="#3a4250" stroke="#22262e" stroke-width="6"/><rect x="${50 + i * 140}" y="560" width="80" height="8" fill="#22262e"/><rect x="${50 + i * 140}" y="590" width="80" height="8" fill="#22262e"/>`;
  const door = 1 - BZ.io(clamp((l - 70) / 12));
  s += `<rect x="870" y="560" width="190" height="760" fill="#0c0d10"/><rect x="870" y="560" width="${f2(190 * door)}" height="760" fill="#f3e6c2" fill-opacity="0.75"/>`;
  for (let i = 0; i < 3; i++) { const u = clamp((l - i * 18) / 30), x = 160 + i * 160 + u * (920 - 160 - i * 160);
    if (u < 1) s += `<g transform="translate(${f2(x)} ${f2(1300 - 10 * Math.abs(Math.sin(l * 0.5 + i)))})"><rect x="-90" y="-80" width="180" height="90" rx="26" fill="#22262e" stroke="#0c0d10" stroke-width="5"/><path d="M-50,-80 Q0,-140 50,-80" stroke="#0c0d10" stroke-width="10" fill="none"/></g>`; }
  s += `<rect x="0" y="1380" width="1080" height="540" fill="#2a2d34"/><rect x="120" y="1552" width="720" height="40" fill="#6b4f34"/><rect x="150" y="1592" width="24" height="170" fill="#4a3624"/><rect x="790" y="1592" width="24" height="170" fill="#4a3624"/>`;
  s += who("side", sitSide(540, { headRot: 18 + 3 * Math.sin(l * 0.1) - 16 * BZ.io(clamp((l - 58) / 26)), dy: 3 * Math.sin(l * 0.26), face: { look: [2, 4 - 5 * BZ.io(clamp((l - 58) / 26))] } }), C.delpieroC, 400, 1760, 1.05);
  return c.open + s + c.close + SHADE(700, 0.5);
}
// 3 · Madri, novembro de 2008: estádio enorme à noite, tudo branco, a torcida da casa vaia
function shot3(l, t) {
  const L = S[4] - S[3], b = l < 66 ? 0 : 1, k = b ? l - 66 : l;
  if (b === 0) { const c = camBlock(k, 33, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: 0, y1: -20 }], 540, 900, 6);
    return c.open + stadium(l, { ...WHITE, y0: 300, h: 1100, jump: 0.3 }) + floodlights(l, 140, 4, 0.8) + c.close + SHADE(700, 0.5); }
  const c = camBlock(k, 34, [{ s0: 1.2, s1: 1.27, y0: 40, y1: 10 }, { s0: 1.3, s1: 1.36, y0: 0, y1: -20 }], 540, 1300, 6);
  return c.open + stadium(l, { ...WHITE, y0: 200, h: 700, jump: 0.3 }) + fans(l, "boo", { ...FANW, rows: ROWS_NEAR, seed: 900 }) + c.close + SHADE(800, 0.7);
}
// 4 · 17': ele marca (3D)
function shot4(l, t) { const c = camBlock(l, 29, [{ s0: 1.0, s1: 1.04 }, { s0: 1.06, s1: 1.1, y0: 0, y1: -20 }], 540, 900, 6);
  return c.open + plate(l) + c.close + flashRect(l >= 40 && l < 46 ? 0.2 * (1 - (l - 40) / 6) : 0) + SHADE(800, 0.65); }
// 5 · 67': falta de longe, a bola passa por cima da barreira, o goleiro nem se mexe; câmera lenta e silêncio até a rede
function shot5(l, t) {
  if (l < 70) { const c = camBlock(l, 35, [{ s0: 1.0, s1: 1.04 }, { s0: 1.07, s1: 1.12, y0: 0, y1: -20 }], 540, 900, 8); return c.open + plate(58 + l) + c.close + SHADE(800, 0.65); }
  if (l < 110) { const c = camBlock(l - 70, 40, [{ s0: 1.12, s1: 1.2, y0: -20, y1: -40 }], 540, 800); return c.open + plate(128 + l - 70) + c.close + SHADE(800, 0.65); }
  if (l < 140) { const c = camBlock(l - 110, 30, [{ s0: 1.0, s1: 1.06, y0: 0, y1: 20 }], 540, 700); return c.open + plate(168 + l - 110) + c.close + SHADE(800, 0.65); }
  const k = l - 140, c = camBlock(k, 40, [{ s0: 1.06, s1: 1.12, y0: 20, y1: 20 }], 540, 700);
  return c.open + sat(1 - 0.6 * BZ.out(clamp(k / 6)), plate(198)) + c.close + flashRect(k < 6 ? 0.2 * (1 - k / 6) : 0) + SHADE(800, 0.65);
}
// 6 · revelação: a rede (freeze), depois o estádio inteiro de pé; de costas, DEL PIERO 10 ergue a mão
function shot6(l, t) {
  const k = l, c = camBlock(k, 38, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -30, y1: -60 }, { s0: 1.2, s1: 1.27, x0: 20, x1: 0, y0: -70, y1: -90 }], 540, 1250, 8);
  const ph = (2 * Math.PI * k) / 24, up = BZ.out(clamp((k - 30) / 10)), wv = 6 * Math.sin(k * 0.3) * up;
  const pose = { bob: 3 * Math.abs(Math.sin(ph)) * (1 - up), armL: [10 + 5 * Math.sin(ph), 10], armR: [10 + (150 - 10) * up + wv, 10 + 20 * up], handL: "relax", handR: up > 0.5 ? "open" : "relax", headRot: 6 * up };
  return c.open + stadium(l, { ...WHITE, y0: 250, h: 650, jump: 1.0 }) + fans(l, "clap", { ...FANW, rows: ROWS_FAR, seed: 950 }) + BOARDS(1200, l) + who("back", pose, CN.delpiero, 560, 2360, 1.7) + c.close + SHADE(800, 0.75);
}
const TX = [["THEY STOOD UP.|FOR HIM.", 3], ["2006 ·|SECOND DIVISION", 2], ["HE STAYED", 1], ["MADRID ·|NOV 5, 2008 ·|46 YEARS", 6], ["17' · 0–1", 2], ["67' · 0–2", 2], ["DEL PIERO · 33", 3], ["EVER APPLAUDED|A RIVAL?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 470, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + BAND + textStatic(TX[0][0], TX[0][1], { size: 112, y: 420 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 130, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + BAND + txt(2, f - S[2] - 24, { size: 173, style: "letters" });
  else if (f < S[4]) body = shot3(f - S[3], t) + BAND + txt(3, f - S[3] - 4, { size: 120, style: "blur", stagger: 3 });
  else if (f < S[5]) body = shot4(f - S[4], t) + txt(4, f - S[4] - 2, { size: 150, style: "blur", times: [0, 12, 12] });
  else if (f < S[6]) body = shot5(f - S[5], t) + txt(5, f - S[5] - 2, { size: 150, style: "blur", times: [0, 140, 140] });
  else if (f < TL.qOn) { const l = f - S[6]; body = shot6(l, t) + BAND + txt(6, l - 4, { size: 150, style: "letters" }); }
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(7, f - TL.qOn, { size: 150, y: 410, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + BAND + textStatic(TX[0][0], TX[0][1], { size: 112, y: 420 })}</g>`; }
  return svgFrame(body + vig());
}
