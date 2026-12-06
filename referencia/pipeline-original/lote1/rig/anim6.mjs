// simulação: a barra da camisa sobe e dobra quando a coxa encosta nela
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, LUCA, resetIds } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
const FPS = 24, N = 96, G = 1560, X0 = 470, HIP0 = G - 24 - 335, R = POSES.repouso;
const io = (u) => u * u * u * (u * (6 * u - 15) + 10);
const K = [[0, 0], [10, 0], [30, 1], [50, 1], [72, 0], [95, 0]];
const kAt = (f) => { for (let i = 1; i < K.length; i++) if (f <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * io((f - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return 0; };
export const legPose = (k) => ({ ...R, footN: [X0 + 34 + 200 * k, G - 24 - (HIP0 + 96 - (G - 24)) * -k * 0 - k * (G - 24 - (HIP0 + 100))], footNAng: 22 * k, upN: 6 + 30 * k, foreN: -12 - 30 * k, upF: 4 - 46 * k, foreF: -10 - 20 * k, lean: 3 - 5 * k, face: { ...R.face, mouth: k > 0.5 ? "press" : "smile", brow: 0.3 - k } });
if ((process.argv[1] ?? "").endsWith("anim6.mjs")) {
  mkdirSync("frames6", { recursive: true });
  let x = { f: 0, m: 0 }, v = { f: 0, m: 0 };
  for (let f = 0; f < N; f++) {
    const p = legPose(kAt(f));
    resetIds(); const need = characterOrdered(p, LUCA).joints.hemLift;
    for (const key of ["f", "m"]) { for (let i = 0; i < 6; i++) { const dt = 1 / FPS / 6; v[key] += (260 * (need[key] - x[key]) - 22 * v[key]) * dt; x[key] += v[key] * dt; } if (x[key] < need[key]) { x[key] = need[key]; v[key] = Math.max(0, v[key]); } } // a coxa empurra; a mola só age na volta
    resetIds(); const { svg } = characterOrdered({ ...p, hemLift: { ...x } }, LUCA);
    writeFileSync(`frames6/f${String(f).padStart(4, "0")}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="250 880 560 700"><rect x="0" y="0" width="1080" height="2200" fill="#efe7da"/>${svg}</svg>`);
  }
  console.log("ok");
}
