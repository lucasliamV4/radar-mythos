// Football Mythos — Roger Milla · "He was 38 and retired. Then the president called." (Parte 2, roteiro 4)
import { timeline, camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, who, stadium,
  BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, shirtless, X0 } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
import { fan, fans, ROWS_FAR, ROWS_NEAR } from "./torcida.mjs";
const C = castL1Plain("p4_milla"), CN = castL1("p4_milla");
export const TL = timeline("milla", { reveal: 7, pre: { 4: 6, 6: 4, 8: 6 }, gap: 8 });
const S = TL.starts, N = TL.N;
TL.virada = S[4];
export const FREEZE = [S[4] + 54, S[4] + 66];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const G = 1560, H = G - 24 - 335;
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(83, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.45"/><stop offset="0.75" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const FAN90 = { shirts: ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0"], scarves: ["#0c7a3a", "#f6d21a"], hats: 0.1 };
const DAY = { cols: ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0", "#c9c2b0", "#2a2a2a"], sky: ["#7fb3df", "#e2eef8"], standCol: "#8e8a80", night: false };

// cenário: bar de praia ao entardecer (mar, sol, coqueiro), mesa de madeira
function beach(l, o = {}) {
  let s = `<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a65a"/><stop offset="0.6" stop-color="#ffd59a"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient><rect width="1080" height="1920" fill="url(#bsky)"/>`;
  s += `<circle cx="760" cy="760" r="120" fill="#fff3c8"/><circle cx="760" cy="760" r="190" fill="#fff3c8" fill-opacity="0.25"/>`;
  s += `<rect y="860" width="1080" height="360" fill="#2c7fa6"/>`;
  for (let i = 0; i < 9; i++) { const y = 880 + i * 38, x = ((i * 137 + l * (2 + i * 0.4)) % 1300) - 200; s += `<path d="M${f2(x)},${y} q30,-10 60,0 t60,0" stroke="#bfe6f5" stroke-width="5" fill="none" stroke-opacity="0.6"/>`; }
  s += `<rect y="1220" width="1080" height="700" fill="#e8cf9a"/>`;
  const sw = 4 * Math.sin(l * 0.08);
  s += `<g transform="rotate(${f2(sw)} 120 1260)"><path d="M110,1260 Q90,900 150,620" stroke="#6b4a2a" stroke-width="34" fill="none"/>` + [0, 60, 120, 200, 260].map((a) => `<path d="M150,620 q${f2(140 * Math.cos(a * Math.PI / 180))},${f2(-60 + 120 * Math.sin(a * Math.PI / 180))} ${f2(260 * Math.cos(a * Math.PI / 180))},${f2(80 + 140 * Math.sin(a * Math.PI / 180))}" stroke="#2f7a3a" stroke-width="30" fill="none" stroke-linecap="round"/>`).join("") + `</g>`;
  if (o.man !== false) s += who("back", { bob: 2 * Math.sin(l * 0.2), armL: [8, 6], armR: [8, 6], headRot: 3 * Math.sin(l * 0.05) }, shirtless(C.milla), 780, 1250, 0.42);
  s += `<rect x="-20" y="1420" width="1120" height="70" rx="10" fill="#8a5a32"/><rect x="-20" y="1490" width="1120" height="430" fill="#6b4424"/>`;
  return s;
}
// telefone antigo de disco; ring = 0..1 (balanço do fone)
function phone(x, y, s, ring, off = false) {
  const j = ring * 7 * Math.sin(ring * 40), up = off ? -1 : 0;
  let g = `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})"><ellipse cx="0" cy="8" rx="190" ry="22" fill="#000" fill-opacity="0.25"/>`;
  g += `<path d="M-160,0 L-120,-150 L120,-150 L160,0 Z" fill="#c8202a" stroke="#4a0a0e" stroke-width="8"/><circle cx="0" cy="-70" r="62" fill="#f4e9d8" stroke="#4a0a0e" stroke-width="6"/>`;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 1.6 + 0.9; g += `<circle cx="${f2(42 * Math.cos(a))}" cy="${f2(-70 + 42 * Math.sin(a))}" r="9" fill="#4a0a0e"/>`; }
  if (!off) g += `<g transform="rotate(${f2(j)} 0 -160)"><path d="M-150,-150 q-10,-40 30,-50 h240 q40,10 30,50 q-30,10 -60,-10 h-180 q-30,20 -60,10 Z" fill="#c8202a" stroke="#4a0a0e" stroke-width="8"/></g>`;
  if (ring > 0.05 && !off) for (let k = 1; k <= 2; k++) g += `<path d="M${-190 - k * 30},-200 q-20,${-30 - k * 10} 0,${-70 - k * 20}" stroke="#4a0a0e" stroke-width="7" fill="none" stroke-opacity="${f2(ring)}"/><path d="M${190 + k * 30},-200 q20,${-30 - k * 10} 0,${-70 - k * 20}" stroke="#4a0a0e" stroke-width="7" fill="none" stroke-opacity="${f2(ring)}"/>`;
  return g + `</g>`;
}
const ringAt = (l) => { const p = l % 24; return p < 12 ? Math.sin((p / 12) * Math.PI) : 0; };

// 0 · gancho: o telefone tocando na mesa; ao fundo, de costas, um homem de bermuda olhando o mar
function shot0(l, t, cam = null) {
  const c = l < 48 ? camBlock(l, 48, [{ s0: 1.0, s1: 1.06 }], 540, 1420) : camBlock(l - 48, 48, [{ s0: 1.75, s1: 1.85, x0: 30, x1: -20 }], 330, 1380);
  const inner = beach(l) + phone(330, 1450, 1.1, ringAt(l));
  if (cam != null) return `<g transform="translate(540 1420) scale(${f4(cam)}) translate(-540 -1420)">` + inner + `</g>` + SHADE(800, 0.6);
  return c.open + inner + c.close + SHADE(800, 0.6);
}
// pose de dança na bandeirinha: uma mão para o céu, a outra na barriga, quadril solto
const dance = (k, o = {}) => { const w = Math.sin((2 * Math.PI * k) / 12), w2 = Math.sin((2 * Math.PI * k) / 6);
  return PZ({ ...REST, hip: [X0 + 30 * w, H + 14 + 8 * Math.abs(w2)], lean: 10 * w, footN: [X0 + 70, G], footF: [X0 - 70, G], upN: -146 + 6 * w2, foreN: -28, upF: 18, foreF: -96, handN: "open", handF: "open", headRot: 6 * w, face: { mouth: "smile", brow: 0.6, look: [3, -2] }, ...o }); };
function cornerFlag(x, y, s, l) { const w = 10 * Math.sin(l * 0.4); return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-560" width="12" height="560" fill="#f4f4f0" stroke="#333" stroke-width="3"/><path d="M6,-560 L${f2(150 + w)},${f2(-510 + w * 0.5)} L6,-450 Z" fill="#f6d21a" stroke="#6b5600" stroke-width="4"/></g>`; }
function pitchBg(l, o = {}) { return stadium(l, { ...DAY, y0: o.y0 ?? 300, h: o.h ?? 700, jump: o.jump ?? 0.6, cols: o.cols ?? DAY.cols, sky: o.sky ?? DAY.sky, night: o.night ?? false }) + (o.fans ? fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: o.seed ?? 500 }) : "") + `<rect y="1180" width="1080" height="740" fill="#3f8f3a"/><path d="M0,1500 L1080,1360" stroke="#f4f4f0" stroke-width="10"/>`; }

// 1 · Reunião: campinho com coqueiros, arquibancada de madeira, fim de tarde (2 blocos)
function shot1(l, t) {
  const b = l < 45 ? 0 : 1, k = b ? l - 45 : l;
  let s = `<linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e98f52"/><stop offset="1" stop-color="#ffd8a0"/></linearGradient><rect width="1080" height="1920" fill="url(#rsky)"/>`;
  for (let i = 0; i < 5; i++) { const x = 60 + i * 240, sw = 3 * Math.sin(l * 0.07 + i); s += `<g transform="rotate(${f2(sw)} ${x} 1000)"><path d="M${x},1000 Q${x - 20},760 ${x + 30},560" stroke="#4a3220" stroke-width="18" fill="none"/>` + [0, 70, 140, 210, 280].map((a) => `<path d="M${x + 30},560 q${f2(90 * Math.cos(a * Math.PI / 180))},${f2(-30 + 70 * Math.sin(a * Math.PI / 180))} ${f2(160 * Math.cos(a * Math.PI / 180))},${f2(60 + 80 * Math.sin(a * Math.PI / 180))}" stroke="#2a5a2c" stroke-width="18" fill="none" stroke-linecap="round"/>`).join("") + `</g>`; }
  s += `<rect y="980" width="1080" height="940" fill="#4f8f3c"/>`;
  if (b === 0) {
    const c = camBlock(k, 45, [{ s0: 1.0, s1: 1.07, x0: 20, x1: -20 }], 540, 1200);
    for (let i = 0; i < 3; i++) s += `<rect x="${60 + i * 330}" y="${1000 + i * 4}" width="280" height="20" fill="#7a5532"/><rect x="${60 + i * 330}" y="1060" width="280" height="20" fill="#7a5532"/>`;
    const px = 200 + k * 9; s += who("side", runPose((2 * Math.PI * l) / 12, X0, { lean: 12 }), C.c4, px, 1500, 0.42) + `<g transform="translate(${f2(px + 90)} 1490)">` + `<circle r="16" fill="#f4f4f0" stroke="#222" stroke-width="3"/></g>`;
    return c.open + s + c.close + SHADE(700, 0.5);
  }
  const c = camBlock(k, 45, [{ s0: 1.25, s1: 1.32, y0: 0, y1: -20 }], 540, 1250);
  s += `<rect x="0" y="1080" width="1080" height="50" fill="#7a5532"/><rect x="0" y="1300" width="1080" height="50" fill="#7a5532"/>`;
  s += [[160, 1120, 0.7, 31], [520, 1120, 0.7, 32], [880, 1120, 0.7, 33], [340, 1340, 0.95, 34], [760, 1340, 0.95, 35]].map(([x, y, sc, sd]) => fan(x, y, sc, "clap", l, sd, { shirts: ["#f4f4f0", "#2c7fa6", "#c8202a"], scarves: null, hats: 0.5 })).join("");
  return c.open + s + c.close + SHADE(700, 0.5);
}
// 2 · a lista de convocados na parede; o nome dele não está
function shot2(l, t) {
  const b = l < 38 ? 0 : 1, k = b ? l - 38 : l;
  const c = b === 0 ? camBlock(k, 38, [{ s0: 1.0, s1: 1.06, y0: 40, y1: 0 }], 540, 900) : camBlock(k, 38, [{ s0: 1.5, s1: 1.58, y0: 0, y1: -30 }], 540, 1400);
  let s = `<rect width="1080" height="1920" fill="#b9ad94"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="0" y="${i * 170}" width="1080" height="4" fill="#a59a80"/>`;
  s += `<g transform="rotate(-2 540 1100)"><rect x="200" y="520" width="680" height="1080" fill="#f6f2e8" stroke="#d8d0bc" stroke-width="6"/><circle cx="540" cy="550" r="16" fill="#c8202a"/>`;
  s += `<rect x="300" y="610" width="480" height="40" fill="#1a1a1a"/>`;
  const R = rng(19);
  for (let i = 0; i < 22; i++) { const y = 700 + i * 38, w = 200 + R() * 220; s += `<rect x="300" y="${y}" width="30" height="16" fill="#555"/><rect x="350" y="${y}" width="${f2(w)}" height="16" fill="#555"/>`; }
  s += `</g>`;
  if (b === 1) { const u = BZ.out(clamp((k - 6) / 14)); s += `<g transform="rotate(-2 540 1100)"><rect x="290" y="${700 + 22 * 38 - 8}" width="460" height="40" fill="none" stroke="#c8202a" stroke-width="7" stroke-dasharray="${f2(1000 * u)} 1000" rx="10"/></g>`; }
  return c.open + s + c.close + SHADE(700, 0.4);
}
// 3 · ele atende (contra o sol, silhueta) — 2 blocos
function shot3(l, t) {
  const b = l < 48 ? 0 : 1, k = b ? l - 48 : l, lift = BZ.out(clamp((l - 6) / 12));
  const c = b === 0 ? camBlock(k, 48, [{ s0: 1.0, s1: 1.06 }], 540, 1300) : camBlock(k, 48, [{ s0: 1.45, s1: 1.53, x0: 0, x1: -20 }], 520, 1050);
  const pose = PZ({ ...REST, upN: -20 - 40 * lift, foreN: -40 - 90 * lift, handN: "fist", headRot: 6 - 8 * clamp((l - 50) / 30), face: { mouth: "smile" } });
  let s = beach(l, { man: false }) + who("side", pose, shirtless(C.milla), 520, 1440, 0.95, { filter: "silDark" });
  if (lift > 0.3) s += `<g transform="translate(560 ${f2(1440 - 640 * 0.95)}) rotate(-58)"><rect x="-70" y="-18" width="140" height="36" rx="14" fill="#000" fill-opacity="${f2(lift)}"/></g>`;
  s += phone(760, 1450, 0.8, 0, true) + `<path d="M760,${1450 - 120} Q680,1200 600,${1440 - 560}" stroke="#4a0a0e" stroke-width="6" fill="none" opacity="${f2(lift)}"/>`;
  return c.open + s + c.close + SHADE(800, 0.55);
}
// 4 · Itália 90: entra do banco e marca (3D)
function shot4(l, t) {
  const c = camBlock(l, 46, [{ s0: 1.0, s1: 1.05 }, { s0: 1.06, s1: 1.1, y0: 0, y1: -20 }], 540, 900, 6);
  const fl = l >= 54 && l < 66 ? 0.25 * (1 - Math.abs(l - 57) / 9) : 0, pi = l < 54 ? l : l < 66 ? 54 : l - 12;
  return c.open + plate(Math.min(83, pi)) + c.close + flashRect(clamp(fl)) + SHADE(800, 0.65);
}
// 5 · a dança na bandeirinha (2 blocos)
function shot5(l, t) {
  const b = l < 47 ? 0 : 1, k = b ? l - 47 : l;
  if (b === 0) { const c = camBlock(k, 47, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -10 }], 540, 1300);
    return c.open + pitchBg(l, { fans: true }) + cornerFlag(330, 1560, 1.1, l) + who("side", dance(l), CN.milla, 560, 1720, 0.9) + c.close + SHADE(800, 0.6); }
  const c = camBlock(k, 47, [{ s0: 1.25, s1: 1.33, y0: 20, y1: 0 }], 540, 1350);
  let s = pitchBg(l, { fans: true, seed: 520 }) + cornerFlag(820, 1600, 1.2, l) + who("side", dance(l + 5), CN.milla, 540, 1760, 1.0, { mirror: true });
  for (let i = 0; i < 2; i++) { const x = -120 + 6 * k - i * 160; s += who("side", runPose((2 * Math.PI * (k + i * 4)) / 10, X0, { lean: 14 }), [C.omam, C.c20][i], x, 1800 + i * 40, 0.85); }
  return c.open + s + c.close + SHADE(800, 0.6);
}
// 6 · montagem: três comemorações na bandeirinha, uma por batida
function shot6(l, t) {
  const L = S[7] - S[6], b = Math.min(2, Math.floor(l / 42)), k = l - 42 * b;
  const V = [{ night: false, cols: DAY.cols, sky: DAY.sky, flag: 300, x: 560, mir: false, cx: 540 },
    { night: true, cols: ["#0c7a3a", "#c8202a", "#f6d21a", "#f4f4f0", "#2a2a2a", "#e3e3e3"], sky: ["#0b1020", "#1c2a4a"], flag: 800, x: 520, mir: true, cx: 520 },
    { night: false, cols: ["#f4f4f0", "#c8202a", "#0c7a3a", "#f6d21a", "#a8a8a8", "#2a2a2a"], sky: ["#9cc6e8", "#eef5fb"], flag: 280, x: 600, mir: false, cx: 600 }][b];
  const c = camBlock(k, 42, [{ s0: 1.1 + 0.1 * b, s1: 1.18 + 0.1 * b, x0: b === 1 ? -20 : 20, x1: 0 }], V.cx, 1400);
  const s = pitchBg(l, { fans: true, night: V.night, cols: V.cols, sky: V.sky, seed: 540 + b * 20 }) + cornerFlag(V.flag, 1580, 1.15, l) + who("side", dance(l + b * 3), CN.milla, V.x, 1760, 1.0, { mirror: V.mir });
  return c.open + s + c.close + flashRect(k < 6 && b > 0 ? 0.18 * (1 - k / 6) : 0) + SHADE(800, 0.65);
}
// 7 · revelação: 1994, 42 anos, cabelo grisalho, comemorando outro gol
function shot7(l, t) {
  const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.16, y0: -20, y1: -50 }, { s0: 1.2, s1: 1.27, x0: 20, x1: 0, y0: -60, y1: -80 }, { s0: 1.3, s1: 1.36, y0: -80, y1: -90 }], 540, 1250, 8);
  const ph = (2 * Math.PI * l) / 20, up = BZ.out(clamp((l - 4) / 10)), bob = 10 * Math.abs(Math.sin(ph)) * up;
  const pose = { bob: -bob, armL: [12 + 150 * up + 6 * Math.sin(ph), 10 + 10 * up], armR: [12 + 150 * up - 6 * Math.sin(ph), 10 + 10 * up], handL: "fist", handR: "fist", headRot: 4 * Math.sin(ph / 2), face: { mouth: "open", brow: 0.8 } };
  return c.open + stadium(l, { ...DAY, cols: ["#f4f4f0", "#c8202a", "#1d3f94", "#0c7a3a", "#f6d21a", "#a8a8a8"], sky: ["#8ec0ea", "#eef5fb"], y0: 250, h: 650, jump: 1.0, night: false }) + fans(l, "cheer", { ...FAN90, rows: ROWS_FAR, seed: 970 }) + `<rect y="1200" width="1080" height="720" fill="#3f8f3a"/>` + confetti(l, ["#0c7a3a", "#c8202a", "#f6d21a"], 11, 70, 1) + who("front", pose, C.millaold, 540, 2200, 1.45) + c.close + SHADE(800, 0.7);
}
const TX = [["38 · RETIRED ·|THEN THE PHONE RANG", 3], ["RÉUNION ISLAND", 1], ["NOT IN|THE SQUAD", 1], ["“I WAS IN NO|POSITION TO ARGUE”", 4], ["ITALIA '90", 1], ["", 0], ["4 GOALS ·|AFRICA'S FIRST|QUARTER-FINAL", 3], ["ROGER MILLA · 42", 3], ["TOO OLD?", 1]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 470, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + BAND + textStatic(TX[0][0], TX[0][1], { size: 104, y: 420 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1] - 4, { size: 140, style: "wipe" });
  else if (f < S[3]) body = shot2(f - S[2], t) + BAND + txt(2, f - S[2] - 6, { size: 160, style: "letters" });
  else if (f < S[4]) body = shot3(f - S[3], t) + BAND + txt(3, f - S[3] - 4, { size: 104, style: "blur", stagger: 3 });
  else if (f < S[5]) body = shot4(f - S[4], t) + txt(4, f - S[4] - 2, { size: 160, style: "blur" });
  else if (f < S[6]) body = shot5(f - S[5], t);
  else if (f < S[7]) body = shot6(f - S[6], t) + BAND + txt(6, f - S[6] - 2, { size: 112, style: "blur", stagger: 3 });
  else if (f < TL.qOn) { const l = f - S[7]; body = shot7(l, t) + BAND + txt(7, l - 4, { size: 140, style: "letters" }); }
  else { const back = N - 1 - f, k = 1 + 0.07 * BZ.io(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + BAND + txt(8, f - TL.qOn, { size: 173, y: 440, style: "blur", out: TL.loopAt - TL.qOn - 6, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + BAND + textStatic(TX[0][0], TX[0][1], { size: 104, y: 420 })}</g>`; }
  return svgFrame(body + vig());
}
