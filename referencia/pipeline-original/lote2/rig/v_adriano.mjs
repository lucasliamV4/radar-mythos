// Football Mythos — Adriano · "The happiest day of his life. Nine days later, the worst." (roteiro 1, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, f4, T, who, crowd, stadium,
  BZ, clamp, rng } from "./fm2.mjs";
import { PZ, REST, X0, runFront, runPose, walkTense, floodlights } from "./fmkit.mjs";
import { castL1, castL1Plain } from "./casts_lote1.mjs";
const C = castL1Plain("r1_adriano"), CN = castL1("r1_adriano");
export const TL = timeline("adriano", { reveal: 6, pre: { 3: 40, 4: 30, 6: 8 }, gap: 8 });
const S = TL.starts, N = TL.N;
const NET = 55;                                    // quadro (local do plano 2) em que a bola estufa a rede
export const FREEZE = [S[2] + NET, S[2] + NET + 20];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(149, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.4"/><stop offset="0.75" stop-color="#000" stop-opacity="0.4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="560" fill="url(#band)"/>`;
const NIGHT = { cols: ["#f7d21e", "#1b3a7a", "#75aadb", "#f4f4f0", "#2a3f8a", "#f7d21e"], sky: ["#05070f", "#16203a"] };

// confete caindo (semente fixa); some no freeze
function confetti(l, n = 70, op = 1) {
  const r = rng(77), cs = ["#f7d21e", "#1d8a3e", "#f4f4f0", "#2a56b8"]; let s = "";
  for (let i = 0; i < n; i++) { const x0 = r() * 1180 - 50, sp = 5 + r() * 6, ph = r() * 1920, y = (ph + l * sp) % 2000 - 60, x = x0 + 26 * Math.sin(l * 0.12 + i), a = (l * (4 + r() * 6) + i * 37) % 360;
    s += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(14 + r() * 10)}" height="${f2(8 + r() * 6)}" fill="${cs[i % 4]}" fill-opacity="${f2(op)}" transform="rotate(${f2(a)} ${f2(x)} ${f2(y)})"/>`; }
  return s;
}
const pulse = (l) => Math.max(0, Math.sin((2 * Math.PI * (l - 6)) / 28)) ** 2;   // braços pulsam (desce antes, sobe) a cada 28 q
const joy = (t, o = {}, l = t * 24) => ({ bob: 3 * Math.sin((2 * Math.PI * t) / 1.4), armL: [118 + 18 * pulse(l), 22 - 8 * pulse(l)], armR: [118 + 18 * pulse(l + 3), 22 - 8 * pulse(l + 3)], handL: "open", handR: "open", headRot: -4 - 4 * BZ.io(clamp((l - 30) / 10)),
  face: { eyes: "closed", mouth: "grin", brow: 0.7, tears: o.tears ?? 0.9 } });
// 0 · gancho: close dele chorando de alegria, braços abertos, confete; no fim congela e perde a cor
function hookImg(l, t, o = {}) {
  return stadium(l, { ...NIGHT, y0: 300, h: 1100, jump: 0.9 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.25"/>` +
    who("front", joy(t, o, l), o.names ? CN.adriano : C.adriano, 540, 2780, 2.25) + confetti(l, 70, o.conf ?? 1);
}
const FZ0 = S[1] - 16;                              // o gancho congela aqui e perde a cor até o corte
function shot0(l, t, cam = null, o = {}) {
  if (cam != null) return sat(0, `<g transform="translate(540 1200) scale(${f4(cam)}) translate(-540 -1200)">` + hookImg(FZ0, FZ0 / 24, o) + `</g>`) + SHADE(800, 0.8);
  const lf = Math.min(l, FZ0), g = clamp((l - FZ0) / 12), c = camBlock(l, 36, [{ s0: 1.0, s1: 1.04 }, { s0: 1.14, s1: 1.2, y0: 90, y1: 110 }, { s0: 1.22, s1: 1.34, y0: 115, y1: 170 }], 540, 1200, 8);   // movimento novo em q36 e q72; a câmera segue andando no congelamento
  return sat(1 - g, c.open + hookImg(lf, lf / 24) + c.close) + SHADE(800, 0.8);
}
// 1 · Lima, 2004, perdendo 2–1: estádio, placar com o relógio passando dos 90, companheiros olhando o placar
function led(x, y, l) {
  const sec = Math.min(179, Math.floor(l * 1.6)), clk = `9${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  return `<g><rect x="${x}" y="${y}" width="640" height="270" rx="12" fill="#07080a" stroke="#2a2d34" stroke-width="8"/>` +
    `<rect x="${x + 520}" y="${y + 54}" width="50" height="100" rx="8" fill="#f7d21e"/><rect x="${x + 70}" y="${y + 54}" width="50" height="100" rx="8" fill="#75aadb"/><rect x="${x + 70}" y="${y + 86}" width="50" height="34" fill="#f4f4f0"/>` +
    T(x + 320, y + 150, "2 – 1", 132, { anchor: "middle", w: 800, fill: "#f4f4f0", italic: false }) + T(x + 320, y + 236, clk, 60, { anchor: "middle", w: 700, fill: "#b8f135", italic: false, ls: 3 }) + `</g>`;
}
function shot1(l, t) {
  const L = S[2] - S[1], b = Math.min(2, Math.floor(l / (L / 3))), k = l - Math.round((b * L) / 3);
  if (b === 0) { const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.06 }], 540, 900);
    return c.open + stadium(l, { ...NIGHT, y0: 520, h: 760, jump: 0.15 }) + led(220, 330, l) + c.close + SHADE(700, 0.6); }
  if (b === 1) { const c = camBlock(k, L / 3, [{ s0: 1.5, s1: 1.58, y0: 60, y1: 40 }], 540, 470);
    return c.open + `<rect width="1080" height="1920" fill="#0b1020"/>` + floodlights(l, 120, 4, 0.6) + led(220, 330, l) + c.close + SHADE(600, 0.4); }
  const c = camBlock(k, L / 3, [{ s0: 1.0, s1: 1.05, x0: 30, x1: -30 }], 540, 1300);
  let s = stadium(l, { ...NIGHT, y0: 260, h: 820, jump: 0.1 }) + led(220, 330, l);
  const kits = [C.alex, C.juan, C.luisfabiano];
  kits.forEach((m, i) => { s += who("back", { bob: 2 * Math.sin(l * 0.2 + i), armL: [30, 60], armR: [30, 60], handL: "relax", handR: "relax", headRot: 0 }, m, 240 + i * 300, 2050 + (i % 2) * 40, 0.95); });
  return c.open + s + c.close + SHADE(700, 0.6);
}
// 2 · 93': recebe de costas, gira e bate (3D, câmera lenta a partir do domínio); freeze na rede; reação: ele corre gritando
function shot2(l, t) {
  const lf = freezeT(l, NET, 20);
  if (lf <= NET) { const c = camBlock(lf, 30, [{ s0: 1.0, s1: 1.03 }, { s0: 1.03, s1: 1.07 }], 540, 900, 12);
    return c.open + plate(Math.min(59, lf)) + c.close + flashRect(l >= NET && l < NET + 8 ? 0.22 * (1 - (l - NET) / 8) : 0) + SHADE(800, 0.65); }
  const k = l - NET - 20, c = camBlock(k, 24, [{ s0: 1.0, s1: 1.05 }, { s0: 1.12, s1: 1.17, y0: -40, y1: -60 }], 540, 1300), ph = (2 * Math.PI * k) / 10;
  const hop = Math.abs(Math.sin(k * 0.32)) * 34, up = BZ.out(clamp(k / 6));   // pula gritando, braços sobem em 6 q
  const pose = { bob: -hop, armL: [40 + 112 * up, 10], armR: [40 + 112 * up, 10], handL: "fist", handR: "fist", headRot: -6, face: { eyes: "closed", mouth: "o", brow: 0.9 } };
  return c.open + stadium(l, { ...NIGHT, y0: 300, h: 1000, jump: 1 }) + who("front", pose, C.adriano, 540, 2850, 2.0) + c.close + SHADE(800, 0.7);
}
// 3 · disputa: ele bate (3D, de costas), o goleiro cai para o outro lado; depois os companheiros correm até ele
function shot3(l, t) {
  if (l < 56) { const c = camBlock(l, 28, [{ s0: 1.0, s1: 1.04 }, { s0: 1.04, s1: 1.09, y0: 0, y1: -20 }], 540, 900, 10);
    return c.open + plate(100 + Math.min(49, l)) + c.close + SHADE(800, 0.65); }
  const k = l - 56, c = camBlock(k, 24, [{ s0: 1.0, s1: 1.05 }, { s0: 1.1, s1: 1.15, x0: 20, x1: -20 }], 540, 1400);
  let s = stadium(l, { ...NIGHT, y0: 300, h: 900, jump: 1.2 });
  const TM = [[C.alex, -1, 0.0], [C.juan, 1, 0.4], [C.luisfabiano, -1, 0.8], [C.juliocesar, 1, 1.3]];
  TM.forEach(([m, side, d], i) => { const u = clamp((k - d * 6) / 34), x = 540 + side * (520 - 330 * BZ.out(u)) + side * i * 30, y = 1500 + 420 * BZ.out(u), sc = 0.55 + 0.45 * BZ.out(u), ph = (2 * Math.PI * (k + i * 2)) / 10;
    s += who("front", { ...runFront(ph), armL: [120, 20], armR: [120, 20], handL: "open", handR: "open", face: { eyes: "happy", mouth: "grin", brow: 1 } }, m, x, y, sc); });
  s += who("back", { bob: 4 * Math.sin(k * 0.5), armL: [140, 15], armR: [140, 15], handL: "fist", handR: "fist", headRot: 0 }, C.adriano, 540, 2500, 1.35);
  return c.open + s + c.close + confetti(k, 40, 0.9) + SHADE(800, 0.7);
}
// 4 · "este título é do meu pai": close, olhos fechados, apontando para o céu
function shot4(l, t) {
  const c = camBlock(l, 38, [{ s0: 1.0, s1: 1.04 }, { s0: 1.18, s1: 1.23, x0: -20, x1: -40, y0: 120, y1: 110 }], 540, 1300), raise = BZ.out(clamp(l / 12));
  const pose = { bob: 2 * Math.sin((2 * Math.PI * t) / 2.6), armL: [10, 8], armR: [40 + 128 * raise, 10 * (1 - raise)], handL: "relax", handR: raise > 0.6 ? "point" : "open", headRot: -10 * raise,
    face: { eyes: "closed", mouth: "press", brow: -0.4, tears: 0.9 } };
  return c.open + stadium(l, { ...NIGHT, y0: 260, h: 1100, jump: 0.3 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.35"/>` + who("front", pose, C.adriano, 560, 2380, 1.6) + c.close + SHADE(900, 0.8);
}
// 5 · nove dias depois: vestiário vazio de outro clube, camisa listrada azul e preta pendurada, um celular vibrando no banco
function locker(l, buzz) {
  let s = `<rect width="1080" height="1920" fill="#14171d"/><rect y="0" width="1080" height="1250" fill="#1c2028"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${-20 + i * 190}" y="300" width="176" height="860" rx="6" fill="#262b35" stroke="#0e1014" stroke-width="6"/><rect x="${130 + i * 190}" y="700" width="10" height="60" rx="4" fill="#5b626e"/>`;
  s += `<rect x="0" y="1250" width="1080" height="670" fill="#2a2522"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M0,${1250 + i * 90} L1080,${1250 + i * 90}" stroke="#1d1916" stroke-width="3"/>`).join("");
  // camisa listrada pendurada no armário do meio
  const sx = 540, sy = 430; let st = "";
  for (let i = 0; i < 7; i++) st += `<rect x="${sx - 175 + i * 50}" y="${sy}" width="25" height="520" fill="#0d0d10"/>`;
  s += `<clipPath id="shirt"><path d="M${sx - 120},${sy} L${sx - 230},${sy + 90} L${sx - 180},${sy + 190} L${sx - 140},${sy + 160} L${sx - 140},${sy + 500} L${sx + 140},${sy + 500} L${sx + 140},${sy + 160} L${sx + 180},${sy + 190} L${sx + 230},${sy + 90} L${sx + 120},${sy} Q${sx},${sy + 60} ${sx - 120},${sy} Z"/></clipPath>`;
  s += `<g clip-path="url(#shirt)"><rect x="${sx - 240}" y="${sy}" width="480" height="520" fill="#1b48b0"/>${st}</g><path d="M${sx - 60},${sy - 30} Q${sx},${sy - 90} ${sx + 60},${sy - 30}" stroke="#9aa1ab" stroke-width="8" fill="none"/>`;
  // banco e celular
  const j = buzz ? Math.sin(l * 2.6) * 4 : 0;
  s += `<rect x="60" y="1330" width="960" height="70" rx="10" fill="#6b4f36"/><rect x="100" y="1400" width="30" height="200" fill="#3b2c20"/><rect x="950" y="1400" width="30" height="200" fill="#3b2c20"/>`;
  s += `<g transform="translate(${f2(640 + j)} 1290) rotate(${f2(-8 + j * 0.6)})"><rect x="-70" y="-26" width="140" height="62" rx="12" fill="#111"/><rect x="-62" y="-20" width="124" height="50" rx="8" fill="${buzz ? "#cfe6ff" : "#1a1d22"}"/>${buzz ? `<circle cx="0" cy="5" r="12" fill="#3fbf5a"/>` : ""}</g>`;
  if (buzz) s += `<ellipse cx="640" cy="1300" rx="160" ry="60" fill="#cfe6ff" fill-opacity="0.12"/>`;
  return s;
}
function shot5(l, t) {
  const L = S[6] - S[5], buzz = l < L - 26 && (l % 30) < 20;          // vibra em rajadas e para antes do silêncio
  if (l < 40) { const c = camBlock(l, 40, [{ s0: 1.0, s1: 1.05 }], 540, 900); return c.open + locker(l, buzz) + c.close + SHADE(700, 0.5); }
  const k = l - 40, c = camBlock(k, 30, [{ s0: 2.2, s1: 2.36, x0: -180, x1: -200, y0: -560, y1: -575 }, { s0: 2.6, s1: 3.2, x0: -230, x1: -300, y0: -640, y1: -760 }], 540, 960, 6);
  return c.open + locker(l, buzz) + c.close + darken(0.55 * clamp((l - (L - 30)) / 30)) + SHADE(700, 0.4);   // a luz do vestiário cai até o silêncio
}
// 6 · revelação: ele sozinho no centro de um estádio vazio, de costas, cabeça baixa; nome nas costas
function shot6(l, t) {
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.05 }, { s0: 1.25, s1: 1.3, y0: -200, y1: -225 }, { s0: 1.32, s1: 1.48, y0: -235, y1: -320 }], 540, 1300, 8);
  let s = stadium(l, { cols: ["#2a3040", "#262c3a", "#30374a"], sky: ["#2a3346", "#4a5468"], night: false, y0: 420, h: 640, jump: 0, grass: "#3b6e3a" });
  s += `<ellipse cx="540" cy="1460" rx="420" ry="90" fill="none" stroke="#f4f4ee" stroke-opacity="0.55" stroke-width="8"/><path d="M-100,1460 L1180,1460" stroke="#f4f4ee" stroke-opacity="0.45" stroke-width="8"/>`;
  s += who("back", { bob: 3.5 * Math.sin((2 * Math.PI * t) / 1.0), armL: [6 + 3 * Math.sin((2 * Math.PI * t) / 1.0), 4], armR: [6 + 3 * Math.sin((2 * Math.PI * t) / 1.0 + 0.5), 4], handL: "relax", handR: "relax", headRot: 0, headDown: 1 }, CN.adriano, 540, 1980, 0.85);
  return c.open + s + c.close + SHADE(800, 0.7);
}
const TX = [["9 DAYS", 1], ["LIMA · 2004 ·|2–1", 3], ["93' · 2–2", 1], ["CHAMPIONS", 0], ['"THIS TITLE|BELONGS TO|MY FATHER"', 3], null, ['ADRIANO ·|"THE EMPEROR"', 1], ["WHICH CAREER|DESERVED MORE?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 173, y: 480 });
  else if (f < S[2]) body = shot1(f - S[1], t) + `<linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.3" stop-color="#000" stop-opacity="0.55"/><stop offset="0.7" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="780" width="1080" height="360" fill="url(#tb)"/>` + txt(1, f - S[1] - 4, { size: 140, style: "wipe", y: 1000 });
  else if (f < S[3]) { const l = f - S[2]; body = shot2(l, t) + txt(2, l - 2, { size: 160, style: "blur", y: 620, times: [0, NET, NET] }); }
  else if (f < S[4]) { const l = f - S[3]; body = shot3(l, t) + (l >= 56 ? txt(3, l - 56, { size: 173, style: "letters" }) : ""); }
  else if (f < S[5]) body = shot4(f - S[4], t) + BAND + txt(4, f - S[4] - 4, { size: 110, style: "blur", y: 440 });
  else if (f < S[6]) body = shot5(f - S[5], t);
  else if (f < TL.qOn) body = shot6(f - S[6], t) + BAND + txt(6, f - S[6] - 2, { size: 150, style: "letters" });
  else { const back = N - 1 - f, k = 1 + 0.06 * BZ.drift(clamp(back / (N - 1 - TL.qOn)));
    body = shot0(back, back / 24, k) + txt(7, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${shot0(0, 0) + textStatic(TX[0][0], TX[0][1], { size: 173, y: 480 })}</g>`; }
  return svgFrame(body + vig());
}
