// Torcida 2D em primeiro plano (pessoas simples, em fileiras com profundidade). Modos: boo, ooh, clap, wave (lenço), cheer, still, cry, dance.
import { f2, f4, BZ, clamp, rng, darken } from "./fm2.mjs";
const SK = ["#e9b893", "#c98e68", "#8a5a3c", "#f1c9a5", "#a8704c"];
function limb(a, b, c, col, w) {
  const d = `M${f2(a[0])},${f2(a[1])} L${f2(b[0])},${f2(b[1])} L${f2(c[0])},${f2(c[1])}`;
  return `<path d="${d}" stroke="#1b1424" stroke-width="${w + 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
// o: { shirts, scarves (null = sem cachecol), hats (prob. de chapéu), k (0 sentado … 1 de pé), still (sem balanço) }
export function fan(x, y, s, mode, l, seed, o = {}) {
  const r = rng(seed), skin = SK[Math.floor(r() * 5)], shirts = o.shirts ?? ["#4b2a7b", "#f4f4f0", "#22202a"], shirt = shirts[Math.floor(r() * shirts.length)], ph = r() * 6.28, kind = r();
  const hat = r() < (o.hats ?? 0), wob = o.still ? 0 : 6 * Math.sin(l * 0.35 + ph), k = o.k ?? 1, lift = (1 - k) * 110;
  const sc = o.scarves === null ? null : (o.scarves ?? ["#f4f4f0", "#4b2a7b"])[r() > 0.5 ? 0 : 1];
  const sh = [[-52, -160], [52, -160]]; let a = "", face = "";
  const O = `<ellipse cx="0" cy="-218" rx="11" ry="14" fill="#3a1414"/>`;
  if (mode === "boo") {
    if (kind < 0.55) { const e = [92, -245 + wob], h = [84, -325 + wob];
      a += limb(sh[1], e, h, skin, 24) + `<circle cx="${f2(h[0])}" cy="${f2(h[1])}" r="19" fill="${skin}" stroke="#1b1424" stroke-width="5"/><rect x="${f2(h[0] - 6)}" y="${f2(h[1] + 10)}" width="12" height="30" rx="6" fill="${skin}" stroke="#1b1424" stroke-width="4"/>` + limb(sh[0], [-72, -90], [-66, -20], skin, 24);
    } else a += limb(sh[0], [-82, -175 + wob * 0.3], [-24, -218], skin, 24) + limb(sh[1], [82, -175 + wob * 0.3], [24, -218], skin, 24);
    face = O;
  } else if (mode === "ooh") { a += limb(sh[0], [-98, -245], [-30, -278], skin, 24) + limb(sh[1], [98, -245], [30, -278], skin, 24); face = O; }
  else if (mode === "cry") { a += limb(sh[0], [-80, -120], [-22, -230], skin, 24) + limb(sh[1], [80, -120], [22, -230], skin, 24);
    face = `<path d="M-14,-205 Q0,-214 14,-205" stroke="#3a1414" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  else if (mode === "laugh") { const hb = 8 * Math.abs(Math.sin(l * 0.7 + ph));
    if (kind < 0.34) a += limb(sh[0], [-60, -70], [-10, -60], skin, 24) + limb(sh[1], [110, -180], [190, -230 + hb], skin, 24);
    else if (kind < 0.67) a += limb(sh[0], [-70, -80], [-16, -64 + hb], skin, 24) + limb(sh[1], [70, -80], [16, -64 + hb], skin, 24);
    else a += limb(sh[0], [-96, -150], [-40, -40 + hb], skin, 24) + limb(sh[1], [96, -250 + hb], [70, -330 + hb], skin, 24);
    face = `<ellipse cx="0" cy="${f2(-214 - hb * 0.3)}" rx="16" ry="${f2(12 + hb)}" fill="#3a1414"/><path d="M-26,-252 q8,-8 16,0 M10,-252 q8,-8 16,0" stroke="#1b1424" stroke-width="5" fill="none"/>`; }
  else if (mode === "still") { a += limb(sh[0], [-70, -90], [-66, -20], skin, 24) + limb(sh[1], [70, -90], [66, -20], skin, 24);
    face = `<path d="M-12,-212 L12,-212" stroke="#3a1414" stroke-width="6" stroke-linecap="round"/>`; }
  else if (mode === "wave" || mode === "cheer" || mode === "dance") {
    const up = mode === "dance" ? 0.5 + 0.5 * Math.sin(l * 0.4 + ph) : 1, sw = mode === "wave" ? 22 * Math.sin(l * 0.45 + ph) : 8 * Math.sin(l * 0.5 + ph);
    const hR = [70 + sw, -330 + 60 * (1 - up)], hL = mode === "wave" ? [-66, -20] : [-70 - sw, -330 + 60 * (1 - up)];
    a += limb(sh[1], [96, -250 + 40 * (1 - up)], hR, skin, 24) + (mode === "wave" ? limb(sh[0], [-70, -90], hL, skin, 24) : limb(sh[0], [-96, -250 + 40 * (1 - up)], hL, skin, 24));
    if (mode === "wave") a += `<path d="M${f2(hR[0])},${f2(hR[1])} q${f2(30 + sw)},-24 ${f2(64 + sw)},-6 q-6,30 ${f2(-34 - sw * 0.5)},44 Z" fill="#fbfbf6" stroke="#9aa0a6" stroke-width="3"/>`;
    face = `<path d="M-14,-222 Q0,-204 14,-222" stroke="#3a1414" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  } else { // clap
    const g = 6 + 16 * Math.abs(Math.sin(l * 0.52 + ph)), up = BZ.out(clamp((k - 0.5) * 2)), L = (p, q) => [p[0] + (q[0] - p[0]) * up, p[1] + (q[1] - p[1]) * up];
    a += limb(sh[0], L([-70, -90], [-78, -270]), L([-40, -40], [-g, -345]), skin, 24) + limb(sh[1], L([70, -90], [78, -270]), L([40, -40], [g, -345]), skin, 24);
    face = `<path d="M-14,-222 Q0,-206 14,-222" stroke="#3a1414" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }
  const body = `<path d="M-72,40 L-64,-168 Q0,-204 64,-168 L72,40 Z" fill="${shirt}" stroke="#1b1424" stroke-width="6"/>` +
    (sc ? `<path d="M-50,-184 Q0,-158 50,-184 L52,-160 Q0,-134 -52,-160 Z" fill="${sc}" stroke="#1b1424" stroke-width="4"/>` : `<path d="M-22,-188 L0,-160 L22,-188" stroke="#1b1424" stroke-width="5" fill="none"/>`) +
    `<path d="M-14,-196 L-14,-176 L14,-176 L14,-196 Z" fill="${skin}" stroke="#1b1424" stroke-width="5"/>` + // pescoço (adulto)
    `<g transform="translate(0 -214) scale(0.76) translate(0 236)">` +
    `<circle cx="0" cy="-236" r="44" fill="${skin}" stroke="#1b1424" stroke-width="6"/>` +
    (hat ? `<path d="M-70,-262 Q0,-280 70,-262 L58,-256 Q0,-268 -58,-256 Z" fill="#3a3128" stroke="#1b1424" stroke-width="4"/><path d="M-40,-262 Q-40,-310 0,-312 Q40,-310 40,-262 Z" fill="#4a3f33" stroke="#1b1424" stroke-width="5"/><rect x="-40" y="-276" width="80" height="10" fill="#1b1424"/>`
      : `<path d="M-44,-246 Q-40,-288 0,-290 Q40,-288 44,-246 Q20,-262 0,-262 Q-20,-262 -44,-246 Z" fill="#2a1e18"/>`) +
    (mode === "cry" || mode === "laugh" ? "" : `<circle cx="-15" cy="-242" r="4" fill="#1b1424"/><circle cx="15" cy="-242" r="4" fill="#1b1424"/>`) +
    `<path d="M-26,-256 L-6,-254 M6,-254 L26,-256" stroke="#1b1424" stroke-width="6" stroke-linecap="round"/>` + (kind < 0.35 ? `<path d="M-14,-226 Q0,-232 14,-226" stroke="#2a1e18" stroke-width="7" fill="none" stroke-linecap="round"/>` : "") + face + `</g>`;
  return `<g transform="translate(${f2(x)} ${f2(y + lift + wob * 0.4)}) scale(${f4(s)})">${body}${a}</g>`;
}
export const ROWS_FAR = [{ y: 900, s: 0.5, n: 9 }, { y: 1030, s: 0.62, n: 7 }, { y: 1180, s: 0.78, n: 6 }];
export const ROWS_NEAR = [{ y: 1150, s: 0.7, n: 7 }, { y: 1450, s: 1.0, n: 5 }, { y: 1820, s: 1.35, n: 4 }];
// o.rows, o.rise(l) → 0..1 por pessoa, o.mode(i, ri) → modo por pessoa (opcional)
export function fans(l, mode, o = {}) {
  if (process.env.FM_SEM_BONECOS === "1") return "";   // estilo dos vídeos publicados: arquibancada só de pontinhos
  const rows = o.rows ?? ROWS_FAR; let s = "";
  rows.forEach((rw, ri) => {
    for (let i = 0; i < rw.n; i++) { const x = (i + 0.5 + (ri % 2) * 0.35) * (1080 / rw.n) - 30, k = o.rise ? clamp(o.rise(l) - i * 0.03 - ri * 0.08) : 1, md = o.mode ? o.mode(i, ri) ?? mode : mode;
      s += fan(x, rw.y, rw.s, md, l, (o.seed ?? 300) + ri * 40 + i, { ...o, k }); }
    if (ri < rows.length - 1) s += darken(0.12);
  });
  return s;
}
