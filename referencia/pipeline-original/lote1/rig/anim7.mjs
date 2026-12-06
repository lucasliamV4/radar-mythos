// teste completo em animação (24 fps): pose viva → olhar (gola) → joelho (barra) → chute → comemoração → joinha → corte para a frente comemorando → costas
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, LUCA, resetIds, COLLAR0 } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
import { view } from "./views.mjs";
const FPS = 24, G = 1560, X0 = 470, HIP0 = G - 24 - 335, R = POSES.repouso;
const E = { io: (u) => u * u * u * (u * (6 * u - 15) + 10), back: (u) => { const s = 1.9; u -= 1; return u * u * ((s + 1) * u + s) + 1; }, in: (u) => u * u * u, out: (u) => 1 - (1 - u) ** 3 };
const P = (o) => ({ ...R, ...o, face: { ...R.face, ...(o.face ?? {}) } });
const LOOKDOWN = P({ headRot: 26, face: { mouth: "press", look: [2, 3] } }), LOOKUP = P({ headRot: -22, face: { mouth: "o", brow: 1, look: [2, -3] } });
const KNEE = P({ hip: [X0, HIP0 - 4], lean: -2, footN: [X0 + 228, HIP0 + 110], footNAng: 20, upN: 38, foreN: -40, upF: -48, foreF: -30, handN: "fist", handF: "open", headRot: 12, face: { mouth: "press", brow: -1, look: [2.5, 2] } });
const ANT = P({ hip: [X0 - 10, HIP0 + 16], lean: 8, footN: [X0 - 120, G - 130], footNAng: 58, upN: -46, foreN: -30, upF: 40, foreF: -24, handN: "fist", handF: "fist", headRot: 6, face: { mouth: "press", brow: -1, look: [3, 2] } });
const KICK = P({ hip: [X0 - 4, HIP0 + 4], lean: -9, footN: [X0 + 232, G - 262], footNAng: -38, upN: 46, foreN: -18, upF: -64, foreF: -24, handN: "open", handF: "open", headRot: 8, face: { mouth: "o", brow: -0.4, look: [3, 2] } });
const CELEB = P({ hip: [X0, HIP0 - 8], lean: -5, footN: [X0 + 52, G - 24], upN: -62, foreN: -100, upF: -158, foreF: -16, handN: "fist", handF: "fist", headRot: -12, face: { eyes: "happy", mouth: "grin", brow: 1 } });
const CROUCH = P({ hip: [X0, HIP0 + 20], lean: 7, upN: 24, foreN: -70, upF: 10, foreF: -60, handN: "fist", handF: "fist", face: { mouth: "press", brow: -0.5 } });
const KEYS = [[0, R], [22, R], [34, LOOKDOWN, "io"], [44, LOOKDOWN], [58, LOOKUP, "io"], [66, LOOKUP], [78, R, "io"], [84, R], [100, KNEE, "back"], [112, KNEE], [126, R, "io"], [130, R], [142, ANT, "io"], [146, KICK, "in"], [154, KICK, "out"], [170, R, "io"], [176, CROUCH, "io"], [184, CELEB, "back"], [215, CELEB]];
const NS = 216, NF = 60, NB = 36;
function mix(a, b, u) { if (typeof a === "number") return a + (b - a) * u; if (Array.isArray(a)) return a.map((v, i) => v + (b[i] - v) * u); if (a && typeof a === "object") { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = a[k] === undefined ? b[k] : b[k] === undefined ? a[k] : mix(a[k], b[k], u); return o; } return u < 0.5 ? a : b; }
function poseAt(f) { if (f <= 0) return KEYS[0][1]; for (let i = 1; i < KEYS.length; i++) { const [f1, p1, e = "io"] = KEYS[i], [f0, p0] = KEYS[i - 1]; if (f <= f1) return mix(p0, p1, E[e]((f - f0) / (f1 - f0))); } return KEYS[KEYS.length - 1][1]; }
const BG = `<rect x="0" y="0" width="1080" height="2200" fill="#efe7da"/><path d="M190,${G + 4} C190,${G - 12} 850,${G - 12} 850,${G + 4} C850,${G + 20} 190,${G + 20} 190,${G + 4} Z" fill="#2b3d2a" fill-opacity="0.16"/>`;
const out = (f, inner) => writeFileSync(`frames7/f${String(f).padStart(4, "0")}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="205 520 660 1173">${BG}${inner}</svg>`);
mkdirSync("frames7", { recursive: true });
const sp = (st, target, k, c) => { for (let i = 0; i < 6; i++) { const dt = 1 / FPS / 6; st.v += (k * (target - st.x) - c * st.v) * dt; st.x += st.v * dt; } };
const col = { xb: { x: COLLAR0.xb, v: 0 }, xf: { x: COLLAR0.xf, v: 0 } }, hem = { f: { x: 0, v: 0 }, m: { x: 0, v: 0 } }; let hx = 0, hv = 0, prevHead = null;
for (let f = 0; f < NS; f++) {
  const p = poseAt(f), late = poseAt(Math.max(0, f - 2)), t = f / FPS;
  p.foreN = late.foreN; p.foreF = late.foreF;                                   // continuidade: antebraço chega 2 quadros depois
  const br = Math.sin((2 * Math.PI * t) / 2.4), sw = Math.sin((2 * Math.PI * t) / 1.7); p.sq = 1 + br * 0.014; p.hip = [p.hip[0] + 3.5 * sw, p.hip[1] + br * 2]; p.lean += 1.1 * sw; p.upN += 2.5 * sw; p.upF -= 2.5 * sw; p.headRot = (p.headRot ?? 0) - 1.5 * sw; // pose viva: respiração + troca de peso
  if (f > 186) { const w = Math.sin((2 * Math.PI * (f - 186)) / 18); p.hip = [p.hip[0], p.hip[1] - 5 * Math.abs(w)]; p.upF += 5 * w; p.upN += 4 * w; p.headRot += 2 * w; } // pose viva na comemoração: pulinho + braços
  if ([10, 11, 12, 120, 121, 122].includes(f) && p.face.eyes === "open") p.face = { ...p.face, eyes: "closed" };   // piscada
  const head = (p.lean ?? 0) + (p.headRot ?? 0); if (prevHead !== null) { hv += (-230 * hx - 12 * hv) / FPS - (head - prevHead) * 6; hx += hv / FPS; } prevHead = head; p.hairOff = hx;
  resetIds(); const j = characterOrdered(p, LUCA).joints;                         // 1ª passada: contatos (gola × pescoço, barra × coxa)
  for (const [key, sgn] of [["xb", -1], ["xf", 1]]) { const e = col[key], need = j.collarNeed[key], target = sgn < 0 ? Math.min(COLLAR0.xb, need) : Math.max(COLLAR0.xf, need); sp(e, target, 300, 20); if (sgn < 0 ? e.x > need : e.x < need) { e.x = need; e.v = 0; } }
  for (const key of ["f", "m"]) { const e = hem[key], need = j.hemLift[key]; sp(e, need, 260, 22); if (e.x < need) { e.x = need; e.v = Math.max(0, e.v); } }
  resetIds(); out(f, characterOrdered({ ...p, collar: { xb: col.xb.x, xf: col.xf.x }, hemLift: { f: hem.f.x, m: hem.m.x } }, LUCA).svg);
}
// corte para a frente: braços sobem com antecipação e passam do ponto; depois corte para as costas
for (let f = 0; f < NF; f++) {
  const u = f < 10 ? 0 : f < 16 ? -0.08 * E.io((f - 10) / 6) : f < 30 ? -0.08 + 1.08 * E.back((f - 16) / 14) : 1, up = 8 + 140 * u, hold = f >= 30 ? Math.sin((2 * Math.PI * (f - 30)) / 16) : 0, bob = f >= 16 && f < 30 ? -14 * Math.sin(Math.PI * (f - 16) / 14) : -5 * Math.abs(hold);
  const pz = { armL: [up + 4 * hold, 5 + 9 * Math.max(0, u)], armR: [up - 4 * hold, 5 + 9 * Math.max(0, u)], handL: u > 0.3 ? "fist" : "relax", handR: u > 0.3 ? "fist" : "relax", face: u > 0.5 ? { eyes: "happy", mouth: "grin", brow: 1 } : { eyes: [4, 5, 6].includes(f) ? "closed" : "open", mouth: u < 0 ? "press" : "smile", brow: 0.3 } };
  resetIds(); out(NS + f, `<g transform="translate(0 ${bob.toFixed(2)})">${view("front", pz, LUCA)}</g>`);
}
for (let f = 0; f < NB; f++) {
  const u = f < 6 ? 0 : f < 22 ? E.back((f - 6) / 16) : 1, hold = f >= 22 ? Math.sin((2 * Math.PI * (f - 22)) / 14) : 0, up = 8 + 142 * u + 4 * hold;
  resetIds(); out(NS + NF + f, `<g transform="translate(0 ${(-5 * Math.abs(hold)).toFixed(2)})">` + view("back", { armL: [up, 5 + 7 * u], armR: [up, 5 + 7 * u], handL: u > 0.3 ? "fist" : "relax", handR: u > 0.3 ? "fist" : "relax" }, LUCA) + `</g>`);
}
console.log("ok", NS + NF + NB);
