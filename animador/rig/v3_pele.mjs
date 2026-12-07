// Football Mythos · formato "história afetiva" — Pelé e a promessa ao pai (1950 → 1958)
// v5 (07/12, animador-lote3): 40–45 s (critério 8) com a narração do v4 cortada (falas e pausas, tools/narr_corte.py → chave "pele5");
// luz sem papel nem sépia (critério 2), cenário em 3 camadas (20), bola de gomos (19), legenda com limão (12), build adulto (6),
// sem bonecos de torcida (4) e pose viva (respiração + piscada + poeira de luz) para não ter quadro morto.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).pele5, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).pele5;
export const D0 = 2;                                   // a narração entra no quadro 2
const q = (sec) => Math.round(sec * 24) + D0;          // segundo da narração → quadro
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.47 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(23.7), silence: [q(SEG[SEG.length - 2][1]) + 1, q(QA) - 1] };
export const FREEZE = [];
// holds de propósito: a cartela 1950 → 1958 (critério 18: 1,0–1,5 s parada) e a pergunta final pousada (critério 13: ≥ 58 quadros)
export const HOLDS = [[q(23.7) + 12, q(24.95)], [q(37.9) + 16, N]];
export let DOODLE = 0;                                 // traço "memória" aposentado (critérios 1 e 2)

const base = castL1Plain("p6_pele");
const AD = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 };            // build adulto padrão (critério 6)
const bare = (M) => ({ ...M, boot: { base: M.skin.base, line: M.skin.line, rim: M.skin.rim, rimo: 0.3, shc: M.skin.shc, sho: 0.3, sole: M.skin.sh }, sock: { base: M.skin.base, sh: M.skin.sh, line: M.skin.line, band: M.skin.base } });
const adult = (M, beard) => ({ ...M, build: AD, ...(beard ? { beard } : {}) });
const C = { ...base, dico: { ...bare(base.dico), barefoot: true, build: { head: 1.0 } }, dad: adult(base.dad, "barba"), viz1: adult(base.viz1), viz2: adult(base.viz2), p17: adult(base.p17), gk58: adult(base.gk58), bra2: adult(base.bra2), swe: adult(base.swe) };

// ---------- pose viva: respiração (1,2% de altura, ciclo de 2,6 s) + piscada de 3 quadros a cada 3 s ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
// poeira de luz (no feixe da janela ou no ar da rua): o fundo nunca congela
function dust(l, yMax = 1920, n = 40, col = "#fff0c8", x0 = 0, w = 1080) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5200 + i), sp = 2 + R() * 4, x = x0 + ((R() * w + 30 * Math.sin(l * 0.05 + i)) % w), y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 6;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.1 + 0.25 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda queimada (todas as falas, branco + final em limão) ----------
const HL = [3, 2, 1, 1, 3, 12, 2, 3, 5, 0, 1, 1, 3, 2, 4, 1, 1, 0, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    const kept = i === 17, bb = kept ? S.end : b;   // "Kept." vira a cartela "ONE PROMISE. KEPT." (KEPT em limão) até a pergunta
    if (f >= a && f < bb) { const t = kept ? "One promise. Kept." : TXT[i].replace(/"/g, "“").replace(/“$/, "”");
      return text(t.toUpperCase(), kept ? 2 : HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: bb - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;

// ---------- cenário 1950: a sala da casa em Bauru (3 camadas) ----------
// fundo: a rua lá fora pela janela (céu de fim de tarde, telhados, árvore) · meio: parede com papel listrado, rodapé, prateleira ·
// chão: tábuas em perspectiva, tapete, o feixe de luz da janela com poeira.
function room(l, o = {}) {
  const gold = o.gold ?? 0, wt = gold ? "#6b4a2c" : "#4a3526", wb = gold ? "#3e2a1a" : "#2c2019";
  let s = `<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wb}"/><stop offset="0.55" stop-color="${wt}"/><stop offset="1" stop-color="${wb}"/></linearGradient><rect width="1080" height="1920" fill="url(#wall)"/>`;
  for (let i = 0; i < 18; i++) s += `<rect x="${i * 64 + 20}" y="0" width="22" height="1480" fill="#000" fill-opacity="0.09"/>`;
  // janela: lá fora, Bauru de fim de tarde
  s += `<clipPath id="win"><rect x="640" y="520" width="300" height="420"/></clipPath><g clip-path="url(#win)"><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gold ? "#f0b25e" : "#5f86b4"}"/><stop offset="1" stop-color="${gold ? "#ffd99a" : "#e7b779"}"/></linearGradient><rect x="640" y="520" width="300" height="420" fill="url(#wsky)"/>` +
    `<circle cx="${f2(700 + 8 * Math.sin(l * 0.02))}" cy="700" r="70" fill="#1f3a24"/><circle cx="760" cy="740" r="60" fill="#244529"/>` +
    [[630, 830, 140], [760, 850, 120], [870, 820, 110]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="120" fill="#8a4a32"/><path d="M${x - 10},${y} L${x + w / 2},${y - 50} L${x + w + 10},${y} Z" fill="#6b3324"/><rect x="${x + 20}" y="${y + 30}" width="26" height="30" fill="#ffcf7a" fill-opacity="0.8"/>`).join("") + `</g>`;
  s += `<rect x="640" y="520" width="300" height="420" fill="none" stroke="#24170f" stroke-width="16"/><rect x="784" y="520" width="12" height="420" fill="#24170f"/><rect x="640" y="720" width="300" height="12" fill="#24170f"/><rect x="620" y="940" width="340" height="22" fill="#24170f"/>`;
  // prateleira com a lata, a moringa e um porta-retrato
  s += `<rect x="90" y="1010" width="300" height="14" fill="#24170f"/><rect x="120" y="950" width="44" height="60" fill="#8a6a3a" stroke="#24170f" stroke-width="4"/><ellipse cx="250" cy="985" rx="34" ry="28" fill="#9a5a34" stroke="#24170f" stroke-width="4"/><rect x="232" y="944" width="36" height="20" fill="#9a5a34" stroke="#24170f" stroke-width="4"/><rect x="310" y="940" width="54" height="70" fill="#d8c8a0" stroke="#24170f" stroke-width="6"/>`;
  // chão: rodapé, tábuas em perspectiva, tapete
  s += `<rect y="1470" width="1080" height="20" fill="#1a110b"/><rect y="1490" width="1080" height="430" fill="#3a2618"/>`;
  for (let i = -6; i < 14; i++) s += `<path d="M${540 + i * 70},1490 L${540 + i * 150},1920" stroke="#24170f" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) { const y = 1490 + 430 * ((i + 1) / 7) ** 1.6; s += `<path d="M0,${f2(y)} L1080,${f2(y)}" stroke="#24170f" stroke-width="2" stroke-opacity="0.6"/>`; }
  s += `<path d="M260,1640 L820,1640 L900,1860 L180,1860 Z" fill="#6e2a22" stroke="#3e1712" stroke-width="5"/><path d="M290,1660 L790,1660 L860,1838 L220,1838 Z" fill="none" stroke="#c99a4a" stroke-width="4" stroke-opacity="0.7"/>`;
  // feixe de luz da janela + poeira dentro dele
  s += `<path d="M640,940 L520,1490 L460,1920 L1080,1920 L1080,1500 L940,940 Z" fill="#ffe2a0" fill-opacity="${f2(0.07 + 0.12 * gold)}"/>` + dust(l, 1900, 22, "#ffe8b0", 520, 520);
  if (o.photo) s += `<g transform="translate(150 560)"><rect width="230" height="290" fill="#24170f"/><rect x="14" y="14" width="202" height="262" fill="#e9dcc0"/>` + `<g transform="translate(14 14)"><clipPath id="phc"><rect width="202" height="262"/></clipPath><g clip-path="url(#phc)">` + who("front", { face: { mouth: "smile" }, armL: [8, 6], armR: [24, 30] }, C.dad, 70, 330, 0.36) + who("front", { face: { mouth: "smile" }, armL: [24, 30], armR: [8, 6] }, C.dico, 150, 330, 0.27) + `</g></g></g>`;
  return s;
}
function table(x, y, w = 360) { return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="#6b4424" stroke="#24170f" stroke-width="5"/><rect x="${x - w / 2 + 24}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/><rect x="${x + w / 2 - 42}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/>`; }
function radio(x, y, s = 1, glow = 1, l = 0) {
  const g = 0.55 + 0.15 * Math.sin(l * 0.4) * glow;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="170" ry="16" fill="#000" fill-opacity="0.3"/><circle cx="0" cy="-120" r="${f2(260 * glow)}" fill="#ffd36b" fill-opacity="${f2(0.06 * glow)}"/><path d="M-150,0 L-150,-170 Q-150,-250 0,-250 Q150,-250 150,-170 L150,0 Z" fill="#8a5630" stroke="#24170f" stroke-width="8"/>` +
    `<path d="M-115,-20 L-115,-160 Q-115,-215 0,-215 Q115,-215 115,-160 L115,-20 Z" fill="#c9a46a" stroke="#24170f" stroke-width="5"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M${-95 + i * 38},-35 L${-95 + i * 38},-170" stroke="#8a5630" stroke-width="7"/>`).join("") +
    `<rect x="-80" y="-60" width="160" height="34" rx="8" fill="#ffd36b" fill-opacity="${f2(g)}" stroke="#24170f" stroke-width="4"/><circle cx="-60" cy="22" r="18" fill="#5e3a1e"/><circle cx="60" cy="22" r="18" fill="#5e3a1e"/></g>`;
}
function chair(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="350" fill="#4a2f1c"/></g>`; }
// close do rosto (de frente): cabeça centrada em (x, hy)
const face = (M, fc, x, hy, s, o = {}) => whoV("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
// a bola de meia (trapos dentro de uma meia, amarrada): é a bola do menino — tamanho de bola (critério 19: r ≈ 57·s)
const sock = (x, y, s, rot = 0, ground = null) => (ground != null ? `<ellipse cx="${f2(x)}" cy="${f2(ground)}" rx="${f2(46 * s)}" ry="${f2(12 * s)}" fill="#000" fill-opacity="0.3"/>` : "") +
  `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><circle r="46" fill="#d8cbb0" stroke="#1b1424" stroke-width="6"/><circle cx="-12" cy="12" r="46" fill="#5e4a2a" fill-opacity="0.18"/><path d="M-40,-14 Q0,-30 40,-12 M-44,12 Q0,-4 42,16 M-20,-42 Q-6,0 -18,44" stroke="#8a7650" stroke-width="5" fill="none"/><path d="M14,-20 q8,6 0,12 M-26,22 q8,6 0,12" stroke="#b24a3a" stroke-width="5" fill="none"/><ellipse cx="-14" cy="-18" rx="12" ry="7" fill="#fff" fill-opacity="0.45"/><path d="M30,-34 q22,-16 30,-2 q-10,8 -24,10" fill="#d8cbb0" stroke="#1b1424" stroke-width="5"/></g>`;

// ---------- a rua de terra em Bauru ao entardecer (3 camadas) ----------
// fundo: céu de fim de tarde com estrelas, morro e árvores · meio: casas com janelas acesas, poste e fios · chão: terra com sulcos em perspectiva, pedras e tufos
function street(l) {
  let s = `<linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2046"/><stop offset="0.6" stop-color="#5a3a5e"/><stop offset="1" stop-color="#c46a40"/></linearGradient><rect width="1080" height="1920" fill="url(#stSky)"/>`;
  for (let i = 0; i < 24; i++) { const R = rng(400 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(150 + R() * 500)}" r="${f2(2 + R() * 2.5)}" fill="#fff" fill-opacity="${f2(0.3 + 0.5 * Math.abs(Math.sin(l * 0.08 + i)))}"/>`; }
  s += `<g transform="translate(${f2(-l * 0.15)} 0)"><path d="M-200,900 Q200,760 600,860 Q900,930 1300,800 L1300,1000 L-200,1000 Z" fill="#2a2440"/>` + [[-20, 900, 70], [260, 880, 55], [700, 890, 80], [1050, 870, 60]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a1a2c"/><circle cx="${x + r * 0.6}" cy="${y + 18}" r="${r * 0.7}" fill="#1a1a2c"/>`).join("") + `</g>`;
  const px = -l * 0.4; s += `<g transform="translate(${f2(px)} 0)">`;
  for (let i = 0; i < 6; i++) { const x = -60 + i * 230, y = 930 + (i % 2) * 40, h = 300 - (i % 2) * 40, c = ["#b88a5a", "#a8704a", "#c49a68"][i % 3];
    s += `<rect x="${x}" y="${y}" width="210" height="${h}" fill="${c}" stroke="#1b1424" stroke-width="6"/><rect x="${x}" y="${y}" width="210" height="${h}" fill="#1a1430" fill-opacity="0.45"/>` +
      `<path d="M${x - 10},${y + 5} L${x + 105},${y - 80} L${x + 220},${y + 5}" fill="#7a3a26" stroke="#1b1424" stroke-width="6"/>` +
      `<rect x="${x + 28}" y="${y + h - 140}" width="56" height="140" fill="#3a2418" stroke="#1b1424" stroke-width="4"/><rect x="${x + 120}" y="${y + 60}" width="60" height="64" fill="#ffcf7a" fill-opacity="${f2(i % 3 === 1 ? 0.25 : 0.75 + 0.15 * Math.sin(l * 0.04 + i))}" stroke="#1b1424" stroke-width="4"/><rect x="${x + 148}" y="${y + 60}" width="4" height="64" fill="#1b1424"/>`; }
  s += `<rect x="820" y="760" width="12" height="470" fill="#1b1424"/><rect x="796" y="772" width="60" height="6" fill="#1b1424"/><path d="M-100,790 Q300,840 826,786 M-100,804 Q300,860 826,800" stroke="#1b1424" stroke-width="2.5" fill="none"/></g>`;
  s += `<rect y="1230" width="1080" height="690" fill="#6a4a30"/><rect y="1230" width="1080" height="690" fill="#1a1430" fill-opacity="0.25"/>`;
  for (const d of [-1, 1]) s += `<path d="M${540 + d * 120},1230 L${540 + d * 160},1230 L${540 + d * 520},1920 L${540 + d * 330},1920 Z" fill="#54381f" fill-opacity="0.7"/>`;
  const gx = (-l * 1.0) % 1080;
  for (let i = 0; i < 18; i++) { const R = rng(90 + i), y = 1250 + R() * 640, k = (y - 1230) / 690, x = ((R() * 1080 + gx * k) % 1080 + 1080) % 1080;
    s += i % 3 ? `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="${f2(6 + 14 * k)}" ry="${f2(3 + 6 * k)}" fill="#8a6a48"/>` : `<path d="M${f2(x)},${f2(y)} l${f2(-6 - 8 * k)},${f2(-16 - 20 * k)} M${f2(x)},${f2(y)} l0,${f2(-22 - 24 * k)} M${f2(x)},${f2(y)} l${f2(6 + 8 * k)},${f2(-16 - 20 * k)}" stroke="#4e6a2a" stroke-width="${f2(3 + 3 * k)}" stroke-linecap="round"/>`; }
  return s + dust(l, 1200, 18, "#ffd8a0");
}

// ---------- Suécia 1958: estádio nublado, chuva fina (3 camadas) ----------
const SWC = { cols: ["#f2cf1a", "#1f4fb8", "#d8d8d0", "#2a2a2a", "#1f4fb8", "#c9b41a"], sky: ["#2c3a52", "#6f8096"], night: false, standCol: "#0b0d14" };
// meio: placas lisas (sem marca) · chão: grama com faixas em perspectiva, linha de cal e tufos
function swPitch(y = 1130) {
  let s = Array.from({ length: 7 }, (_, i) => `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${i % 2 ? "#1f4fb8" : "#f2cf1a"}" fill-opacity="0.85"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#0b0d14" fill-opacity="0.35"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="6" fill="#fff" fill-opacity="0.2"/>`).join("");
  s += `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2f6f30"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 200 - 300},${y} L${i * 200 - 200},${y} L${i * 200 - 80},1920 L${i * 200 - 260},1920 Z" fill="#3a8a3c" fill-opacity="0.5"/>`).join("") + `<path d="M0,${y + 8} L1080,${y + 8}" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.75"/>`;
  for (let i = 0; i < 26; i++) { const R = rng(700 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y); s += `<path d="M${f2(R() * 1080)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s;
}
const rain = (l, op = 0.35) => Array.from({ length: 60 }, (_, i) => { const R = rng(900 + i), x = (R() * 1180 + l * 6) % 1180 - 50, y = (R() * 2000 + l * 70) % 2000 - 60; return `<path d="M${f2(x)},${f2(y)} l-8,40" stroke="#dfe8f2" stroke-width="2" stroke-opacity="${f2(op * (0.4 + 0.6 * R()))}"/>`; }).join("");

// ---------- planos ----------
const S = { hook: 0, radio: q(3.3), uru: q(6.25), mara: q(7.95), mirA: q(10.0), walk: q(15.5), rit: q(18.9), card: q(23.7), swe: q(24.95), mirB: q(32.0), room: q(34.0), end: q(37.9) };
// 0 · gancho: close do pai chorando; depois o menino de costas na porta ("He was nine")
function shHook(l) {
  if (l < 44) { const c = camBlock(l, 44, [{ s0: 1.0, s1: 1.06 }], 540, 900);
    return c.open + room(l) + radio(860, 1500, 0.9, 1, l) + face(C.dad, { tears: 0.75 + 0.1 * Math.sin(l * 0.2), mouth: "wobble", brow: -0.8, look: [0, 5] }, 520, 1000, 2.5, { rot: -3 + 2 * Math.sin(l * 0.08) }) + c.close; }
  const k = l - 44, c = camBlock(k, S.radio - 44, [{ s0: 1.0, s1: 1.06, x0: 10, x1: -10 }], 540, 1300);
  return c.open + room(l) + table(820, 1290, 300) + radio(820, 1290, 0.75, 1, l) + chair(470, 1500, 0.85) + whoV("side", sitSide(470, { headRot: 24 + 2 * Math.sin(l * 0.1), face: { look: [2, 6] } }), C.dad, 470, 1500, 0.85) +
    `<rect x="0" y="300" width="230" height="1300" fill="#120c08" fill-opacity="0.9"/>` + whoV("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: 4 }, C.dico, 170, 1880, 0.95) + c.close;
}
// 1 · julho de 1950: o rádio, a sala cheia
function shRadio(l) {
  if (l < 30) { const c = camBlock(l, 30, [{ s0: 1.25, s1: 1.34 }], 540, 1150); return c.open + room(l) + table(540, 1300, 560) + radio(540, 1300, 1.5, 1, l) + c.close; }
  const k = l - 30, c = camBlock(k, S.uru - S.radio - 30, [{ s0: 1.0, s1: 1.06, x0: -20, x1: 0 }], 540, 1250), lean = 6 + 2 * Math.sin(l * 0.07);
  return c.open + room(l) + table(560, 1290, 300) + radio(560, 1290, 0.75, 1, l) +
    chair(260, 1560, 0.8) + whoV("side", sitSide(470, { headRot: 8, lean }), C.dad, 260, 1560, 0.8) +
    whoV("side", PZ({ ...REST, upN: -20, foreN: -90, headRot: 6 }), C.viz1, 880, 1600, 1.0, { mirror: true }) +
    whoV("front", { armL: [20, 40], armR: [20, 40], headRot: 6, face: { look: [3, 2] } }, C.viz2, 700, 1740, 1.02) +
    whoV("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: -6 }, C.dico, 470, 1820, 0.62) + c.close;
}
// 2 · "Uruguay score": a sala congela, mãos na cabeça (as mãos sobem com antecipação)
function shUru(l) { const c = camBlock(l, S.mara - S.uru, [{ s0: 1.12, s1: 1.2, y0: 0, y1: -20, ease: "out" }], 540, 1250), u = BZ.out(clamp((l - 3) / 7)), a = l < 3 ? -12 * (l / 3) : 0;
  return c.open + room(l) + table(560, 1290, 300) + radio(560, 1290, 0.75, 0.2, l) + chair(260, 1560, 0.8) + whoV("side", sitSide(470, { headRot: 26, lean: 14 }), C.dad, 260, 1560, 0.8) +
    whoV("front", { armL: [20 + a + 130 * u, 40 + 110 * u], armR: [20 + a + 130 * u, 40 + 110 * u], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.viz1, 870, 1620, 0.98) +
    whoV("front", { armL: [20 + a + 120 * u, 40 + 120 * u], armR: [20 + a + 120 * u, 40 + 120 * u], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.viz2, 660, 1760, 1.04) + c.close; }
// 3 · o Maracanã em silêncio, visto do alto: anel lotado e parado, campo vazio (arquibancada escura, pontinhos — critério 4)
function shMara(l) { const c = camBlock(l, S.mirA - S.mara, [{ s0: 1.0, s1: 1.08 }], 540, 1000), rot = 2 * BZ.io(clamp(l / (S.mirA - S.mara)));
  let s = `<linearGradient id="mrB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1424"/><stop offset="1" stop-color="#1a2440"/></linearGradient><rect width="1080" height="1920" fill="url(#mrB)"/>`;
  s += [[80, 420], [300, 360], [820, 380], [980, 470], [120, 1640], [940, 1660], [520, 1720]].map(([x, y], i) => `<rect x="${x - 40}" y="${y - 30}" width="80" height="60" fill="#151c30"/><rect x="${x - 28}" y="${y - 18}" width="14" height="14" fill="#ffcf7a" fill-opacity="${f2(0.5 + 0.3 * Math.sin(l * 0.05 + i))}"/>`).join("");
  s += `<g transform="rotate(${f2(rot)} 540 1020)"><ellipse cx="540" cy="1020" rx="700" ry="470" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/>`;
  s += `<clipPath id="mrR"><path d="M-160,1020 a700,470 0 1,0 1400,0 a700,470 0 1,0 -1400,0 Z M150,1020 a390,240 0 1,1 780,0 a390,240 0 1,1 -780,0 Z" clip-rule="evenodd"/></clipPath><g clip-path="url(#mrR)">`;
  for (let r = 0; r < 26; r++) { const R = rng(70 + r), rx = 400 + r * 12, ry = 248 + r * 8.6; for (let a = 0; a < 90; a++) { const t = (a / 90) * 2 * Math.PI + R() * 0.05; s += `<circle cx="${f2(540 + rx * Math.cos(t))}" cy="${f2(1020 + ry * Math.sin(t))}" r="4.5" fill="${["#efe9dc", "#c9c2b0", "#2f9a4a", "#e9d24a", "#d8d2c2", "#3a5aa8"][(a * 7 + r * 3) % 6]}"/>`; } }
  s += `</g><ellipse cx="540" cy="1020" rx="390" ry="240" fill="none" stroke="#2a3048" stroke-width="7"/><ellipse cx="540" cy="1020" rx="360" ry="215" fill="#2f7a33"/>`;
  s += `<clipPath id="mrP"><ellipse cx="540" cy="1020" rx="360" ry="215"/></clipPath><g clip-path="url(#mrP)">` + Array.from({ length: 6 }, (_, i) => `<rect x="${f2(190 + i * 120)}" y="810" width="60" height="420" fill="#3a8a3c" fill-opacity="0.5"/>`).join("") +
    `<rect x="290" y="890" width="500" height="260" fill="none" stroke="#f4f4f0" stroke-width="5"/><path d="M540,890 L540,1150" stroke="#f4f4f0" stroke-width="5"/><ellipse cx="540" cy="1020" rx="52" ry="34" fill="none" stroke="#f4f4f0" stroke-width="5"/><rect x="290" y="975" width="40" height="90" fill="none" stroke="#f4f4f0" stroke-width="4"/><rect x="750" y="975" width="40" height="90" fill="none" stroke="#f4f4f0" stroke-width="4"/></g>`;
  s += `<ellipse cx="540" cy="1020" rx="700" ry="470" fill="none" stroke="#2a3048" stroke-width="14"/></g>`;
  // sombra de nuvem passando devagar sobre o estádio (o quadro nunca congela)
  s += `<ellipse cx="${f2(-200 + l * 14)}" cy="980" rx="420" ry="260" fill="#000" fill-opacity="0.18"/>`;
  return c.open + s + c.close; }
// 4 · ESPELHO A: o pai sentado chorando, o menino em pé ao lado
const mirrorA = (l, o = {}) => room(l, o) + table(860, 1290, 260) + radio(860, 1290, 0.65, 0.4, l) + chair(380, 1720, 1.0) +
  whoV("side", sitSide(470, { headRot: 28 + 2 * Math.sin(l * 0.1), lean: 16, face: { look: [2, 6] } }), C.dad, 380, 1720, 1.0) +
  whoV("side", PZ({ ...REST, upN: o.reach ? -55 * o.reach : 0, foreN: o.reach ? -15 * o.reach : 0, headRot: -4, face: { look: [-2, 2], mouth: "sad", brow: -0.5 } }), C.dico, o.bx ?? 800, 1720, 0.64, { mirror: true });
function shMirA(l) {
  if (l < 44) { const c = camBlock(l, 44, [{ s0: 1.0, s1: 1.05 }], 540, 1300); return c.open + mirrorA(l) + c.close; }
  if (l < 88) { const c = camBlock(l - 44, 44, [{ s0: 1.0, s1: 1.08, y0: 0, y1: -24 }], 540, 950); return c.open + room(l) + face(C.dad, { tears: 0.85 + 0.12 * Math.sin(l * 0.25), mouth: "wobble", brow: -0.9, look: [0, 6] }, 540, 960, 2.6, { rot: -4 + 3 * Math.sin(l * 0.12) }) + c.close; }
  const k = l - 88, c = camBlock(k, S.walk - S.mirA - 88, [{ s0: 1.04, s1: 1.1, x0: 0, x1: -10 }, { s0: 1.12, s1: 1.18, x0: -20, x1: -30, y0: 0, y1: -20 }], 560, 1300);
  return c.open + mirrorA(l) + c.close;
}
// 5 · ele vai até o pai ("Don't cry, Dad") e promete (close no rosto decidido)
function shWalk(l) {
  if (l < 36) { const u = BZ.io(clamp(l / 26)), c = camBlock(l, 36, [{ s0: 1.08, s1: 1.14 }], 560, 1300); return c.open + mirrorA(l, { bx: 800 - 180 * u, reach: clamp((l - 20) / 10) }) + c.close; }
  const c = camBlock(l - 36, S.rit - S.walk - 36, [{ s0: 1.0, s1: 1.06 }], 540, 950);
  return c.open + room(l) + face(C.dico, { mouth: (l - 36) % 20 < 10 ? "o" : "press", brow: 0.8, look: [-3, 1] }, 540, 960, 2.4) + c.close;
}
// 6 · RITUAL: a bola de meia · a rua de terra · descalço
function shRit(l) {
  if (l < 54) { // a meia enche de trapos e vira bola (no chão de tábuas da sala)
    const c = camBlock(l, 54, [{ s0: 1.0, s1: 1.08 }], 540, 1100), u = clamp(l / 42);
    let s = `<rect width="1080" height="1920" fill="#2c2019"/><rect y="1180" width="1080" height="740" fill="#3a2618"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-100 + i * 160},1180 L${-400 + i * 240},1920" stroke="#24170f" stroke-width="4"/>`).join("") + `<rect y="1170" width="1080" height="14" fill="#1a110b"/>` + dust(l, 1160, 16, "#ffe8b0");
    const L = 420 - 220 * BZ.io(u), W = 110 + 40 * BZ.io(u);
    s += `<g transform="translate(540 1180)"><ellipse cx="0" cy="${f2(W / 2 + 10)}" rx="${f2(L / 2 + 30)}" ry="14" fill="#000" fill-opacity="0.3"/><path d="M${-L / 2},${-W / 2} L${L / 2 - 60},${-W / 2} Q${L / 2 + 40},${-W / 2} ${L / 2 + 40},0 Q${L / 2 + 40},${W / 2} ${L / 2 - 60},${W / 2} L${-L / 2},${W / 2} Z" fill="#e8dcc0" stroke="#1b1424" stroke-width="7"/>`;
    for (let i = 0; i < 4; i++) { const v = clamp((l - i * 6) / 16); if (v < 1) s += `<path d="M${f2(-L / 2 - 160 + 160 * v)},${-20 + i * 14} q30,-20 60,0 q30,20 60,0" stroke="${["#b24a3a", "#3a6aa8", "#6a8a3a", "#c9a23a"][i]}" stroke-width="14" fill="none" stroke-linecap="round" opacity="${f2(1 - v * 0.6)}"/>`; }
    s += `</g>` + (u > 0.95 ? sock(540, 1180, 1.6 * BZ.out(clamp((l - 42) / 8)) + 0.01) : "") +
      whoV("front", { armL: [40, 60], armR: [40, 60], handL: "open", handR: "open", face: { mouth: "press", brow: 0.6, look: [0, 8] } }, C.dico, 540, 2350, 1.2);
    return c.open + s + c.close;
  }
  if (l < 92) { const k = l - 54, c = camBlock(k, 38, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -20 }], 540, 1400), x = 220 + k * 9;
    const kick = k > 22 && k < 30, bx = k < 26 ? x + 100 : x + 100 + (k - 26) * 30, gy = 1720, by = k < 26 ? gy - 44 : gy - 44 - 140 * Math.sin(clamp((k - 26) / 12) * Math.PI);
    const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 10, X0, { lean: 12 });
    return c.open + street(l) + who("side", pose, C.dico, x, 1720, 0.85) + sock(bx, by, 0.95, k * 20, gy) + c.close; }
  const k = l - 92, c = camBlock(k, S.card - S.rit - 92, [{ s0: 1.0, s1: 1.06 }], 540, 1500);
  return c.open + street(l) + who("side", runPose((2 * Math.PI * k) / 12, X0, { lean: 8 }), C.dico, 470, 1760, 2.4) + sock(800 + k * 4, 1760 - 110, 2.4, k * 8, 1760) + c.close;
}
// 7 · cartela de tempo: 1950 → 1958 (1,25 s parada)
function shCard(l) {
  const u = BZ.out(clamp(l / 10)), v = BZ.out(clamp((l - 6) / 10));
  return `<linearGradient id="cdB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1c2a4a"/></linearGradient><rect width="1080" height="1920" fill="url(#cdB)"/>` + dust(l, 1920, 30, "#fff6d8") +
    `<g font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4f4f0" opacity="${f2(u)}">1950</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4f4f0" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">1958</text></g>`;
}
// 8 · Suécia 1958: o nº 10 de azul entra, dois gols na final, campeões (sem bonecos de torcida: só o estádio de pontinhos)
function shSwe(l) {
  if (l < 62) { const c = camBlock(l, 62, [{ s0: 1.0, s1: 1.07 }], 540, 1000);
    return c.open + stadium(l, { ...SWC, y0: 380, h: 640, jump: 0.3 }) + swPitch(1090) + rain(l, 0.25) + whoV("back", { bob: 3 * Math.abs(Math.sin(l * 0.3)), armL: [10, 8], armR: [10, 8], headRot: 0 }, C.p17, 560 + l * 0.6, 2100, 1.35) + c.close + SHADE(800, 0.55); }
  if (l < 108) { const k = l - 62, c = camBlock(k, 46, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1300), x = 200 + k * 10, gy = 1700, r = 54;
    const shot = k >= 22, bx = shot ? Math.min(380 + (k - 22) * 34, 800) : Math.min(x, 300) + 120, by = shot ? (bx >= 800 ? gy - r - 70 + Math.min(70, (k - 35) * 10) : gy - r - 130 * Math.sin(clamp((bx - 380) / 420) * Math.PI)) : gy - r;
    let s = stadium(l, { ...SWC, y0: 300, h: 640, jump: 0.4 }) + swPitch(1000) + `<g transform="translate(760 ${gy})"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="260" height="14" fill="#f4f4f0"/><path d="M0,-320 L200,-300 L200,0" stroke="#f4f4f0" stroke-width="3" fill="none" stroke-dasharray="10 8"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 22},-318 L${f2(4 + i * 22 + (k >= 34 ? 10 * Math.sin(i + k * 0.6) : 0))},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L200,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
    s += who("side", k < 22 ? runPose((2 * Math.PI * k) / 10, X0, { lean: 14 }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -8, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -40, foreF: -30 }), C.p17, Math.min(x, 300), gy, 0.95) + who("side", runPose((2 * Math.PI * k) / 11, X0, { lean: 10 }), C.swe, Math.min(x, 300) - 200, gy - 40, 0.85);
    s += bola(bx, by, r, { ground: gy, sq: k === 22 ? 0.84 : 1, ang: -10, trail: shot && bx < 800 ? [34, 0] : null });
    return c.open + s + rain(l, 0.25) + c.close + flashRect(k >= 35 && k < 45 ? 0.25 * (k < 38 ? (k - 34) / 4 : 1 - (k - 38) / 7) : 0) + SHADE(800, 0.55); }
  const k = l - 108, c = camBlock(k, S.mirB - S.swe - 108, [{ s0: 1.0, s1: 1.06 }, { s0: 1.12, s1: 1.18, y0: -20, y1: -40 }], 540, 1250);
  const ph = (2 * Math.PI * k) / 18, up = BZ.out(clamp(k / 8));
  return c.open + stadium(l, { ...SWC, y0: 260, h: 640, jump: 1.0 }) + swPitch(970) + confetti(l, ["#1f4fb8", "#f2cf1a", "#f4f4f0"], 58, 60, 1) +
    who("front", { bob: -8 * Math.abs(Math.sin(ph)) * up, armL: [12 + 150 * up, 14], armR: [12 + 150 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, C.bra2, 230, 1980, 0.95) +
    who("front", { bob: -8 * Math.abs(Math.sin(ph + 1)) * up, armL: [12 + 140 * up, 14], armR: [12 + 140 * up, 14], handL: "fist", handR: "fist", face: { mouth: "grin", brow: 0.8 } }, { ...C.bra2, skin: C.dad.skin, hair: C.dad.hair }, 850, 1990, 0.95) +
    who("front", { bob: -10 * Math.abs(Math.sin(ph + 2)) * up, armL: [12 + 160 * up, 8], armR: [12 + 160 * up, 8], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy", brow: 0.9 } }, C.p17, 540, 2120, 1.18) + rain(l, 0.2) + c.close + SHADE(800, 0.55);
}
// 9 · ESPELHO B: o mesmo enquadramento do espelho A — agora é o garoto de 17 que chora; o goleiro o consola
function shMirB(l) {
  if (l < 22) { const c = camBlock(l, 22, [{ s0: 1.0, s1: 1.04 }], 540, 1300);
    return c.open + stadium(l, { ...SWC, y0: 300, h: 900, jump: 0.6 }) + swPitch(1240) +
      whoV("side", PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 30], lean: 24, upN: 20, foreN: -120, upF: 10, foreF: -110, headRot: 30 }), C.p17, 380, 1720, 1.0) +
      whoV("side", PZ({ ...REST, upN: -60, foreN: -12, headRot: -6 }), C.gk58, 800, 1720, 1.0, { mirror: true }) + rain(l, 0.2) + c.close; }
  const c = camBlock(l - 22, S.room - S.mirB - 22, [{ s0: 1.0, s1: 1.04 }], 540, 950);
  return c.open + sat(0.7, stadium(l, { ...SWC, y0: 200, h: 1200, jump: 0.6 })) + face(C.p17, { tears: 0.9, mouth: "grin", brow: -0.6, eyes: "closed" }, 540, 960, 2.6, { rot: 4 }) + rain(l, 0.2) + c.close;
}
// 10 · "Eight years. One promise. Kept." — a sala de 1950, vazia, luz dourada; o retrato e a bola de meia; segue empurrando devagar até o fim (pergunta)
function shRoom(l) {
  // pergunta: volta ao enquadramento do quadro 0 (o pai na mesma sala) — agora sorrindo; o último quadro casa com o primeiro (loop, critério 13)
  if (l >= S.end - S.room) { const k = l - (S.end - S.room), c = camBlock(k, N - S.end, [{ s0: 1.06, s1: 1.0 }], 540, 900);
    return c.open + room(l) + radio(860, 1500, 0.9, 1, l) + face(C.dad, { tears: 0.75 + 0.1 * Math.sin(l * 0.2), mouth: "smile", brow: -0.2, look: [0, 5] }, 520, 1000, 2.5, { rot: -3 + 2 * Math.sin(k * 0.08) }) + c.close + SHADE(700, 0.55); }
  // "Kept." empurra rápido (30 quadros) e a pergunta segue com um drift contínuo até o fim (o quadro nunca congela)
  const c = l < 32 ? camBlock(l, 32, [{ s0: 1.0, s1: 1.05 }], 540, 1300) : l < 64 ? camBlock(l - 32, 32, [{ s0: 1.5, s1: 1.57 }], 540, 1560) : l < 94 ? camBlock(l - 64, 30, [{ s0: 1.1, s1: 1.2, x0: 20, x1: 0 }], 400, 800) : camBlock(l - 94, N - S.room - 94, [{ s0: 1.2, s1: 1.28, x0: 0, x1: -20 }], 400, 800);
  return c.open + room(l, { gold: 1, photo: true }) + table(860, 1290, 260) + radio(860, 1290, 0.65, 1, l) + chair(380, 1720, 1.0) + sock(520, 1640 - 44, 0.95, 0, 1640) + c.close;
}
const HOOK = ["PELÉ'S FATHER|WAS CRYING.", 3];
export function frame(f) {
  resetSat(); DOODLE = 0; FR = f; let sc = "", tx = "";
  if (f < S.radio) { sc = shHook(f) + SHADE(700, 0.55); tx = textStatic(HOOK[0], HOOK[1], { size: 120, y: 430 }); }
  else if (f < S.uru) sc = shRadio(f - S.radio) + SHADE(700, 0.5);
  else if (f < S.mara) sc = shUru(f - S.uru);
  else if (f < S.mirA) sc = shMara(f - S.mara);
  else if (f < S.walk) sc = shMirA(f - S.mirA);
  else if (f < S.rit) sc = shWalk(f - S.walk);
  else if (f < S.card) sc = shRit(f - S.rit);
  else if (f < S.swe) sc = shCard(f - S.card);
  else if (f < S.mirB) sc = shSwe(f - S.swe);
  else if (f < S.room) sc = shMirB(f - S.mirB);
  else sc = shRoom(f - S.room);
  if (f < S.end && f >= S.radio) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.12 * u)}"/>`; tx += text("GREATEST WORLD|CUP STORY EVER…|OR NOT EVEN TOP 3?", 5, l, { size: 100, y: 470, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
