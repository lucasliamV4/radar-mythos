// gera poses estáticas do personagem v2 para conferir (e para o Figma)
import { writeFileSync } from "fs";
import { characterOrdered, LUCA, resetIds } from "./char4.mjs";
const G = 1560, X0 = 470, HIP0 = G - 24 - 335;
export const POSES = {
  repouso: { hip: [X0, HIP0], lean: 3, footN: [X0 + 34, G - 24], footF: [X0 - 30, G - 24], upN: 6, foreN: -12, upF: 4, foreF: -10, handN: "relax", handF: "relax", headRot: 2, face: { eyes: "open", mouth: "smile", brow: 0.3, look: [2.5, 0.5] } },
  joelho: { hip: [X0, HIP0 - 4], lean: -3, footN: [X0 + 228, HIP0 + 118], footF: [X0 - 30, G - 24], footNAng: 20, upN: 38, foreN: -40, upF: -48, foreF: -30, handN: "fist", handF: "open", headRot: 14, face: { eyes: "open", mouth: "press", brow: -1, look: [2.5, 2] } },
  joinha: { hip: [X0, HIP0], lean: 4, footN: [X0 + 40, G - 24], footF: [X0 - 30, G - 24], upN: -40, foreN: -60, upF: 20, foreF: -110, handN: "thumbsUp", handF: "fist", headRot: -4, face: { eyes: "open", mouth: "grin", brow: 1, look: [3, 0] } },
};
export function svgOf(pz, M = LUCA, bg = true) {
  resetIds();
  const { svg } = characterOrdered(pz, M);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">` +
    (bg ? `<rect id="fundo" width="1080" height="1920" fill="#efe7da"/><path d="M200,${G + 4} C200,${G - 10} 760,${G - 10} 760,${G + 4} C760,${G + 18} 200,${G + 18} 200,${G + 4} Z" fill="#2b3d2a" fill-opacity="0.18"/>` : "") + svg + `</svg>`;
}
if ((process.argv[1] ?? "").endsWith("pose4.mjs")) for (const [k, v] of Object.entries(POSES)) writeFileSync(`v4_${k}.svg`, svgOf(v));
