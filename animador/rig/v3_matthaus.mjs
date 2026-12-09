// Football Mythos · #24 PART 2 do vídeo de 1999 (youtube.com/shorts/FSb0-jIHOuU): Matthäus pediu para sair aos 80' (LEVE, ~20 s)
// Camp Nou, 26/05/1999: Bayern 1–0; Matthäus, 38, campeão do mundo em 1990, sinaliza várias vezes que quer sair (Tagesspiegel); Fink entra aos 80'.
// Bayern acerta a trave (Scholl) e o travessão (Jancker) — a narração não afirma a ordem em relação à saída. United vira nos acréscimos (91' e 93').
// v1 (09/12, animador-lote3) nos critérios v2.1. A placa de substituição mostra só as setas (o número dele na final não foi confirmado).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["He asked to come off. Bayern were winning.", "He's 38, a world champion, the leader of this team.", "Bayern lead 1–0 and keep hitting the woodwork.",
  "Minute 80. He signals to the bench. He's done.", "From the bench, he watches two goals in stoppage time.", "Worst substitution ever, or just bad luck?"];
export const PLAN = [[0.08, 2.52], [3.52, 6.86], [7.16, 9.96], [10.26, 12.82], [13.12, 16.18], [16.48, 19.54]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).matthaus, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).matthaus; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + 7;
export let TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), loopAt: N };
export const FREEZE = [];
export const HOLDS = [];
export let DOODLE = 0;
const C = castL1Plain("p24_matthaus");

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7300 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 7, 7, 7, 5, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- cenário: Camp Nou à noite (3 camadas): anel de pontinhos vermelho/branco (United) e cinza/vinho (Bayern) · placas de LED lisas · gramado ----------
const NCOLS = ["#d6121f", "#f6f6f3", "#b9bcc2", "#6e1527", "#1a1a1a", "#f2c400", "#1d3f94"];
const NOU = (o = {}) => ({ cols: NCOLS, sky: ["#04060d", "#12182b"], night: true, standCol: "#0b0d14", ...o });
function boards(y, l) { return Array.from({ length: 7 }, (_, i) => { const c = ["#1d3f94", "#6e1527", "#1c2a4a"][(i + Math.floor(l / 30)) % 3];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 200 - 300},${y} L${i * 200 - 200},${y} L${i * 200 - 80},1920 L${i * 200 - 260},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(910 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = R() * 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const camp = (l, y0 = 300, h = 600, jump = 0.4, gy = null) => { const g = gy ?? y0 + h + 70; return stadium(l, NOU({ y0, h, jump })) + boards(g, l) + pitch(g); };
// placar eletrônico
const score = (x, y, w, a, b, l = 0, clock = "") => `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.46}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${w * 0.46 - 20}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.24)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.17)}" text-anchor="middle" fill="#f4f4f0">MUN ${a}–${b} BAY</text>` +
  (clock ? `<text x="${x + w / 2}" y="${f2(y + w * 0.4)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.12)}" text-anchor="middle" fill="#f2c400" opacity="${f2(0.85 + 0.15 * Math.sin(l * 0.3))}">${clock}</text>` : "");

// ---------- 0 · gancho: a placa de substituição (só setas) ocupando a tela, seta vermelha saindo, verde entrando ----------
function subBoard(l, s = 1, y = 1120, x = 540) { const blink = 0.85 + 0.15 * Math.sin(l * 0.4), bob = 6 * Math.sin(l * 0.12);
  let o = `<g transform="translate(${x} ${f2(y + bob)}) scale(${f2(s)}) rotate(${f2(-3 + 1.5 * Math.sin(l * 0.08))})">`;
  o += `<rect x="-40" y="220" width="80" height="520" fill="#1a1d24"/><rect x="-370" y="-280" width="740" height="520" rx="26" fill="#14171e" stroke="#2a3048" stroke-width="14"/><rect x="-340" y="-250" width="680" height="460" rx="14" fill="#07080c"/>`;
  for (let i = 0; i < 18; i++) for (let j = 0; j < 12; j++) o += `<circle cx="${-320 + i * 38}" cy="${-230 + j * 38}" r="5" fill="#1a1d24"/>`;   // matriz de LED apagada
  o += `<g opacity="${f2(blink)}"><path d="M-260,-150 L40,-150 L40,-210 L200,-80 L40,50 L40,-10 L-260,-10 Z" fill="#e0261c" transform="translate(30 -10) scale(0.82)"/>` +
    `<path d="M260,50 L-40,50 L-40,-10 L-200,120 L-40,250 L-40,190 L260,190 Z" fill="#2fd16a" transform="translate(-30 -10) scale(0.82)"/></g>`;
  return o + `</g>`; }
function hookBg(l) { return `<g opacity="0.55">` + camp(l, 200, 760, 0.3, 1080) + `</g><rect width="1080" height="1920" fill="#06080f" fill-opacity="0.45"/>` + dust(l, 1920, 20); }
function shHook(l, len, s0, s1) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1120); return hookBg(l) + c.open + subBoard(l, 1.0) + c.close + SHADE(760, 0.6); }
const badge = () => process.env.FM_NOTEXT ? "" : `<rect x="128" y="250" width="190" height="64" rx="10" fill="#b8f135"/><text x="223" y="298" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="50" text-anchor="middle" fill="#0b0d14">PART 2</text>`;

// ---------- 1 · Camp Nou 1999: ele de costas na entrada da área, depois de frente (38 anos, o líder) ----------
function shLeader(l, len, kFront) {
  if (l < kFront) { const c = camBlock(l, kFront, [{ s0: 1.0, s1: 1.08 }], 540, 1200);
    return c.open + camp(l, 300, 620, 0.5) + whoV("back", { bob: 2 * Math.sin(l * 0.2), armL: [12, 8], armR: [12, 8], headRot: 3 * Math.sin(l * 0.05) }, C.lothar, 540, 2350, 1.55) + c.close + SHADE(800, 0.55); }
  const k = l - kFront, c = camBlock(k, len - kFront, [{ s0: 1.04, s1: 1.1 }], 540, 1000);
  return c.open + camp(l, 280, 600, 0.4) + whoV("front", { armL: [12, 8], armR: [12, 8], headRot: 2 * Math.sin(k * 0.05), face: { mouth: "press", brow: 0.4, look: [2, 0] } }, C.lothar, 540, 2600, 2.0, { close: true }) + c.close + SHADE(800, 0.55); }

// ---------- 2 · a trave e o travessão (o gol visto de frente, Schmeichel mergulhando) ----------
function frontGoal(l, len, hitBar) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1150), gx0 = 170, gx1 = 910, gTop = 820, gBot = 1300;
  let s = camp(l, 240, 520, 0.6, 830);
  s += `<rect x="${gx0}" y="${gTop}" width="${gx1 - gx0}" height="${gBot - gTop}" fill="#f4f4f0" fill-opacity="0.05"/>` + Array.from({ length: 16 }, (_, i) => `<path d="M${gx0 + i * 46},${gTop} L${gx0 + i * 46},${gBot}" stroke="#f4f4f0" stroke-opacity="0.35" stroke-width="2"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M${gx0},${gTop + i * 48} L${gx1},${gTop + i * 48}" stroke="#f4f4f0" stroke-opacity="0.35" stroke-width="2"/>`).join("");
  const kS = 6, kH = 16, t = clamp((l - kS) / (kH - kS)), hit = l >= kH, kb = l - kH;
  const T = hitBar ? [760, gTop] : [gx1, 1010], B0 = [470, 1850];
  const shake = hit ? 10 * Math.exp(-kb / 5) * Math.sin(kb * 2.4) : 0;
  s += `<g transform="translate(${hitBar ? 0 : f2(shake)} ${hitBar ? f2(shake) : 0})"><path d="M${gx0},${gBot} L${gx0},${gTop} L${gx1},${gTop} L${gx1},${gBot}" fill="none" stroke="#f4f4f0" stroke-width="22"/></g>`;
  const dv = BZ.out(clamp((l - kS) / 10));
  s += whoV("front", { bob: 0, armL: [100 + 60 * dv, 10], armR: [100 + 60 * dv, 10], face: { mouth: "o", brow: 0.6 } }, C.schmeichel, 540 + (hitBar ? -150 : -120) * dv, 1320 - 40 * dv, 0.62);
  let bx, by, r;
  if (!hit) { bx = B0[0] + (T[0] - B0[0]) * t; by = B0[1] + (T[1] - B0[1]) * t - 120 * Math.sin(Math.PI * t); r = 60 - 34 * t; }
  else { const u = clamp(kb / 14); bx = T[0] + (hitBar ? 60 : 140) * u; by = T[1] + (hitBar ? -220 * u + 300 * u * u : 180 * u); r = 26 + 10 * u; }
  s += bola(bx, by, r, { ground: 1400, ang: l * 16 });
  const fx = hit && kb < 8 ? `<circle cx="${T[0]}" cy="${T[1]}" r="${f2(30 + kb * 16)}" fill="none" stroke="#fff6d8" stroke-width="${f2(10 - kb)}" stroke-opacity="${f2(1 - kb / 8)}"/>` : "";
  return c.open + s + fx + c.close + flashRect(hit && kb < 6 ? 0.18 * (1 - kb / 6) : 0) + SHADE(800, 0.5) + (hit ? bigWord(hitBar ? "THE BAR" : "THE POST", kb, "#f4f4f0", 1560, 140) : "");
}

// ---------- 3 · minuto 80: ele aponta o banco; a placa sobe ----------
function shSignal(l, len) {
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1200), up = BZ.out(clamp((l - 6) / 8));
  let s = camp(l, 300, 600, 0.3) + score(620, 640, 380, 0, 1, l, "80'");
  s += whoV("front", { armL: [12, 8], armR: [40 + 110 * up, 20], handR: "point", headRot: -6, face: { mouth: "press", brow: -0.4, look: [5, -1] } }, C.lothar, 400, 2160, 1.35);
  const bu = BZ.out(clamp((l - 34) / 12)); if (bu > 0) s += `<g opacity="${f2(bu)}">` + subBoard(l, 0.42, 1560 - 60 * bu, 830) + `</g>`;
  return c.open + s + c.close + SHADE(800, 0.5);
}

// ---------- 4 · do banco: o placar vira (91' e 93'); o rosto dele a cada gol; o vermelho comemorando ----------
function benchBg(l) { let s = camp(l, 240, 560, 0.5, 880);
  s += `<path d="M-40,520 L1120,470 L1120,490 L-40,546 Z" fill="#c9d4e6" fill-opacity="0.18" stroke="#8a96aa" stroke-width="4"/>` + [60, 380, 700, 1020].map((x) => `<rect x="${x}" y="${490 - (x / 1080) * 50}" width="12" height="900" fill="#1a1f2c"/>`).join("");
  for (let i = -1; i < 5; i++) { const x = 80 + i * 290; s += `<rect x="${x}" y="1040" width="250" height="560" rx="40" fill="#22262f" stroke="#0b0d14" stroke-width="8"/><rect x="${x + 22}" y="1060" width="206" height="420" rx="30" fill="#2e333e"/>`; }
  return s + `<rect y="1560" width="1080" height="360" fill="#14171e"/>`; }
function shBench(l, len) {
  const g1 = Math.round(len * 0.3), g2 = Math.round(len * 0.62), c = camBlock(l, len, [{ s0: 1.02, s1: 1.12 }], 540, 1000);
  const a = l >= g2 ? 2 : l >= g1 ? 1 : 0, clock = l >= g2 ? "90+3'" : l >= g1 ? "90+1'" : "90'", lastG = l >= g2 ? l - g2 : l >= g1 ? l - g1 : 99;
  // insertos curtos do vermelho comemorando logo depois de cada gol
  if (lastG < 12) { const ph = (2 * Math.PI * lastG) / 14, up = BZ.out(clamp(lastG / 6));
    const cel = (k, x, y, sc, M) => whoV("front", { bob: -12 * Math.abs(Math.sin(ph + k)) * up, armL: [12 + 160 * up, 10], armR: [12 + 160 * up, 10], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.9 } }, M, x, y, sc);
    return camp(l, 260, 640, 1.3) + confetti(lastG + 20 * a, ["#d6121f", "#f6f6f3", "#1a1a1a"], 30 + a, 60, 1) + cel(0, 230, 1990, 0.95, C.mu1) + cel(1.4, 850, 2000, 0.95, C.mu2) + cel(0.7, 540, 2110, 1.15, C.mu3) +
      flashRect(lastG < 5 ? 0.25 * (1 - lastG / 5) : 0) + SHADE(800, 0.5) + bigWord(clock, lastG, "#b8f135", 1560, 150); }
  const face = a === 0 ? { mouth: "smile", brow: 0.3, look: [-3, -2] } : a === 1 ? { mouth: "o", brow: 0.9, look: [-3, -3] } : { mouth: "sad", brow: -0.9, look: [0, 6] };
  return c.open + benchBg(l) + score(36, 560, 290, a, 1, l, clock) + whoV("front", { armL: [6, -100], armR: [6, -100], headRot: 2 * Math.sin(l * 0.06), face }, C.lothar, 540, 880 + 700 * 2.3, 2.3, { close: true }) + c.close + SHADE(700, 0.55);
}

const HOOK = ["HE THOUGHT IT WAS|OVER", 4];
const S = {};
S.lead = q(SEG[1][0]) - 26; S.post = q(SEG[2][0]) - 3; S.bar = Math.round((q(SEG[2][0]) + q(SEG[2][1])) / 2); S.sig = q(SEG[3][0]) - 3; S.bench = q(SEG[4][0]) - 3; S.end = q(SEG[5][0]) - 4;
TL = { ...TL, qOn: q(QA) - 6, virada: S.sig, silence: [S.bench + 20, S.bench + 21] };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.lead) { sc = shHook(f, S.lead, 1.0, 1.06); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }) + badge(); }
  else if (f < S.post) { const l = f - S.lead; sc = shLeader(l, S.post - S.lead, q(SEG[1][0]) + 14 - S.lead); if (l < 24 && !process.env.FM_NOTEXT) tx += `<g opacity="${f2(clamp((24 - l) / 5))}">` + text("CAMP NOU · 1999", 99, l, { size: 92, y: 360, style: "wipe" }) + `</g>`; }
  else if (f < S.bar) sc = frontGoal(f - S.post, S.bar - S.post, false);
  else if (f < S.sig) sc = frontGoal(f - S.bar, S.sig - S.bar, true);
  else if (f < S.bench) sc = shSignal(f - S.sig, S.bench - S.sig);
  else if (f < S.end) sc = shBench(f - S.bench, S.end - S.bench);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta à placa do quadro 0 (loop)
  if (f < S.end && f >= S.lead) { sc += darken(0.03); if (!process.env.FM_NOTEXT) sc += TOPB; if (f >= q(SEG[1][0]) - 2) tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("WORST SUB EVER?|OR JUST BAD LUCK?", 2, l, { size: 110, y: 430, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
