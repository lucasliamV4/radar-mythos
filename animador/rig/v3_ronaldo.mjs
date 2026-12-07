// Football Mythos · #49 "Ronaldo no banco" — Portugal 6–1 Suíça, oitavas da Copa 2022 (Lusail, 06/12/2022)
// v1 (07/12, animador-lote3) no padrão dos critérios v2.1: luz de jogo noturno, cenário em 3 camadas, bola de gomos, legenda com limão,
// build adulto, sem bonecos de torcida (arquibancada só de pontinhos), pose viva.
// Tempos: PLAN = onde cada fala começa e termina (s). A narração gravada é encaixada nesses tempos (tools/narr_encaixe.py);
// quando a chave "ronaldo" existe em segs.json, a legenda segue a narração real.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Portugal's biggest night.", "Ronaldo watched from the bench.", "World Cup, round of 16.", "The team sheet comes out.", "His name isn't on it.",
  "In his place: a 21-year-old making his first start.", "He scores.", "Then again.", "Then a third time.", "The crowd starts calling for Ronaldo.", "He comes on.",
  "He scores too.", "Offside.", "Portugal win 6–1.", "The next game, they go out.", "Right call, or should Ronaldo have started?"];
export const PLAN = [[0.05, 1.55], [1.8, 3.75], [4.4, 6.3], [6.8, 8.3], [8.7, 10.1], [11.0, 14.4], [15.3, 16.1], [17.6, 18.5], [19.9, 21.0], [23.3, 25.4], [25.9, 26.8],
  [27.8, 28.8], [29.5, 30.3], [31.3, 32.8], [33.3, 35.0], [35.9, 38.6]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).ronaldo, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).ronaldo; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(29.5), silence: [q(SEG[11][1]) + 1, q(SEG[12][0]) - 1] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 24, N]];
export let DOODLE = 0;

const AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 };
const base = castL1Plain("p49_ronaldo");
const C = Object.fromEntries(Object.entries(base).map(([k, M]) => [k, { ...M, build: AD }]));

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 30, col = "#fff6d8", x0 = 0, w = 1080) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = x0 + ((R() * w + 30 * Math.sin(l * 0.05 + i)) % w), y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [1, 3, 2, 1, 2, 7, 1, 1, 2, 5, 2, 2, 0, 2, 4, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- cenário: Lusail à noite (3 camadas) ----------
// fundo: arquibancada de pontinhos (vermelho/verde de Portugal, branco/vermelho da Suíça) sob o anel iluminado e os refletores ·
// meio: placas de LED lisas (sem marca) e a mureta · chão: gramado com faixas em perspectiva, cal e tufos
const LCOLS = ["#d0213a", "#0b5a3c", "#f4f4f0", "#16181a", "#d0213a", "#f2c400", "#d52b1e"];
const LUS = (o = {}) => ({ cols: LCOLS, sky: ["#05070f", "#141a30"], night: true, standCol: "#0b0d14", ...o });
const ring = (y0) => `<rect y="${y0 - 70}" width="1080" height="40" fill="#1d2233"/><rect y="${y0 - 64}" width="1080" height="6" fill="#ffd98a" fill-opacity="0.55"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 96},${y0 - 70} l48,-60 l48,60" fill="none" stroke="#2a3048" stroke-width="5"/>`).join("");
function boards(y, l) { return Array.from({ length: 7 }, (_, i) => { const c = ["#0b5a3c", "#d0213a", "#1c2a4a"][(i + Math.floor(l / 30)) % 3];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, l = 0, px = 0) {
  let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("") + `<path d="M0,${y + 10} L1080,${y + 10}" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.75"/>`;
  for (let i = 0; i < 24; i++) { const R = rng(810 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s;
}
const lusail = (l, y0 = 380, h = 620, jump = 0.4, py = null, px = 0) => { const gy = py ?? y0 + h + 70; return stadium(l, LUS({ y0, h, jump })) + ring(y0) + boards(gy, l) + pitch(gy, l, px); };
// telão do estádio (placar): POR × SUI
const screen = (x, y, w, txt, l = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.42}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${w * 0.42 - 20}" fill="#101a3a"/><text x="${x + w / 2}" y="${f2(y + w * 0.29)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.2)}" text-anchor="middle" fill="#f4f4f0" opacity="${f2(0.85 + 0.15 * Math.sin(l * 0.3))}">${txt}</text>`;

// ---------- banco de reservas (3 camadas): estádio ao fundo · cobertura de acrílico e as poltronas · Ronaldo e o colega na frente ----------
function bench(l, o = {}) {
  let s = lusail(l, 260, 560, o.jump ?? 0.35, 900, 0) + SHADE(0, 0);
  s += `<path d="M-40,420 L1120,360 L1120,380 L-40,446 Z" fill="#c9d4e6" fill-opacity="0.18" stroke="#8a96aa" stroke-width="4"/>` + [60, 380, 700, 1020].map((x) => `<rect x="${x}" y="${380 - (x / 1080) * 60}" width="12" height="900" fill="#1a1f2c"/>`).join("");
  for (let i = -1; i < 5; i++) { const x = 80 + i * 290; s += `<rect x="${x}" y="1020" width="250" height="560" rx="40" fill="#22262f" stroke="#0b0d14" stroke-width="8"/><rect x="${x + 22}" y="1040" width="206" height="420" rx="30" fill="#2e333e"/><path d="M${x + 125},1050 L${x + 125},1450" stroke="#d0213a" stroke-width="10" stroke-opacity="0.8"/>`; }
  s += `<rect y="1560" width="1080" height="360" fill="#14171e"/>`;
  return s;
}
const crFace = (fc, l, o = {}) => whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, C.ronaldo, o.x ?? 540, (o.hy ?? 900) + 700 * (o.s ?? 2.3), o.s ?? 2.3, { close: true });

// ---------- planos (s) ----------
const S = { hook: 0, sheet: q(4.2), tun: q(10.9), g1: q(15.1), g2: q(17.4), g3: q(19.7), benchR: q(22.2), crowd: q(23.2), on: q(25.8), off: q(27.6), win: q(31.1), out: q(33.2), end: q(35.7) };
// 0 · gancho: close do Ronaldo no banco, sério; o estádio aceso atrás (push-in)
function shHook(l, len, s0 = 1.0, s1 = 1.07) { const c = camBlock(l, len, [{ s0, s1 }], 540, 900);
  return c.open + bench(l) + whoV("side", sitSide(470, { headRot: 4, lean: 10 }), C.por2, 70, 1900, 1.1, { mirror: true }) + crFace({ mouth: "press", brow: -0.5, look: [-3, 1] }, l) + c.close + SHADE(700, 0.55); }
// 1 · a escalação: a folha com os 11 nomes; uma marca de texto desce a lista e chega ao fim sem o nome dele; RAMOS acende
const XI = ["DIOGO COSTA", "DALOT", "PEPE", "RÚBEN DIAS", "GUERREIRO", "WILLIAM CARVALHO", "OTÁVIO", "BRUNO FERNANDES", "BERNARDO SILVA", "JOÃO FÉLIX", "GONÇALO RAMOS"];
function shSheet(l) {
  const len = S.tun - S.sheet, u = BZ.io(clamp((l - 10) / (len - 50))), ty = 140 - 120 * u, scan = clamp((l - 34) / 70), hlR = l >= q(SEG[5][0]) - S.sheet - 2;
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, x0: 10, x1: -10 }], 540, 1000);
  let s = `<rect width="1080" height="1920" fill="#0c0f18"/>` + `<g opacity="0.5">` + stadium(l, LUS({ y0: 120, h: 500, jump: 0.2 })) + `</g><rect width="1080" height="1920" fill="#0c0f18" fill-opacity="0.55"/>`;
  s += `<rect y="1500" width="1080" height="420" fill="#1a1f2c"/><rect y="1500" width="1080" height="8" fill="#2a3048"/>` + dust(l, 1500, 18);
  s += `<g transform="translate(0 ${f2(ty)}) rotate(-2 540 1100)"><rect x="160" y="560" width="760" height="1240" fill="#000" fill-opacity="0.35" transform="translate(16 20)"/><rect x="160" y="560" width="760" height="1240" fill="#e4e1d6"/><rect x="160" y="560" width="760" height="150" fill="#d0213a"/><rect x="160" y="700" width="760" height="10" fill="#0b5a3c"/>` +
    `<text x="200" y="640" font-family="Barlow Condensed" font-weight="800" font-size="62" fill="#f4f4f0">PORTUGAL · STARTING XI</text><text x="200" y="684" font-family="Barlow Condensed" font-weight="700" font-size="32" fill="#f4f4f0" fill-opacity="0.85">WORLD CUP 2022 · ROUND OF 16 · v SWITZERLAND</text>`;
  XI.forEach((n, i) => { const y = 780 + i * 88, on = i === 10 && hlR; s += `${on ? `<rect x="190" y="${y - 52}" width="700" height="72" fill="#b8f135"/>` : ""}<text x="220" y="${y}" font-family="Barlow Condensed" font-weight="700" font-size="54" fill="${on ? "#0b0d14" : "#1b1d22"}">${i + 1}.  ${n}</text><path d="M200,${y + 22} L880,${y + 22}" stroke="#1b1d22" stroke-opacity="0.15" stroke-width="2"/>`; });
  const sy = 780 + scan * 11 * 88 - 40; s += scan > 0 && scan < 1 ? `<rect x="190" y="${f2(sy - 20)}" width="700" height="12" fill="#b8f135" fill-opacity="0.8"/>` : "";
  s += `<rect x="190" y="${780 + 11 * 88 - 40}" width="700" height="72" fill="none" stroke="#d0213a" stroke-width="5" stroke-dasharray="16 12" opacity="${f2(clamp((l - 104) / 8))}"/></g>`;
  return c.open + s + c.close; }
// 2 · o túnel: Gonçalo Ramos, 21, de frente, respira fundo; a luz do campo atrás dele (câmera recua)
function shTun(l) { const len = S.g1 - S.tun, c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1000);
  let s = `<rect width="1080" height="1920" fill="#0c0f18"/><radialGradient id="tunL" cx="0.5" cy="0.45" r="0.35"><stop offset="0" stop-color="#fff2c8" stop-opacity="0.85"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>`;
  s += `<path d="M380,700 L700,700 L700,1100 L380,1100 Z" fill="#2a6a2e"/><path d="M380,700 L700,700 L700,850 L380,850 Z" fill="#141a30"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${390 + (i * 37) % 300}" cy="${720 + Math.floor(i / 8) * 30}" r="5" fill="${LCOLS[i % 7]}"/>`).join("") + `<rect width="1080" height="1920" fill="url(#tunL)"/>`;
  for (const d of [-1, 1]) s += `<path d="M${540 + d * 160},700 L${540 + d * 700},0 L${540 + d * 700},1920 L${540 + d * 160},1100 Z" fill="#20242e"/>`;
  s += `<path d="M380,700 L-160,0 L1240,0 L700,700 Z" fill="#171a22"/><path d="M380,1100 L-160,1920 L1240,1920 L700,1100 Z" fill="#14161c"/>`;
  for (let i = 0; i < 7; i++) { const t = ((i / 7 + l * 0.012) % 1), k = t * t, y = 700 - 700 * k, w = 320 + 1400 * k; s += `<rect x="${f2(540 - w * 0.3)}" y="${f2(y)}" width="${f2(w * 0.6)}" height="${f2(6 + 26 * k)}" fill="#fff2c8" fill-opacity="${f2(0.3 + 0.5 * k)}"/>`; }
  s += [[-1, 0.0], [1, 0.4]].map(([d, o]) => `<path d="M${540 + d * 280},${f2(960)} L${540 + d * 640},1260 L${540 + d * 640},1340 L${540 + d * 280},1010 Z" fill="#d0213a" fill-opacity="${f2(0.5 + o * 0.2)}"/>`).join("");
  const br = 1 + 0.03 * Math.sin((2 * Math.PI * l) / 40);
  s += `<g transform="translate(540 1920) scale(1 ${f2(br)}) translate(-540 -1920)">` + whoV("front", { armL: [10, 8], armR: [10, 8], headRot: l > 40 ? -3 : 2, face: { mouth: l % 40 < 20 ? "o" : "press", brow: 0.5, look: [0, l > 40 ? -4 : 2] } }, C.ramos, 540, 2700, 2.0, { close: true }) + `</g>`;
  return c.open + s + dust(l, 1920, 22) + c.close + SHADE(700, 0.5); }
// 3 · os três gols de Ramos (17', 51', 67'): chute de canhota no 1º pau · de dentro da pequena área · cavadinha sobre o goleiro
function goal(l, len, v, o = {}) {
  const gx = 600, gy = 1660, r = 34, PS = 0.62, kS = o.kS ?? (v === 1 ? 16 : 14), kN = o.kN ?? (v === 2 ? 30 : 24), M = o.M ?? C.ramos;
  const c = camBlock(l, len, [{ s0: v === 1 ? 1.06 : 1.0, s1: v === 1 ? 1.12 : 1.06, x0: 20, x1: -20 }], 560, 1300);
  const sx = (v === 1 ? 300 : 150) + Math.min(l, kS) * (v === 1 ? 5 : 10), shot = l >= kS, t = clamp((l - kS) / (kN - kS));
  const T = [[660, gy - 560], [780, gy - r - 6], [800, gy - 520], [740, gy - 260]][v], arc = [120, 20, 520, 80][v];
  const bx0 = sx + 62, by0 = gy - r, net = l >= kN, kb = l - kN;
  const bx = shot ? bx0 + (T[0] - bx0) * t : bx0, by = shot ? by0 + (T[1] - by0) * t - arc * Math.sin(t * Math.PI) : by0;
  let s = lusail(l, 260, 520, net ? 1.2 : 0.4, 880, -l * 2);
  const bul = (i) => (net ? 16 * Math.exp(-kb / 12) * Math.sin(i * 0.7 + kb * 0.5) : 0);
  s += `<g transform="translate(${gx} ${gy})"><path d="M0,-660 L360,-600 L420,0 L0,0 Z" fill="#f4f4f0" fill-opacity="0.06"/>` +
    Array.from({ length: 14 }, (_, i) => `<path d="M${f2(i * 28)},${f2(-660 + i * 4.3)} L${f2(i * 30 + bul(i))},0" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    Array.from({ length: 12 }, (_, i) => `<path d="M0,${-610 + i * 52} L${f2(360 + i * 5 + bul(i))},${f2(-560 + i * 47)}" stroke="#f4f4f0" stroke-width="1.6" stroke-opacity="0.5"/>`).join("") +
    `<path d="M0,-660 L360,-600 L420,0" fill="none" stroke="#d9d9d4" stroke-width="8"/><rect x="-10" y="-670" width="20" height="670" fill="#f4f4f0"/></g>`;
  // goleiro: espera, depois mergulha (ou sai do gol na cavadinha) — sempre atrasado
  const kx = v === 2 ? 700 - 90 * BZ.out(clamp(l / kS)) : 720, dv = BZ.out(clamp((l - kS - 3) / 7));
  const kp = shot && l > kS + 3 ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 60 * dv], lean: (v === 2 ? 10 : -40) * dv, upN: -150 * dv, foreN: -10, upF: -140 * dv, foreF: -10 }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 20], lean: 10, upN: -40, foreN: -40, upF: -40, foreF: -40 });
  s += who("side", kp, C.sommer, kx, gy - (v === 2 ? 0 : 20 * dv), PS, { mirror: true });
  if (v !== 1) s += who("side", runPose((2 * Math.PI * l) / 11 + 1, X0, { lean: 12 }), C.sui1, sx - 200, gy - 20, PS * 0.95);
  s += who("side", shot ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: v === 2 ? -14 : -8, footN: [X0 + 150, v === 2 ? 1400 : 1450], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -40, foreF: -30 }) : runPose((2 * Math.PI * l) / 10, X0, { lean: 14 }), M, sx, gy, PS);
  if (net) { const d = BZ.io(clamp(kb / 12)); s += bola(T[0] + 12 * Math.exp(-kb / 8), T[1] + (gy - r - T[1]) * d, r, { ground: gy, ang: kb * 8 }); }
  else s += bola(bx, by, r, { ground: gy, sq: l === kS ? 0.84 : 1, ang: l * 14, trail: shot ? [24, (T[1] - by0) / (kN - kS) * 0.5] : null });
  if (net && !o.noParty) s += confetti(kb, ["#d0213a", "#0b5a3c", "#f4f4f0"], 40, 60, 1);
  return c.open + s + c.close + flashRect(net && kb < 10 ? 0.3 * (kb < 3 ? kb / 3 : 1 - (kb - 3) / 7) : 0) + SHADE(800, 0.5) + (v === 2 && net ? bigWord("HAT-TRICK", kb, "#b8f135") : "");
}
// 4 · corte para o banco: Ronaldo aplaude sem vontade
function shBenchR(l, len) { const c = camBlock(l, len, [{ s0: 1.1, s1: 1.14 }], 540, 900), cl = Math.abs(Math.sin(l * 0.5)) * 14;
  return c.open + bench(l, { jump: 1.0 }) + whoV("front", { armL: [6, -100], armR: [6, -100], headRot: 3 + 3 * Math.sin(l * 0.3), face: { mouth: "press", brow: -0.6, look: [-4, 2] } }, C.ronaldo, 540, 900 + 700 * 2.3, 2.3, { close: true }) + c.close + SHADE(700, 0.5); }
// 5 · a arquibancada chama o nome dele: o anel inteiro pulando (só pontinhos), bandeiras ao vento
function shCrowd(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, y0: 0, y1: 30 }], 540, 900);
  let s = stadium(l, LUS({ y0: 240, h: 1500, jump: 1.3, dot: 11, gap: 26 })) + ring(240);
  for (let i = 0; i < 5; i++) { const x = 120 + i * 210, y = 700 + (i % 2) * 380, w = Math.sin(l * 0.3 + i) * 30; s += `<path d="M${x},${y} L${x},${y - 230}" stroke="#14171e" stroke-width="7"/><path d="M${x},${y - 230} q60,${f2(-20 + w)} 130,0 l0,90 q-70,${f2(20 - w)} -130,0 Z" fill="${i % 2 ? "#0b5a3c" : "#d0213a"}"/><path d="M${x + 52},${y - 230} q10,${f2(w * 0.2)} 20,0 l0,90 q-10,${f2(-w * 0.2)} -20,0 Z" fill="#f2c400"/>`; }
  return c.open + s + c.close + SHADE(700, 0.55); }
// 6 · ele entra: de costas na linha lateral, a placa de substituição com o 7 em verde
function shOn(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1300), step = BZ.io(clamp((l - 12) / 26));
  let s = lusail(l, 320, 600, 1.1, 1060, 0);
  s += `<g transform="translate(860 ${f2(1050 - 6 * Math.sin(l * 0.2))})"><rect x="-110" y="-120" width="220" height="150" rx="10" fill="#14171e" stroke="#2a3048" stroke-width="6"/><text x="0" y="0" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#2fd16a">7</text><rect x="-14" y="30" width="28" height="180" fill="#14171e"/></g>`;
  s += whoV("back", { bob: 4 * Math.abs(Math.sin(l * 0.25)) * step, armL: [10, 8], armR: [10, 8], headRot: 0 }, C.ronaldo, 440, 2260 - 220 * step, 1.45 - 0.25 * step);
  return c.open + s + c.close + SHADE(800, 0.55); }
// 7 · ele marca também… impedimento: gol, bandeira levantada, rosto congelado em cinza
function shOff(l, len) {
  const k1 = q(SEG[11][1]) + 2 - S.off;           // fim de "He scores too" (a bola entra)
  if (l < k1 + 6) return goal(l, k1 + 6, 3, { M: C.ronaldo, kS: Math.max(6, k1 - 12), kN: k1 - 2, noParty: true });
  const k = l - (k1 + 6), kF = q(SEG[12][1]) - S.off - (k1 + 6);
  if (k < kF) { const c = camBlock(k, kF, [{ s0: 1.0, s1: 1.08 }], 540, 1100), up = BZ.out(clamp((k - 2) / 6));
    let s = lusail(l, 300, 560, 0.1, 1060, 0) + whoV("side", PZ({ ...REST, upN: -170 * up, foreN: -10 * up, headRot: -4, face: { mouth: "press", brow: 0.3 } }), C.bandeira, 470, 1800, 1.25);
    const ax = 470 + 12 * up, ay = 1250 - 750 * up; s += `<g transform="translate(${f2(ax)} ${f2(ay)}) rotate(${f2(8 * Math.sin(l * 0.5))})"><rect x="-6" y="-200" width="12" height="210" fill="#14171e"/><path d="M6,-200 l130,${f2(10 + 8 * Math.sin(l * 0.6))} l0,90 l-130,-10 Z" fill="#f2c400"/><path d="M6,-200 l65,5 l0,45 l-65,-5 Z M71,-155 l65,5 l0,45 l-65,-5 Z" fill="#d52b1e"/></g>`;
    return c.open + s + c.close + SHADE(800, 0.5); }
  const kk = k - kF, c = camBlock(kk, len - (k1 + 6) - kF, [{ s0: 1.0, s1: 1.04 }], 540, 900);
  return c.open + sat(0.25, bench(l, { jump: 0.1 })) + crFace({ mouth: "o", brow: -0.8, look: [2, -2] }, l, { hy: 880 }) + c.close + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.25"/>` + bigWord("NO GOAL", kk, "#f4f4f0", 1260);
}
// 8 · Portugal 6–1: comemoração no gramado, o telão com o placar
function shWin(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1250), ph = (2 * Math.PI * l) / 18, up = BZ.out(clamp(l / 8));
  return c.open + lusail(l, 280, 600, 1.1, 1020, 0) + screen(320, 520, 440, "POR 6–1 SUI", l) + confetti(l + 30, ["#d0213a", "#0b5a3c", "#f2c400"], 58, 60, 1) +
    whoV("front", { bob: -8 * Math.abs(Math.sin(ph)) * up, armL: [12 + 150 * up, 14], armR: [12 + 150 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.por2, 220, 1990, 0.95) +
    whoV("front", { bob: -8 * Math.abs(Math.sin(ph + 1)) * up, armL: [12 + 140 * up, 14], armR: [12 + 140 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.por3, 860, 2000, 0.95) +
    whoV("front", { bob: -10 * Math.abs(Math.sin(ph + 2)) * up, armL: [12 + 160 * up, 8], armR: [12 + 160 * up, 8], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.ramos, 540, 2120, 1.15) + c.close + SHADE(800, 0.55); }
// 9 · o jogo seguinte (quartas, Marrocos 1–0): o túnel escuro, ele sai chorando
function shOut(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1000), wl = BZ.io(clamp(l / len));
  let s = `<rect width="1080" height="1920" fill="#07080c"/>` + screen(330, 640, 420, "MAR 1–0 POR", l) + `<rect x="330" y="640" width="420" height="176" fill="#07080c" fill-opacity="0.35"/>`;
  for (const d of [-1, 1]) s += `<path d="M${540 + d * 260},560 L${540 + d * 700},0 L${540 + d * 700},1920 L${540 + d * 260},1200 Z" fill="#12141a"/>`;
  s += `<path d="M280,1200 L-160,1920 L1240,1920 L800,1200 Z" fill="#0d0f14"/>`;
  for (let i = 0; i < 5; i++) { const t = ((i / 5 + l * 0.008) % 1), k = t * t, y = 560 - 560 * k, w = 520 + 1300 * k; s += `<rect x="${f2(540 - w * 0.3)}" y="${f2(y)}" width="${f2(w * 0.6)}" height="${f2(5 + 20 * k)}" fill="#cfd8ff" fill-opacity="${f2(0.12 + 0.25 * k)}"/>`; }
  s += whoV("front", { bob: 6 * Math.abs(Math.sin(l * 0.22)), armL: [10, 8], armR: [10, 8], headRot: -8, face: { mouth: "sad", brow: -0.9, tears: 0.8, look: [0, 8] } }, C.ronaldo, 540, 2150 + 120 * wl, 1.35 + 0.25 * wl);
  return c.open + s + dust(l, 1920, 18, "#cfd8ff") + c.close + SHADE(700, 0.55); }
const HOOK = ["RONALDO|ON THE BENCH?", 1];
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.sheet) { sc = shHook(f, S.sheet); tx = textStatic(HOOK[0], HOOK[1], { size: 130, y: 430 }); }
  else if (f < S.tun) sc = shSheet(f - S.sheet);
  else if (f < S.g1) sc = shTun(f - S.tun);
  else if (f < S.g2) sc = goal(f - S.g1, S.g2 - S.g1, 0);
  else if (f < S.g3) sc = goal(f - S.g2, S.g3 - S.g2, 1);
  else if (f < S.benchR) sc = goal(f - S.g3, S.benchR - S.g3, 2);
  else if (f < S.crowd) sc = shBenchR(f - S.benchR, S.crowd - S.benchR);
  else if (f < S.on) sc = shCrowd(f - S.crowd, S.on - S.crowd);
  else if (f < S.off) sc = shOn(f - S.on, S.off - S.on);
  else if (f < S.win) sc = shOff(f - S.off, S.win - S.off);
  else if (f < S.out) sc = shWin(f - S.win, S.out - S.win);
  else if (f < S.end) sc = shOut(f - S.out, S.end - S.out);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.07, 1.0); }   // volta ao enquadramento do quadro 0 (loop)
  if (f < S.end && f >= S.sheet) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("RIGHT CALL…|OR SHOULD RONALDO|HAVE STARTED?", 2, l, { size: 104, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
