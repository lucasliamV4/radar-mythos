// Camisas do canal (materiais novos). Cada material = cores + J.paint (padrão do tecido) + J.extra (gola, punho).
// Os ganchos são chamados por views.mjs (frente/costas), char4.mjs (perfil) e jersey.mjs (camisa solta).
import { LUCA, f2, shade, tp } from "./char4.mjs";

// ---------- xadrez ondulado (šahovnica "bandeira ao vento") ----------
// células em coordenadas locais da peça; warp = ondulação suave (X e Y com curvas diferentes)
function checker({ x0, x1, y0, y1, c, ox = 0, oy = 0, A = 0, B = 0, lx = 140, ly = 120, flip = 1 }, color, op = 1) {
  const warp = ([x, y]) => [x + A * Math.sin((y + 37) / lx * Math.PI), y + B * Math.sin((x * flip + 11) / ly * Math.PI) + 0.06 * x * flip];
  const n = 4, out = [];
  const i0 = Math.floor((x0 - ox) / c) - 1, i1 = Math.ceil((x1 - ox) / c) + 1, j0 = Math.floor((y0 - oy) / c) - 1, j1 = Math.ceil((y1 - oy) / c) + 1;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    if (((i + j) & 1) !== 0) continue;
    const xa = ox + i * c, ya = oy + j * c, pts = [];
    for (let k = 0; k < n; k++) pts.push([xa + (c * k) / n, ya]);
    for (let k = 0; k < n; k++) pts.push([xa + c, ya + (c * k) / n]);
    for (let k = 0; k < n; k++) pts.push([xa + c - (c * k) / n, ya + c]);
    for (let k = 0; k < n; k++) pts.push([xa, ya + c - (c * k) / n]);
    out.push("M" + pts.map(warp).map((p) => `${f2(p[0])},${f2(p[1])}`).join(" L") + " Z");
  }
  return out.map((d) => ({ d, color, op }));
}
let cid = 0; const cl = () => `kit${cid++}`;
// recorta as células pela zona do xadrez (a zona já vem em coordenadas do mundo)
const zoned = (zone, cells) => { const k = cl(); return `<clipPath id="${k}"><path d="${zone}"/></clipPath><g clip-path="url(#${k})">${cells.map((q) => `<path d="${q.d}" fill="${q.color}"${q.op < 1 ? ` fill-opacity="${q.op}"` : ""}/>`).join("")}</g>`; };
const mapAll = (cells, fn) => cells.map((q) => ({ ...q, d: fn(q.d) }));

// ---------- Croácia 1998 (home) ----------
// base branca; xadrez vermelho no lado ESQUERDO de quem veste (frente: direita da tela; costas: esquerda da tela) e no ombro/manga desse lado;
// gola polo, punhos e número em azul. SIDE = +1 → lado esquerdo de quem veste; troque para -1 se a foto do produto mostrar o outro lado.
const SIDE = 1;
const CRO = { white: "#f6f6f2", red: "#d2142c", blue: "#1d3f94" };
function croPaint(kind, o) {
  const J = o.J, red = o.far ? shade(CRO.red, 0.9) : CRO.red;
  if (kind === "torso") { // frente/costas (coordenadas relativas ao quadril; tronco x ±63, y -250..40)
    const s = (o.back ? -1 : 1) * SIDE, M = (d) => o.T(tp(d, (p) => [p[0] * s, p[1]]));
    const zone = M("M4,-262 C-8,-200 16,-140 4,-84 C-4,-46 12,-12 4,60 L140,60 L140,-262 Z");
    const cells = checker({ x0: -40, x1: 110, y0: -270, y1: 70, c: 21, ox: 2, oy: -240, A: 3.5, B: 4, flip: s }, red);
    return zoned(zone, mapAll(cells, M)) + `<path d="${M("M4,-262 C-8,-200 16,-140 4,-84 C-4,-46 12,-12 4,60")}" fill="none" stroke="${CRO.red}" stroke-width="2" stroke-opacity="0.25"/>`;
  }
  if (kind === "sleeve") { // manga da frente/costas: só a do lado do xadrez
    const onCheck = (o.back ? -1 : 1) * SIDE === o.sd; if (!onCheck) return "";
    const cells = checker({ x0: -45, x1: 45, y0: -60, y1: 70, c: 21, ox: -10, oy: -40, A: 2.5, B: 3 }, red);
    return cells.map((q) => `<path d="${o.SP(q.d)}" fill="${q.color}"/>`).join("");
  }
  if (kind === "side_torso") { // perfil 3/4 olhando para +x: vemos o lado direito; o xadrez (lado esquerdo) aparece na borda da frente
    const zone = o.T("M30,-252 C18,-186 36,-120 24,-60 C17,-22 30,6 24,40 L130,40 L130,-252 Z");
    const cells = checker({ x0: -10, x1: 100, y0: -260, y1: 50, c: 21, ox: 6, oy: -236, A: 3.5, B: 4 }, red);
    return zoned(zone, mapAll(cells, o.T)) + `<path d="${o.T("M30,-252 C18,-186 36,-120 24,-60 C17,-22 30,6 24,40")}" fill="none" stroke="${CRO.red}" stroke-width="2" stroke-opacity="0.25"/>`;
  }
  if (kind === "side_sleeve") { // braço de trás = esquerdo = xadrez; braço da frente = direito = branco
    if (!o.far) return "";
    const cells = checker({ x0: -45, x1: 45, y0: -60, y1: 70, c: 21, ox: -10, oy: -40, A: 2.5, B: 3 }, red);
    return cells.map((q) => `<path d="${o.SP(q.d)}" fill="${q.color}"/>`).join("");
  }
  if (kind === "flat") { // camisa solta (x ±176, y -150..160; tronco ±110)
    const s = (o.back ? -1 : 1) * SIDE, M = (d) => tp(d, (p) => [p[0] * s, p[1]]);
    const zone = M("M6,-170 C-12,-100 24,-30 6,40 C-2,80 16,120 6,180 L220,180 L220,-170 Z");
    const cells = checker({ x0: -60, x1: 220, y0: -180, y1: 190, c: 37, ox: 4, oy: -134, A: 6, B: 7, flip: s }, red);
    return zoned(zone, mapAll(cells, M));
  }
  return "";
}
function croExtra(kind, o) {
  const B = CRO.blue, R = CRO.red;
  if (kind === "collar_front") { // gola polo: banda azul + duas pontas deitadas no peito + vista curta em V
    const T = o.T;
    // vista curta (abotoamento) + pontas da gola deitadas no peito, afastadas do centro (não pode virar gravata-borboleta)
    return `<g id="gola_polo"><path d="${T("M0,-211 L0,-190")}" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/><circle cx="${o.T("M0,-198").split(/[M,]/)[1]}" cy="${o.T("M0,-198").split(/[M,]/)[2]}" r="2.4" fill="${B}"/>` +
      [1, -1].map((k) => `<path d="${T(`M${k * 26},-236 C${k * 28},-226 ${k * 25},-214 ${k * 19},-205 L${k * 8},-213 C${k * 12},-219 ${k * 16},-227 ${k * 18},-234 Z`)}" fill="${B}" stroke="#16306f" stroke-width="1.6" stroke-linejoin="round"/>` +
        `<path d="${T(`M${k * 24},-229 C${k * 25},-222 ${k * 23},-214 ${k * 19},-209`)}" fill="none" stroke="${R}" stroke-width="1.8" stroke-linecap="round"/>`).join("") + `</g>`;
  }
  if (kind === "collar_back") { // de costas, a gola polo vira uma faixa azul mais alta, com friso vermelho
    return `<g id="gola_polo"><path d="${o.T("M-26,-236 C-10,-227 10,-227 26,-236")}" stroke="${B}" stroke-width="15" fill="none" stroke-linecap="round"/>` +
      `<path d="${o.T("M-24,-230 C-10,-222 10,-222 24,-230")}" stroke="${R}" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
  }
  if (kind === "collar_side") { // perfil: ponta da gola deitada na frente do pescoço
    const x = o.NL.xf;
    return `<path id="gola_polo" d="${o.T(`M${f2(x - 10)},-239 L${f2(x + 5)},-238 C${f2(x + 8)},-228 ${f2(x + 6)},-216 ${f2(x + 1)},-208 C${f2(x - 3)},-218 ${f2(x - 7)},-228 ${f2(x - 10)},-239 Z`)}" fill="${B}" stroke="#0f2257" stroke-width="2" stroke-linejoin="round"/>`;
  }
  if (kind === "cuff") return `<path d="${o.SP("M-37,48 C-18,57 18,57 37,48")}" stroke="${R}" stroke-width="2.4" fill="none"/>`;
  if (kind === "flat_collar") return `<path d="M-55,-150 C-30,-122 30,-122 55,-150" stroke="${R}" stroke-width="3" fill="none" transform="translate(0 7)"/>`;
  return "";
}
// v1 (sem foto, branca xadrez): fica guardada, mas a camisa do vídeo é a azul (CRO98, abaixo)
export const CRO98_BRANCA = {
  ...LUCA,
  jersey: { ...LUCA.jersey, base: CRO.white, stripe: CRO.white, line: "#66707f", trim: CRO.blue, shc: "#1d2d4a", sho: 0.2, rim: "#ffffff", rimo: 0.5, hem: "#d9dde3",
    name: "ŠUKER", number: "9", numCol: CRO.blue, numLine: "#ffffff", numW: 6, frontNumber: true, paint: croPaint, extra: croExtra },
  shorts: { base: "#f4f4f1", sh: "#cfd3da", line: "#7a8290", rim: "#ffffff", rimo: 0.5, shc: "#1d2d4a", sho: 0.22, trim: CRO.blue },
  sock: { base: CRO.blue, sh: "#132c6b", line: "#0b1a42", band: CRO.red },
};
// adversário do vídeo 1 (Alemanha 1998, branca) fica para o próximo /fj camisa

// =====================================================================================================
// Croácia 1998 · reserva AZUL (a das quartas contra a Alemanha) — fiel à foto do produto (urbnfootball)
// Painel lateral nos DOIS lados: de dentro para fora, friso vermelho · branco · azul-marinho · branco, e o xadrez até a costura.
// No alto do painel (altura da axila) os frisos dobram em "L" para fora. Gola polo branca com frisos vermelho e azul,
// decote em V com peça branca; punho branco com friso vermelho e borda azul; número branco em 3D com contorno azul; nome branco.
// O jacquard de escudos em tom sobre tom NÃO é desenhado (regra: sem escudo).
// =====================================================================================================
const AZ = { body: "#1a50c2", sh: "#0c2f86", navy: "#12307e", red: "#c8192f", white: "#f7f7f4", line: "#0a2366" };
const FRISOS = [[AZ.red, 1.6], [AZ.white, 2.6], [AZ.navy, 1.9], [AZ.white, 1.3]]; // larguras na escala do corpo (tronco ±63)
// painel genérico em coordenadas locais da peça: borda interna inner(y) (|x| crescendo para fora = sinal s), topo topY
function sidePanel({ s, inner, topY, botY, outer, cell, k = 1, T = (d) => d }) {
  const xs = (y, off) => f2(s * (inner(y) + off * k));
  const ys = [topY, ...[0.25, 0.5, 0.75].map((u) => topY + (botY - topY) * u), botY];
  let off = 0, out = "", lines = "";
  for (const [col, w] of FRISOS) { // cada friso = faixa que sobe pela borda interna e dobra para fora no topo (o "L")
    const a = off, b = off + w; off = b;
    const ya = topY + a * k, yb = topY + b * k;
    const up = [botY, ...ys.filter((y) => y > ya && y < botY).reverse(), ya].map((y) => `${xs(y, a)},${f2(y)}`); // sobe pela borda de dentro
    const down = [yb, ...ys.filter((y) => y > yb && y < botY), botY].map((y) => `${xs(y, b)},${f2(y)}`);          // desce pela borda de fora
    lines += `<path d="${T(`M${up.join(" L")} L${f2(s * outer)},${f2(ya)} L${f2(s * outer)},${f2(yb)} L${down.join(" L")} Z`)}" fill="${col}"/>`;
  }
  // xadrez: começa onde os frisos acabam (para fora e para baixo), quadrado, sem ondulação
  const x0 = (y) => inner(y) + off * k, y0 = topY + off * k;
  const zone = `M${xs(y0, off)},${f2(y0)} ` + ys.filter((y) => y > y0).map((y) => `L${f2(s * x0(y))},${f2(y)}`).join(" ") + ` L${f2(s * outer)},${f2(botY)} L${f2(s * outer)},${f2(y0)} Z`;
  const cells = [], c = cell;
  const xa = Math.min(...ys.map(x0));
  for (let i = 0; xa + i * c < outer; i++) for (let j = 0; y0 + j * c < botY; j++) if ((i + j) % 2 === 0) {
    const X = xa + i * c, Y = y0 + j * c; cells.push(`M${f2(s * X)},${f2(Y)} L${f2(s * (X + c))},${f2(Y)} L${f2(s * (X + c))},${f2(Y + c)} L${f2(s * X)},${f2(Y + c)} Z`);
  }
  const id = cl();
  return `<g id="painel_lateral"><path d="${T(zone)}" fill="${AZ.white}"/><clipPath id="${id}"><path d="${T(zone)}"/></clipPath><g clip-path="url(#${id})">` +
    cells.map((d) => `<path d="${T(d)}" fill="${AZ.red}"/>`).join("") + `</g>${lines}</g>`;
}
// número branco com volume (extrusão para baixo-direita) e contorno azul, como o 9 da foto
function num3d(text, x, y, size, opt = {}) {
  const dx = size * 0.07, dy = size * 0.05, n = 6, w = opt.w ?? Math.max(1.2, size * 0.028), font = `font-family="Anton, Impact, sans-serif" font-size="${f2(size)}" text-anchor="middle"`;
  let s = `<g id="numero_3d"><text x="${f2(x + dx)}" y="${f2(y + dy)}" ${font} fill="${AZ.white}" stroke="${AZ.line}" stroke-width="${f2(w * 2)}" stroke-linejoin="round" paint-order="stroke">${text}</text>`;
  for (let k = n - 1; k >= 1; k--) s += `<text x="${f2(x + (dx * k) / n)}" y="${f2(y + (dy * k) / n)}" ${font} fill="${AZ.white}">${text}</text>`;
  return s + `<text x="${f2(x)}" y="${f2(y)}" ${font} fill="${AZ.white}" stroke="${AZ.line}" stroke-width="${f2(w)}" stroke-linejoin="round">${text}</text></g>`;
}
const nameTxt = (text, x, y, size) => `<text id="nome" x="${f2(x)}" y="${f2(y)}" text-anchor="middle" font-family="Archivo Black, Anton, sans-serif" font-size="${f2(size)}" letter-spacing="${f2(size * 0.02)}" fill="${AZ.white}">${text}</text>`;
const shiftY = (d, dy) => tp(d, (p) => [p[0], p[1] + dy]);

function azPaint(kind, o) {
  if (kind === "torso") { // frente/costas: painel nos dois lados (borda interna acompanha a cintura)
    const inner = (y) => (y < -84 ? 38 - (y + 205) / 121 * 7.5 : 30.5);
    return [-1, 1].map((s) => sidePanel({ s, inner, topY: -176, botY: 60, outer: 80, cell: 5.6, T: o.T })).join("");
  }
  if (kind === "side_torso") { // perfil 3/4 olhando para +x: o painel do lado de perto fica na metade de trás do tronco
    return sidePanel({ s: -1, inner: (y) => (y < -90 ? 26 : 24), topY: -166, botY: 40, outer: 80, cell: 5.6, T: o.T });
  }
  if (kind === "flat") { // camisa solta: tronco ±106..112, axila em y -54
    return [-1, 1].map((s) => sidePanel({ s, inner: (y) => 62 + (y + 54) * 0.02, topY: -58, botY: 170, outer: 130, cell: 9.4, k: 1.65 })).join("");
  }
  return ""; // mangas: azul liso
}
function azExtra(kind, o) {
  if (kind === "cuff") { // punho branco (o traço do J.trim) + friso vermelho + borda azul
    const d = o.cuffD ?? "M-38,52 C-18,61 18,61 38,52";
    return `<path d="${o.SP(shiftY(d, -1.6))}" stroke="${AZ.red}" stroke-width="1.8" fill="none"/><path d="${o.SP(shiftY(d, 3.6))}" stroke="${AZ.navy}" stroke-width="2.6" fill="none"/>`;
  }
  if (kind === "collar_front") { // peça branca do V, frisos descendo pelo V, pontas da gola branca deitadas
    const T = o.T;
    let s = `<g id="gola_polo"><path d="${T("M-15,-219 L0,-195 L15,-219 Z")}" fill="${AZ.white}"/>`;
    for (const k of [1, -1]) s += `<path d="${T(`M${k * 17},-222 L0,-193.5`)}" stroke="${AZ.navy}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="${T(`M${k * 14.5},-222 L0,-197`)}" stroke="${AZ.red}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      `<path d="${T(`M${k * 26},-238 C${k * 33},-232 ${k * 30},-222 ${k * 21},-211 L${k * 9},-219 C${k * 14},-225 ${k * 18},-232 ${k * 18},-237 Z`)}" fill="${AZ.white}" stroke="#aeb6c6" stroke-width="1.2" stroke-linejoin="round"/>` +
      `<path d="${T(`M${k * 28.5},-233 C${k * 29.5},-226 ${k * 26},-219 ${k * 20.5},-213.5`)}" stroke="${AZ.navy}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      `<path d="${T(`M${k * 26},-234 C${k * 27},-227 ${k * 24},-221 ${k * 19},-216`)}" stroke="${AZ.red}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    return s + `</g>`;
  }
  if (kind === "collar_back") return `<g id="gola_polo"><path d="${o.T("M-26,-236 C-10,-227 10,-227 26,-236")}" stroke="${AZ.white}" stroke-width="15" fill="none" stroke-linecap="round"/>` +
    `<path d="${o.T("M-25,-231 C-10,-222.5 10,-222.5 25,-231")}" stroke="${AZ.red}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="${o.T("M-25,-228 C-10,-219.5 10,-219.5 25,-228")}" stroke="${AZ.navy}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  if (kind === "collar_side") { const x = o.NL.xf;
    return `<g id="gola_polo"><path d="${o.T(`M${f2(x - 10)},-239 L${f2(x + 5)},-238 C${f2(x + 8)},-228 ${f2(x + 6)},-216 ${f2(x + 1)},-208 C${f2(x - 3)},-218 ${f2(x - 7)},-228 ${f2(x - 10)},-239 Z`)}" fill="${AZ.white}" stroke="#aeb6c6" stroke-width="1.2" stroke-linejoin="round"/>` +
      `<path d="${o.T(`M${f2(x + 3)},-234 C${f2(x + 5)},-226 ${f2(x + 4)},-217 ${f2(x + 1)},-211`)}" stroke="${AZ.red}" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`; }
  if (kind === "flat_collar") return o.back
    ? `<path d="M-50,-143 C-28,-128 28,-128 50,-143" stroke="${AZ.red}" stroke-width="2.6" fill="none"/><path d="M-50,-137 C-28,-122 28,-122 50,-137" stroke="${AZ.navy}" stroke-width="3" fill="none"/>`
    : `<path d="M-24,-130 L0,-88 L24,-130 Z" fill="${AZ.white}"/>` + [1, -1].map((k) => `<path d="M${k * 28},-132 L0,-84" stroke="${AZ.navy}" stroke-width="4" stroke-linecap="round"/><path d="M${k * 23},-132 L0,-91" stroke="${AZ.red}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M${k * 55},-150 C${k * 66},-138 ${k * 58},-120 ${k * 34},-104 L${k * 12},-118 C${k * 24},-126 ${k * 34},-138 ${k * 36},-146 Z" fill="${AZ.white}" stroke="#aeb6c6" stroke-width="2"/>` +
      `<path d="M${k * 58},-140 C${k * 58},-128 ${k * 50},-118 ${k * 34},-108" stroke="${AZ.navy}" stroke-width="3" fill="none"/><path d="M${k * 53},-140 C${k * 53},-129 ${k * 46},-121 ${k * 32},-112" stroke="${AZ.red}" stroke-width="2.2" fill="none"/>`).join("");
  return "";
}
export const CRO98 = {
  ...LUCA,
  jersey: { ...LUCA.jersey, base: AZ.body, stripe: AZ.body, line: AZ.line, trim: AZ.white, shc: "#06143f", sho: 0.28, rim: "#9cc0ff", rimo: 0.4, hem: "#123a9c",
    name: "ŠUKER", number: "9", numCol: AZ.white, numLine: AZ.line, frontNumber: true, paint: azPaint, extra: azExtra,
    drawNumber: (o) => num3d(o.text, o.x, o.y, o.size), drawName: (o) => nameTxt(o.text, o.x, o.y, o.size) },
  // calção e meião da reserva: a confirmar (a foto é só da camisa)
  shorts: { base: "#f4f4f1", sh: "#cfd3da", line: "#7a8290", rim: "#ffffff", rimo: 0.5, shc: "#1d2d4a", sho: 0.22, trim: AZ.body },
  sock: { base: AZ.body, sh: "#123a9c", line: "#0b1a42", band: AZ.red },
};
