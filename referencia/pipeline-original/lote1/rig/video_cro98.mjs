// Football Mythos — vídeo 1 · Croácia 98 · Šuker. 1080×1920, 24 fps, 720 quadros, 120 BPM (batida = 12 quadros).
// frame(f) devolve o SVG do quadro f. Plano 3 (campo 3D) entra como imagem renderizada pelo three.js (mundo3d/).
import { characterOrdered, resetIds } from "./char4.mjs";
import { view } from "./views.mjs";
import { flyingJersey, star } from "./jersey.mjs";
import { CRO98 } from "./kits.mjs";
import { GER98 } from "./kits2.mjs";
import { person } from "./chars.mjs";
import { P98 } from "./cast98.mjs";
import { walkTense } from "./poses_fm.mjs";
import { DEFS as FMDEFS, textBlock, layout, emblem, E, clamp, spring, rng, mixHex, LIME } from "./fmstyle.mjs";
import { POSES } from "./pose4.mjs";
import { makeSim, P as PZ, ANT, CONT, KICK, CELEB, track, X0, G, R as REST } from "./story.mjs";

export const FPS = 24, N = 720, BEAT = 12;
const f2 = (x) => Math.round(x * 100) / 100;
// elenco com os traços dos jogadores de 1998 (cast98.mjs): túnel com Boban e Štimac; zagueiro do gol do Šuker = Kohler
export const SUKER = P98.suker, TM1 = P98.boban, TM2 = P98.stimac, ASA = P98.asanovic;
export const GER = P98.kohler, GER2 = P98.heinrich;
export const PLANES = [[0, 72], [72, 192], [192, 336], [336, 480], [480, 600], [600, 720]];
// texto de tela (exatamente como no roteiro); hl = índice da 1ª palavra em limão
export const TEXT = [
  ["In 1998, this country was 7 years old.", 5], ["Its first World Cup.", 2], ["Quarter-final. Germany. 3–0.", 2],
  ["Šuker. Left foot.", 1], ["6 goals. Golden Boot.", 2], ["Third in the world. On the first try.", 4],
];
const TS = 118, TX = 120, TY = 430, TW = 800;


// cada personagem/camisa ganha prefixo próprio nos ids (o motor reinicia a numeração a cada personagem;
// sem isso, dois personagens no mesmo quadro dividem recortes e um corta o outro)
let scopeN = 0;
export function scoped(svg) {
  const pre = `s${scopeN++}_`, ids = new Set([...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  return svg.replace(/id="([^"]+)"/g, (m, a) => `id="${pre}${a}"`).replace(/url\(#([^)]+)\)/g, (m, a) => (ids.has(a) ? `url(#${pre}${a})` : m));
}
export const JDEFS = `<linearGradient id="jshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.3"/><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.15"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#fff2b8" stop-opacity="0.95"/><stop offset="0.45" stop-color="#ffd76a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6e0" stop-opacity="0.26"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></linearGradient>
<radialGradient id="pool"><stop offset="0" stop-color="#fff3d6" stop-opacity="0.32"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
<radialGradient id="exitGlow"><stop offset="0" stop-color="#fffaf0" stop-opacity="1"/><stop offset="0.35" stop-color="#ffe9b8" stop-opacity="0.7"/><stop offset="1" stop-color="#ffd68a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
<filter id="rimL" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 1  0 0 0 0 0.88  0 0 0 0 0.66  0 0 0 0.95 0" result="w"/><feOffset in="w" dx="5" dy="-3" result="wo"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.035  0 0 0 0 0.045  0 0 0 1 0" result="k"/><feMerge><feMergeNode in="wo"/><feMergeNode in="k"/></feMerge></filter><filter id="rimR" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 1  0 0 0 0 0.88  0 0 0 0 0.66  0 0 0 0.95 0" result="w"/><feOffset in="w" dx="-5" dy="-3" result="wo"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.035  0 0 0 0 0.045  0 0 0 1 0" result="k"/><feMerge><feMergeNode in="wo"/><feMergeNode in="k"/></feMerge></filter><filter id="sil"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.035  0 0 0 0 0.045  0 0 0 1 0"/></filter>
<filter id="backlit"><feComponentTransfer><feFuncR type="linear" slope="0.62"/><feFuncG type="linear" slope="0.6"/><feFuncB type="linear" slope="0.64"/></feComponentTransfer></filter>
<linearGradient id="fadeDown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.45" stop-color="#000" stop-opacity="0.35"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient>
${Array.from({ length: 35 }, (_, i) => `<filter id="whip${i + 1}" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation="${i + 1} 0"/></filter>`).join("")}<filter id="zoomBlur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="zoomBlur4"><feGaussianBlur stdDeviation="4"/></filter><filter id="soft6"><feGaussianBlur stdDeviation="6"/></filter><filter id="soft14"><feGaussianBlur stdDeviation="14"/></filter>`;

const text = (i, f, o = {}) => process.env.FM_NOTEXT ? "" : textBlock(layout(TEXT[i][0], o.size ?? TS, o.maxW ?? TW, TEXT[i][1]), { x: o.x ?? TX, y: o.y ?? TY, size: o.size ?? TS, f, style: o.style, out: o.out, key: i, maxW: o.maxW ?? TW });

// ---------------- plano 1 · vestiário escuro, chuteira pendurada no gancho ----------------
function plane1(l, t) {
  const push = 1 + 0.06 * (0.6 * (l / 72) + 0.4 * E.io(l / 72)); // drift contínuo desde o quadro 0
  let s = `<rect width="1080" height="1920" fill="#060709"/>`;
  let w = "";
  // armários
  for (let i = 0; i < 5; i++) { const x = -40 + i * 232;
    w += `<rect x="${x}" y="470" width="224" height="1180" rx="6" fill="#111419" stroke="#1c2129" stroke-width="4"/>` +
      [0, 1, 2, 3, 4].map((k) => `<rect x="${x + 70}" y="${520 + k * 16}" width="84" height="6" rx="3" fill="#0a0c0f"/>`).join("") +
      `<rect x="${x + 186}" y="1020" width="10" height="70" rx="5" fill="#2a2f37"/>`; }
  w += `<rect x="-40" y="1650" width="1160" height="300" fill="#0a0b0d"/><rect x="60" y="1600" width="960" height="34" rx="8" fill="#2b2119"/><rect x="60" y="1634" width="960" height="10" fill="#150f0b"/>`;
  // luz de cima: cone + poça no chão
  w += `<path d="M500,170 L580,170 L1020,1700 L60,1700 Z" fill="url(#cone)"/><ellipse cx="540" cy="1650" rx="420" ry="60" fill="url(#pool)"/>`;
  w += `<rect x="470" y="140" width="140" height="26" rx="10" fill="#22262d"/><rect x="490" y="164" width="100" height="8" rx="4" fill="#fff6e0"/>`;
  // chuteira pendurada pelo cadarço no gancho (anuncia a Chuteira de Ouro do plano 5) + bola no banco
  const sway = 4 * Math.sin((2 * Math.PI * t) / 2.2 + 0.9), hx = 540, hy = 930, S = 5.0;
  w += `<rect x="300" y="${hy - 52}" width="480" height="12" rx="6" fill="#3a3f47"/><rect x="300" y="${hy - 52}" width="480" height="4" rx="2" fill="#6b717b"/>` +
    `<g transform="rotate(${f2(sway)} ${hx} ${hy - 46})"><path d="M${hx - 13},${hy - 46} C${hx - 13},${hy - 62} ${hx + 13},${hy - 62} ${hx + 13},${hy - 46} L${hx},${hy - 20}" fill="none" stroke="#9aa0a8" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M${hx},${hy - 20} L${hx - 9},${hy + 62} M${hx},${hy - 20} L${hx + 8},${hy + 64}" stroke="#d9d4c8" stroke-width="4" stroke-linecap="round"/>` +
    `<g transform="translate(${hx} ${hy + 62}) scale(${S}) rotate(31) translate(-12 22)"><path d="${BOOT}" fill="#14171c" stroke="#3a4049" stroke-width="1.4" stroke-linejoin="round"/>` +
    `<path d="M-19,-15 C-12,-14 -3,-15 4,-18 C9,-22 16,-22 21,-18" fill="none" stroke="#fff6e0" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round"/>` +
    `<path d="M-22,8 C10,6 40,4 66,8" fill="none" stroke="#e9e6dc" stroke-width="2.2" stroke-opacity="0.85"/>` +
    [-18, 0, 36, 54].map((x) => `<path d="M${x},20 L${x + 8},20 L${x + 7},25 L${x + 1},25 Z" fill="#2a2f37"/>`).join("") + `</g></g>`;
  w += `<ellipse cx="760" cy="1602" rx="70" ry="10" fill="#000" fill-opacity="0.5"/>` + ballSvg([760, 1540], 62, 20, 1, 0, false);
  // poeira na luz (ação secundária)
  const r = rng(11); for (let i = 0; i < 34; i++) { const x0 = 200 + r() * 680, y0 = 300 + r() * 1300, sp = 8 + r() * 14, ph = r() * 6;
    const y = 300 + ((y0 - 300 - t * sp) % 1300 + 1300) % 1300, x = x0 + 10 * Math.sin(t * 0.8 + ph), inCone = Math.abs(x - 540) < 40 + (y - 170) * 0.29;
    if (inCone) w += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(1.5 + r() * 2)}" fill="#fff6e0" fill-opacity="${f2(0.25 + 0.25 * Math.sin(t * 2 + ph))}"/>`; }
  s += `<g transform="translate(540 1000) scale(${f2(push)}) translate(-540 -1000)">${w}</g><rect width="1080" height="1920" fill="url(#vig)"/>`;
  return s + text(0, l + 40, { style: "blur" }); // quadro 0 já com o gancho na tela
}

// ---------------- plano 2 · túnel: ele caminha para a luz, o time atrás ----------------
const VP = [540, 860];
function walkPose(p, extra = {}) {
  const sp = Math.sin(p), cp = Math.cos(p);
  return { liftL: Math.max(0, sp) * 42, liftR: Math.max(0, -sp) * 42, bob: -7 * Math.abs(sp) + 3, armL: [7 - 3 * sp, 10 + 12 * Math.max(0, -sp)], armR: [7 + 3 * sp, 10 + 12 * Math.max(0, sp)], handL: "relax", handR: "relax", ...extra };
}
function plane2(l, t) {
  const k = E.in(l / 120), g = 1 + 1.1 * k; // a saída cresce conforme ele chega perto
  const ex0 = VP[0] - 120 * g, ex1 = VP[0] + 120 * g, ey0 = VP[1] - 170 * g, ey1 = VP[1] + 160 * g;
  let s = `<rect width="1080" height="1920" fill="#050607"/>`;
  s += `<path d="M-200,-300 L1280,-300 L${ex1},${ey0} L${ex0},${ey0} Z" fill="#0c0e11"/>` +
    `<path d="M-200,-300 L${ex0},${ey0} L${ex0},${ey1} L-200,2300 Z" fill="#14171c"/><path d="M1280,-300 L${ex1},${ey0} L${ex1},${ey1} L1280,2300 Z" fill="#14171c"/>` +
    `<path d="M-200,2300 L${ex0},${ey1} L${ex1},${ey1} L1280,2300 Z" fill="#0f1114"/>`;
  // luzes do teto e da parede passando (perspectiva: posição = ponto de fuga + (ponto na saída − ponto de fuga) × escala)
  const P = (pt, sc) => [VP[0] + (pt[0] - VP[0]) * sc, VP[1] + (pt[1] - VP[1]) * sc];
  for (let i = 0; i < 7; i++) { const d = ((i / 7 + (t * 0.55) % 1) % 1), sc = g / (1 - d * 0.93); // d: 0 longe → 1 perto
    const a = P([VP[0] - 30, ey0 / g + VP[1] * (1 - 1 / g) - 4], sc), b = P([VP[0] + 30, ey0 / g + VP[1] * (1 - 1 / g) + 4], sc);
    const op = clamp(d * 3) * clamp((1 - d) * 6) * clamp((a[1] - 600) / 160); // somem antes de chegar ao texto
    s += `<rect x="${f2(a[0])}" y="${f2(a[1])}" width="${f2(b[0] - a[0])}" height="${f2(Math.max(2, (b[1] - a[1])))}" fill="#f2ede0" fill-opacity="${f2(0.75 * op)}"/>`;
    for (const sd of [-1, 1]) { const c = P([VP[0] + sd * 118, VP[1] - 40], sc), c2 = P([VP[0] + sd * 118, VP[1] + 10], sc); s += `<path d="M${f2(c[0])},${f2(c[1])} L${f2(c2[0])},${f2(c2[1])}" stroke="#d8cdb4" stroke-opacity="${f2(0.5 * op)}" stroke-width="${f2(3 * sc)}"/>`; }
  }
  // a saída: luz do estádio
  s += `<rect x="${f2(ex0)}" y="${f2(ey0)}" width="${f2(ex1 - ex0)}" height="${f2(ey1 - ey0)}" fill="#fff4dc"/>` +
    `<ellipse cx="${VP[0]}" cy="${VP[1]}" rx="${f2(420 * g)}" ry="${f2(520 * g)}" fill="url(#exitGlow)" fill-opacity="${f2(0.55 + 0.35 * k)}"/>` +
    `<path d="M${f2(ex0)},${f2(ey1)} L${f2(ex1)},${f2(ey1)} L1180,2200 L-100,2200 Z" fill="#fff2d0" fill-opacity="${f2(0.08 + 0.1 * k)}"/>`;
  // ele, de costas, contra a luz
  const ph = (2 * Math.PI * l) / 24;
  resetIds(); const p = walkTense(ph, {});
  s += `<g transform="translate(0 150)"><ellipse cx="540" cy="1562" rx="120" ry="16" fill="#000" fill-opacity="0.5"/><g filter="url(#backlit)">${scoped(view("back", p, SUKER))}</g></g>`;
  // o time atrás (perto da câmera): silhuetas grandes cortadas nas bordas, andando em fase diferente
  for (const [x, sc, off, M, fl] of [[20, 1.35, 1.3, TM1, "rimL"], [1060, 1.38, 2.6, TM2, "rimR"]]) { resetIds();
    s += `<g filter="url(#${fl})" transform="translate(${x} 1500) scale(${sc}) translate(-540 -1100)">${scoped(view("back", walkTense(ph + off, {}), M))}</g>`; }
  s += `<rect width="1080" height="1920" fill="url(#vig)"/>`;
  s += text(1, l - 6, { style: "letters" });
  return s;
}


// ---------------- utilidades de cena lateral ----------------
const HIP0 = G - 24 - 335;
const shiftPose = (p, dx, dy = 0) => ({ ...p, hip: [p.hip[0] + dx, p.hip[1] + dy], footN: [p.footN[0] + dx, p.footN[1]], footF: [p.footF[0] + dx, p.footF[1]] });
// corrida de perfil: pé de apoio corre de frente para trás no chão; o outro volta pelo ar (arco), braços em oposição
function runPose(ph, x, o = {}) {
  const foot = (q) => [x + 118 * Math.cos(q) + 10, G - 24 - Math.max(0, -Math.sin(q)) * 105];
  const ang = (q) => Math.max(0, -Math.sin(q)) * 48;
  return PZ({ hip: [x, HIP0 + 30 - 9 * Math.abs(Math.sin(ph))], lean: o.lean ?? 11, footN: foot(ph), footNAng: ang(ph), footF: foot(ph + Math.PI), footFAng: ang(ph + Math.PI),
    upN: 46 * Math.cos(ph), foreN: -82, upF: -46 * Math.cos(ph), foreF: -82, handN: "fist", handF: "fist", headRot: -4, face: { mouth: "press", brow: -0.8, look: [3, 1.5] } });
}
function ballSvg(p, r, spin, sq = 1, ang = 0, gold = false) {
  const id = `bc${Math.round(p[0])}_${Math.round(p[1])}_${Math.round(r)}`, pent = (cx, cy, rr, a0) => "M" + [0, 1, 2, 3, 4].map((i) => { const a = ((a0 + i * 72 - 90) * Math.PI) / 180; return `${f2(cx + Math.cos(a) * rr)},${f2(cy + Math.sin(a) * rr)}`; }).join(" L") + " Z";
  let pan = pent(0, 0, r * 0.3, 0); for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; pan += " " + pent(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.27, 36); }
  const base = gold ? "#f4c542" : "#f6f5f0", ink = gold ? "#a8741a" : "#1f2430", line = gold ? "#7a4f0c" : "#3b4350";
  return `<g transform="translate(${f2(p[0])} ${f2(p[1])}) rotate(${f2(ang)}) scale(${f2(1 / sq)} ${f2(sq)}) rotate(${f2(-ang)})"><clipPath id="${id}"><circle r="${f2(r)}"/></clipPath>` +
    `<circle r="${f2(r)}" fill="${base}"/><g clip-path="url(#${id})"><g transform="rotate(${f2(spin)})"><path d="${pan}" fill="${ink}"/></g><circle cx="${f2(-r * 0.32)}" cy="${f2(r * 0.32)}" r="${f2(r * 1.05)}" fill="#2b3d55" fill-opacity="0.18"/>` +
    (gold ? `<circle cx="${f2(r * 0.35)}" cy="${f2(-r * 0.4)}" r="${f2(r * 0.28)}" fill="#fff7d0" fill-opacity="0.7"/>` : "") + `</g><circle r="${f2(r)}" fill="none" stroke="${line}" stroke-width="3.2"/></g>`;
}
// estádio de lado (noite de verão em Lyon): céu, arquibancada com torcida, placas lisas, gramado com faixas
function stadiumSide(camX) {
  let s = `<rect x="-3000" y="-400" width="9000" height="1300" fill="#24324a"/><rect x="-3000" y="380" width="9000" height="420" fill="#3a4a66"/>`;
  const px = (k) => -camX * k;
  // refletores
  for (let i = -2; i < 8; i++) { const x = i * 620 + px(0.15) % 620; s += `<g transform="translate(${f2(x)} 200)"><rect x="-6" y="0" width="12" height="260" fill="#1a2232"/><rect x="-60" y="-40" width="120" height="44" rx="6" fill="#1a2232"/>` + [-40, -14, 12, 38].map((d) => `<circle cx="${d}" cy="-18" r="10" fill="#fff6dc"/>`).join("") + `<circle cx="0" cy="-18" r="110" fill="#fff6dc" fill-opacity="0.07"/></g>`; }
  // arquibancada + torcida (pontos com semente fixa; vermelho/branco/azul de um lado, preto/branco do outro)
  s += `<g transform="translate(${f2(px(0.4))} 0)"><rect x="-2000" y="760" width="7000" height="430" fill="#1b2130"/>`;
  const r = rng(98); const cols = ["#d2142c", "#f4f2ec", "#1d3f94", "#d2142c", "#f4f2ec", "#16181a", "#e8c39e"];
  for (let row = 0; row < 11; row++) for (let i = 0; i < 150; i++) { const x = -1600 + i * 32 + (row % 2) * 16 + r() * 6, y = 790 + row * 36 + r() * 4; s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="9" fill="${cols[Math.floor(r() * cols.length)]}" fill-opacity="0.85"/>`; }
  s += `</g>`;
  s += `<g transform="translate(${f2(px(0.8))} 0)">` + Array.from({ length: 14 }, (_, i) => `<rect x="${-1200 + i * 420}" y="1150" width="412" height="84" fill="${i % 2 ? "#1d3f94" : "#2a3140"}"/><rect x="${-1200 + i * 420}" y="1150" width="412" height="6" fill="#fff" fill-opacity="0.15"/>`).join("") + `</g>`;
  s += `<rect x="-3000" y="1234" width="9000" height="900" fill="#3f8a3a"/>`;
  for (let i = -6; i < 16; i++) { const x0 = i * 260 + px(1) % 520; s += `<path d="M${f2(x0)},1234 L${f2(x0 + 130)},1234 L${f2(x0 + 200)},2000 L${f2(x0 + 40)},2000 Z" fill="#4c9a44"/>`; }
  return s;
}

// ---------------- plano 4 · o 3º gol em close: domina, corta o zagueiro, bate de canhota ----------------
// tudo é simulado com ele olhando para +x e depois espelhado na tela → o pé de perto vira o ESQUERDO.
const P4 = (() => {
  const st = (l) => (l < 80 ? l : l < 120 ? 80 + (l - 80) * 0.5 : 100 + (l - 120)); // câmera lenta no chute (meia velocidade)
  const vel = (s) => (s < 38 ? 9 : s < 52 ? 2.2 : s < 72 ? 8 : 0);
  const X = [200]; for (let i = 1; i < 160; i++) X.push(X[i - 1] + vel(i - 1));
  const hx = (s) => { const i = Math.floor(s), k = s - i; return X[Math.min(159, i)] + (X[Math.min(159, i + 1)] - X[Math.min(159, i)]) * k; };
  const GX = hx(72) + 700, KX = hx(72);
  const WATCH = PZ({ ...REST, lean: -2, headRot: -6, face: { mouth: "o", brow: 1, look: [3, -1] } });
  const kickKeys = track([[0, shiftPose(ANT, KX - X0)], [3, shiftPose(CONT, KX - X0), "in"], [10, shiftPose(KICK, KX - X0), "out"], [18, shiftPose(KICK, KX - X0)], [26, shiftPose(WATCH, KX - X0), "io"], [34, shiftPose(CELEB, KX - X0 + 20), "out"], [60, shiftPose(CELEB, KX - X0 + 20)]]);
  const heroPose = (s) => {
    if (s < 40) return runPose((2 * Math.PI * s) / 16, hx(s));
    if (s < 52) { const k = (s - 40) / 12, x = hx(s); // freia e puxa a bola com a sola
      return PZ({ hip: [x, HIP0 + 34], lean: 3, footN: [x + 70 - 90 * E.io(k), G - 44], footNAng: -12, footF: [x - 40, G - 24], upN: 30, foreN: -40, upF: -50, foreF: -30, handN: "open", handF: "open", headRot: 16, face: { mouth: "press", brow: -1, look: [2, 3] } }); }
    if (s < 64) return runPose((2 * Math.PI * (s - 52)) / 16 + Math.PI, hx(s));
    if (s < 72) { const a = runPose((2 * Math.PI * 12) / 16 + Math.PI, hx(64)); return track([[0, a], [8, shiftPose(ANT, KX - X0), "io"]])(s - 64); } // perna recua 8 quadros
    const k = kickKeys(s - 72 - 6); if (s < 106) return k;
    const dy = -54 * Math.max(0, Math.sin((s - 106) * 0.42)); return { ...k, hip: [k.hip[0], k.hip[1] + dy], footN: [k.footN[0], k.footN[1] + dy], footF: [k.footF[0], k.footF[1] + dy] };
  };
  const ballPos = (s) => {
    const x = hx(Math.min(s, 72));
    if (s < 40) return { p: [x + 92 + 10 * Math.sin(s * 0.8), G - 46], spin: s * 14 };
    if (s < 52) return { p: [x + 92 - 110 * E.io((s - 40) / 10), G - 46], spin: 560 - (s - 40) * 10 };
    if (s < 81) { const k = E.out((s - 52) / 8); return { p: [x - 18 + 98 * k, G - 46], spin: 440 + (s - 52) * 12 }; }
    const b0 = [KX + 80, G - 46], T = [GX + 70, G - 400];
    if (s < 91) { const u = (s - 81) / 10; return { p: [b0[0] + (T[0] - b0[0]) * u, b0[1] + (T[1] - b0[1]) * u - 80 * Math.sin(Math.PI * u)], spin: s * 60, sq: s < 83 ? 0.78 : 1.1, ang: -20, fly: true }; }
    const u = Math.min(1, (s - 91) / 12); return { p: [T[0] + 50 * E.out(u), T[1] + (G - 46 - T[1]) * u * u], spin: 900, net: true };
  };
  const defPose = (s) => { // zagueiro alemão: corre de frente, dá o carrinho, passa direto
    const x = hx(Math.min(s, 40)) + 640 - 10 * Math.max(0, s - 18);
    if (s < 40) return { x: Math.max(x, hx(40) + 150), pz: runPose((2 * Math.PI * s) / 15, 500) };
    const k = clamp((s - 40) / 16), xs = hx(40) + 150 - 330 * E.out(k);
    return { x: xs, pz: PZ({ hip: [500, HIP0 + 170 - 40 * (1 - k)], lean: -38, footN: [500 + 300, G - 30], footNAng: -50, footF: [500 + 70, G - 24], upN: -110, foreN: -30, upF: 70, foreF: -40, handN: "open", handF: "open", headRot: 18, face: { mouth: "o", brow: 0.8, look: [3, 3] } }) };
  };
  return { st, hx, GX, KX, heroPose, ballPos, defPose };
})();
const sim4 = makeSim(), simD = makeSim();
function plane4(l, t) {
  const s = P4.st(l), heroX = P4.hx(Math.min(s, 72));
  const c1 = E.io(clamp((s - 80) / 10)), c2 = E.io(clamp((s - 97) / 14));
  let camX = (heroX - 300) * (1 - c1) + ((heroX + P4.GX) / 2 - 540) * c1; camX = camX * (1 - c2) + (heroX - 540) * c2;
  let w = stadiumSide(camX);
  // gol (lado de lá): trave, travessão em profundidade, rede que estufa onde a bola bate
  const gx = P4.GX, net = s >= 91 ? 46 * Math.exp(-(s - 91) / 5) * Math.cos((s - 91) * 0.9) : 0;
  w += `<g transform="translate(${f2(-camX)} 0)"><path d="M${gx},${G - 24} L${gx},${G - 560} L${gx + 180},${G - 470} L${gx + 200},${G - 24}" fill="#ffffff" fill-opacity="0.06"/>` +
    Array.from({ length: 11 }, (_, i) => { const y = G - 560 + i * 53; return `<path d="M${gx},${f2(y)} Q${f2(gx + 100 + net * (1 - Math.abs(i - 6) / 6))},${f2(y + 10)} ${gx + 190},${f2(y + 40 - i * 6)}" fill="none" stroke="#e9eef2" stroke-opacity="0.55" stroke-width="2.4"/>`; }).join("") +
    Array.from({ length: 8 }, (_, i) => `<path d="M${gx + i * 26},${G - 560 + i * 12} L${f2(gx + i * 26 + 6 + net * 0.5 * Math.sin((i / 7) * Math.PI))},${G - 24}" stroke="#e9eef2" stroke-opacity="0.45" stroke-width="2.2"/>`).join("") +
    `<rect x="${gx - 9}" y="${G - 566}" width="18" height="${542}" rx="4" fill="#f7f7f4" stroke="#9aa3ad" stroke-width="2"/><path d="M${gx},${G - 560} L${gx + 180},${G - 470}" stroke="#f7f7f4" stroke-width="12" stroke-linecap="round"/></g>`;
  // zagueiro (um pouco mais ao fundo: menor e mais alto na tela) — vira para −x
  const d = P4.defPose(s); resetIds(); const dsv = scoped(simD(d.pz, GER, t, 1).svg);
  w += `<g transform="translate(${f2(-camX)} 0) translate(${f2(d.x)} ${G - 26}) scale(-0.92 0.92) translate(-500 ${-G})"><ellipse cx="500" cy="${G}" rx="150" ry="14" fill="#173a18" fill-opacity="0.4"/>${dsv}</g>`;
  // Šuker + bola
  const p = P4.heroPose(s); resetIds(); const c = sim4(p, SUKER, t, s < 72 ? 0.4 : 1, P4.heroPose(Math.max(0, s - 1.5)));
  const b = P4.ballPos(s);
  let trail = ""; if (b.fly) for (let k = 1; k <= 5; k++) { const q = P4.ballPos(s - k * 0.4).p; trail += `<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(46 * (1 - k * 0.13))}" fill="#fff3c4" fill-opacity="${f2(0.35 - k * 0.06)}"/>`; }
  w += `<g transform="translate(${f2(-camX)} 0)"><ellipse cx="${f2(c.hip[0])}" cy="${G + 4}" rx="150" ry="15" fill="#173a18" fill-opacity="0.45"/><ellipse cx="${f2(b.p[0])}" cy="${G + 2}" rx="40" ry="6" fill="#173a18" fill-opacity="${f2(clamp(0.45 - (G - 46 - b.p[1]) / 500))}"/>${scoped(c.svg)}${trail}${ballSvg(b.p, 46, b.spin, b.sq ?? 1, b.ang ?? 0)}</g>`;
  // tremida no contato (3 quadros, decai)
  const sh = s >= 81 && s < 84 ? (1 - (s - 81) / 3) * 8 : 0;
  let out = `<g transform="translate(${f2(1080 + sh)} ${f2(sh * 0.4)}) scale(-1 1)">${w}</g><rect width="1080" height="1920" fill="url(#vig)"/>`;
  return out + text(3, l - 8, { style: "wipe" });
}

// ---------------- plano 5 · seis bolas de ouro, uma por batida; a Chuteira de Ouro se desenha ----------------
const BALLS6 = [[-330, 1772, 0], [330, 1766, 1], [-210, 1812, 2], [210, 1808, 3], [-90, 1836, 4], [90, 1834, 5]];
const BOOT = "M-19,-17 C-25,-8 -27,6 -24,19 L64,19 C71,19 75,15 74,10 C72,2 62,-3 50,-6 C38,-9 28,-14 21,-21 C15,-25 8,-24 4,-20 C-3,-17 -12,-16 -19,-17 Z";
const sim5 = makeSim();
function plane5(l, t) {
  let s = `<rect width="1080" height="1920" fill="#07090d"/><ellipse cx="540" cy="900" rx="900" ry="1100" fill="#16233a" fill-opacity="0.55"/>`;
  const r = rng(5); for (let i = 0; i < 26; i++) { const x = r() * 1080, y = 120 + r() * 900, rr = 10 + r() * 34; s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(rr)}" fill="#fff1c8" fill-opacity="${f2(0.05 + 0.05 * Math.sin(t * 1.5 + i))}"/>`; }
  s += `<path d="M0,1560 L1080,1560 L1080,1920 L0,1920 Z" fill="#0d1118"/><ellipse cx="540" cy="1780" rx="470" ry="90" fill="#ffe7a8" fill-opacity="0.12"/>`;
  // ele de costas (ŠUKER 9 inteiro), respirando
  resetIds(); const br = Math.sin((2 * Math.PI * t) / 2.4), open = spring((l - 100) / 24, 2.2, 0.6) * (l >= 100 ? 1 : 0), push = 1 + 0.05 * E.io(l / 120);
  s += `<g transform="translate(540 1200) scale(${f2(push)}) translate(-540 -1200)">`;
  s += `<g transform="translate(0 210)"><ellipse cx="540" cy="1562" rx="130" ry="18" fill="#000" fill-opacity="0.55"/>${scoped(view("back", { bob: br * 2 - 8 * open, armL: [14 + br + 60 * open, 8 + 10 * open], armR: [14 - br + 60 * open, 8 + 10 * open], handL: "fist", handR: "fist" }, SUKER))}</g>`;
  // bolas: caem 10 quadros, pousam na batida (amassam), quicam e assentam
  BALLS6.forEach(([dx, y, i]) => { const land = 12 + i * 12, tf = l - land;
    if (tf < -10) return;
    let yy, sq = 1; if (tf < 0) { const u = (tf + 10) / 10; yy = -120 + (y - 46 + 120) * u * u; } else { const bounce = 34 * Math.exp(-tf / 6) * Math.abs(Math.sin(tf * 0.42)); yy = y - 46 - bounce; sq = tf < 2 ? 0.74 : tf < 5 ? 1.12 : 1; }
    s += `<ellipse cx="${540 + dx}" cy="${y}" rx="${f2(44 * clamp((tf + 10) / 10))}" ry="8" fill="#000" fill-opacity="0.45"/>` + ballSvg([540 + dx, yy], 46, tf * 8, sq, 0, true);
    if (tf >= 0 && tf < 14) { const u = tf / 14; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, rr = 50 + 90 * E.out(u); s += `<path d="${star(540 + dx + Math.cos(a) * rr, y - 46 + Math.sin(a) * rr * 0.7, 12 * (1 - u))}" fill="#fff2b8" fill-opacity="${f2(1 - u)}"/>`; } } });
  // Chuteira de Ouro: desenhada em linha (traço que avança), depois preenche em dourado
  const draw = clamp((l - 76) / 26), fill = E.out((l - 100) / 10);
  if (draw > 0) { const len = 900;
    s += `<g transform="translate(470 860) scale(4.4)"><path d="${BOOT}" fill="#f4c542" fill-opacity="${f2(fill)}" stroke="#f4c542" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${f2(len * (1 - E.io(draw)))}"/>` +
      `<path d="M-24,14 L71,14" stroke="#fff3c4" stroke-width="1" stroke-opacity="${f2(fill)}"/>` + [-18, 0, 36, 54].map((x) => `<path d="M${x},20 L${x + 8},20 L${x + 7},25 L${x + 1},25 Z" fill="#c9941e" fill-opacity="${f2(fill)}"/>`).join("") + `</g>`;
    if (fill > 0) s += `<ellipse cx="625" cy="855" rx="${f2(260 + 40 * fill)}" ry="160" fill="url(#glow)" fill-opacity="${f2(0.35 * fill)}"/>`; }
  s += `</g><rect width="1080" height="1920" fill="url(#vig)"/>`;
  return s + text(4, l - 4, { style: "ink" });
}

// ---------------- plano 6 · pódio com o bronze → a medalha sobe e vira o emblema ----------------
// medalha: a fita nasce nos lados da base do pescoço (sobre a gola), desce em curva pelo peito e prende no aro;
// o disco fica no alto do peito com sombra de contato na camisa e balança com atraso em relação ao corpo
const MED_Y = -15; // centro do disco em relação a cy
function medal(cx, cy, o = {}) {
  const top = cy - 124, my = cy + MED_Y, sw = o.swing ?? 0;
  // cada lado: a ponta de cima deita no ombro (corte inclinado e sombreada, como se passasse por trás do pescoço)
  const strip = (sx) => `<path d="M${cx + sx * 42},${top + 4} C${cx + sx * 34},${top + 34} ${cx + sx * 24},${my - 50} ${cx + sx * 11},${my - 33} L${cx + sx * 3},${my - 36} C${cx + sx * 13},${my - 52} ${cx + sx * 21},${top + 30} ${cx + sx * 27},${top - 4} Z" fill="#d2142c" stroke="#8e0c1d" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M${cx + sx * 35},${top + 1} C${cx + sx * 28},${top + 32} ${cx + sx * 19},${my - 51} ${cx + sx * 7},${my - 35}" fill="none" stroke="#f4f2ec" stroke-width="3"/>` +
    `<path d="M${cx + sx * 27},${top - 4} L${cx + sx * 42},${top + 4} L${cx + sx * 39},${top + 18} L${cx + sx * 25},${top + 12} Z" fill="#4a0610" fill-opacity="0.45"/>`;
  let s = `<g transform="rotate(${f2(sw)} ${cx} ${top})">` +
    `<path d="M${cx - 2},${top + 6} C${cx - 4},${my - 40} ${cx + 10},${my - 20} ${cx + 6},${my + 6}" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="10" stroke-linecap="round"/>` + strip(-1) + strip(1) +
    `<rect x="${cx - 9}" y="${my - 40}" width="18" height="10" rx="3" fill="#b9773b" stroke="#7a4a1e" stroke-width="2.5"/>`;
  if (!o.noDisc) s += `<circle cx="${cx + 5}" cy="${my + 6}" r="35" fill="#000" fill-opacity="0.28"/>` +
    `<circle cx="${cx}" cy="${my}" r="34" fill="#b9773b" stroke="#7a4a1e" stroke-width="4"/><circle cx="${cx}" cy="${my}" r="22" fill="none" stroke="#e5a96b" stroke-width="3"/><circle cx="${cx - 10}" cy="${my - 12}" r="7" fill="#f6d3a8" fill-opacity="0.7"/>`;
  return s + `</g>`;
}
function plane6(l, t) {
  let s = "";
  const fly = E.io(clamp((l - 86) / 14)), dim = E.io(clamp((l - 86) / 12));
  if (l < 104) { // pódio: comemoração, push-in lento; a partir de 86 escurece e a medalha dele sobe
    const zoom = 1 + 0.06 * E.io(l / 86), up = l >= 12;
    let w = `<rect width="1080" height="1920" fill="#07090d"/><ellipse cx="540" cy="700" rx="760" ry="900" fill="#1d2a44" fill-opacity="0.6"/>`;
    const r = rng(31); for (let i = 0; i < 70; i++) { const x = r() * 1080, sp = 60 + r() * 80, y = ((r() * 1900 + l * sp / FPS * 4) % 1900), c = ["#d2142c", "#f4f2ec", "#1d3f94"][i % 3];
      w += `<rect x="${f2(x + 14 * Math.sin(t * 2 + i))}" y="${f2(y)}" width="12" height="7" fill="${c}" transform="rotate(${f2((t * 200 + i * 40) % 360)} ${f2(x)} ${f2(y)})"/>`; }
    w += `<rect x="90" y="1600" width="900" height="320" fill="#5a3b22"/><rect x="90" y="1600" width="900" height="16" fill="#b9773b"/><text x="540" y="1830" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="900" font-size="200" fill="#b9773b">3</text>`;
    for (const [dx, M, sc] of [[-300, TM1, 0.86], [300, ASA, 0.86], [0, SUKER, 0.92]]) { resetIds();
      const lift = up ? spring((l - 12) / 24, 2.2, 0.55) : 0, arms = 8 + 140 * lift, br = Math.sin((2 * Math.PI * t) / 2.4 + dx);
      w += `<g transform="translate(${540 + dx} 1600) scale(${sc}) translate(-540 -1560)">${scoped(view("front", { armL: [arms + 4 * br, 10 + 4 * lift], armR: [arms - 4 * br, 10 + 4 * lift], handL: lift > 0.4 ? "fist" : "relax", handR: lift > 0.4 ? "fist" : "relax", bob: -6 * lift + 2 * br, face: { eyes: lift > 0.4 ? "happy" : "open", mouth: lift > 0.4 ? "grin" : "smile", brow: 1 } }, M))}${medal(540, 1080 + (-6 * lift + 2 * br), { noDisc: dx === 0 && l >= 86, swing: 7 * (lift - (up ? spring((l - 15) / 24, 2.2, 0.55) : 0)) * -1 + 1.5 * Math.sin(t * 2.6 + dx) })}</g>`; }
    s += `<g transform="translate(540 1420) scale(${f2(zoom)}) translate(-540 -1420)">${w}</g>`;
    if (dim > 0) s += `<rect width="1080" height="1920" fill="#07090d" fill-opacity="${f2(dim)}"/>`;
  } else s += `<rect width="1080" height="1920" fill="#07090d"/>`;
  // a medalha de bronze dele sobe em arco até o centro, cresce e some enquanto o emblema se desenha
  if (l >= 86) { const z = 1 + 0.06, y0 = 1420 + z * (1600 + 0.92 * (1080 - 6 + MED_Y - 1560) - 1420), x = 540 + 60 * Math.sin(Math.PI * fly), y = y0 + (900 - y0) * fly, sc = 0.92 * z * (1 + 2.2 * fly), op = 1 - E.in(clamp((l - 100) / 10));
    if (op > 0.01) s += `<g opacity="${f2(op)}" transform="translate(${f2(x)} ${f2(y)}) scale(${f2(sc)})"><circle r="34" fill="#b9773b" stroke="#7a4a1e" stroke-width="4"/><circle r="22" fill="none" stroke="#e5a96b" stroke-width="3"/><circle cx="-10" cy="-12" r="7" fill="#f6d3a8" fill-opacity="0.7"/></g>`; }
  if (l >= 96) s += emblem(540, 900, 250, l - 99, { word: "FOOTBALL MYTHOS" });
  s += `<rect width="1080" height="1920" fill="url(#vig)"/>`;
  return s + (l < 96 ? text(5, l - 4, { style: "blur", out: 90 }) : "");
}

export let P3DIR = null; export const setP3 = (d) => { P3DIR = d; };
function plane3(l, t) {
  // chicote entre ataques (quadros 45–50 e 93–98): borrão horizontal que sobe e desce
  const wd = Math.max(0, ...[48, 96].map((c) => 1 - Math.abs(l + 0.5 - c) / 3.5)), bl = Math.round(34 * wd);
  let s = P3DIR ? `<g${bl > 0 ? ` filter="url(#whip${bl})"` : ""}><image href="${P3DIR}/f${String(l).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/></g>` : `<rect width="1080" height="1920" fill="#2f6a2c"/>`;
  s += `<rect x="0" y="900" width="1080" height="1020" fill="url(#fadeDown)"/>`; // escurece embaixo para o texto ler sobre o gramado
  return s + scoreboard(l) + text(2, l - 4, { style: "blur", y: 1070, size: 112 });
}
// placar: 1–0, 2–0, 3–0 a cada gol (gols nos quadros locais 36, 84, 132 = batidas)
export const GOALS3 = [36, 84, 132];
function scoreboard(l) {
  const n = GOALS3.filter((g) => l >= g).length, last = Math.max(...GOALS3.filter((g) => l >= g), -99), pop = l - last < 12 ? 1 + 0.18 * (1 - spring((l - last) / 24, 2.6, 0.5)) * Math.exp(-(l - last) / 8) : 1;
  const x = 120, y = 300, w = 520;
  return `<g filter="url(#fmShadow)"><rect x="${x}" y="${y}" width="${w}" height="120" rx="14" fill="#0a0b0d" fill-opacity="0.82"/>` +
    `<text x="${x + 32}" y="${y + 82}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="58" fill="#fff">CRO</text>` +
    `<g transform="translate(${x + w / 2} ${y + 60}) scale(${f2(pop)})"><text x="0" y="24" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="900" font-size="78" fill="${LIME}">${n}–0</text></g>` +
    `<text x="${x + w - 32}" y="${y + 82}" text-anchor="end" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="58" fill="#fff">GER</text></g>`;
}
export function frame(f) {
  const t = f / FPS;
  let body = "";
  if (f < 72) body = plane1(f, t);
  else if (f < 192) body = plane2(f - 72, t);
  else if (f < 336) body = plane3(f - 192, t);
  else if (f < 480) { body = plane4(f - 336, t); if (f < 342) { const u = E.out((f - 336) / 6), sc = 1.3 - 0.3 * u, b = f < 339 ? 8 : 4; body = `<g filter="url(#zoomBlur${b})" transform="translate(540 960) scale(${f2(sc)}) translate(-540 -960)">${body}</g>`; } }
  else if (f < 600) body = plane5(f - 480, t);
  else body = plane6(f - 600, t);
  // passagem 5 → 6: faixa de brilho dourado em diagonal (vem do brilho da chuteira)
  if (f >= 592 && f < 606) { const u = (f - 592) / 14, x = -900 + 2400 * E.io(u); body += `<path d="M${f2(x)},-200 L${f2(x + 520)},-200 L${f2(x - 280)},2120 L${f2(x - 800)},2120 Z" fill="#fff0c0" fill-opacity="${f2(0.95 * Math.sin(Math.PI * u))}"/>`; }
  // clarão de passagem túnel → campo: sobe em 6 quadros, desce em 8
  const fl = f < 186 ? 0 : f <= 192 ? E.io((f - 186) / 6) : f <= 200 ? 1 - E.io((f - 192) / 8) : 0;
  if (fl > 0) body += `<rect width="1080" height="1920" fill="#fffaf0" fill-opacity="${f2(fl)}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${FMDEFS}${JDEFS}</defs>${body}</svg>`;
}

// uso: node video_cro98.mjs pasta inicio-fim
if ((process.argv[1] ?? "").endsWith("video_cro98.mjs")) {
  const { writeFileSync, mkdirSync } = await import("fs");
  const dir = process.argv[2] || "v1frames"; mkdirSync(dir, { recursive: true });
  const [a, b] = (process.argv[3] || "0-719").split("-").map(Number), list = process.argv[4] ? process.argv[4].split(",").map(Number) : null;
  for (const f of list ?? Array.from({ length: b - a + 1 }, (_, i) => a + i)) writeFileSync(`${dir}/f${String(f).padStart(4, "0")}.svg`, frame(f));
}
export { runPose, shiftPose, HIP0, ballSvg, stadiumSide, medal };
