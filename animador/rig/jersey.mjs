// Camisa voando (vetor): frente/costas, giro por escala em x, fase dourada → camisa do clube, brilho e clarão
import { f2, id, fine } from "./char4.mjs";

const FRONT = "M-55,-150 C-30,-122 30,-122 55,-150 L120,-132 C140,-124 160,-108 176,-82 L150,-30 C138,-38 120,-48 106,-54 C108,0 110,80 112,150 C40,160 -40,160 -112,150 C-110,80 -108,0 -106,-54 C-120,-48 -138,-38 -150,-30 L-176,-82 C-160,-108 -140,-124 -120,-132 Z";
const BACK = FRONT.replace("C-30,-122 30,-122 55,-150", "C-30,-142 30,-142 55,-150");
const NECK_F = "M-55,-150 C-30,-122 30,-122 55,-150", NECK_B = "M-55,-150 C-30,-142 30,-142 55,-150";

export const star = (x, y, r) => `M${f2(x)},${f2(y - r)} L${f2(x + r * 0.22)},${f2(y - r * 0.22)} L${f2(x + r)},${f2(y)} L${f2(x + r * 0.22)},${f2(y + r * 0.22)} L${f2(x)},${f2(y + r)} L${f2(x - r * 0.22)},${f2(y + r * 0.22)} L${f2(x - r)},${f2(y)} L${f2(x - r * 0.22)},${f2(y - r * 0.22)} Z`;
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// brilhos piscando ao redor de um ponto (semente fixa)
export function sparkles(cx, cy, R, n, t, op = 1, seed = 7, color = "#fff6d0") {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = R * (0.35 + 0.65 * Math.sqrt(r())), ph = r() * 6.28, sp = 2 + r() * 3, sz = 5 + r() * 9;
    const tw = Math.max(0, Math.sin(t * sp + ph)); if (tw < 0.05) continue;
    s += `<path d="${star(cx + Math.cos(a) * d, cy + Math.sin(a) * d - (t * 18 * (0.5 + r())) % 40, sz * tw)}" fill="${color}" fill-opacity="${f2(op * tw)}"/>`;
  }
  return s;
}

// raios de luz em leque, girando devagar
export function rays(cx, cy, t, op, n = 14, len = 2600) {
  if (op <= 0.01) return "";
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + t * 0.12, w = 0.05 + 0.03 * Math.sin(i * 2.3);
    const p1 = [cx + Math.cos(a - w) * len, cy + Math.sin(a - w) * len], p2 = [cx + Math.cos(a + w) * len, cy + Math.sin(a + w) * len];
    s += `<path d="M${f2(cx)},${f2(cy)} L${f2(p1[0])},${f2(p1[1])} L${f2(p2[0])},${f2(p2[1])} Z" fill="url(#rayG)" fill-opacity="${f2(op * (i % 2 ? 0.55 : 1))}"/>`;
  }
  return s;
}

// o: { x, y, s, rot, turn (graus; 0 = frente, 180 = costas), gold (1 = dourada, 0 = clube), flash (0..1), t, J (material do clube), glow }
export function flyingJersey(o) {
  const sx = Math.cos((o.turn * Math.PI) / 180), back = sx < 0, ax = Math.max(0.06, Math.abs(sx));
  const P = back ? BACK : FRONT, NK = back ? NECK_B : NECK_F, J = o.J, c = id("clip"), sh = id("clip");
  const flutter = Math.sin(o.t * 5.3) * 3, breathe = 1 + Math.sin(o.t * 3.1) * 0.02;
  const glow = o.glow ?? 1;
  let s = `<g id="${id("camisa_voando")}">`;
  if (glow > 0) s += `<circle cx="${f2(o.x)}" cy="${f2(o.y)}" r="${f2(270 * o.s * (1 + 0.06 * Math.sin(o.t * 4)))}" fill="url(#glow)" fill-opacity="${f2(glow * (0.55 + 0.45 * o.gold))}"/>`;
  s += `<g transform="translate(${f2(o.x)} ${f2(o.y)}) rotate(${f2(o.rot)}) skewX(${f2(flutter)}) scale(${f2(o.s * ax)} ${f2(o.s * breathe)})">`;
  s += `<clipPath id="${c}"><path d="${P}"/></clipPath>`;
  // --- camisa do clube
  const club = `<path d="${P}" fill="${J.base}"/><g clip-path="url(#${c})">` +
    (J.paint ? J.paint("flat", { back, J }) : [-88, 0, 88].map((x) => `<path d="M${x - 24},-200 L${x + 24},-200 L${x + 26},200 L${x - 26},200 Z" fill="${J.stripe}"/>`).join("")) +
    `<path d="${P}" fill="url(#jshade)"/>` +
    ["M-80,40 C-60,30 -40,28 -20,32", "M30,70 C50,60 70,58 90,62", "M-100,-60 C-90,-40 -86,-20 -88,0"].map((d) => fine(d, J.shc, 4, 0.35)).join("") + `</g>` +
    `<path d="${NK}" fill="none" stroke="${J.trim}" stroke-width="10" stroke-linecap="round"/>` + (J.extra?.("flat_collar", { back, J }) ?? "") +
    `<path d="M176,-82 L150,-30 M-176,-82 L-150,-30" stroke="${J.cuff ?? J.trim}" stroke-width="9" stroke-linecap="round"/>` +
    (J.drawNumber ? (back ? J.drawName({ text: J.name, x: 0, y: -66, size: 34 }) + J.drawNumber({ text: J.number, name: J.name, x: 0, y: 74, size: 140 }) : J.frontNumber ? J.drawNumber({ text: J.number, x: 0, y: 40, size: 80, front: true }) : "") : (back && J.name ? `<text x="0" y="-62" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" letter-spacing="2" fill="${J.numCol}" stroke="${J.numLine}" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${J.name}</text>` : "") +
    (!back && J.frontNumber ? `<text x="0" y="-38" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="64" fill="${J.numCol}" stroke="${J.numLine}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${J.number}</text>` : "") +
    (back ? `<text x="0" y="62" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="150" fill="${J.numCol}" stroke="${J.numLine}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${J.number}</text>` : ""));
  s += `<g id="${id("camisa_clube")}">${club}</g>`;
  // --- fase dourada (por cima, some quando gold → 0)
  if (o.gold > 0.01) {
    const band = ((o.t * 0.9) % 1.6) * 600 - 480;
    s += `<g id="${id("camisa_dourada")}" opacity="${f2(o.gold)}"><path d="${P}" fill="url(#gold)"/><g clip-path="url(#${c})">` +
      [-88, 0, 88].map((x) => `<path d="M${x - 24},-200 L${x + 24},-200 L${x + 26},200 L${x - 26},200 Z" fill="#fff3c4" fill-opacity="0.22"/>`).join("") +
      `<path d="M${f2(band)},-220 L${f2(band + 70)},-220 L${f2(band - 60)},220 L${f2(band - 130)},220 Z" fill="#ffffff" fill-opacity="0.55"/>` + `</g>` +
      `<path d="${NK}" fill="none" stroke="#b07a1c" stroke-width="10" stroke-linecap="round"/>` +
      (back ? `<text x="0" y="62" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="150" fill="#fff6d6" stroke="#a8731d" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${J.number}</text>` : "") + `</g>`;
  }
  if (o.flash > 0.01) s += `<path d="${P}" fill="#fffdf2" fill-opacity="${f2(o.flash)}"/>`;
  if (ax < 0.6) s += `<path d="${P}" fill="#000" fill-opacity="${f2((0.6 - ax) * 0.4)}"/>`; // de lado, a camisa escurece
  s += `<path d="${P}" fill="none" stroke="${o.gold > 0.5 ? "#8a5a12" : J.line}" stroke-width="${f2(4 / Math.max(0.5, ax))}" stroke-linejoin="round"/>`;
  return s + `</g></g>`;
}
