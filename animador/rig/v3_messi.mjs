// Football Mythos · formato "história afetiva" — Messi e a avó Celia (Rosario → o gesto para o céu)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, stadium, BZ, clamp, rng, spring, flashRect } from "./fm2.mjs";
import { REST, PZ, runPose, X0, walkTense } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR } from "./torcida.mjs";
import { kit, rect } from "./kits2.mjs";
import { player } from "./chars.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi;
export const D0 = 2;
// a narração de 42 s ganha respiros entre os blocos (cartela, olhar, silêncio) → ~50 s
// v7 (brief 05/12): 40–45 s → só fica o respiro da cartela 1998 ↓ 2004; abre na capa (costas, "MESSI 10", apontando para o céu) e fecha com a pergunta
export const GAPS = [[36.2, 0.6]];
// falas novas: abertura no lugar de 0–4.66 e a pergunta no lugar de "Send this to your grandma." — os demais tempos são os de segs.json
// gravadas em 06/12 e emendadas em narr_messi.wav (segs.json/textos.json já trazem os tempos novos)
const QA = SEG[SEG.length - 1][0], QLEN = SEG[SEG.length - 1][1] - QA;
const V = (t) => t + GAPS.reduce((a, [t0, g]) => a + (t >= t0 - 0.05 ? g : 0), 0);
const q = (sec) => Math.round(V(sec) * 24) + D0;
export const N = q(QA) + Math.round((QLEN + 0.47) * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(36.2), silence: [q(39.32), q(QA)], gaps: GAPS };
export const FREEZE = [];
export const HOLDS = [[q(24.5), q(25.6) - 4], [q(35.1), q(36.2) - 36], [q(QA) + 30, N]];
const B0 = castL1Plain("p8_messi"), adult = (M) => ({ ...M, build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } });   // build adulto padrão (critério 4)
const BARN = kit({ base: "#a3123a", line: "#3d0712", shc: "#1a0207", sho: 0.26, hem: "#8e1033", collar: { type: "crew", color: "#1a3f8f", w: 8 }, cuff: "#1a3f8f",
  front: [-1.3, -0.72, -0.14, 0.44, 1.02].map((x) => ({ pts: rect(x, x + 0.29, -0.3, 1.3), fill: "#1a3f8f" })), back: [-1.3, -0.72, -0.14, 0.44, 1.02].map((x) => ({ pts: rect(x, x + 0.29, -0.3, 1.3), fill: "#1a3f8f" })), side: [],
  name: "MESSI", number: "10", nameStyle: { fill: "#f2c200", ls: 0.04, font: "Barlow Condensed", weight: 800 }, numStyle: { fill: "#f2c200", font: "Barlow Condensed", weight: 800 }, numScale: 1.1,
  shorts: { base: "#1a3f8f", sh: "#1a3f8f", line: "#0b1d45", rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim: "#a3123a" }, sock: { base: "#1a3f8f", sh: "#1a3f8f", line: "#0b1d45", band: "#a3123a" } });
const C = { m10: adult(player(BARN, { skin: "clara", hair: "castanho", style: "medio", name: "MESSI", number: "10" })), ...B0, celia: adult(B0.celia), coach: adult(B0.coach), messi: adult(B0.messi), leo10: { ...B0.leo10, build: { head: 0.95 } } };

// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
// v8 (06/12, direção de arte): o traço tremido saiu — fora do estilo publicado. Se um dia o dono pedir, volte com FM_DOODLE_MEMORIA=1.
function doodle(f, content, warm = 1) {
  if (process.env.FM_DOODLE_MEMORIA !== "1") return content;
  if (process.env.FM_POST) { DOODLE = warm; return content; }
  const id = `dd${ddN++}`, seed = Math.floor(f / 3) % 6;
  return `<filter id="${id}" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="tex/disp${seed}.png" x="0" y="0" width="1080" height="1920" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>` +
    `<feColorMatrix in="d" type="matrix" values="${f2(1 - 0.12 * warm)} ${f2(0.18 * warm)} ${f2(0.06 * warm)} 0 ${f2(0.03 * warm)}  ${f2(0.1 * warm)} ${f2(0.92)} ${f2(0.04 * warm)} 0 ${f2(0.015 * warm)}  ${f2(0.06 * warm)} ${f2(0.12 * warm)} ${f2(0.74 + 0.1 * (1 - warm))} 0 0  0 0 0 1 0"/></filter>` +
    `<g filter="url(#${id})">${content}</g>` + paper(f);
}
const paper = (f) => `<image href="tex/paper${Math.floor(f / 3) % 4}.png" x="0" y="0" width="1080" height="1920" opacity="0.7"/>`;

// ---------- legenda queimada (todas as falas) ----------
// índice da 1ª palavra em limão por fala (estilo publicado: branco + final em limão)
const HL = [5, 3, 1, 3, 5, 5, 4, 1, 1, 2, 3, 2, 4, 2, 1, 4];
function caption(f, low = false) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/\s+/g, " ").replace(/…(?=\S)/g, "… ").replace(/"/g, "“").replace(/“$/, "”");
      return text(t, HL[i] ?? 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;



// ---------- cenários ----------
const face = (M, fc, x, hy, s, o = {}) => whoV("front", { face: fc, armL: o.arms ?? [8, 6], armR: o.arms ?? [8, 6], handL: o.hand, handR: o.hand, headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
// rua de Rosario (doodle quente)
// céu azul-noite da marca + poeira de luz subindo (o fundo nunca congela: pose viva sem traço tremido)
const NITE = (l) => `<linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1c2a4a"/></linearGradient><rect width="1080" height="1920" fill="url(#nite)"/>` + dust(l, 1150, 72);
// pose viva: respiração (1,2% de altura, ciclo de 2,6 s, fase pela posição) + piscada de 3 quadros a cada 3 s
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
// rua de bairro em Rosario à noite: casas geminadas coloridas (portas, janelas com grade, sacadas, toldo), poste com luz, calçada de lajotas, meio-fio, fios
function street(l) {
  let s = skyRos(l) + `<g transform="translate(${f2(-l * 0.15)} 0)">` + [[-20, 890, 80], [560, 880, 90], [1040, 900, 70]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#121a2a"/>`).join("") + `</g>`;
  const cols = ["#d98a5f", "#e8c27a", "#8fb0a8", "#c96f6f", "#d9b48f", "#7f9cc2"], R = rng(1987); let x = -40;
  for (let i = 0; i < 6; i++) { const w = 190 + R() * 40, h = 300 + (i % 2) * 90, top = 1250 - h, c = cols[i % cols.length];
    s += `<rect x="${f2(x)}" y="${f2(top)}" width="${f2(w)}" height="${f2(h)}" fill="${c}" stroke="#1b1424" stroke-width="5"/><rect x="${f2(x)}" y="${f2(top)}" width="${f2(w)}" height="${f2(h)}" fill="#0b1020" fill-opacity="0.38"/>`;
    s += `<rect x="${f2(x - 6)}" y="${f2(top - 14)}" width="${f2(w + 12)}" height="16" fill="#1b1424"/>`;
    // porta com degrau e luz em cima
    s += `<rect x="${f2(x + 22)}" y="${f2(1250 - 150)}" width="62" height="150" fill="#3a2a26" stroke="#1b1424" stroke-width="4"/><circle cx="${f2(x + 74)}" cy="${f2(1250 - 75)}" r="4" fill="#e8c27a"/><circle cx="${f2(x + 53)}" cy="${f2(1250 - 168)}" r="7" fill="#ffcf7a"/><circle cx="${f2(x + 53)}" cy="${f2(1250 - 168)}" r="46" fill="url(#halo)"/>`;
    // janela com grade (acesa ou apagada)
    const on = R() < 0.7, op = on ? f2(0.8 + 0.15 * Math.sin(l * 0.03 + i)) : 0.25;
    s += `<rect x="${f2(x + 104)}" y="${f2(1250 - 190)}" width="70" height="90" fill="${on ? "#ffcf7a" : "#0c1120"}" fill-opacity="${op}" stroke="#1b1424" stroke-width="4"/>` + [0, 1, 2].map((j) => `<rect x="${f2(x + 117 + j * 20)}" y="${f2(1250 - 190)}" width="3" height="90" fill="#1b1424"/>`).join("");
    if (h > 340) s += `<rect x="${f2(x + 60)}" y="${f2(top + 60)}" width="80" height="70" fill="#ffcf7a" fill-opacity="${R() < 0.5 ? 0.7 : 0.2}" stroke="#1b1424" stroke-width="4"/><rect x="${f2(x + 40)}" y="${f2(top + 130)}" width="120" height="10" fill="#1b1424"/>` + [0, 1, 2, 3, 4, 5].map((j) => `<rect x="${f2(x + 44 + j * 22)}" y="${f2(top + 140)}" width="3" height="34" fill="#1b1424"/>`).join("") + `<rect x="${f2(x + 40)}" y="${f2(top + 172)}" width="120" height="5" fill="#1b1424"/>`;
    if (i % 3 === 1) s += `<path d="M${f2(x + 96)},${f2(1250 - 210)} L${f2(x + 182)},${f2(1250 - 210)} L${f2(x + 194)},${f2(1250 - 180)} L${f2(x + 84)},${f2(1250 - 180)} Z" fill="#a3123a"/>` + [0, 1, 2, 3].map((j) => `<rect x="${f2(x + 90 + j * 26)}" y="${f2(1250 - 210)}" width="13" height="30" fill="#f4f4f0" fill-opacity="0.85"/>`).join("");
    x += w + 4; }
  // calçada de lajotas, meio-fio, asfalto
  s += `<rect y="1250" width="1080" height="170" fill="#8d8a82"/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${i * 80},1250 L${i * 80 - 30},1420" stroke="#6f6c66" stroke-width="3"/>`).join("") + `<path d="M0,1330 L1080,1330" stroke="#6f6c66" stroke-width="3"/>`;
  s += `<rect y="1420" width="1080" height="22" fill="#c9c2b0"/><rect y="1442" width="1080" height="478" fill="#2b2f3a"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${f2(i * 200 + 40)}" y="1700" width="110" height="12" fill="#c9c2b0" fill-opacity="0.7"/>`).join("");
  // poste com luz amarela e cone no chão
  s += `<path d="M900,1430 L780,1920 L1080,1920 L1080,1430 Z" fill="#ffcf7a" fill-opacity="0.07"/><rect x="930" y="760" width="14" height="672" fill="#1b1424"/><path d="M937,770 Q937,730 880,736" stroke="#1b1424" stroke-width="10" fill="none"/><ellipse cx="872" cy="744" rx="26" ry="10" fill="#ffcf7a"/><circle cx="872" cy="760" r="180" fill="url(#halo)"/>`;
  s += `<path d="M-20,700 Q300,760 937,740" stroke="#0d1322" stroke-width="2.5" fill="none"/><path d="M-20,720 Q300,790 937,756" stroke="#0d1322" stroke-width="2.5" fill="none"/>`;
  return s;
}
// o campinho do clube visto do alambrado: a avó fica à esquerda, do lado de fora (ESPELHO: a mesma câmera em todos os jogos)
// camadas com parallax (fundo 10% · meio 40% · chão 100% do movimento da câmera, que já vem do camBlock): 
// céu com lua e nuvens → bairro baixo de Rosario com janelas acesas, caixa-d'água, árvores, postes e fios → torres de refletor com cone de luz →
// muro do clube → grama com faixas em perspectiva, cal gasta, terra batida na área, tufos → gol de verdade com rede.
function skyRos(l, dusk) {
  let s = NITE(l) + `<circle cx="820" cy="300" r="46" fill="#f4ecd0"/><radialGradient id="halo"><stop offset="0" stop-color="#fff6d8" stop-opacity="0.22"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><circle cx="820" cy="300" r="150" fill="url(#halo)"/>`;
  [[150, 360, 1.0], [620, 470, 0.8], [980, 560, 0.7]].forEach(([x, y, k], i) => { const dx = ((l * (0.25 + i * 0.1)) % 1400) - 200; s += `<g transform="translate(${f2(x + dx * 0.3)} ${y}) scale(${k})" fill="#2a3858" fill-opacity="0.55"><ellipse cx="0" cy="0" rx="120" ry="26"/><ellipse cx="-50" cy="-16" rx="60" ry="28"/><ellipse cx="40" cy="-20" rx="70" ry="32"/></g>`; });
  return s + (dusk ? `<rect width="1080" height="1920" fill="#05070f" fill-opacity="0.3"/>` : "");
}
function bairro(l, dusk) {
  const px = -l * 0.15; let s = `<g transform="translate(${f2(px)} 0)">`;
  // árvores atrás das casas
  [[-30, 930, 90], [330, 915, 70], [640, 925, 95], [1000, 935, 80]].forEach(([x, y, r]) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#121a2a"/><circle cx="${x + r * 0.5}" cy="${y + 20}" r="${r * 0.7}" fill="#121a2a"/>`; });
  // casas baixas (1 e 2 andares) com janelas acesas — algumas apagam e acendem devagar
  const R = rng(1987); let x = -80;
  while (x < 1180) { const w = 120 + R() * 110, h = 110 + Math.floor(R() * 2) * 70 + R() * 30, top = 1110 - h, col = ["#1a2236", "#1e2840", "#172033"][Math.floor(R() * 3)];
    s += `<rect x="${f2(x)}" y="${f2(top)}" width="${f2(w)}" height="${f2(h)}" fill="${col}"/><rect x="${f2(x - 4)}" y="${f2(top - 8)}" width="${f2(w + 8)}" height="10" fill="#10172a"/>`;
    if (R() < 0.35) s += `<rect x="${f2(x + w * 0.6)}" y="${f2(top - 46)}" width="36" height="38" fill="#10172a"/><rect x="${f2(x + w * 0.6 + 12)}" y="${f2(top - 8)}" width="4" height="8" fill="#10172a"/>`;
    const nw = Math.max(1, Math.floor(w / 60)), rows = h > 160 ? 2 : 1;
    for (let r = 0; r < rows; r++) for (let j = 0; j < nw; j++) { const on = R() < 0.65, ph = R() * 6; const op = on ? f2(0.75 + 0.2 * Math.sin(l * 0.02 + ph)) : 0.18;
      s += `<rect x="${f2(x + 18 + j * (w - 36) / nw)}" y="${f2(top + 24 + r * 70)}" width="26" height="30" fill="${on ? "#ffcf7a" : "#0c1120"}" fill-opacity="${op}"/>` + (on ? `<rect x="${f2(x + 30 + j * (w - 36) / nw)}" y="${f2(top + 24 + r * 70)}" width="2" height="30" fill="#1a2236"/>` : ""); }
    x += w + 6 + R() * 20; }
  // postes e fios
  for (let i = 0; i < 4; i++) { const xp = 60 + i * 320; s += `<rect x="${xp}" y="830" width="6" height="280" fill="#0d1322"/><rect x="${xp - 22}" y="842" width="50" height="5" fill="#0d1322"/>`; }
  s += `<path d="M63,846 Q223,880 383,846 Q543,880 703,846 Q863,880 1023,846" stroke="#0d1322" stroke-width="2" fill="none"/><path d="M63,858 Q223,896 383,858 Q543,896 703,858 Q863,896 1023,858" stroke="#0d1322" stroke-width="2" fill="none"/>`;
  return s + `</g>` + (dusk ? `<rect y="800" width="1080" height="320" fill="#05070f" fill-opacity="0.25"/>` : "");
}
function refletores(l, on = 1) {
  const px = -l * 0.4; let s = `<g transform="translate(${f2(px * 0.5)} 0)"><defs><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity="${f2(0.16 * on)}"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient></defs>`;
  [[70, 1], [1010, -1]].forEach(([x, d]) => {
    s += `<path d="M${x},600 L${x + d * 120},1600 L${x + d * 620},1600 Z" fill="url(#cone)"/>`;
    s += `<rect x="${x - 7}" y="600" width="14" height="520" fill="#0d1322"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${x - 7},${620 + i * 54} L${x + 7},${646 + i * 54}" stroke="#1d263a" stroke-width="3"/>`).join("");
    s += `<rect x="${x - 50}" y="560" width="100" height="48" rx="5" fill="#0d1322"/>` + [-30, -10, 10, 30].map((dx) => `<circle cx="${x + dx}" cy="584" r="9" fill="#fff6d8" fill-opacity="${f2(0.95 * on)}"/>`).join("") + `<circle cx="${x}" cy="584" r="150" fill="url(#halo)" opacity="${f2(on)}"/>`;
  });
  return s + `</g>`;
}
function gramado(l, dusk) {
  const px = -l * 1.0; let s = `<rect y="1110" width="1080" height="44" fill="#2a3042"/><rect y="1110" width="1080" height="6" fill="#3d4560"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140 + 10}" y="1122" width="120" height="24" fill="${["#a3123a", "#f4f4f0"][i % 2]}" fill-opacity="0.35"/>`).join("");
  s += `<rect y="1150" width="1080" height="770" fill="#2f7a33"/>`;
  for (let i = -4; i < 12; i++) { const x0 = i * 180 + (px * 0.3) % 360; s += `<path d="M${f2(x0)},1150 L${f2(x0 + 90)},1150 L${f2(x0 + 260)},1920 L${f2(x0 + 60)},1920 Z" fill="#3a8a3c" fill-opacity="0.55"/>`; }
  // terra batida na área e na frente do gol, cal gasta
  s += `<ellipse cx="860" cy="1330" rx="230" ry="60" fill="#7a5f3c" fill-opacity="0.45"/><ellipse cx="420" cy="1700" rx="260" ry="70" fill="#6e5637" fill-opacity="0.25"/>`;
  s += `<path d="M0,1158 L1080,1158" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.75"/><path d="M620,1158 L560,1420 L1080,1420" stroke="#f4f4f0" stroke-width="7" stroke-opacity="0.55" fill="none" stroke-dasharray="60 8 30 6"/>`;
  const R = rng(55); for (let i = 0; i < 40; i++) { const x = R() * 1080, y = 1200 + R() * 700, h = 8 + R() * 10; s += `<path d="M${f2(x)},${f2(y)} l-3,-${f2(h)} M${f2(x + 4)},${f2(y)} l1,-${f2(h * 1.2)} M${f2(x + 8)},${f2(y)} l4,-${f2(h)}" stroke="#4a9c44" stroke-width="2.5"/>`; }
  return s + (dusk ? `<rect y="1110" width="1080" height="810" fill="#05070f" fill-opacity="0.28"/>` : "");
}
// gol do campinho em perspectiva (traves brancas, rede em losango, sombra) — fica à direita, no fundo
function golCampinho(l, x = 760, y = 1300, sc = 1) {
  let s = `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0,0 L300,-10 L300,-230 L0,-220 Z" fill="#0b1020" fill-opacity="0.35"/><g stroke="#e8ecf0" stroke-width="1.6" stroke-opacity="0.55">`;
  for (let i = 1; i < 12; i++) s += `<path d="M${i * 25},${-220 - i * 0.8} L${i * 25 + 20},${-i * 0.8}"/>`;
  for (let j = 1; j < 9; j++) s += `<path d="M0,${-220 + j * 25} L300,${-230 + j * 25}"/>`;
  return s + `</g><rect x="-8" y="-228" width="12" height="228" fill="#f4f4f0"/><rect x="294" y="-238" width="12" height="238" fill="#f4f4f0"/><path d="M-8,-226 L306,-236" stroke="#f4f4f0" stroke-width="12"/><ellipse cx="150" cy="4" rx="170" ry="10" fill="#000" fill-opacity="0.2"/></g>`;
}
function pitch(l, o = {}) {
  return skyRos(l, o.dusk) + bairro(l, o.dusk) + refletores(l, o.dusk ? 0.6 : 1) + gramado(l, o.dusk) + golCampinho(l);
}
const fence = (x0 = 0, x1 = 360) => { let s = `<clipPath id="alam"><rect x="${x0}" y="1000" width="${x1 - x0}" height="820"/></clipPath><g clip-path="url(#alam)" stroke="#b8c0d0" stroke-width="1.8" stroke-opacity="0.45">`;
  for (let x = x0 - 820; x <= x1; x += 30) s += `<path d="M${x},1000 L${x + 820},1820 M${x + 820},1000 L${x},1820"/>`;
  s += `</g>`; for (let x = x0 + 20; x <= x1; x += 140) s += `<rect x="${x}" y="985" width="12" height="835" fill="#5d6678"/><rect x="${x - 3}" y="978" width="18" height="10" rx="3" fill="#4a5366"/>`;
  return s + `<rect x="${x0}" y="990" width="${x1 - x0 + 16}" height="10" rx="5" fill="#6b7488"/><rect x="${x1}" y="980" width="16" height="840" fill="#5d6678"/>`; };
// estrelas (o céu para onde ele aponta)
function sky(l, glow = 0) { let s = `<linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="#3a3060"/></linearGradient><rect width="1080" height="1920" fill="url(#skyM)"/>`;
  for (let i = 0; i < 70; i++) { const R = rng(800 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(R() * 1900)}" r="${f2(1.5 + R() * 3)}" fill="#fff" fill-opacity="${f2(0.3 + 0.6 * Math.abs(Math.sin(l * 0.06 + i)))}"/>`; }
  return s + (glow ? `<radialGradient id="glw"><stop offset="0" stop-color="#fff6d8" stop-opacity="${f2(0.35 * glow)}"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><circle cx="540" cy="520" r="${f2(420 + 20 * Math.sin(l * 0.1))}" fill="url(#glw)"/>` : ""); }
// bola com gomos (mesmo desenho da Croácia 98): pentágonos pretos que giram com a distância, sombra lateral, brilho,
// contorno 3,2 px e sombra no chão. Tamanho pela escala do personagem: r = 44·s (adulto s 0.95 → 42 px; criança s 0.55 → 24 px),
// ~1/6 da altura do personagem com 25% de exagero para ler a 360 px. sq = achatamento no impacto (1 = redonda).
let BALLN = 0;
function bola(x, y, r, o = {}) {
  const id = `bl${BALLN++}`, spin = o.spin ?? (x / r) * 57.3, sq = o.sq ?? 1, ang = o.ang ?? 0, gy = o.ground ?? null;
  const pent = (cx, cy, rr, a0) => "M" + [0, 1, 2, 3, 4].map((i) => { const a = ((a0 + i * 72 - 90) * Math.PI) / 180; return `${f2(cx + Math.cos(a) * rr)},${f2(cy + Math.sin(a) * rr)}`; }).join(" L") + " Z";
  let pan = pent(0, 0, r * 0.3, 0); for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; pan += " " + pent(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.27, 36); }
  let seams = ""; for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; seams += `M${f2(Math.cos(a) * r * 0.3)},${f2(Math.sin(a) * r * 0.3)} L${f2(Math.cos(a) * r * 0.56)},${f2(Math.sin(a) * r * 0.56)} `; }
  let out = "";
  if (gy != null) { const h = Math.max(0, gy - y - r), k = Math.max(0.35, 1 - h / 400); out += `<ellipse cx="${f2(x + h * 0.08)}" cy="${f2(gy)}" rx="${f2(r * 1.05 * k)}" ry="${f2(r * 0.26 * k)}" fill="#000" fill-opacity="${f2(0.32 * k)}"/>`; }
  if (o.trail) for (let j = 1; j <= 3; j++) out += `<circle cx="${f2(x - o.trail[0] * j * 0.35)}" cy="${f2(y - o.trail[1] * j * 0.35)}" r="${f2(r * (1 - j * 0.12))}" fill="#f6f5f0" fill-opacity="${f2(0.22 - j * 0.06)}"/>`;
  return out + `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(ang)}) scale(${f2(1 / sq)} ${f2(sq)}) rotate(${f2(-ang)})"><clipPath id="${id}"><circle r="${f2(r)}"/></clipPath>` +
    `<circle r="${f2(r)}" fill="#f6f5f0"/><g clip-path="url(#${id})"><g transform="rotate(${f2(spin)})"><path d="${pan}" fill="#1f2430"/><path d="${seams}" stroke="#9aa1ad" stroke-width="${f2(Math.max(1.2, r * 0.05))}" fill="none"/></g>` +
    `<circle cx="${f2(-r * 0.32)}" cy="${f2(r * 0.32)}" r="${f2(r * 1.05)}" fill="#2b3d55" fill-opacity="0.22"/><ellipse cx="${f2(-r * 0.38)}" cy="${f2(-r * 0.42)}" rx="${f2(r * 0.32)}" ry="${f2(r * 0.2)}" fill="#fff" fill-opacity="0.55"/></g>` +
    `<circle r="${f2(r)}" fill="none" stroke="#1b1424" stroke-width="${f2(Math.max(2.4, r * 0.08))}"/></g>`;
}
const ballAt = (x, y, r = 18, o = {}) => bola(x, y, r, o);
const pointUp = (M, x, y, s, k, o = {}) => who("front", { bob: o.bob ?? 0, armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", headRot: 0, face: { look: [0, -8], mouth: o.mouth ?? "smile", brow: 0.6, eyes: o.eyes } }, M, x, y, s, { shadow: false });
const OTB = { cols: ["#a3123a", "#1a3f8f", "#f2c200", "#f4f4f0"], sky: ["#070a14", "#1a2440"], night: true };

// ---------- planos ----------
const S = { hook: 0, sky: q(3.0), ros: q(6.1) - 22, tiny: q(8.6), walk: q(12.8), short: q(16.3) - 24, tells: q(18.9), scores: q(22.0), never: q(23.4),
  there: q(25.6) - 19, looks: q(27.7), died: q(30.8) - 19, never2: q(33.2), card: q(36.2) - 34, still: q(36.2), point: q(38.6), close: q(39.4), end: q(QA) - 6 };
// 0 · CAPA (quadro 0 = thumb): de costas, "MESSI 10", os dois dedos para o céu estrelado — a mesma imagem volta no fim (loop)
function shCover(l, len, o = {}) { const c = camBlock(l, len, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06, y0: 0, y1: -20 }], 540, 900), sw = 1.2 * Math.sin(l * 0.12) + 0.5 * Math.sin(l * 0.31);
  return c.open + sky(l, 1) + `<g transform="rotate(${f2(sw)} 540 1900)">` + who("back", { bob: 0, armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", headRot: 0 }, C.m10, 540, 3000, 2.25, { shadow: false }) + `</g>` + c.close; }
const COVER = () => textStatic("WHO IS", 99, { size: 120, y: 400, maxW: 900 }) + textStatic("MESSI", 0, { size: 240, y: 610, maxW: 900 }) + textStatic("POINTING AT?", 99, { size: 120, y: 740, maxW: 900 });
// 0b · gancho: ele marca e aponta para o céu (traço épico) → a câmera sobe para as estrelas
function shHook(l) { const c = camBlock(l, S.sky, [{ s0: 1.0, s1: 1.06, y0: 30, y1: 0 }], 540, 1100), up = spring(clamp(l / 18), 2.2, 0.6);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(200 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l, { bob: -6 * Math.abs(Math.sin(l * 0.25)) }) + `</g>` + c.close; }
function shSky(l) { const len = S.ros - S.sky, u = BZ.io(clamp(l / 30)), c = camBlock(l, len, [{ s0: 1.0, s1: 1.2, y0: 0, y1: 40 }], 540, 760);
  // a câmera sobe: o estádio desce e some, o céu desce do alto; depois uma estrela cadente cruza o quadro
  const st = (k, x0, y0) => (k > 0 && k < 22 ? `<path d="M${f2(x0 - k * 34)},${f2(y0 + k * 16)} l60,-28" stroke="#fff8e0" stroke-width="6" stroke-linecap="round" opacity="${f2(Math.sin((k / 22) * Math.PI))}"/>` : ""), star = st(l - 22, 900, 220) + st(l - 38, 1000, 520);
  return c.open + `<g transform="translate(0 ${f2(-1500 * (1 - u))})">${sky(l, u)}${star}${dust(l)}</g><g transform="translate(0 ${f2(1700 * u)})">` + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.6 }) + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close; }
// 1 · Rosario: a avó e o menino de mãos dadas a caminho do treino (RITUAL 1)
const sw = (p) => PZ({ ...REST, footN: [X0 + 60 * Math.sin(p), 1536 - Math.max(0, 22 * Math.cos(p))], footF: [X0 - 60 * Math.sin(p), 1536 - Math.max(0, -22 * Math.cos(p))], upN: -20 * Math.sin(p), foreN: -15, upF: 20 * Math.sin(p), foreF: -15 });
function pair(l, x, y, s) { const w = sw((2 * Math.PI * l) / 22), wk = sw((2 * Math.PI * l) / 16 + 1);
  return whoV("side", { ...w, upN: 10, foreN: -10, handN: "open", face: { mouth: "smile", look: [3, 3] } }, C.celia, x, y, s) +
    whoV("side", { ...wk, upF: -30, foreF: -20, face: { mouth: "smile", look: [-2, -3] } }, C.leo, x + 70 * s, y, s * 0.55); }
function shRos(l) { const c = camBlock(l, S.tiny - S.ros, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1350);
  return doodle(l, c.open + street(l) + pair(l, 300 + l * 2.6, 1700, 0.95) + c.close); }
// "A tiny boy, too small for anyone's team." — o menino ao lado dos maiores
function shTiny(l) { const c = camBlock(l, S.walk - S.tiny, [{ s0: 1.0, s1: 1.05 }], 540, 1400);
  return doodle(l, c.open + pitch(l) + whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "smile" } }, C.k1, 300, 1780, 0.85) + whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -6, face: { look: [-3, 4] } }, C.k2, 800, 1780, 0.88) +
    whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "press", brow: 0.4, look: [0, -4] } }, C.leo, 550, 1780, 0.55) + c.close); }
function shWalk(l) { const c = camBlock(l, S.short - S.walk, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + fence(0, 420) + pair(l, 60 + l * 2.6, 1720, 0.95) + c.close); }
// 2 · faltou um jogador: o técnico conta; ela aponta o neto — "Put him in."
function shShort(l) { const c = camBlock(l, S.tells - S.short, [{ s0: 1.0, s1: 1.05 }], 540, 1350);
  let s = pitch(l); for (let i = 0; i < 5; i++) s += whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6] }, i % 2 ? C.k1 : C.k2, 110 + i * 110 + (i > 2 ? 90 : 0), 1600, 0.5);
  s += `<ellipse cx="${f2(600)}" cy="1590" rx="40" ry="10" fill="#000" fill-opacity="0.15"/>` + whoV("side", { ...PZ({ ...REST, upN: -120, foreN: -30, headRot: 6 }), handR: "point", face: { mouth: "press", brow: -0.4 } }, C.coach, 880, 1820, 0.95, { mirror: true });
  return doodle(l, c.open + s + c.close); }
function shTells(l) { const c = camBlock(l, S.scores - S.tells, [{ s0: 1.05, s1: 1.1 }], 540, 1350);
  return doodle(l, c.open + pitch(l) + whoV("side", { ...PZ({ ...REST, upN: -85, foreN: -5, headRot: -4 }), handN: "point", handR: "point", handL: "point", face: { mouth: Math.floor(l / 6) % 2 ? "o" : "press", brow: 0.6 } }, C.celia, 260, 1800, 0.95) +
    whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "o", brow: 0.9, look: [-4, 2] } }, C.leo, 470, 1800, 0.52) + whoV("side", { ...PZ({ ...REST, headRot: -8 }), face: { mouth: "o", brow: 0.8 } }, C.coach, 820, 1800, 0.95, { mirror: true }) + c.close); }
// "He scores." — o pequeno passa por todos e chuta
function shScores(l) { const c = camBlock(l, S.never - S.scores, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1400), k = l;
  const x = 140 + k * 13, kick = k > 18 && k < 26, bx = k < 22 ? x + 50 : x + 50 + (k - 22) * 34, by = k < 22 ? 1728 : 1728 - 120 * Math.sin(clamp((k - 22) / 12) * Math.PI);
  const pose = kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 140, 1460], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 8, X0, { lean: 14 });
  return doodle(l, c.open + pitch(l) + whoV("side", runPose((2 * Math.PI * k) / 10 + 2, X0, { lean: 10 }), C.k1, 60 + k * 8, 1660, 0.72) + whoV("side", pose, C.leo, Math.min(x, 520), 1760, 0.52) + ballAt(Math.min(bx, 1000), by, 32, { ground: 1760, sq: k === 22 ? 0.84 : 1, ang: -20, trail: k > 22 && k < 32 ? [34, 0] : null }) + c.close); }
// "He never leaves." — abraço na avó, no alambrado
function shNever(l) { const c = camBlock(l, S.there - S.never, [{ s0: 1.0, s1: 1.05 }], 470, 1350);
  return doodle(l, c.open + pitch(l) + whoV("side", { ...PZ({ ...REST, upN: -40, foreN: -70, upF: -30, foreF: -60, headRot: 14, lean: 8 }), face: { mouth: "smile", eyes: "happy" } }, C.celia, 300, 1760, 0.95) +
    whoV("side", { ...PZ({ ...REST, upN: -50, foreN: -40, upF: -40, foreF: -40, headRot: -6 }), face: { mouth: "smile", eyes: "happy" } }, C.leo, 470, 1760, 0.55, { mirror: true }) + c.close); }
// 3 · ESPELHO (a mesma câmera em todos os jogos): ela no alambrado, ele procura por ela
function mirrorCam(l, o) { const c = camBlock(l, o.len, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380);
  let s = pitch(l, { dusk: o.dusk }) + fence(0, 420);
  if (o.gran) s += whoV("side", { ...PZ({ ...REST, upN: -60 + 30 * Math.abs(Math.sin(l * 0.4)), foreN: -100, upF: -50 + 30 * Math.abs(Math.sin(l * 0.4)), foreF: -100, headRot: 4 }), handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, C.celia, 250, 1760, 0.95);
  s += o.kid; return c.open + s + c.close; }
function shThere(l) { return doodle(l, mirrorCam(l, { len: S.looks - S.there, gran: 1, kid: whoV("side", runPose((2 * Math.PI * l) / 9, X0, { lean: 12 }), C.leo, 980 - l * 4, 1720, 0.55, { mirror: true }) })); }
function shLooks(l) { const t = clamp(l / 10); return doodle(l, mirrorCam(l, { len: S.died - S.looks, gran: 1, kid: whoV("front", { bob: 0, armL: [8 + 150 * BZ.out(clamp((l - 12) / 8)), 6], armR: [8, 6], handL: "open", headRot: -18 * t, face: { mouth: "grin", eyes: l > 24 ? "happy" : undefined, look: [-6 * t, 0] } }, C.leo, 700, 1760, 0.55) })); }
// 4 · "He was ten when she died." — a MESMA câmera, o alambrado vazio
function shDied(l) { return doodle(l, mirrorCam(l, { len: S.never2 - S.died, dusk: 1, kid: whoV("front", { bob: 0, armL: [8, 6], armR: [8, 6], headRot: -18, face: { mouth: "sad", brow: -0.5, look: [-6, 2] } }, C.leo10, 700, 1760, 0.68) }), 1.2); }
function shNever2(l) { const c = camBlock(l, S.card - S.never2, [{ s0: 1.0, s1: 1.09 }], 540, 950);
  return doodle(l, c.open + pitch(l, { dusk: 1 }) + face(C.leo10, { mouth: "sad", brow: -0.7, tears: 0.5, look: [-5, 3] }, 540, 960, 2.5, { rot: -4 }) + c.close, 1.2); }
// cartela 1998 ↓ 2004
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#0b1020"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="200" fill="#f4f4f0" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4f4f0" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="200" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// 5 · INVERSÃO (traço épico): o gol, e ele procura no mesmo lugar — depois para cima
function shStill(l) { const c = camBlock(l, S.point - S.still, [{ s0: 1.0, s1: 1.04, x0: 10, x1: -10 }], 540, 1380), k = l;
  let s = stadium(l, { ...OTB, y0: 400, h: 700, jump: k > 22 ? 0.9 : 0.3 });
  s += Array.from({ length: 6 }, (_, i) => `<rect x="${i * 190 - 20}" y="1100" width="184" height="70" fill="${i % 2 ? "#1a3f8f" : "#262d3e"}"/><rect x="${i * 190 - 20}" y="1100" width="184" height="6" fill="#fff" fill-opacity="0.18"/>`).join("") + `<rect y="1170" width="1080" height="750" fill="#2f7a33"/>` +
    Array.from({ length: 12 }, (_, i) => `<path d="M${i * 200 - 300},1170 L${i * 200 - 200},1170 L${i * 200 - 80},1920 L${i * 200 - 260},1920 Z" fill="#3a8a3c" fill-opacity="0.55"/>`).join("") + `<path d="M0,1176 L1080,1176" stroke="#f4f4f0" stroke-width="6" stroke-opacity="0.8"/>`;
  s += `<g transform="translate(760 1640)"><rect x="-10" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-10" y="-330" width="250" height="14" fill="#f4f4f0"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 26},-318 L${4 + i * 26 + (k >= 14 && k < 30 ? 10 * Math.sin(i) : 0)},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  if (k < 20) { const x = 140 + k * 12, kick = k > 6 && k < 14, bx = k < 8 ? x + 110 : Math.min(x + 110 + (k - 8) * 46, 880), by = k < 8 ? 1666 : 1666 - 110 * Math.sin(clamp((bx - x - 110) / 500) * Math.PI);
    s += who("side", kick ? PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 10], lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * k) / 9, X0, { lean: 14 }), C.messi, x, 1720, 0.95) + ballAt(bx, by, 54, { ground: 1720, sq: k === 8 ? 0.84 : 1, ang: -15, trail: k > 8 && k < 18 ? [46, 0] : null }); }
  else { const t = BZ.io(clamp((k - 20) / 12)); s += ballAt(880, 1590, 50, { spin: 30, ground: 1640 }); const c2 = camBlock(k - 20, 60, [{ s0: 1.18, s1: 1.24 }], 420, 1250); s = c2.open + s + who("front", { bob: 0, armL: [20, 10], armR: [20, 10], headRot: -12 * t, face: { mouth: k > 40 ? "press" : "smile", brow: k > 40 ? 0.6 : 0.3, look: [-8 * t, 0] } }, C.messi, 380, 1760, 0.95) + c2.close; return s + flashRect(0) + SHADE(700, 0.5); }
  return c.open + s + c.close + flashRect(k >= 14 && k < 22 ? 0.25 * (1 - (k - 14) / 8) : 0) + SHADE(700, 0.5); }
function shPoint(l) { const c = camBlock(l, S.close - S.point, [{ s0: 1.0, s1: 1.05, y0: 20, y1: 0 }], 540, 1200), up = spring(clamp(l / 14), 2.2, 0.65);
  return c.open + stadium(l, { ...OTB, y0: 300, h: 900, jump: 0.9 }) + `<g transform="translate(0 ${f2(160 * (1 - up))})">` + pointUp(C.messi, 540, 2350, 1.6, l) + `</g>` + c.close + SHADE(700, 0.5); }
// 6 · fecho: o rosto olhando para cima, as estrelas (emoção segurada), 0,5 s de silêncio antes da última frase
function shClose(l) { const c = camBlock(l, S.end - S.close, [{ s0: 1.0, s1: 1.1, y0: 0, y1: -30 }], 540, 950);
  return c.open + sky(l, 1) + face(C.messi, { mouth: "smile", brow: 0.6, look: [0, -10], eyes: l > 8 ? "closed" : undefined }, 540, 1000, 2.4) + c.close; }

const HOOK = [["EVERY TIME HE SCORES,|HE POINTS UP.", 4], ["HERE'S|WHY.", 1]];
export function frame(f) {
  resetSat(); ddN = 0; DOODLE = 0; FR = f; let sc = "", tx = "";
  if (f < S.sky) { sc = shCover(f, S.sky) + SHADE(900, 0.75); tx = COVER(); }
  else if (f < S.ros) { sc = shSky(f - S.sky) + SHADE(700, 0.6); }
  else if (f < S.tiny) { const l = f - S.ros; sc = shRos(l) + SHADE(700, 0.5); tx = text("ROSARIO,|ARGENTINA", 1, l - 2, { size: 110, y: 700, style: "wipe" }); }
  else if (f < S.walk) sc = shTiny(f - S.tiny);
  else if (f < S.short) sc = shWalk(f - S.walk);
  else if (f < S.tells) sc = shShort(f - S.short);
  else if (f < S.scores) sc = shTells(f - S.tells);
  else if (f < S.never) sc = shScores(f - S.scores);
  else if (f < S.there) sc = shNever(f - S.never);
  else if (f < S.looks) sc = shThere(f - S.there);
  else if (f < S.died) sc = shLooks(f - S.looks);
  else if (f < S.never2) sc = shDied(f - S.died);
  else if (f < S.card) sc = shNever2(f - S.never2);
  else if (f < S.still) sc = card(f - S.card, "1998", "2004");
  else if (f < S.point) sc = shStill(f - S.still);
  else if (f < S.close) sc = shPoint(f - S.point);
  else if (f < S.end) sc = shClose(f - S.close);
  else { const l = f - S.end; sc = shCover(l + 40, N - S.end + 40, { s0: 1.06, s1: 1.1 }) + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.3 * BZ.out(clamp(l / 10)))}"/>` + SHADE(900, 0.75);
    tx = text("GREATEST CELEBRATION|EVER… OR|RONALDO'S SIUUU?", 4, l, { size: 104, y: 400, maxW: 900, style: "blur", stagger: 1 }); }
  const low = false, isCard = f >= S.card && f < S.still;
  if (f < S.end && (f >= S.sky && f < S.ros || f >= S.tiny) && !isCard) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f, low); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
// poeira de luz subindo (o céu nunca fica parado)
function dust(l, yMax = 1920, n = 46) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(4200 + i), sp = 7 + R() * 8, x = (R() * 1080 + 40 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 3 + R() * 9;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff6d8" fill-opacity="${f2(0.12 + 0.25 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
