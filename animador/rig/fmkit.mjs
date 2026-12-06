// Kit de cenas do Football Mythos (vídeos 2–6): texto, quadro, emblema, confete, torcida, placar, troféu, transições,
// personagens (frente/costas/perfil) com ids isolados, sem camisa, sentado, ajoelhado. 1080×1920, 24 fps, 720 quadros.
import { DEFS as FMDEFS, textBlock, layout, emblem, E, clamp, spring, rng, mixHex, LIME } from "./fmstyle.mjs";
import { scoped, JDEFS, ballSvg, stadiumSide, runPose, shiftPose, HIP0 } from "./video_cro98.mjs";
import { view } from "./views.mjs";
import { characterOrdered, resetIds } from "./char4.mjs";
import { makeSim, P as PZ, ANT, CONT, KICK, CELEB, CROUCH, R as REST, track, X0, G } from "./story.mjs";
import { walkTense, runBack, runFront } from "./poses_fm.mjs";
export { E, clamp, spring, rng, mixHex, LIME, emblem, scoped, ballSvg, stadiumSide, runPose, shiftPose, HIP0, view, characterOrdered, resetIds, makeSim, PZ, ANT, CONT, KICK, CELEB, CROUCH, REST, track, X0, G, walkTense, runBack, runFront };
export const FPS = 24, N = 720;
export const f2 = (x) => Math.round(x * 100) / 100;
export const EXTRA_DEFS = `<filter id="silBlue"><feColorMatrix type="matrix" values="0 0 0 0 0.04  0 0 0 0 0.09  0 0 0 0 0.25  0 0 0 1 0"/></filter>` +
  `<filter id="silDark"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.035  0 0 0 0 0.045  0 0 0 1 0"/></filter>` +
  `<filter id="grey"><feColorMatrix type="saturate" values="0"/></filter>` + [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((v, i) => `<filter id="sat${i + 1}"><feColorMatrix type="saturate" values="${v}"/></filter>`).join("") +
  `<filter id="ghost"><feColorMatrix type="matrix" values="0 0 0 0 0.75  0 0 0 0 0.85  0 0 0 0 1  0 0 0 0.45 0"/><feGaussianBlur stdDeviation="1.5"/></filter>` +
  Array.from({ length: 24 }, (_, i) => `<filter id="bl${i + 1}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${i + 1}"/></filter>`).join("");
export const svgFrame = (body) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${FMDEFS}${JDEFS}${EXTRA_DEFS}</defs>${body}</svg>`;
// texto de tela exatamente como no roteiro: TEXT = [[frase, índice da 1ª palavra em limão], ...]
export const makeText = (TEXT, def = {}) => (i, f, o = {}) => { if (process.env.FM_NOTEXT) return ""; const size = o.size ?? def.size ?? 112, maxW = o.maxW ?? def.maxW ?? 820;
  return textBlock(layout(TEXT[i][0], size, maxW, TEXT[i][1]), { x: o.x ?? def.x ?? 120, y: o.y ?? def.y ?? 430, size, f, style: o.style, out: o.out, key: i, maxW, delay: o.delay }); };
export const vig = () => `<rect width="1080" height="1920" fill="url(#vig)"/>`;
export const flashRect = (k, c = "#fffaf0") => (k > 0 ? `<rect width="1080" height="1920" fill="${c}" fill-opacity="${f2(k)}"/>` : "");
export const flashAt = (f, peak) => (f < peak - 6 || f > peak + 8 ? 0 : f <= peak ? E.io((f - (peak - 6)) / 6) : 1 - E.io((f - peak) / 8));
// emblema final: começa em l0 (quadros locais), fundo escurece antes
export const emblemEnd = (l, l0, word = "FOOTBALL MYTHOS") => (l >= l0 - 8 ? `<rect width="1080" height="1920" fill="#07090d" fill-opacity="${f2(E.io(clamp((l - l0 + 8) / 10)))}"/>` + emblem(540, 900, 250, l - l0, { word }) : "");
// pessoa: kind "front" | "back" (views) ou "side" (perfil do rig, pose PZ). Transform posiciona o pé no (x, y) com escala s.
export function who(kind, pose, M, x, y, s = 1, o = {}) {
  resetIds();
  const B = M.build ?? {}, sx = o.close ? 1 : B.sx ?? 1, sy = o.close ? 1 : B.sy ?? 1; // adulto: corpo esticado, cabeça compensada
  if (B.sx || B.sy) M = { ...M, build: { ...B, hx: (B.head ?? 1) * (B.adult ? 0.92 : 1) / sx, hy: (B.head ?? 1) * (B.adult ? 1.06 : 1) / sy } };
  const svg = kind === "side" ? characterOrdered(pose, M).svg : view(kind, pose, M);
  const fx = kind === "side" ? (pose.hip?.[0] ?? X0) : 540, mirror = o.mirror ? -1 : 1;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s * mirror * sx)} ${f2(s * sy)}) translate(${f2(-fx)} -1560)"${o.filter ? ` filter="url(#${o.filter})"` : ""}${o.opacity != null ? ` opacity="${f2(o.opacity)}"` : ""}>${o.shadow === false ? "" : `<ellipse cx="${f2(fx)}" cy="1562" rx="120" ry="16" fill="#000" fill-opacity="0.45"/>`}${scoped(svg)}</g>`;
}
// sem camisa: o tronco e as mangas viram pele (gola e punhos somem na cor da pele)
export const shirtless = (M) => ({ ...M, shirtless: true });
// confete caindo (semente fixa)
export function confetti(l, cols, seed = 7, n = 90, speed = 1, settle = null) {
  let s = ""; const r = rng(seed);
  for (let i = 0; i < n; i++) { const x0 = r() * 1080, sp = (50 + r() * 70) * speed, ph = r() * 1900, c = cols[i % cols.length], w = 10 + r() * 8;
    let y = (ph + l * sp / FPS * 4) % 2100 - 100; if (settle != null) y = Math.min(y, settle + r() * 300);
    const x = x0 + 16 * Math.sin(l / 9 + i), rot = (l * 9 + i * 40) % 360;
    s += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(w * 0.6)}" fill="${c}" transform="rotate(${f2(rot)} ${f2(x)} ${f2(y)})"/>`; }
  return s;
}
// arquibancada de pontos (torcida) — jump: quanto pula (0..1), cols por linha
export function crowd(x, y, w, h, cols, seed, l, jump = 0, dot = 9, gap = 26) {
  let s = ""; const r = rng(seed), rows = Math.floor(h / gap), per = Math.floor(w / gap);
  for (let row = 0; row < rows; row++) for (let i = 0; i < per; i++) { const ph = r() * 6.28, c = cols[Math.floor(r() * cols.length)];
    const yy = y + row * gap + (row % 2) * 2 - jump * Math.max(0, Math.sin(l * 0.55 + ph)) * 10, xx = x + i * gap + (row % 2) * gap / 2 + r() * 4;
    s += `<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${dot}" fill="${c}"/>`; }
  return s;
}
// taça genérica (sem marca): copa + alças + base
export function trophy(cx, cy, s = 1, col = "#e9edf2", shine = "#ffffff", dark = "#8d96a3") {
  const T = (d) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, a, b) => `${f2(cx + a * s)},${f2(cy + b * s)}`);
  return `<g><path d="${T("M-60,-170 C-60,-90 -40,-50 -14,-36 L-12,0 L-34,14 L-34,34 L34,34 L34,14 L12,0 L14,-36 C40,-50 60,-90 60,-170 Z")}" fill="${col}" stroke="${dark}" stroke-width="${f2(4 * s)}" stroke-linejoin="round"/>` +
    `<path d="${T("M-60,-150 C-96,-150 -100,-96 -56,-84")}" fill="none" stroke="${col}" stroke-width="${f2(12 * s)}"/><path d="${T("M60,-150 C96,-150 100,-96 56,-84")}" fill="none" stroke="${col}" stroke-width="${f2(12 * s)}"/>` +
    `<path d="${T("M-40,-160 C-40,-100 -28,-70 -10,-58")}" fill="none" stroke="${shine}" stroke-width="${f2(8 * s)}" stroke-opacity="0.7" stroke-linecap="round"/>` +
    `<rect x="${f2(cx - 44 * s)}" y="${f2(cy + 34 * s)}" width="${f2(88 * s)}" height="${f2(26 * s)}" rx="${f2(4 * s)}" fill="#3b2a1e"/></g>`;
}
// placar retangular de TV
export function board(x, y, left, score, right, o = {}) {
  const w = o.w ?? 640, h = o.h ?? 120, fs = o.fs ?? 58;
  return `<g filter="url(#fmShadow)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#0a0b0d" fill-opacity="0.85"/>` +
    `<text x="${x + 30}" y="${y + h * 0.68}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${fs}" fill="#fff">${left}</text>` +
    `<text x="${x + w / 2}" y="${y + h * 0.7}" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="900" font-size="${fs * 1.3}" fill="${o.scoreCol ?? LIME}">${score}</text>` +
    `<text x="${x + w - 30}" y="${y + h * 0.68}" text-anchor="end" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${fs}" fill="#fff">${right}</text>` +
    (o.clock ? `<text x="${x + w / 2}" y="${y + h + 52}" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="46" fill="#fff">${o.clock}</text>` : "") + `</g>`;
}
// chuva diagonal
export function rain(l, seed = 3, n = 110, op = 0.35) { let s = ""; const r = rng(seed); for (let i = 0; i < n; i++) { const x = (r() * 1300 + l * 9) % 1300 - 110, y = (r() * 2000 + l * 70 * (0.8 + r() * 0.4)) % 2000 - 40; s += `<path d="M${f2(x)},${f2(y)} l-10,46" stroke="#cfe0ff" stroke-opacity="${op}" stroke-width="2.2"/>`; } return s; }
// refletores de estádio (topo)
export function floodlights(l, y = 150, n = 4, op = 0.9) { let s = ""; for (let i = 0; i < n; i++) { const x = 120 + i * (840 / Math.max(1, n - 1)); s += `<rect x="${x - 70}" y="${y}" width="140" height="44" rx="8" fill="#20283a"/>` + Array.from({ length: 6 }, (_, k) => `<circle cx="${x - 55 + k * 22}" cy="${y + 22}" r="8" fill="#fff6dc" fill-opacity="${f2(op)}"/>`).join("") + `<ellipse cx="${x}" cy="${y + 22}" rx="160" ry="90" fill="url(#glow)" fill-opacity="${f2(0.35 * op)}"/>`; } return s; }
// pose sentada de perfil (banco): quadril na altura do banco, coxa na horizontal, canela para baixo
export const sitSide = (x, o = {}) => PZ({ ...REST, hip: [x, 1560 - 24 - 168 - 10 + (o.dy ?? 0)], lean: o.lean ?? 6, footN: [x + 160, 1536], footF: [x + 140, 1536], footNAng: 0, footFAng: 0,
  upN: o.upN ?? 40, foreN: o.foreN ?? -60, upF: o.upF ?? 30, foreF: o.foreF ?? -55, handN: o.handN ?? "relax", handF: o.handF ?? "relax", headRot: o.headRot ?? 14, face: { mouth: "press", brow: 0.6, look: [2, 2], ...(o.face ?? {}) } });
// de joelhos, visto de costas (views): quadril baixo, canelas apontando para a câmera (encurtadas), solas aparecendo
export const kneelBack = (o = {}) => ({ kneel: true, bob: 150 + (o.bob ?? 0), stance: 40, armL: o.armL ?? [62, 142], armR: o.armR ?? [62, 142], handL: "fist", handR: "fist", leanFwd: o.lean ?? 0.8 });
// texto avulso (placar, tabela, números grandes)
export const T = (x, y, t, size, o = {}) => `<text x="${f2(x)}" y="${f2(y)}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""} font-family="${o.font ?? "Barlow Condensed"}"${o.italic === false ? "" : ` font-style="italic"`} font-weight="${o.w ?? 800}" font-size="${size}" fill="${o.fill ?? "#fff"}"${o.op != null ? ` fill-opacity="${f2(o.op)}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}>${t}</text>`;

// curvas Bezier cúbicas (como no CSS): BZ.out = entrada de cauda longa, BZ.io = mudança de lugar, BZ.in = saída
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t, Y = (t) => ((ay * t + by) * t + cy) * t, dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (u) => { u = clamp(u); let t = u; for (let i = 0; i < 8; i++) { const e = X(t) - u, d = dX(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; } t = clamp(t); return Y(t); };
}
export const BZ = { out: bezier(0.16, 1, 0.3, 1), io: bezier(0.65, 0, 0.35, 1), in: bezier(0.7, 0, 0.84, 0), soft: bezier(0.45, 0, 0.55, 1), drift: bezier(0.3, 0.1, 0.7, 0.9) };
// desfoque contínuo (sem degraus): cada valor ganha seu próprio filtro dentro do quadro
let blurN = 0;
export const blurG = (v, content) => { if (v < 0.05) return content; const id = `fb${blurN++}`; return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${f2(v)}"/></filter><g filter="url(#${id})">${content}</g>`; };
export const blurX = (v, content) => { if (v < 0.05) return content; const id = `fx${blurN++}`; return `<filter id="${id}" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation="${f2(v)} 0"/></filter><g filter="url(#${id})">${content}</g>`; };
