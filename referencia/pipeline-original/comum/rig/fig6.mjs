import { writeFileSync } from "fs";
import { characterOrdered, LUCA, resetIds } from "./char4.mjs";
import { legPose } from "./anim6.mjs";
for (const [n, k] of [["1_perna_baixa", 0], ["2_perna_subindo", 0.55], ["3_perna_alta", 1]]) { resetIds(); writeFileSync(`dobra_${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1000" viewBox="180 620 720 1000">${characterOrdered(legPose(k), LUCA).svg}</svg>`); }
