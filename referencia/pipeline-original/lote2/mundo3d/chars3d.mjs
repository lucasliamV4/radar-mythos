// quadros do Luca (cartão 2D) para a cena do chute em 3D — PNG transparente, recorte fixo com o pé em y=1560
import { writeFileSync, mkdirSync } from "fs";
import { makeSim, R, P, DETERM, ANT, CONT, KICK, CROUCH, CELEB, track, X0, G, FPS, BARCA } from "../rig/story.mjs";
export const N3 = 108;
const WATCH = P({ ...R, lean: -2, headRot: -4, face: { mouth: "o", brow: 1, look: [3, -1] } });
export const keys = track([[0, DETERM], [10, DETERM], [20, ANT, "io"], [23, CONT, "in"], [30, KICK, "out"], [40, KICK], [48, WATCH, "io"], [64, WATCH], [72, CROUCH, "io"], [80, CELEB, "back"], [107, CELEB]]);
const out = process.argv[2] || "./char";
mkdirSync(out, { recursive: true });
const sim = makeSim();
for (let f = 0; f < N3; f++) {
  const live = f < 10 || f > 80 ? 1 : 0.3, c = sim(keys(f), BARCA, f / FPS, live, keys(Math.max(0, f - 2)));
  const svg = c.svg;
  // recorte: x 120..1020, y 380..1600 (o pé fica 40 px acima da borda de baixo)
  writeFileSync(`${out}/c${String(f).padStart(4, "0")}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1464" viewBox="120 380 900 1220">${svg}</svg>`);
}
console.log("ok", N3);
