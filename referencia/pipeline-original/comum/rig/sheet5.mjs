import { writeFileSync } from "fs";
import { characterOrdered, LUCA, resetIds } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
import { view } from "./views.mjs";
const G = 1560, X0 = 470, HIP0 = G - 24 - 335;
const wrap = (inner, vb) => `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1000" viewBox="${vb}">${inner}</svg>`;
const SIDE = {
  ...POSES,
  corrida: { hip: [X0, HIP0 - 14], lean: 13, footN: [X0 + 150, G - 170], footNAng: -12, footF: [X0 - 170, G - 120], footFAng: 62, upN: 52, foreN: -85, upF: -58, foreF: -80, handN: "fist", handF: "fist", headRot: -8, face: { eyes: "open", mouth: "press", brow: -0.6, look: [3, 0] } },
  chute: { hip: [X0 - 6, HIP0 + 4], lean: -9, footN: [X0 + 232, G - 262], footNAng: -38, footF: [X0 - 24, G - 24], upN: 46, foreN: -18, upF: -64, foreF: -24, handN: "open", handF: "open", headRot: 10, face: { eyes: "open", mouth: "o", brow: -0.4, look: [3, 2] } },
  comemoracao: { hip: [X0, HIP0 - 6], lean: -5, footN: [X0 + 52, G - 24], footF: [X0 - 44, G - 24], upN: -62, foreN: -100, upF: -158, foreF: -16, handN: "fist", handF: "fist", headRot: -12, face: { eyes: "happy", mouth: "grin", brow: 1 } },
};
const out = {};
for (const [k, v] of Object.entries(SIDE)) { resetIds(); out["lado_" + k] = wrap(characterOrdered(v, LUCA).svg, "180 620 720 1000"); }
const FB = {
  frente: ["front", { face: { eyes: "open", mouth: "smile", brow: 0.3 } }],
  frente_comemorando: ["front", { armL: [148, 14], armR: [148, 14], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }],
  frente_bracos_abertos: ["front", { armL: [72, -10], armR: [72, -10], handL: "open", handR: "open", face: { eyes: "open", mouth: "grin", brow: 0.8 } }],
  costas: ["back", {}],
  costas_comemorando: ["back", { armL: [150, 12], armR: [150, 12], handL: "fist", handR: "fist" }],
};
for (const [k, [kind, pz]] of Object.entries(FB)) { resetIds(); out[k] = wrap(view(kind, pz, LUCA), "180 620 720 1000"); }
for (const [k, v] of Object.entries(out)) writeFileSync(`v5_${k}.svg`, v);
console.log(Object.keys(out).join(" "));
