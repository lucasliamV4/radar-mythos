// Camisas dos vídeos 1 (adversário) a 6 — cada uma fiel à camisa que o time usou no lance (foto da loja ou referência).
// Sem escudo, patrocinador ou marca desenhados. Padrões descritos num espaço normalizado do tronco:
//   X: -1 (lado esquerdo da tela) … +1 (direito) na largura do peito · Y: 0 (linha dos ombros) … 1 (barra)
// e mapeados para cada vista (frente/costas, perfil 3/4, camisa solta).
import { LUCA, f2, tp, shade } from "./char4.mjs";
import { FONTW } from "./fontw.mjs";

const MAP = {
  views: (X, Y) => [X * (63 - 10 * Y), -236 + 272 * Y],
  flat: (X, Y) => [X * 108, -150 + 305 * Y],
  side: (X, Y) => [12 + X * 46 * (1 - 0.12 * Y), -236 + 256 * Y],
};
const I = (d) => d;
// polígono em N, arestas subdivididas (para acompanhar o afunilamento da cintura)
function polyN(pts, map, T = I, closed = true, sub = 8) {
  const out = [];
  for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    for (let k = 0; k < sub; k++) out.push(map(a[0] + ((b[0] - a[0]) * k) / sub, a[1] + ((b[1] - a[1]) * k) / sub));
  }
  if (!closed) out.push(map(...pts[pts.length - 1]));
  return T("M" + out.map((p) => `${f2(p[0])},${f2(p[1])}`).join(" L") + (closed ? " Z" : ""));
}
export const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const curve = (fn, x0, x1, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return [x, fn(x)]; });
let kid = 0; const cid = () => `k2_${kid++}`;
// item: { pts, fill } (preenchido) | { line: pts, stroke, w } (traço) | { clip: pts, items: [...] }
function render(items, map, T) {
  return items.map((it) => {
    if (it.clip) { const c = cid(); return `<clipPath id="${c}"><path d="${polyN(it.clip, map, T)}"/></clipPath><g clip-path="url(#${c})">${render(it.items, map, T)}</g>`; }
    if (it.line) return `<path d="${polyN(it.line, map, T, false, 3)}" fill="none" stroke="${it.stroke}" stroke-width="${it.w}" stroke-linejoin="round" stroke-linecap="round"${it.op ? ` stroke-opacity="${it.op}"` : ""}/>`;
    return `<path d="${polyN(it.pts, map, T)}" fill="${it.fill}"${it.op ? ` fill-opacity="${it.op}"` : ""}/>`;
  }).join("");
}
const SKIN = LUCA.skin;

// ---------- texto das costas (nome, número) ----------
// largura do texto em px (fonte medida em fontw.mjs); maxW → reduz o tamanho até caber
const fontKey = (s) => (/Archivo/.test(s.font ?? "") ? "archivo" : /Inter/.test(s.font ?? "") ? (s.weight >= 800 ? "inter800" : "inter700") : "anton");
export function textWidth(t, size, s) { const W = FONTW[fontKey(s)]; return size * ([...t].reduce((a, c) => a + (W[c] ?? 0.62), 0) + (s.ls ?? 0) * Math.max(0, t.length - 1)); }
function txt(t, x, y, size, s, maxW) {
  if (!t) return "";
  if (maxW) { const w = textWidth(t, size, s); if (w > maxW) size *= maxW / w; }
  const font = `font-family="${s.font ?? "Anton, Impact, sans-serif"}"${s.weight ? ` font-weight="${s.weight}"` : ""} font-size="${f2(size)}" text-anchor="middle"${s.ls ? ` letter-spacing="${f2(size * s.ls)}"` : ""}`;
  let o = "";
  if (s.d3) { const n = 6, dx = size * s.d3.dx, dy = size * s.d3.dy; for (let k = n; k >= 1; k--) o += `<text x="${f2(x + (dx * k) / n)}" y="${f2(y + (dy * k) / n)}" ${font} fill="${s.d3.color}"${k === n && s.d3.line ? ` stroke="${s.d3.line}" stroke-width="${f2(size * 0.03)}" paint-order="stroke"` : ""}>${t}</text>`; }
  return o + `<text x="${f2(x)}" y="${f2(y)}" ${font} fill="${s.fill}"${s.stroke ? ` stroke="${s.stroke}" stroke-width="${f2(size * (s.sw ?? 0.04))}" paint-order="stroke" stroke-linejoin="round"` : ""}>${t}</text>`;
}

// ---------- fábrica de material ----------
// k: { base, line, shc, sho, rim, rimo, hem, collar:{type:'v'|'crew', color, inner?}, cuff, cuffLines:[[cor, deslocamento, largura]],
//      front(N), back(N), side(N), flat(back) (itens em N, flat aceita |X|>1 nas mangas), sleeve(o) (svg no espaço da manga),
//      flatSleeves(back) (svg em coordenadas da camisa solta), name, number, nameStyle, numStyle, frontNumber, top (texto acima do número), shorts, sock }
export function kit(k) {
  const paint = (kind, o) => {
    if (kind === "torso") return render((o.back ? k.back : k.front) ?? [], MAP.views, o.T);
    if (kind === "side_torso") return render(k.side ?? k.front ?? [], MAP.side, o.T);
    if (kind === "flat") return render((o.back ? k.flatBack ?? k.back : k.flatFront ?? k.front) ?? [], MAP.flat, I) + (k.flatSleeves?.(o.back) ?? "");
    if (kind === "sleeve") return k.sleeve?.({ SP: o.SP, out: o.sd, view: o.back ? "back" : "front" }) ?? "";
    if (kind === "side_sleeve") return k.sleeve?.({ SP: o.SP, out: 0, view: "side", far: o.far }) ?? "";
    return "";
  };
  const C = k.collar;
  const extra = (kind, o) => {
    if (kind === "cuff") { const d = o.cuffD ?? "M-38,52 C-18,61 18,61 38,52"; const band = k.armband && (o.sd === undefined ? !o.far : o.sd === (o.back ? -1 : 1)) ? `<path d="${o.SP(tp(d, (p) => [p[0], p[1] - 30]))}" stroke="#2a2208" stroke-width="22" fill="none"/><path d="${o.SP(tp(d, (p) => [p[0], p[1] - 30]))}" stroke="${k.armband}" stroke-width="16" fill="none"/>` : ""; return band + (k.cuffLines ?? []).map(([c, dy, w]) => `<path d="${o.SP(tp(d, (p) => [p[0], p[1] + dy]))}" stroke="${c}" stroke-width="${w}" fill="none"/>`).join(""); }
    if (kind === "collar_front") {
      const T = o.T;
      if (C.type === "v") return `<g id="gola_v"><path d="${T(`M-21,-237 L0,${-200 + (C.deep ?? 0)} L21,-237 Z`)}" fill="${SKIN.base}"/>` +
        `<path d="${T(`M-21,-237 L0,${-200 + (C.deep ?? 0)} L21,-237`)}" fill="${SKIN.sh}" fill-opacity="0.25"/>` +
        `<path d="${T(`M-24,-236 L0,${-197 + (C.deep ?? 0)} L24,-236`)}" fill="none" stroke="${C.color}" stroke-width="${C.w ?? 6.5}" stroke-linejoin="miter"/>` +
        (C.inner ? `<path d="${T(`M-20.5,-236.5 L0,${-201.5 + (C.deep ?? 0)} L20.5,-236.5`)}" fill="none" stroke="${C.inner}" stroke-width="1.6"/>` : "") + `</g>`;
      return `<path id="gola_redonda" d="${T("M-25,-235 C-12,-211 12,-211 25,-235")}" fill="none" stroke="${C.color}" stroke-width="${C.w ?? 9}" stroke-linecap="round"/>` +
        (C.inner ? `<path d="${T("M-21,-232 C-10,-212.5 10,-212.5 21,-232")}" fill="none" stroke="${C.inner}" stroke-width="1.6" stroke-linecap="round"/>` : "");
    }
    if (kind === "collar_back") return `<path id="gola_costas" d="${o.T("M-26,-236 C-10,-227 10,-227 26,-236")}" stroke="${C.color}" stroke-width="${(C.w ?? 8) + 2}" fill="none" stroke-linecap="round"/>` +
      (C.inner ? `<path d="${o.T("M-24,-231.5 C-10,-223 10,-223 24,-231.5")}" stroke="${C.inner}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : "") + (k.backNeck?.(o.T) ?? "");
    if (kind === "flat_collar") {
      if (o.back) return k.flatBackNeck ?? "";
      if (C.type === "v") return `<path d="M-40,-140 L0,-88 L40,-140 Z" fill="${shade(k.base, 0.7)}"/><path d="M-44,-141 L0,-84 L44,-141" fill="none" stroke="${C.color}" stroke-width="10"/>` +
        (C.inner ? `<path d="M-37,-141 L0,-92 L37,-141" fill="none" stroke="${C.inner}" stroke-width="2.6"/>` : "");
      return C.inner ? `<path d="M-48,-146 C-27,-124 27,-124 48,-146" fill="none" stroke="${C.inner}" stroke-width="2.6"/>` : "";
    }
    return "";
  };
  const S = (t, o, st, maxW) => (t ? txt(t, o.x, o.y, o.size, st ?? {}, maxW) : "");
  return {
    ...LUCA,
    jersey: { ...LUCA.jersey, base: k.base, stripe: k.base, line: k.line, trim: C.color, cuff: k.cuff, shc: k.shc ?? "#1d2d4a", sho: k.sho ?? 0.2, rim: k.rim ?? "#ffffff", rimo: k.rimo ?? 0.45, hem: k.hem ?? shade(k.base, 0.85),
      name: k.name, number: k.number, numCol: k.numStyle?.fill, numLine: k.numStyle?.stroke ?? "none", frontNumber: !!k.frontNumber, paint, extra,
      // nome nas costas: no máximo ~75% da largura das costas naquela altura (vista: size 20 → 92 px; camisa solta: 34 → 156 px)
      drawName: (o) => (k.top ? S(k.top, o, k.nameStyle, o.size * 4.6) : S(o.text ?? k.name, o, k.nameStyle, o.size * 4.6)),
      drawNumber: (o) => { // o.size ≈ 92 nas costas da vista, 140 na camisa solta, 38–42 na frente
        const front = !!o.front;
        if (front) return k.frontNumber ? S(o.text, { ...o, size: o.size * (k.frontNumber.scale ?? 1) }, k.frontNumber.style ?? k.numStyle) : "";
        let s = S(o.text, { ...o, size: o.size * (k.numScale ?? 1), y: o.y + o.size * (k.numDy ?? 0) }, k.numStyle, o.size * 1.15);
        if (k.top && (o.name ?? k.name)) s += S(o.name ?? k.name, { x: o.x, y: o.y + o.size * 0.36, size: o.size * 0.19 }, k.nameStyle, o.size * 0.95); // nome abaixo do número (Dortmund)
        return s;
      } },
    shorts: k.shorts ?? LUCA.shorts,
    sock: k.sock ?? LUCA.sock,
  };
}

// =====================================================================================================
// 1 · ALEMANHA 1998 titular (branca) — adversário do vídeo 1. Gola V preta; no peito, faixas preta, vermelha e dourada
// atravessando de lado a lado; painéis laterais pretos; faixa preta no alto da manga; friso vermelho perto do punho.
// =====================================================================================================
const DE = { white: "#f5f5f2", black: "#16181a", red: "#d7262e", gold: "#f2a71b" };
const deBands = [{ pts: rect(-1.3, 1.3, 0.335, 0.352), fill: DE.black }, { pts: rect(-1.3, 1.3, 0.372, 0.396), fill: DE.red }, { pts: rect(-1.3, 1.3, 0.414, 0.438), fill: DE.gold }];
const deSides = [-1, 1].map((s) => ({ pts: [[s * 0.84, 0.34], [s * 1.3, 0.34], [s * 1.3, 1.05], [s * 0.86, 1.05]], fill: DE.black }));
export const GER98 = kit({
  base: DE.white, line: "#5e646c", shc: "#1d2430", sho: 0.18, hem: "#d8dadd",
  collar: { type: "v", color: DE.black, deep: 6 }, cuff: DE.white, cuffLines: [[DE.red, -9, 2.4]],
  front: [...deSides, ...deBands], back: deSides, side: [...deBands, { pts: [[-1.4, 0.34], [-0.9, 0.34], [-0.9, 1.05], [-1.4, 1.05]], fill: DE.black }],
  sleeve: (o) => o.view === "side" ? `<path d="${o.SP("M-4.5,-44 L4.5,-44 L5.5,70 L-5.5,70 Z")}" fill="${DE.black}"/><path d="${o.SP("M-40,41 C-18,49 18,49 40,41")}" stroke="${DE.red}" stroke-width="2.6" fill="none"/>`
    : `<path d="${o.SP(o.out > 0 ? "M21,-44 L31,-44 L37,70 L27,70 Z" : "M-21,-44 L-31,-44 L-37,70 L-27,70 Z")}" fill="${DE.black}"/>`,
  flatSleeves: () => [1, -1].map((s) => `<path d="${tp("M120,-132 L176,-82 L168,-72 L113,-120 Z", (p) => [p[0] * s, p[1]])}" fill="${DE.black}"/><path d="${tp("M162,-89 L136,-37", (p) => [p[0] * s, p[1]])}" stroke="${DE.red}" stroke-width="4"/>`).join(""),
  name: "", number: "", numStyle: { fill: DE.black },
  shorts: { base: DE.black, sh: "#000000", line: "#000000", rim: "#8b93a8", rimo: 0.4, shc: "#000", sho: 0.35, trim: DE.white },
  sock: { base: DE.white, sh: "#c9ced6", line: "#8f98a3", band: DE.black },
});

// =====================================================================================================
// 2 · LEICESTER CITY 2015-16 titular (azul) — VARDY 9. Gola V azul com friso dourado por dentro; barra com faixa mais escura;
// nome e número brancos. (A faixa dourada do ombro é da marca: não desenhada.)
// =====================================================================================================
const LE = { blue: "#1c4bb4", dark: "#163d95", gold: "#c9a45a", white: "#f7f7f4" };
export const LEI1516 = kit({
  base: LE.blue, line: "#0b2466", shc: "#06143f", sho: 0.28, rim: "#9cbcff", rimo: 0.4, hem: LE.dark,
  collar: { type: "v", color: LE.dark, inner: LE.gold, deep: 2 }, cuff: LE.dark,
  front: [{ pts: rect(-1.3, 1.3, 0.9, 1.1), fill: LE.dark }], back: [{ pts: rect(-1.3, 1.3, 0.9, 1.1), fill: LE.dark }],
  name: "VARDY", number: "9", nameStyle: { fill: LE.white, font: "Inter, sans-serif", weight: 800, ls: 0.06 }, numStyle: { fill: LE.white, font: "Inter, sans-serif", weight: 700 }, numScale: 1.05,
  shorts: { base: LE.blue, sh: LE.dark, line: "#0b2466", rim: "#9cbcff", rimo: 0.4, shc: "#06143f", sho: 0.3, trim: LE.white },
  sock: { base: LE.blue, sh: LE.dark, line: "#0b2466", band: LE.white },
});

// =====================================================================================================
// 3 · BARCELONA 2016-17 titular (listras) — MESSI 10. Frente: 5 listras largas (azul · grená · azul central · grená · azul);
// costas: alto das costas azul liso e as listras abaixo; fita dourada na nuca; gola V azul-marinho; mangas e punhos azuis;
// nome e número amarelos (pela foto da camisa 9 da loja).
// =====================================================================================================
const BA = { blue: "#1f4aa3", garnet: "#b3123f", navy: "#132a66", yellow: "#f6d23a", gold: "#c99a2e" };
const baStripes = (y0) => [[-0.6, -0.2], [0.2, 0.6]].map(([a, b]) => ({ pts: rect(a, b, y0, 1.1), fill: BA.garnet }));
export const BAR1617 = kit({
  base: BA.blue, line: "#0d1f4f", shc: "#0a0626", sho: 0.3, rim: "#a9c2ff", rimo: 0.35, hem: BA.navy,
  collar: { type: "v", color: BA.navy, deep: 8 }, cuff: BA.navy,
  front: baStripes(-0.1), back: baStripes(0.24), side: baStripes(-0.1),
  backNeck: (T) => `<path d="${T("M-1.6,-228 L1.6,-228 L1.6,-208 L-1.6,-208 Z")}" fill="${BA.gold}"/>`,
  flatBackNeck: `<path d="M-3,-138 L3,-138 L3,-104 L-3,-104 Z" fill="${BA.gold}"/>`,
  name: "MESSI", number: "10", nameStyle: { fill: BA.yellow, ls: 0.04 }, numStyle: { fill: BA.yellow }, numScale: 1.02,
  shorts: { base: BA.navy, sh: "#0a1a44", line: "#050d26", rim: "#8b93a8", rimo: 0.4, shc: "#000", sho: 0.35, trim: BA.garnet },
  sock: { base: BA.navy, sh: "#0a1a44", line: "#050d26", band: BA.garnet },
});

// =====================================================================================================
// 4 · POLÔNIA 2022 titular (branca) — LEWANDOWSKI 9. Branca; no alto do peito e das mangas, estampa cinza-clara em
// zigue-zague (tom sobre tom); gola redonda branca; número vermelho na frente e nas costas; nome vermelho.
// =====================================================================================================
const PL = { white: "#f7f7f5", grey: "#c9ccd1", red: "#d3202e" };
const yokeEdge = (x) => 0.2 + 0.1 * x * x;
const zig = (y, x0, x1, amp, per) => { const pts = []; for (let x = x0, i = 0; x <= x1 + 1e-6; x += per / 2, i++) pts.push([x, y + (i % 2 ? amp : -amp)]); return pts; };
const plYoke = (wide) => [{ clip: [...curve(yokeEdge, -wide, wide), [wide, -0.2], [-wide, -0.2]].reverse(), items: Array.from({ length: 9 }, (_, i) => ({ line: zig(-0.04 + i * 0.045, -wide, wide, 0.014, 0.07 + (i % 3) * 0.012), stroke: PL.grey, w: 2.2 })) },
  { line: curve(yokeEdge, -wide, wide), stroke: "#d9dbe0", w: 1.6 }];
export const POL22 = kit({
  base: PL.white, line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#dcdee2",
  collar: { type: "crew", color: PL.white, inner: "#c3c7cd", w: 8 }, cuff: PL.white,
  front: plYoke(1.3), back: plYoke(1.3), side: plYoke(1.6), flatFront: plYoke(1.8), flatBack: plYoke(1.8),
  sleeve: (o) => `<g>${[-30, -18, -6].map((y) => `<path d="${o.SP(`M-40,${y} L-30,${y - 6} L-20,${y} L-10,${y - 6} L0,${y} L10,${y - 6} L20,${y} L30,${y - 6} L40,${y}`)}" fill="none" stroke="${PL.grey}" stroke-width="2.2"/>`).join("")}</g>`,
  name: "LEWANDOWSKI", number: "9", nameStyle: { fill: PL.red, ls: 0.01 }, numStyle: { fill: PL.red }, numScale: 1.05,
  frontNumber: { scale: 0.9, style: { fill: PL.red } },
  shorts: { base: PL.red, sh: "#9e1520", line: "#5e0b12", rim: "#ff9aa2", rimo: 0.35, shc: "#000", sho: 0.3, trim: PL.white },
  sock: { base: PL.white, sh: "#c9ced6", line: "#8f98a3", band: PL.red },
});

// =====================================================================================================
// 5 · BORUSSIA DORTMUND 2022-23 titular (amarela) — BELLINGHAM 22. Frente: quatro listras pretas verticais, duas de cada lado
// do centro; costas amarelas lisas com dois recortes pretos nos ombros; gola redonda e punhos pretos;
// DORTMUND acima do número, BELLINGHAM abaixo; número preto com volume.
// =====================================================================================================
const BV = { yellow: "#fde100", black: "#141414" };
const bvStripes = [[-0.64, -0.48], [-0.34, -0.18], [0.18, 0.34], [0.48, 0.64]].map(([a, b]) => ({ pts: rect(a, b, -0.2, 1.1), fill: BV.black }));
const bvShoulders = [-1, 1].map((s) => ({ pts: [[s * 0.2, -0.1], [s * 0.62, -0.1], [s * 0.66, 0.0], [s * 0.6, 0.08], [s * 0.26, 0.08]], fill: BV.black }));
export const BVB2223 = kit({
  base: BV.yellow, line: "#6b5a00", shc: "#3a2a00", sho: 0.2, rim: "#fff6a8", rimo: 0.5, hem: "#e3c900",
  collar: { type: "crew", color: BV.black, w: 10 }, cuff: BV.black, cuffLines: [[BV.black, -4, 8]],
  front: bvStripes, back: bvShoulders, side: bvStripes, flatBack: [-1, 1].map((s) => ({ pts: [[s * 0.18, -0.1], [s * 0.6, -0.1], [s * 0.68, 0.0], [s * 0.6, 0.09], [s * 0.24, 0.09]], fill: BV.black })),
  top: "DORTMUND", name: "BELLINGHAM", number: "22",
  nameStyle: { fill: BV.black, font: "Archivo Black, sans-serif", ls: 0.02 },
  numStyle: { fill: BV.black, font: "Archivo Black, sans-serif", d3: { dx: 0.06, dy: 0.04, color: "#3b3b3b" } }, numScale: 0.82, numDy: -0.1,
  shorts: { base: BV.black, sh: "#000", line: "#000", rim: "#8b93a8", rimo: 0.4, shc: "#000", sho: 0.35, trim: BV.yellow },
  sock: { base: BV.black, sh: "#000", line: "#000", band: BV.yellow },
});

// =====================================================================================================
// 6 · MANCHESTER UNITED 2003-04 titular (vermelha) — RONALDO 7. Vermelha; painéis pretos nas laterais, da axila até a barra,
// fechando numa costura preta curva acima da barra; gola redonda branca com friso preto; punhos pretos;
// nome e número brancos com contorno preto fino (pela foto da camisa 10 da loja).
// =====================================================================================================
const MU = { red: "#d0101e", dark: "#9c0a14", black: "#141414", white: "#f7f7f4" };
const muPanels = [...[-1, 1].map((s) => ({ pts: [[s * 0.82, 0.26], [s * 1.4, 0.26], [s * 1.4, 0.86], [s * 0.86, 0.86], [s * 0.8, 0.6]], fill: MU.black })),
  { line: curve((x) => 0.86 - 0.025 * (1 - x * x), -1.3, 1.3), stroke: MU.black, w: 2.8 }];
export const MUN0304 = kit({
  base: MU.red, line: "#4a0408", shc: "#2a0005", sho: 0.28, rim: "#ff9a9a", rimo: 0.35, hem: MU.dark,
  collar: { type: "crew", color: MU.white, inner: MU.black, w: 9 }, cuff: MU.black,
  front: muPanels, back: muPanels, side: [{ pts: [[-1.5, 0.26], [-0.95, 0.26], [-0.95, 0.86], [-1.5, 0.86]], fill: MU.black }, { line: curve((x) => 0.86, -1.3, 1.1), stroke: MU.black, w: 2.8 }],
  name: "RONALDO", number: "7", nameStyle: { fill: MU.white, font: "Archivo Black, sans-serif", ls: 0.03, stroke: MU.black, sw: 0.05 }, numStyle: { fill: MU.white, stroke: MU.black, sw: 0.035 }, numScale: 1.05,
  shorts: { base: MU.white, sh: "#cfd3da", line: "#7a8290", rim: "#ffffff", rimo: 0.5, shc: "#1d2d4a", sho: 0.22, trim: MU.black },
  sock: { base: MU.black, sh: "#000", line: "#000", band: MU.white },
});

export const KITS = { alemanha98: GER98, leicester1516: LEI1516, barca1617: BAR1617, polonia22: POL22, dortmund2223: BVB2223, manutd0304: MUN0304 };
