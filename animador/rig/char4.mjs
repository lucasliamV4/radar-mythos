import { hairStyled, beardStyled } from "./hair.mjs";
// Personagem v2 — peças vetoriais que se completam (contorno contínuo nas articulações)
// Todas as formas em coordenadas do mundo, só com comandos absolutos M L Q C Z (importa limpo no Figma).
export const L = { thigh: 172, shin: 168, torso: 232, up: 116, fore: 104 };
export const LIGHT = norm([0.62, -0.78]);
const D2R = Math.PI / 180;
export function norm(v) { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
export const rot = (v, deg) => { const a = deg * D2R, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const along = (deg, len) => rot([0, len], deg);
export const boneAng = (v) => Math.atan2(-v[0], v[1]) / D2R;
export const f2 = (x) => Math.round(x * 100) / 100;
const P = (p) => `${f2(p[0])},${f2(p[1])}`;

// transforma todos os pontos de um caminho absoluto (M L Q C Z)
export function tp(d, fn) {
  const tok = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g); const out = []; let i = 0;
  while (i < tok.length) {
    const t = tok[i];
    if (/[MLQCZ]/.test(t)) { out.push(t); i++; continue; }
    out.push(P(fn([+tok[i], +tok[i + 1]]))); i += 2;
  }
  return out.join(" ");
}
export const place = (d, o, deg, sx = 1, sy = 1) => tp(d, (p) => add(o, rot([p[0] * sx, p[1] * sy], deg)));
const shift = (d, v) => tp(d, (p) => add(p, v));
const K = 0.5523;
export function circle(c, r) { // sentido anti-horário na tela, igual aos segmentos
  const [x, y] = c;
  return `M${P([x + r, y])} C${P([x + r, y - r * K])} ${P([x + r * K, y - r])} ${P([x, y - r])} C${P([x - r * K, y - r])} ${P([x - r, y - r * K])} ${P([x - r, y])} ` +
    `C${P([x - r, y + r * K])} ${P([x - r * K, y + r])} ${P([x, y + r])} C${P([x + r * K, y + r])} ${P([x + r, y + r * K])} ${P([x + r, y])} Z`;
}
// membro afunilado com pontas redondas e leve volume de músculo (bulge)
export function seg(a, b, w0, w1, bulge = 0) {
  const d = norm(sub(b, a)), n = [-d[1], d[0]], r0 = w0 / 2, r1 = w1 / 2, m = mul(add(a, b), 0.5), rm = (r0 + r1) / 2;
  const A1 = add(a, mul(n, r0)), A2 = add(a, mul(n, -r0)), B1 = add(b, mul(n, r1)), B2 = add(b, mul(n, -r1));
  const T1 = add(b, mul(d, r1)), T0 = add(a, mul(d, -r0));
  return `M${P(A1)} Q${P(add(m, mul(n, rm + bulge)))} ${P(B1)} C${P(add(B1, mul(d, r1 * K)))} ${P(add(T1, mul(n, r1 * K)))} ${P(T1)} ` +
    `C${P(add(T1, mul(n, -r1 * K)))} ${P(add(B2, mul(d, r1 * K)))} ${P(B2)} Q${P(add(m, mul(n, -(rm + bulge))))} ${P(A2)} ` +
    `C${P(add(A2, mul(d, -r0 * K)))} ${P(add(T0, mul(n, -r0 * K)))} ${P(T0)} C${P(add(T0, mul(n, r0 * K)))} ${P(add(A1, mul(d, -r0 * K)))} ${P(A1)} Z`;
}
const BIG = "M-3000,-3000 L4000,-3000 L4000,4000 L-3000,4000 Z";

// ---------------- pintura ----------------
let uid = 0; export const resetIds = () => { uid = 0; };
export const id = (p) => `${p}${uid++}`;
// meia-lua de sombra e de luz para UMA forma (par-ímpar com a cópia deslocada)
function crescents(d, sh, sho, rim, rimo, s = 12, r = 4, soft = false) {
  const c = id("clip"), l = LIGHT;
  return `<clipPath id="${c}"><path d="${d}"/></clipPath>` +
    `<g clip-path="url(#${c})">` + (soft ? [-7, -3.5, 0, 3.5, 7] : [0]).map((k) => `<path id="${id("sombra")}" d="${BIG} ${shift(d, mul(l, s + k))}" fill-rule="evenodd" fill="${sh}" fill-opacity="${f2(sho / (soft ? 5 : 1))}"/>`).join("") + // soft = borda da sombra em degraus finos (efeito de desfoque)
    
    (rim ? `<path id="${id("luz")}" d="${BIG} ${shift(d, mul(l, -r))}" fill-rule="evenodd" fill="${rim}" fill-opacity="${rimo}"/>` : "") + `</g>`;
}
// forma simples: cor + sombra + luz + contorno
export function solid(name, d, m, o = {}) {
  return `<g id="${id(name)}"><path d="${d}" fill="${m.base}"/>${o.inner ?? ""}${crescents(d, m.shc ?? "#3b2147", m.sho ?? 0.26, m.rim, m.rimo ?? 0.5, o.s, o.r, o.soft)}` +
    (o.line === false ? "" : `<path d="${d}" fill="none" stroke="${m.line}" stroke-width="${o.lw ?? 3.2}" stroke-linejoin="round"/>`) + `</g>`;
}
// várias peças da MESMA cor que viram uma só silhueta: contorno por trás + cor + sombra de célula juntas
// deixa todos os sub-caminhos girando no mesmo sentido (peças espelhadas saem invertidas e alguns leitores de SVG
// subtraem em vez de somar quando o sentido difere dentro de um mesmo recorte)
export function sameWinding(d) {
  const tok = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g), subs = []; let i = 0, cmd = "M", cur = null, sub = null;
  const num = () => [+tok[i++], +tok[i++]];
  while (i < tok.length) {
    if (/[MLQCZ]/.test(tok[i])) { cmd = tok[i++]; if (cmd === "Z") continue; }
    if (cmd === "M") { cur = num(); sub = { start: cur, segs: [] }; subs.push(sub); cmd = "L"; }
    else if (cmd === "L") { const p1 = num(); sub.segs.push({ from: cur, c: [], to: p1 }); cur = p1; }
    else if (cmd === "Q") { const q = num(), p1 = num(); sub.segs.push({ from: cur, c: [q], to: p1 }); cur = p1; }
    else { const c1 = num(), c2 = num(), p1 = num(); sub.segs.push({ from: cur, c: [c1, c2], to: p1 }); cur = p1; }
  }
  return subs.map((sb) => {
    const poly = [sb.start, ...sb.segs.flatMap((g) => [...g.c, g.to])]; let A = 0;
    for (let k = 0; k < poly.length; k++) { const p = poly[k], q = poly[(k + 1) % poly.length]; A += p[0] * q[1] - q[0] * p[1]; }
    const segs = A >= 0 ? sb.segs : sb.segs.slice().reverse().map((g) => ({ from: g.to, c: g.c.slice().reverse(), to: g.from }));
    return `M${P(segs[0].from)} ` + segs.map((g) => (g.c.length === 2 ? "C" : g.c.length === 1 ? "Q" : "L") + [...g.c, g.to].map(P).join(" ")).join(" ") + " Z";
  }).join(" ");
}
export function fused(name, parts, m, o = {}) {
  parts = parts.map(sameWinding);
  const union = parts.join(" "), c = id("clip"), lw = o.lw ?? 3.2;
  if (o.s === 0) return `<g id="${id(name)}"><g id="${id("contorno")}">${parts.map((d) => `<path d="${d}" fill="${m.line}" stroke="${m.line}" stroke-width="${2 * lw}" stroke-linejoin="round"/>`).join("")}</g>` +
    `<g id="${id("cor")}">${parts.map((d) => `<path d="${d}" fill="${m.base}"/>`).join("")}</g>${o.inner ?? ""}</g>`;
  return `<g id="${id(name)}">` +
    `<g id="${id("contorno")}">${parts.map((d) => `<path d="${d}" fill="${m.line}" stroke="${m.line}" stroke-width="${2 * lw}" stroke-linejoin="round"/>`).join("")}</g>` +
    `<clipPath id="${c}">${parts.map((d) => `<path d="${d}"/>`).join("")}</clipPath>` +
    `<g clip-path="url(#${c})"><path d="${BIG}" fill="${m.sh}"/>${parts.map((d) => `<path d="${shift(d, mul(LIGHT, o.s ?? 12))}" fill="${m.base}"/>`).join("")}${o.inner ?? ""}</g></g>`;
}

// cabelo (todas as vistas): cada cacho da silhueta ganha um arco achatado concêntrico a ele (segue exatamente a curvatura),
// anéis internos repetem a lógica apontando para fora do centro, e a luz é uma meia-lua nos cachos virados para o sol.
// arco de círculo em cúbicas (a0→a1 em radianos), sem o "M" inicial
function arcSegs(c, r, a0, a1) {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 3))), da = (a1 - a0) / n, k = (4 / 3) * Math.tan(da / 4); let out = "";
  for (let i = 0; i < n; i++) { const u = a0 + i * da, v = u + da, p0 = [c[0] + r * Math.cos(u), c[1] + r * Math.sin(u)], p1 = [c[0] + r * Math.cos(v), c[1] + r * Math.sin(v)];
    out += ` C${P([p0[0] - k * r * Math.sin(u), p0[1] + k * r * Math.cos(u)])} ${P([p1[0] + k * r * Math.sin(v), p1[1] - k * r * Math.cos(v)])} ${P(p1)}`; }
  return out;
}
// meia-lua de verdade: forma fechada com as duas pontas afinando até zero (arco de fora do cacho + arco de dentro mais aberto)
export function lune(c, r, phi, half = 1.05, t = 6) {
  const c0 = Math.cos(half); t = Math.min(t, 0.62 * r * (1 - c0));
  const k = (2 * r * t - t * t) / (2 * (r * (1 - c0) - t)), c2 = [c[0] - Math.cos(phi) * k, c[1] - Math.sin(phi) * k], R2 = r - t + k;
  const p0 = [c[0] + r * Math.cos(phi - half), c[1] + r * Math.sin(phi - half)], p1 = [c[0] + r * Math.cos(phi + half), c[1] + r * Math.sin(phi + half)];
  const b0 = Math.atan2(p0[1] - c2[1], p0[0] - c2[0]), b1 = Math.atan2(p1[1] - c2[1], p1[0] - c2[0]);
  let d1 = b1 - b0; while (d1 > Math.PI) d1 -= 2 * Math.PI; while (d1 < -Math.PI) d1 += 2 * Math.PI;
  return `M${P(p0)}${arcSegs(c, r, phi - half, phi + half)}${arcSegs(c2, R2, b0 + d1, b0)} Z`;
}
export function hairDeco(circs, centre, M, o = {}) {
  const ang = (c) => Math.atan2(c[1] - centre[1], c[0] - centre[0]), LA = Math.atan2(LIGHT[1], LIGHT[0]);
  // a meia-lua só é cortada onde encosta num cacho vizinho (recorte só quando realmente cruza)
  const piece = (i, phi, fill, op) => {
    const { c, r } = circs[i], d = lune(c, r - 0.5, phi);
    const hit = circs.filter((q, j) => j !== i && [-0.9, -0.45, 0, 0.45, 0.9].some((u) => Math.hypot(c[0] + r * Math.cos(phi + u) - q.c[0], c[1] + r * Math.sin(phi + u) - q.c[1]) < q.r - 1));
    let inner = `<path d="${d}" fill="${fill}" fill-opacity="${f2(op)}"/>`;
    for (const q of hit) { const cl = id("clip"); inner = `<clipPath id="${cl}"><path d="${BIG} ${circle(q.c, q.r)}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${cl})">${inner}</g>`; }
    return inner;
  };
  let lights = "", shadows = "";
  circs.forEach(({ c }, i) => {
    const t = ang(c), dot = Math.cos(t) * LIGHT[0] + Math.sin(t) * LIGHT[1];
    if (dot > 0.3) lights += piece(i, LA, M.hair.rim, 0.3 + 0.35 * dot);               // cachos virados para o sol: meia-lua clara do lado da luz
    else if (dot < -0.3) shadows += piece(i, LA + Math.PI, "#150a07", 0.35 + 0.3 * -dot); // cachos contra a luz: meia-lua escura do lado oposto
  });
  // volume no miolo: 2–3 meias-luas escuras (lado contra a luz de cachos internos) e 1–2 claras
  for (const [x, y, r, light] of o.inner ?? []) {
    const c = [x, y]; (light ? (lights += `<path d="${lune(c, r, LA, 0.95, 5)}" fill="${M.hair.rim}" fill-opacity="0.34"/>`) : (shadows += `<path d="${lune(c, r, LA + Math.PI, 1.0, 6)}" fill="#150a07" fill-opacity="0.42"/>`));
  }
  return `<g id="${id("cabelo_luz")}">${lights}</g><g id="${id("cabelo_sombra")}">${shadows}</g>`;
}
// (antigo) cabelo: sem espirais — arcos semicirculares suaves (sugerem os cachos) + luz desfocada, tudo recortado na massa do cabelo
export function hairTexture(parts, arcs, lights, M, T) {
  const c = id("clip"), gr = id("luz");
  const arc = (r) => `M${-r},2 C${-r},${f2(-r * 1.25)} ${r},${f2(-r * 1.25)} ${r},2`;
  // luz suave: degradê radial que some nas bordas (equivale a um desfoque, e importa limpo no Figma)
  return `<radialGradient id="${gr}"><stop offset="0" stop-color="${M.hair.rim}" stop-opacity="0.55"/><stop offset="0.5" stop-color="${M.hair.rim}" stop-opacity="0.22"/><stop offset="1" stop-color="${M.hair.rim}" stop-opacity="0"/></radialGradient>` +
    `<g id="${id("cabelo_textura")}">` + // sem recorte: luzes e arcos já ficam dentro da massa
    lights.map(([x, y, rx, ry]) => `<path d="${T(circle([0, 0], 1).replace(/[-\d.]+,[-\d.]+/g, (m) => { const [u, v] = m.split(",").map(Number); return `${f2(u * rx * 1.7)},${f2(v * ry * 1.7)}`; }), x, y, 0)}" fill="url(#${gr})"/>`).join("") +
    arcs.map(([d, w]) => `<path d="${T(d, 0, 0, 0)}" fill="none" stroke="#120806" stroke-width="${w}" stroke-opacity="0.07" stroke-linecap="round"/>`).join("") + `</g>`; // sombras largas e quase imperceptíveis, no sentido do volume
}
// ---------------- materiais ----------------
export const LUCA = {
  skin: { base: "#b9774f", sh: "#94583a", line: "#6e3b28", rim: "#f6cba4", rimo: 0.55, shc: "#4a1f22", sho: 0.28 },
  hair: { base: "#3a231a", sh: "#26150f", line: "#1a0d09", rim: "#8a5a3c", rimo: 0.6 },
  jersey: { base: "#f7f6f1", stripe: "#79b8e6", line: "#56728c", trim: "#1d1f26", shc: "#1d3550", sho: 0.22, rim: "#ffffff", rimo: 0.5, stripes: [-44, 2, 48], sw: 25 },
  shorts: { base: "#23262f", sh: "#15171c", line: "#0b0c10", rim: "#8b93a8", rimo: 0.45, shc: "#000", sho: 0.35, trim: "#79b8e6" },
  sock: { base: "#f4f3ee", sh: "#c9ced6", line: "#8f98a3", band: "#79b8e6" },
  boot: { base: "#1b1b21", line: "#000", rim: "#c9d2e0", rimo: 0.5, shc: "#000", sho: 0.4, sole: "#e9e9ef" },
  eye: "#2a1a14", mouth: "#5a2418", tongue: "#d9655d", blush: "#e0706a",
};

// ---------------- mão articulada (local: punho em 0,0, dedos ao longo de +y, frente/polegar = +x) ----------------
// cada dedo = 2 segmentos (como o braço); dobrar = encurtar em perspectiva (vista das costas da mão) + girar um pouco
const FING = [ // [x da base, largura, falange 1, falange 2, abertura]
  [-10, 7.5, 10, 9, 8], [-3.5, 8.5, 13, 11, 3], [3.5, 9, 14, 12, -3], [10.5, 8.5, 13, 11, -8],
];
export const HANDPOSE = {
  open: { curl: [0.15, 0.1, 0.1, 0.15], spread: 0.5, th: [-30, -12], thFront: false },
  relax: { curl: [0.45, 0.35, 0.3, 0.25], spread: 0.2, th: [-16, -6], thFront: false },
  fist: { curl: [1, 1, 1, 1], spread: 0, th: [-22, 50], thFront: true },
  thumbsUp: { curl: [1, 1, 1, 1], spread: 0, th: [-92, -10], thFront: true },
  point: { curl: [1, 1, 1, 0], spread: 0, th: [-55, 30], thFront: true },
};
export function handParts(hp) {
  const fingers = [], seps = [], ends = [];
  FING.forEach(([x, w, l1, l2, sp], i) => {
    const c = hp.curl[i], ang1 = sp * hp.spread - 4 * c, a0 = [x, 27];
    const len1 = l1 * (1 - 0.5 * c), len2 = l2 * (1 - 0.8 * c);
    const j = add(a0, along(ang1, len1)), t = add(j, along(ang1 - 18 * c, len2));
    fingers.push(seg(a0, j, w, w * 0.95, 0.4) + " " + seg(j, t, w * 0.95, w * 0.86, 0.3));
    ends.push({ a0, j, t, w });
  });
  // divisão = linha no vão entre dois dedos vizinhos: do nó (dentro da palma) até a altura da ponta do dedo mais curto
  for (let i = 1; i < ends.length; i++) { const A = ends[i - 1], B = ends[i], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const b0 = mid(A.a0, B.a0), m1 = mid(A.j, B.j), t1 = mid(A.t, B.t), e = [m1[0] + (t1[0] - m1[0]) * 0.55, m1[1] + (t1[1] - m1[1]) * 0.55];
    seps.push(`M${P([b0[0], b0[1] - 2])} Q${P(m1)} ${P(e)}`); }
  const palm = "M-12,0 C-15,10 -16,22 -15,30 L15,30 C16,22 15,10 12,0 C6,-3 -6,-3 -12,0 Z";
  const m0 = [7, 3], tb = [13, 15], tj = add(tb, along(hp.th[0], 12)), tt = add(tj, along(hp.th[0] + hp.th[1], 11));
  const thumb = [seg(m0, tb, 13, 11.5, 0.5), seg(tb, tj, 11, 10, 0.5), seg(tj, tt, 10, 8.5, 0.4)];
  return { palm, fingers, seps, thumb, thFront: hp.thFront };
}

// ---------------- orelha, nariz, boca, olhos (local da cabeça: centro 0,0, olhando para +x) ----------------
const EAR = {
  outer: "M-22,-17 C-34,-26 -53,-17 -53,2 C-53,16 -45,27 -34,25 C-28,24 -24,19 -22,12 Z",
  edge: "M-22,-17 C-34,-26 -53,-17 -53,2 C-53,16 -45,27 -34,25 C-29,24 -25,20 -23,14",
  inner: "M-27,-10 C-37,-15 -46,-7 -45,4 C-44,11 -39,16 -33,14",
  concha: "M-30,-5 C-38,-8 -42,0 -41,6 C-40,11 -35,13 -32,9 C-30,5 -29,-1 -30,-5 Z",
};
const NOSE = { tip: "M43,4 C45,-2 52,-4 56,2 C60,7 61,13 58,16 C54,20 47,19 44,16 C41,13 41,8 43,4 Z", nostril: "M48,15 C50,17 53,17 55,15", bridge: "M41,-12 C43,-6 44,-2 44,3" };
const FACE = "M-70,-20 C-72,-75 -30,-95 8,-92 C52,-90 78,-58 79,-14 C80,8 76,28 68,44 C62,57 50,68 34,71 C22,73 8,73 -6,69 C-28,64 -46,58 -57,43 C-66,32 -70,10 -70,-20 Z";
export const MOUTH = { smile: { w: 16, open: 0, s: 1, teeth: 0 }, press: { w: 13, open: 0, s: -0.15, teeth: 0 }, o: { w: 8, open: 0.55, s: 0, teeth: 0 }, grin: { w: 21, open: 0.8, s: 1, teeth: 1 }, open: { w: 15, open: 0.5, s: 0.7, teeth: 0 } };
const MOUTHS = {
  sad: { d: "M28,43 Q44,33 60,43", type: "line" },
  smile: { d: "M28,36 Q44,47 60,36", type: "line" },
  press: { d: "M31,40 Q45,38 58,39", type: "line" },
  o: { d: "M38,40 C38,32 54,32 54,40 C54,50 38,50 38,40 Z", type: "fill", tongue: "M41,46 C43,43 49,43 51,46 C49,49 43,49 41,46 Z" },
  grin: { d: "M24,31 C36,35 52,34 66,29 C64,46 56,58 42,58 C30,58 24,46 24,31 Z", type: "fill", teeth: "M26,32 C38,36 52,35 64,30 L63,38 C50,41 38,41 27,39 Z", tongue: "M32,52 C36,47 48,47 52,52 C48,56 36,56 32,52 Z" },
  open: { d: "M30,36 C38,38 52,38 60,35 C58,48 52,54 45,54 C37,54 31,48 30,36 Z", type: "fill", tongue: "M36,48 C40,45 48,45 52,48 C48,52 40,52 36,48 Z" },
};
const BROW = (b) => ({ // b: -1 franzida, 0 neutra, +1 alegre — forma afunilada cheia
  near: `M0,${f2(-29 - b * 3)} C10,${f2(-34 - b * 4)} 22,${f2(-35 - b * 2 + (b < 0 ? 4 : 0))} 32,${f2(-31 + b * 2 + (b < 0 ? 6 : 0))} C24,${f2(-29 + (b < 0 ? 5 : 0))} 12,${f2(-27 - b * 2)} 0,${f2(-29 - b * 3)} Z`,
  far: `M54,${f2(-33 + (b < 0 ? 5 : 0) - b * 2)} C60,${f2(-37 - b * 2)} 66,${f2(-37 - b * 2)} 72,${f2(-33 - b)} C66,${f2(-33 - b)} 60,${f2(-31 + (b < 0 ? 4 : 0) - b)} 54,${f2(-33 + (b < 0 ? 5 : 0) - b * 2)} Z`,
});

// olho aberto: oval levemente afinado numa das pontas (dir = +1 afina para +x), pálpebra de cima em pele, cílio marcado
// olho: EXATAMENTE o vetor que o Lucas ajustou no Figma (olho esquerdo de quem olha, boneco 1 de frente), sem redesenho.
// Coordenadas relativas ao centro do olho; para o olho do outro lado, só espelha em x. dir = lado de fora do olho (-1 = esquerda, o original).
export const LASH_W = 2; // largura no meio do traço — conferida contra o render do Figma (peso 2, perfil "olho")
const EYE_L = {
  sclera: "M-13,-9.5 C-9.5,-14.17 -0.85,-17.89 6.51,-14.62 C13.86,-11.34 16.21,-5.93 15,3 C13.6,13.36 -14.5,10 -15.5,6 C-16.5,-3 -16,-5.5 -13,-9.5 Z",
  open: "M-12.5,-8.22 C-10,-10 -9.5,-12 1,-12.5 C11.5,-13 16.5,-6.5 15,3 C13.5,12.5 -12.97,12.31 -15.5,6 C-16.5,3.5 -15.36,-4.77 -12.5,-8.22 Z", // parte do olho que a pálpebra deixa à mostra
  lash: "M-15.5,6 C-16.5,-3.5 -18,-13.56 -1,-15.5 C11.91,-16.98 17.5,-8.5 15,3",
  iris: [0, -1, 9.66, 10], pupil: [0, -0.5, 5.52, 6], shine: [3.22, -5, 2.9],
};
// traço com perfil de largura "olho" (o que o Lucas configurou no Figma): começa fino, engrossa no meio e afina de novo.
// SVG não tem traço de largura variável, então vira uma forma preenchida equivalente. wMax = largura no meio.
export function taperStroke(d, wMax) {
  const tok = d.match(/[MLQC]|-?\d*\.?\d+(?:e-?\d+)?/g), pts = []; let i = 0, cur = null, cmd = "M";
  const num = () => [+tok[i++], +tok[i++]];
  const bez = (ps) => { for (let k = 1; k <= 18; k++) { const t = k / 18; let q = ps.map((v) => v.slice()); while (q.length > 1) q = q.slice(1).map((v, j) => [q[j][0] + (v[0] - q[j][0]) * t, q[j][1] + (v[1] - q[j][1]) * t]); pts.push(q[0]); } };
  while (i < tok.length) {
    if (/[MLQC]/.test(tok[i])) cmd = tok[i++];
    if (cmd === "M") { cur = num(); pts.push(cur); cmd = "L"; }
    else if (cmd === "L") { const p1 = num(); bez([cur, p1]); cur = p1; }
    else if (cmd === "Q") { const c = num(), p1 = num(); bez([cur, c, p1]); cur = p1; }
    else { const c1 = num(), c2 = num(), p1 = num(); bez([cur, c1, c2, p1]); cur = p1; }
  }
  const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  const L1 = [], R1 = [];
  pts.forEach((q, k) => { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], t = norm([b[0] - a[0], b[1] - a[1]]), w = wMax * Math.sin(Math.PI * len[k] / (len[len.length - 1] || 1)) / 2;
    L1.push(P([q[0] - t[1] * w, q[1] + t[0] * w])); R1.unshift(P([q[0] + t[1] * w, q[1] - t[0] * w])); });
  return "M" + L1.join(" L") + " L" + R1.join(" L") + " Z";
}
export const FIGMA = !!process.env.FIGMA; // FIGMA=1 → exporta o cílio como traço simples (o perfil de largura é aplicado no próprio Figma)
// traço fino com o perfil "olho" (fino → grosso → fino): dobras de tecido, divisões dos dedos, vincos, olho fechado.
// Na imagem vira forma preenchida; no export para o Figma sai como traço simples com nome "fino…" e recebe o perfil lá.
export function fine(d, color, w, op = 1) {
  return FIGMA ? `<path id="${id("fino")}" d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-opacity="${f2(op)}" stroke-linecap="round"/>`
    : `<path id="${id("fino")}" d="${taperStroke(d, w * 1.15)}" fill="${color}" fill-opacity="${f2(op)}"/>`;
}
export function eyeOpen(H, x, y, sx, dir, look, M, sk) {
  const k = -dir * sx, Tm = (d) => H(tp(d, (q) => [x + q[0] * k, y + q[1]])), ec = id("clip"), oc = id("clip");
  const el = (cx, cy, ax, ay) => circle([0, 0], 1).replace(/[-\d.]+,[-\d.]+/g, (m) => { const [u, v] = m.split(",").map(Number); return `${f2(cx + u * ax)},${f2(cy + v * ay)}`; });
  const lx = look[0] * 0.6, ly = look[1] * 0.6, E = EYE_L;
  return `<g id="${id("olho")}"><path id="${id("palpebra")}" d="${Tm(E.sclera)}" fill="${sk.sh}"/>` + // pálpebra = a forma inteira em tom de pele…
    `<clipPath id="${ec}"><path d="${Tm(E.sclera)}"/></clipPath><g clip-path="url(#${ec})"><path d="${Tm(E.open)}" fill="#ffffff"/>` + // …e por cima a parte aberta, branca
    `<clipPath id="${oc}"><path d="${Tm(E.open)}"/></clipPath><g clip-path="url(#${oc})">` +
    `<path d="${H(el(x + E.iris[0] * k + lx, y + E.iris[1] + ly, E.iris[2] * sx, E.iris[3]))}" fill="#5a3320"/><path d="${H(el(x + E.pupil[0] * k + lx, y + E.pupil[1] + ly, E.pupil[2] * sx, E.pupil[3]))}" fill="${M.eye}"/>` +
    `<path d="${H(circle([x + E.shine[0] * sx + lx, y + E.shine[1] + ly], E.shine[2] * Math.sqrt(sx)))}" fill="#fff"/></g></g>` +
    (FIGMA ? `<path id="${id("cilio")}" d="${Tm(E.lash)}" stroke="${M.eye}" stroke-width="2" fill="none" stroke-linecap="round"/>` : `<path id="${id("cilio")}" d="${taperStroke(Tm(E.lash), LASH_W)}" fill="${M.eye}"/>`) + `</g>`;
}
// ---------------- partes do corpo ----------------
export function arm(name, ar, hand, M, far, clipD) {
  const sk = far ? { ...M.skin, base: shade(M.skin.base, 0.88), sh: shade(M.skin.sh, 0.88) } : M.skin;
  const bk = M.build?.arm ?? 1, upper = seg(ar.sh, ar.el, 33 * bk, 28 * bk, 2.5), fore = seg(ar.el, ar.wr, 28 * bk, 24 * bk, 2);
  const HP = typeof hand === "string" ? HANDPOSE[hand] : hand, H = handParts(HP), HS = 1.25, W = (d) => place(d, ar.wr, ar.a2, HS, HS);
  const palm = W(H.palm), fingers = H.fingers.map(W), thumb = H.thumb.map(W);
  let s = `<g id="${id(name)}">`;
  // braço + antebraço + palma + dedos + POLEGAR = UMA silhueta (o polegar é parte do braço, nunca uma peça solta por cima)
  s += fused("pele", [upper, fore, palm, ...fingers, ...thumb], sk, { s: 10, inner: creaseAt(ar.sh, ar.el, ar.wr, 13, sk.line) });
  if (far) {
    // braço de trás = vemos a PALMA: o polegar aparece inteiro na frente dela, com a articulação (linha interna só onde ele cruza a mão)
    const hc = id("clip");
    s += `<g id="${id("dedos_linhas")}">` + H.seps.map((d) => fine(W(d), sk.line, 2.2, 0.8)).join("") + `</g>`;
    s += `<clipPath id="${hc}">${[palm, ...fingers].map((d) => `<path d="${d}"/>`).join("")}</clipPath><g id="${id("polegar_linha")}" clip-path="url(#${hc})">` +
      thumb.slice(1).map((d) => `<path d="${d}" fill="${sk.base}" stroke="${sk.line}" stroke-width="2" stroke-opacity="0.85"/>`).join("") +
      `<path d="${thumb[2]}" fill="${sk.base}"/><path d="${thumb[1]}" fill="${sk.base}"/></g>` +
      fine(W("M-9,20 C-4,24 4,24 10,21"), sk.line, 1.8, 0.55); // linha da palma
  } else {
    // braço da frente = vemos as COSTAS da mão: o polegar fica do outro lado; só o que passa da silhueta aparece (sem linha por cima da pele)
    s += `<g id="${id("dedos_linhas")}">` + H.seps.map((d) => fine(W(d), sk.line, 2.2, 0.9)).join("") + `</g>`;
  }
  // manga = continuação da camisa: nasce da linha do ombro sem contorno em cima (só uma costura suave),
  // contorno só nas laterais, punho escuro, e sombra projetada no tronco
  const SL = "M-31,-6 C-31,-40 31,-40 31,-6 L35,56 C17,65 -17,65 -35,56 Z";
  const sleeve = place(SL, ar.sh, ar.a1), SP = (d) => place(d, ar.sh, ar.a1);
  const J = far ? { ...M.jersey, base: shade(M.jersey.base, 0.9), stripe: shade(M.jersey.stripe, 0.9) } : M.jersey;
  const sc = id("clip");
  if (clipD) { const c2 = id("clip"); s += `<clipPath id="${c2}"><path d="${clipD}"/></clipPath><g clip-path="url(#${c2})"><path id="${id("sombra_manga")}" d="${shift(sleeve, [-6, 8])}" fill="${J.shc}" fill-opacity="0.2"/></g>`; }
  s += solid("manga", sleeve, J, {
    s: 14, line: false, inner: `<clipPath id="${sc}"><path d="${sleeve}"/></clipPath><g clip-path="url(#${sc})">` +
      (J.paint ? J.paint("side_sleeve", { SP, far, J }) : [-15, 14].map((x) => `<path d="${SP(`M${x - 8.5},-60 L${x + 8.5},-60 L${x + 10},80 L${x - 10},80 Z`)}" fill="${J.stripe}"/>`).join("")) +
      `<path d="${SP("M-36,54 C-17,63 17,63 36,54")}" stroke="${J.cuff ?? J.trim}" stroke-width="9" fill="none"/>${J.extra?.("cuff", { SP, J, far, cuffD: "M-36,54 C-17,63 17,63 36,54" }) ?? ""}</g>`,
  });
  s += `<path d="${SP("M-31,-6 L-35,56 C-17,65 17,65 35,56 L31,-6")}" fill="none" stroke="${J.line}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="${SP("M-31,-6 C-31,-40 31,-40 31,-6")}" fill="none" stroke="${J.line}" stroke-width="2" stroke-opacity="0.3"/>`;
  return s + `</g>`;
}
export function creaseAt(a, b, c, r, line) { // dobra na parte de dentro da articulação (só quando dobra)
  const d1 = norm(sub(b, a)), d2 = norm(sub(c, b));
  const bend = Math.acos(Math.max(-1, Math.min(1, d1[0] * d2[0] + d1[1] * d2[1]))) / D2R;
  if (bend < 18) return "";
  const inn = norm(sub(d2, d1)), k = Math.min(1, (bend - 18) / 40);
  const p1 = add(add(b, mul(inn, r * 0.75)), mul(d1, -7)), p2 = add(add(b, mul(inn, r * 0.75)), mul(d2, 7)), q = add(b, mul(inn, r * 1.05));
  return fine(`M${P(p1)} Q${P(q)} ${P(p2)}`, line, 2.6, 0.75 * k);
}
export function leg(name, lg, footAng, M, far) {
  const sk = far ? { ...M.skin, base: shade(M.skin.base, 0.88), sh: shade(M.skin.sh, 0.88) } : M.skin;
  const thigh = seg(lg.hip, lg.knee, 44, 36, 3), shin = seg(lg.knee, lg.ankle, 36, 26, 3);
  // chuteira de perfil: calcanhar, cano no tornozelo, peito do pé descendo, bico baixo e levemente erguido, sola reta com travas
  const BT = (d) => place(d, lg.ankle, footAng);
  const boot = BT("M-19,-17 C-25,-8 -27,6 -24,19 L64,19 C71,19 75,15 74,10 C72,2 62,-3 50,-6 C38,-9 28,-14 21,-21 C15,-25 8,-24 4,-20 C-3,-17 -12,-16 -19,-17 Z");
  const d = norm(sub(lg.ankle, lg.knee)), n = [-d[1], d[0]], c = add(lg.knee, mul(d, L.shin * 0.4));
  const sockPoly = `M${P(add(c, mul(n, 60)))} L${P(add(add(lg.ankle, mul(d, 60)), mul(n, 60)))} L${P(add(add(lg.ankle, mul(d, 60)), mul(n, -60)))} L${P(add(c, mul(n, -60)))} Z`;
  const band = `M${P(add(c, mul(n, 60)))} L${P(add(add(c, mul(d, 10)), mul(n, 60)))} L${P(add(add(c, mul(d, 10)), mul(n, -60)))} L${P(add(c, mul(n, -60)))} Z`;
  const cs = id("clip"), S = M.sock;
  const sockLayer = `<clipPath id="${cs}"><path d="${shin}"/></clipPath><g clip-path="url(#${cs})"><path d="${sockPoly}" fill="${far ? shade(S.sh, 0.92) : S.sh}"/>` +
    `<path d="${shift(sockPoly, mul(LIGHT, 9))}" fill="${far ? shade(S.base, 0.9) : S.base}"/><path d="${band}" fill="${S.band}"/></g>`;
  let s = `<g id="${id(name)}">`;
  s += fused("pele", [thigh, shin], sk, { s: 12, inner: sockLayer + creaseAt(lg.hip, lg.knee, lg.ankle, 18, sk.line) });
  if (M.barefoot) { // pé descalço (cor da pele): calcanhar, arco, dedos; sem sola nem travas
    const foot = BT("M-17,-15 C-25,-6 -25,8 -20,17 C-8,21 28,21 56,19 C67,18 72,13 69,8 C63,2 48,0 35,-4 C25,-8 17,-14 11,-21 C6,-24 -6,-20 -17,-15 Z");
    s += solid("pe", foot, { base: sk.base, line: sk.line, rim: sk.rim ?? sk.base, rimo: 0.3, shc: sk.shc ?? sk.sh, sho: 0.3 }, { s: 8 });
    s += `<g id="${id("pe_detalhes")}">` + [[50, 10, 52, 18], [58, 9, 60, 17], [64, 9, 66, 15]].map(([a1, b1, a2, b2]) => `<path d="${BT(`M${a1},${b1} L${a2},${b2}`)}" stroke="${sk.line}" stroke-width="2.2" stroke-opacity="0.6" stroke-linecap="round"/>`).join("") +
      `<path d="${BT("M-6,6 C8,12 26,12 40,8")}" fill="none" stroke="${sk.line}" stroke-width="2" stroke-opacity="0.35" stroke-linecap="round"/></g>`;
    return s + `</g>`;
  }
  s += solid("chuteira", boot, M.boot, { s: 8 });
  s += `<g id="${id("chuteira_detalhes")}"><path d="${BT("M-24,14 L71,14 C74,16 72,19 66,20 L-23,20 Z")}" fill="${M.boot.sole}"/>` +
    [-18, 0, 36, 54].map((x) => `<path d="${BT(`M${x},20 L${x + 8},20 L${x + 7},24 L${x + 1},24 Z`)}" fill="${M.boot.line}"/>`).join("") +
    [[23, -15, 29, -7], [32, -11, 37, -3], [41, -7, 45, 0]].map(([a1, b1, a2, b2]) => `<path d="${BT(`M${a1},${b1} L${a2},${b2}`)}" stroke="#e9e9ef" stroke-width="2.2" stroke-linecap="round"/>`).join("") +
    `<path d="${BT("M-10,10 C6,-4 24,0 44,7")}" fill="none" stroke="#8b93a8" stroke-width="2.4" stroke-opacity="0.7" stroke-linecap="round"/>` +
    `<path d="${BT("M-20,-17 C-12,-16 -3,-17 4,-20")}" fill="none" stroke="#3a3d48" stroke-width="3" stroke-linecap="round"/></g>`;
  return s + `</g>`;
}
// calção em duas camadas: (1) cós + perna de trás, desenhados ANTES da perna da frente; (2) cós + perna da frente, DEPOIS dela.
// O cós repetido nas duas camadas é a peça de apoio: a perna da frente do calção nasce dele sem linha de emenda.
function shortsParts(hip, lean, lg) {
  const block = place("M-44,-10 L46,-10 L50,34 C26,46 -20,46 -44,36 C-50,24 -50,6 -44,-10 Z", hip, lean * 0.4);
  const ang = boneAng(norm(sub(lg.knee, lg.hip)));
  return { block, leg: place("M-34,0 C-34,-24 34,-24 34,0 L50,96 C16,106 -16,106 -50,96 Z", lg.hip, ang), trim: place("M-49,91 C-16,101 16,101 49,91", lg.hip, ang) };
}
export function shortsLayer(name, hip, lean, lg, M, far) {
  const S = far ? { ...M.shorts, base: shade(M.shorts.base, 0.85) } : M.shorts, p = shortsParts(hip, lean, lg);
  return `<g id="${id(name)}">${fused("tecido", [p.block, p.leg], S, { s: 10 })}<path d="${p.trim}" fill="none" stroke="${S.trim}" stroke-width="4"/></g>`;
}
// decote/gola: xb = borda de trás, xf = borda da frente (repouso: -22 e 27). O pescoço nunca passa dessas bordas.
export const COLLAR0 = { xb: -22, xf: 27 }, COLLAR_MAX = 13; // a gola cede no máximo 13 px para cada lado
const neckline = ({ xb, xf }) => { const m = (xb + 22) + (xf - 27), dy = -214 + Math.abs(m) * 0.15; return { xb, xf, c: `C${f2(xb + 10 + m * 0.5)},${f2(dy)} ${f2(xf - 10 + m * 0.5)},${f2(dy)}` }; };
// barra da camisa: lift.f = quanto a frente sobe (px), lift.m = quanto o meio sobe — a coxa empurra a barra (ver characterOrdered)
const torsoD = (col, lift = { f: 0, m: 0 }) => { const n = neckline(col);
  return TORSO.replace("-22,-234 C-12,-214 17,-214 27,-234", `${f2(n.xb)},-234 ${n.c} ${f2(n.xf)},-234`)
    .replace("C58,-36 62,-10 62,18 C30,27 -30,27 -58,18 Z", `C58,-36 ${f2(62 + lift.f * 0.1)},${f2(-10 - lift.f * 0.55)} ${f2(62 + lift.f * 0.18)},${f2(18 - lift.f)} C${f2(34 + lift.f * 0.1)},${f2(27 - lift.m * 1.25)} -24,${f2(27 - lift.m * 0.2)} -58,18 Z`); };
// perfil com anatomia: costas = escápula alta e lombar para dentro; frente = peito mais baixo que a escápula e barriguinha de criança.
// Os dois lados NUNCA incham na mesma altura (isso é o que dava a cara de jarro).
const TORSO = "M-58,18 C-57,-10 -53,-40 -52,-70 C-51,-105 -60,-140 -63,-170 C-65,-196 -56,-214 -40,-223 C-33,-227 -27,-231 -22,-234 C-12,-214 17,-214 27,-234 C33,-231 42,-226 50,-220 C58,-213 60,-200 59,-186 C58,-168 64,-152 64,-134 C64,-110 58,-90 58,-62 C58,-36 62,-10 62,18 C30,27 -30,27 -58,18 Z";
export const torsoPath = (hip, lean, sq) => tp(TORSO, (p) => add(hip, rot([p[0] * (2 - sq), p[1] * sq], lean)));
export function torso(name, hip, lean, sq, M, col = COLLAR0, lift = { f: 0, m: 0 }) {
  const J = M.jersey, T = (d) => tp(d, (p) => add(hip, rot([p[0] * (2 - sq), p[1] * sq], lean)));
  // ombros caídos, peito para a frente, costas com escápula, cintura afinando, barra levemente aberta (vista de 3/4)
  const body = T(torsoD(col, lift)), NL = neckline(col), lk = Math.min(1, lift.f / 26);
  const _old = ("M-56,8 C-53,-30 -49,-62 -51,-92 C-55,-128 -66,-158 -67,-186 C-67,-205 -56,-216 -40,-223 C-33,-227 -27,-231 -22,-234 L27,-234 C33,-231 42,-226 52,-219 C64,-211 70,-199 68,-181 C67,-158 62,-128 56,-100 C52,-70 54,-30 58,8 C30,16 -30,16 -56,8 Z");
  const c = id("clip");
  // listras acompanham o corpo: afinam na cintura e abrem no peito (tira a cara de lata)
  const ED = [[40, -58, 62], [18, -58, 62], [-40, -53, 60], [-70, -52, 58], [-105, -54, 60], [-134, -58, 64], [-170, -63, 61], [-200, -62, 59], [-236, -50, 50], [-260, -50, 50]];
  const band = (u, w) => { const L1 = ED.map(([y, xl, xr]) => `${f2((xl + xr) / 2 + (u - w / 2) * (xr - xl) / 2)},${y}`), R1 = ED.slice().reverse().map(([y, xl, xr]) => `${f2((xl + xr) / 2 + (u + w / 2) * (xr - xl) / 2)},${y}`); return "M" + L1.join(" L") + " L" + R1.join(" L") + " Z"; };
  const stripes = J.paint ? J.paint("side_torso", { T, J }) : [-0.78, 0.04, 0.84].map((u) => `<path d="${T(band(u, 0.42))}" fill="${J.stripe}"/>`).join("");
  const folds = ["M-40,-30 C-30,-40 -20,-44 -8,-44", "M20,-20 C30,-28 40,-30 50,-28", "M-46,-64 C-36,-70 -26,-72 -16,-70"]
    .map((d) => fine(T(d), J.shc, 3.4, 0.3)).join("");
  return `<g id="${id(name)}">` + solid("camisa", body, J, { s: 18, inner: `<clipPath id="${c}"><path d="${body}"/></clipPath><g clip-path="url(#${c})">${stripes}${folds}</g>` }) +
    `<path d="${T(`M-56,12 C-24,${f2(21 - lift.m * 0.2)} ${f2(34 + lift.f * 0.1)},${f2(21 - lift.m * 1.25)} ${f2(60 + lift.f * 0.18)},${f2(12 - lift.f)}`)}" stroke="${J.hem ?? "#c7d3de"}" stroke-width="3" fill="none"/>` +
    // dobras do tecido amassado: aparecem aos poucos conforme a barra sobe, saindo do ponto onde a coxa encosta
    (lift.f > 3 ? `<g id="${id("dobras_barra")}">` + [[`M${f2(56 + lift.f * 0.15)},${f2(4 - lift.f * 0.9)} C44,${f2(-6 - lift.f * 0.5)} 30,${f2(-10 - lift.f * 0.3)} 16,-10`, 3], [`M${f2(52 + lift.f * 0.1)},${f2(-12 - lift.f * 0.7)} C42,${f2(-24 - lift.f * 0.4)} 32,-30 22,-32`, 2.6], [`M${f2(40)},${f2(14 - lift.m * 1.1)} C30,${f2(8 - lift.m * 0.6)} 18,6 6,8`, 2.6]].map(([d, w]) => fine(T(d), J.shc, w * 1.2, 0.42 * lk)).join("") + `</g>` : "") +
    `<path id="${id("gola")}" d="${T(`M${f2(NL.xb - 1)},-237 ${NL.c} ${f2(NL.xf + 1)},-237`)}" stroke="${J.trim}" stroke-width="8" fill="none" stroke-linecap="round"/>${J.extra?.("collar_side", { T, J, NL }) ?? ""}</g>`;
}
// pescoço por cima do tronco e gola por cima do pescoço (a gola é a peça de apoio que esconde a junção)
export const headCenter = (neck, headDeg) => add(neck, rot([8, -97], headDeg));
// pescoço: peça só de pele, desenhada ATRÁS do tronco; aparece pelo decote. A gola pertence à camisa (grupo do tronco).
export const NECK_W = [42, 38];
export function neckLayer(name, base, top, M) {
  return `<g id="${id(name)}">` + solid("pescoco", seg(base, top, NECK_W[0], NECK_W[1]), M.skin, { s: 8 }) + `</g>`;
}
export function head(name, neck, headDeg, hairOff, face, M) {
  const hs = M.build?.head ?? 1, hx = M.build?.hx ?? hs, hy = M.build?.hy ?? hs, c = add(headCenter(neck, headDeg), rot([0, 75 * (1 - hy)], headDeg)), H = (d, extra = 0) => place(d, c, headDeg + extra, hx, hy);
  const sk = M.skin;
  let s = `<g id="${id(name)}">`;
  const hairDeg = headDeg + hairOff, Hh = (d) => place(d, c, hairDeg, hx, hy);
  s += solid("rosto", H(FACE), sk, { s: 16, soft: true }) + beardStyled("side", (d) => H(d), M);
  if (M.hairStyle && M.hairStyle !== "cacheado") s += hairStyled("side", Hh, M);
  else {
  // silhueta: nuvem de cachos de tamanhos variados, maior que o crânio (volume em cima e atrás)
  const cloud = [[72, -62, 15], [60, -82, 21], [38, -100, 25], [10, -110, 27], [-20, -108, 27], [-48, -96, 27], [-72, -72, 26], [-86, -42, 24], [-90, -12, 22], [-84, 16, 19], [-72, 38, 15]];
  // miolo: fecha por dentro e desenha a linha do cabelo — franja na testa, têmpora, contorna a orelha por cima e desce atrás dela até a nuca
  const cap = "M80,-52 C62,-60 42,-54 24,-52 C8,-50 -6,-44 -13,-32 C-17,-27 -19,-24 -21,-21 C-30,-34 -54,-30 -58,-8 C-61,8 -59,26 -57,44 L-78,38 C-98,10 -98,-62 -70,-94 C-40,-126 42,-124 70,-94 C82,-80 86,-64 80,-52 Z";
  const fringe = [[68, -54, 11], [50, -57, 12], [32, -54, 12], [14, -50, 11], [-2, -42, 10], [-13, -31, 7]];
  const C = (l) => l.map(([x, y, r]) => circle(add(c, rot([x * hx, y * hy], hairDeg)), r * hx));
  const hairParts = [...C(cloud), Hh(cap), ...C(fringe)];
  s += fused("cabelo", hairParts, { ...M.hair, sh: M.hair.base }, { s: 0 });
  const HC = (l) => l.map(([x, y, r]) => ({ c: add(c, rot([x, y], hairDeg)), r }));
  const IN = (l) => l.map(([x, y, r, li]) => [...add(c, rot([x, y], hairDeg)), r, li]);
  s += hairDeco(HC(cloud), add(c, rot([-10, -34], hairDeg)), M, { inner: IN([[-34, -64, 22, 0], [-74, -22, 16, 0], [10, -76, 19, 0], [36, -78, 18, 1], [-8, -86, 19, 1]]) });
  }
  // orelha = parte do rosto: mesma pele, contorno só na borda de fora, um "C" interno e a concha em sombra suave
  s += `<g id="${id("orelha")}"><path d="${H(EAR.outer)}" fill="${sk.base}"/><path d="${H(EAR.concha)}" fill="${sk.sh}" fill-opacity="0.6"/>` +
    `<path d="${H(EAR.edge)}" fill="none" stroke="${sk.line}" stroke-width="2.6" stroke-linecap="round"/>` +
    fine(H(EAR.inner), sk.line, 2.2, 0.55) + `</g>`;
  s += `<path d="${H("M8,24 C8,18 36,18 36,24 C36,30 8,30 8,24 Z")}" fill="${M.blush}" fill-opacity="${M.build?.adult ? 0 : 0.22}"/>`;
  // olhos (troca de desenho) — olho de perto x=12, de longe x=66 (o nariz fica entre eles)
  const eye = (x, y, sx, nm) => {
    if (face.eyes === "closed") return fine(H(`M${x - 12 * sx},${y + 1} Q${x},${y + 9} ${x + 12 * sx},${y + 1}`), M.eye, 4.2);
    if (face.eyes === "happy") return fine(H(`M${x - 12 * sx},${y + 5} Q${x},${y - 10} ${x + 12 * sx},${y + 5}`), M.eye, 4.4);
    const He = M.build?.adult ? (d) => H(tp(d, (p) => [x + (p[0] - x) * 0.8, y + 2 + (p[1] - y) * 0.72])) : H;
    return eyeOpen(He, x, y, sx * 0.87, x > 40 ? 1 : -1, face.look ?? [2, 0], M, sk);
  };
  s += eye(12, -6, 1, "olho_perto") + eye(66, -8, 0.66, "olho_longe");
  const B = BROW(face.brow ?? 0);
  s += `<path id="${id("sobrancelha")}" d="${H(B.near)}" fill="${M.brow ?? "#150a06"}"/><path d="${H(B.far)}" fill="${M.brow ?? "#150a06"}"/>` + (M.build?.adult ? `<path d="${H(B.near)}" fill="none" stroke="${M.brow ?? "#150a06"}" stroke-width="4" stroke-linejoin="round"/>` : "");
  // nariz = parte do rosto: nada de forma fechada com contorno; só a curva da ponta + narina + sombra suave embaixo
  s += `<g id="${id("nariz")}"><path d="${H("M47,14 C50,19 56,19 59,13 C56,16 50,16 47,14 Z")}" fill="${sk.sh}" fill-opacity="0.7"/>` +
    `<path d="${H("M46,-12 C46,-4 50,3 55,7 C59,10 59,14 54,15 C52,15.5 50,15 49,14")}" fill="none" stroke="${sk.line}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.8"/></g>`;
  // boca: troca de desenho (como antes), mas sempre DENTRO do rosto — reduzida, puxada para dentro e recortada pela forma do rosto
  const m = MOUTHS[face.mouth ?? "smile"], MT = (d) => H(tp(d, (q) => [38 + (q[0] - 38) * 0.85 - 6, 38 + (q[1] - 38) * 0.85 - 4])), fc = id("clip");
  s += `<clipPath id="${fc}"><path d="${H(FACE)}"/></clipPath><g id="${id("boca_" + (face.mouth ?? "smile"))}" clip-path="url(#${fc})">`;
  if (m.type === "line") s += `<path d="${MT(m.d)}" stroke="${M.mouth}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  else {
    const mc = id("clip");
    s += `<path d="${MT(m.d)}" fill="${M.mouth}"/><clipPath id="${mc}"><path d="${MT(m.d)}"/></clipPath><g clip-path="url(#${mc})">` +
      (m.teeth ? `<path d="${MT(m.teeth)}" fill="#fff"/>` : "") + (m.tongue ? `<path d="${MT(m.tongue)}" fill="${M.tongue}"/>` : "") + `</g>` +
      `<path d="${MT(m.d)}" fill="none" stroke="${M.mouth}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  s += `</g>`;
  return s + `</g>`;
}
export function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); }

// ---------------- esqueleto: IK de perna, FK de braço ----------------
export function ik(hip, target, a, b, bendSign = -1) {
  let d = sub(target, hip), dist = Math.hypot(d[0], d[1]); const reach = a + b - 0.5;
  if (dist > reach) { d = mul(d, reach / dist); dist = reach; }
  const base = Math.atan2(d[1], d[0]), cosA = Math.max(-1, Math.min(1, (a * a + dist * dist - b * b) / (2 * a * dist)));
  const th = base + bendSign * Math.acos(cosA), knee = [hip[0] + Math.cos(th) * a, hip[1] + Math.sin(th) * a];
  return { hip, knee, ankle: add(hip, d) };
}
// pose = { hip:[x,y], lean, sq, footN, footF, footNAng, footFAng, upN, foreN, upF, foreF, handN, handF, headRot, hairOff, face }
export function characterOrdered(pz, M) {
  const { hip, lean = 0, sq = 1 } = pz, pel = lean * 0.4;
  const hN = add(hip, rot([14, 2], pel)), hF = add(hip, rot([-14, -2], pel));
  const lN = ik(hN, pz.footN, L.thigh, L.shin), lF = ik(hF, pz.footF, L.thigh, L.shin);
  const tor = (p) => add(hip, rot([p[0] * (2 - sq), p[1] * sq], lean));
  // limite da gola: mede onde as bordas do pescoço cruzam a altura da gola e (1) a gola cede até COLLAR_MAX,
  // (2) passou disso, o pescoço para de inclinar (a cabeça continua girando sozinha)
  const rel = pz.headRot ?? 0, nbase = tor([2, -200]), toLocal = (p) => rot(sub(p, hip), -lean);
  const solve = (k) => {
    const neck = add(nbase, rot([2, -26], lean + rel * k)), top = add(neck, rot([-2, -62], lean + rel * (0.5 + k)));
    const b = toLocal(nbase), t = toLocal(top), u = (-237 - b[1]) / (t[1] - b[1]), cx = b[0] + (t[0] - b[0]) * u;
    const hw = (NECK_W[0] + (NECK_W[1] - NECK_W[0]) * u) / 2 / Math.max(0.6, Math.cos(Math.atan2(t[0] - b[0], b[1] - t[1])));
    return { neck, top, need: { xb: cx - hw - 4, xf: cx + hw + 4 } };
  };
  let k = 0.5, sv = solve(k);
  for (let i = 0; i < 12 && (sv.need.xb < COLLAR0.xb - COLLAR_MAX || sv.need.xf > COLLAR0.xf + COLLAR_MAX); i++) { k -= 0.04; sv = solve(k); }
  const neck = sv.neck, relax = pz.collar ?? COLLAR0;
  const col = { xb: Math.min(COLLAR0.xb, relax.xb, sv.need.xb), xf: Math.max(COLLAR0.xf, relax.xf, sv.need.xf) };
  // limite da barra: mede a que altura fica a borda de cima de cada coxa na frente (x=62) e no meio (x=26) da barra;
  // se a coxa passa da barra, a barra sobe até encostar nela (com 3 px de folga), no máximo 38 px
  const hem = (xq) => { let up = 0; for (const lg of [lN, lF]) { const a = toLocal(lg.hip), b = toLocal(lg.knee), dx = b[0] - a[0]; if (dx < 20) continue; const u = (xq - a[0]) / dx; if (u < 0 || u > 1.05) continue; const yTop = a[1] + (b[1] - a[1]) * u - 24 / Math.max(0.5, Math.cos(Math.atan2(b[1] - a[1], dx))); up = Math.max(up, (xq > 40 ? 18 : 25) - (yTop - 3)); } return Math.max(0, Math.min(38, up)); };
  const lift = pz.hemLift ?? { f: hem(62), m: hem(26) * 0.8 };
  const headDeg0 = lean + rel * (0.5 + k) + rel * (0.5 - k), shN = tor([-20, -190]), shF = tor([24, -200]);
  const armOf = (sh, up, fore) => { const a1 = lean + up, a2 = a1 + fore, el = add(sh, along(a1, L.up)), wr = add(el, along(a2, L.fore)); return { sh, el, wr, a1, a2 }; };
  const aN = armOf(shN, pz.upN, pz.foreN), aF = armOf(shF, pz.upF, pz.foreF);
  const headDeg = lean + (pz.headRot ?? 0);
  const out = [
    ["braco_tras", arm("braco_tras", aF, pz.handF ?? "relax", M, true)],
    ["perna_tras", leg("perna_tras", lF, pz.footFAng ?? 0, M, true)],
    ["calcao_tras", shortsLayer("calcao_tras", hip, lean, lF, M, true)],
    ["perna_frente", leg("perna_frente", lN, pz.footNAng ?? 0, M, false)],
    ["calcao_frente", shortsLayer("calcao_frente", hip, lean, lN, M, false)],
    ["pescoco", neckLayer("pescoco", nbase, sv.top, M)],
    ["tronco", torso("tronco", hip, lean, sq, M, col, lift)],
    ["cabeca", head("cabeca", neck, headDeg, pz.hairOff ?? 0, pz.face ?? {}, M)],
    ["braco_frente", arm("braco_frente", aN, pz.handN ?? "relax", M, false, torsoPath(hip, lean, sq))],
  ];
  return { svg: out.map((o) => o[1]).join(""), joints: { hip, neck, lN, lF, aN, aF, headDeg, collarNeed: sv.need, collar: col, hemLift: lift } };
}
