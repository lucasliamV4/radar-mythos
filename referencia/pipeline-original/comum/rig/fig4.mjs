import { writeFileSync } from "fs";
import { POSES, svgOf } from "./pose4.mjs";
for (const [k, v] of Object.entries(POSES)) writeFileSync(`fig4_luca_${k}.svg`, svgOf(v, undefined, false).replace(`width="1080" height="1920" viewBox="0 0 1080 1920"`, `width="720" height="1000" viewBox="180 620 720 1000"`));
const F = [["neutro", { eyes: "open", mouth: "smile", brow: 0.3, look: [2.5, 0.5] }], ["concentrado", { eyes: "open", mouth: "press", brow: -1, look: [3, 2] }],
  ["surpreso", { eyes: "open", mouth: "o", brow: 1, look: [1, -3] }], ["gargalhada", { eyes: "happy", mouth: "grin", brow: 1 }], ["falando", { eyes: "open", mouth: "open", brow: 0.5 }], ["piscando", { eyes: "closed", mouth: "smile", brow: 0.3 }]];
for (const [n, f] of F) writeFileSync(`fig4_expr_${n}.svg`, svgOf({ ...POSES.repouso, face: f }, undefined, false).replace(`width="1080" height="1920" viewBox="0 0 1080 1920"`, `width="340" height="420" viewBox="330 660 340 420"`));
