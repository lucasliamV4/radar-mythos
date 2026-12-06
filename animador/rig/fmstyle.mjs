// Football Mythos — estilo do canal: texto branco grande em Barlow Condensed itálico, destaque verde-limão,
// sem caixa, com sombra projetada (opacidade 75%, desfoque ~10); emblema da coroa de louros com o 10.
import { FONTW } from "./fontw.mjs";
export const LIME = "#b8f135", WHITE = "#ffffff", BLACK = "#0a0b0d";
export const FONT = `font-family="Barlow Condensed" font-style="italic"`;
const f2 = (x) => Math.round(x * 100) / 100;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const E = {
  io: (u) => { u = clamp(u); return u * u * u * (u * (6 * u - 15) + 10); },
  out: (u) => 1 - (1 - clamp(u)) ** 4,                       // power4.out (entrada de cauda longa)
  expo: (u) => (clamp(u) >= 1 ? 1 : 1 - 2 ** (-10 * clamp(u))),
  in: (u) => clamp(u) ** 3,                                   // saída
  lin: (u) => clamp(u),
};
// mola em forma fechada (regra da skill): 0 → 1 com overshoot
export function spring(t, freq = 2.2, z = 0.6) {
  if (t <= 0) return 0; const w = 2 * Math.PI * freq, wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
}
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const textW = (t, size, w = "800") => size * [...t].reduce((a, c) => a + (FONTW["barlow" + w][c] ?? 0.45), 0);

// filtros: sombra do texto (desfoque ~10, 75%) e desfoques para entradas
export const DEFS = `<filter id="fmShadow" x="-20%" y="-30%" width="140%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dx="0" dy="6" result="b"/>` +
  `<feFlood flood-color="#000" flood-opacity="0.75"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
  Array.from({ length: 12 }, (_, i) => `<filter id="fmBlur${i + 1}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="${i + 1}"/></filter>`).join("");

// bloco de texto: lines = [[["In 1998,", false], ["this", false]], ...] (palavras; true = destaque limão)
// o: { x, y (linha de base da 1ª linha), size, lead, f (quadro local), style: 'blur'|'letters'|'wipe'|'ink', stagger, out (quadro de saída) }
export function textBlock(lines, o) {
  const size = o.size ?? 112, lead = o.lead ?? size * 0.98, w = o.weight ?? "800", st = o.stagger ?? 3, f = o.f;
  let s = `<g filter="url(#fmShadow)">`, k = 0, wordIdx = 0;
  const exitK = o.out != null ? E.in((f - o.out) / 6) : 0; // saída: some com desfoque, 6 quadros (≈45% da entrada)
  lines.forEach((ln, li) => {
    let x = o.x; const y = o.y + li * lead;
    ln.forEach(([word, hl]) => {
      const t0 = o.times ? (o.times[wordIdx] ?? 0) : wordIdx * st + (hl ? 6 : 0) + (o.delay ?? 0); // +6 quadros antes da palavra-chave (ou tempo de cada palavra)
      const u = (f - t0) / 12;
      const color = hl ? LIME : WHITE, ww = textW(word, size, w);
      let el = "";
      if (o.style === "letters") {
        let xx = x;
        [...word].forEach((ch, ci) => { const uu = clamp((f - t0 - ci) / 6); const sp = spring((f - t0 - ci) / 24, 2.4, 0.7);
          if (uu > 0) el += `<text x="${f2(xx)}" y="${f2(y + (1 - sp) * size * 0.35)}" ${FONT} font-weight="${w}" font-size="${size}" fill="${color}" opacity="${f2(uu)}">${esc(ch)}</text>`; xx += textW(ch, size, w); });
      } else if (o.style === "ink") { // cinza → tinta
        const uu = clamp(u * 1.6), c = mixHex("#6b6f78", color, E.out((f - t0 - 4) / 10));
        if (uu > 0) el = `<text x="${f2(x)}" y="${f2(y)}" ${FONT} font-weight="${w}" font-size="${size}" fill="${c}" opacity="${f2(uu)}">${esc(word)}</text>`;
      } else if (o.style === "wipe") { // linha que revela com desfoque
        const uu = E.out((f - li * 4 - (o.delay ?? 0)) / 12); const b = Math.round((1 - uu) * 8);
        if (uu > 0) { const id = `wp${li}_${wordIdx}_${o.key ?? 0}`;
          el = `<clipPath id="${id}"><rect x="${f2(o.x - 20)}" y="${f2(y - size)}" width="${f2((o.maxW ?? 900) * uu + 40)}" height="${f2(size * 1.3)}"/></clipPath>` +
            `<g clip-path="url(#${id})"${b > 0 ? ` filter="url(#fmBlur${b})"` : ""}><text x="${f2(x)}" y="${f2(y)}" ${FONT} font-weight="${w}" font-size="${size}" fill="${color}">${esc(word)}</text></g>`; }
      } else { // blur por palavra
        const uu = E.out(u); const b = Math.round((1 - uu) * 10);
        if (uu > 0.01) el = `<g opacity="${f2(clamp(u * 2))}"${b > 0 ? ` filter="url(#fmBlur${b})"` : ""}><text x="${f2(x + (1 - uu) * 14)}" y="${f2(y)}" ${FONT} font-weight="${w}" font-size="${size}" fill="${color}">${esc(word)}</text></g>`;
      }
      if (exitK > 0 && el) { const b = Math.max(1, Math.round(exitK * 10)); el = `<g opacity="${f2(1 - exitK)}" filter="url(#fmBlur${b})">${el}</g>`; }
      s += el; x += ww + size * 0.22; wordIdx++; k++;
    });
  });
  return s + `</g>`;
}
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function mixHex(a, b, k) { k = clamp(k); return "#" + [0, 2, 4].map((i) => Math.round(parseInt(a.substr(1 + i, 2), 16) * (1 - k) + parseInt(b.substr(1 + i, 2), 16) * k).toString(16).padStart(2, "0")).join(""); }
// quebra uma frase em linhas que cabem em maxW (destaques: lista de palavras em limão a partir de um índice)
export function layout(sentence, size, maxW, hlFrom = Infinity, w = "800") {
  const words = sentence.split(" "), lines = [[]]; let cur = 0;
  words.forEach((wd, i) => { const ww = textW(wd, size, w) + (cur > 0 ? size * 0.22 : 0); if (cur + ww > maxW && cur > 0) { lines.push([]); cur = 0; } lines[lines.length - 1].push([wd, i >= hlFrom]); cur += textW(wd, size, w) + size * 0.22; });
  return lines;
}

// ---------- emblema: coroa de louros com o 10 ----------
// u = progresso 0..1 da entrada (folhas em sequência com mola, o 10 assenta por último)
export function emblem(cx, cy, R, f, o = {}) {
  let s = `<g id="emblema">`;
  const D = Math.PI / 180, th0 = 84, th1 = -38, leaves = 8;
  const P = (side, th) => [cx + side * R * Math.cos(th * D), cy + R * Math.sin(th * D)];
  // haste: dois ramos que sobem do pé até os lados, abertos em cima
  const stem = E.out(f / 10);
  if (stem > 0) for (const side of [-1, 1]) { const pts = Array.from({ length: 25 }, (_, i) => P(side, th0 + (th1 - th0) * (i / 24) * stem)); s += `<path d="M${pts.map((q) => `${f2(q[0])},${f2(q[1])}`).join(" L")}" fill="none" stroke="${LIME}" stroke-width="${f2(R * 0.035)}" stroke-linecap="round"/>`; }
  for (const side of [-1, 1]) for (let i = 0; i < leaves; i++) {
    const th = th0 - 8 + ((th1 - th0 + 10) * i) / (leaves - 1), alt = i % 2 ? 1 : -1; // folhas alternam por fora e por dentro
    const tang = Math.atan2(-Math.cos(th * D), Math.sin(th * D)) / D;                  // direção da haste subindo (lado direito)
    const ang = side > 0 ? tang + alt * 32 : 180 - tang - alt * 32;
    const [px, py] = P(side, th), sp = spring((f - 2 - i) / 24, 2.6, 0.62);
    if (sp <= 0.001) continue;
    const L = R * (0.4 - i * 0.022), Wd = L * 0.4;
    s += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(ang)}) scale(${f2(sp)})"><path d="M0,0 C${f2(L * 0.3)},${f2(-Wd)} ${f2(L * 0.8)},${f2(-Wd * 0.8)} ${f2(L)},0 C${f2(L * 0.8)},${f2(Wd * 0.8)} ${f2(L * 0.3)},${f2(Wd)} 0,0 Z" fill="${LIME}"/></g>`;
  }
  const n = spring((f - 8) / 24, 2.4, 0.65);
  if (n > 0) s += `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(0.85 + 0.15 * n)})" opacity="${f2(clamp((f - 8) / 6))}"><text x="0" y="${f2(R * 0.36)}" text-anchor="middle" ${FONT} font-weight="900" font-size="${f2(R * 1.05)}" fill="${WHITE}">10</text></g>`;
  if (o.word) { const u = clamp((f - 12) / 8); if (u > 0) s += `<text x="${f2(cx)}" y="${f2(cy + R * 1.55)}" text-anchor="middle" ${FONT} font-weight="800" font-size="${f2(R * 0.34)}" letter-spacing="${f2(R * 0.05)}" fill="${WHITE}" opacity="${f2(u)}">${o.word}</text>`; }
  return s + `</g>`;
}
