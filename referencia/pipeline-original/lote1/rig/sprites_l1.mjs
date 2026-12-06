// cartões 2D para o campo 3D genérico: node sprites_gen.mjs <v2_leicester> <pasta> mat=chaveDoElenco ...
// corrida de perfil (32), quase de costas e de frente (24 cada) — fases finas para não travar em câmera lenta, parado, antecipação, chute, comemoração.
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, resetIds } from "./char4.mjs";
import { view } from "./views.mjs";
import { runPose, scoped } from "./video_cro98.mjs";
import { P as PZ, ANT, KICK, CELEB, X0, R as REST } from "./story.mjs";
import { runBack, runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
const [, , v, out, ...pairs] = process.argv; mkdirSync(out, { recursive: true });
const C = castL1Plain(v);
const VB = `${X0 - 330} 600 660 1000`, VBV = "210 600 660 1000";
const w = (vb, svg) => `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="500" viewBox="${vb}">${svg}</svg>`;
const side = (p, M) => { resetIds(); return w(VB, scoped(characterOrdered(p, M).svg)); };
const fv = (k, p, M) => { resetIds(); return w(VBV, scoped(view(k, p, M))); };
for (const pr of pairs) { const [mat, key] = pr.split("="), M = C[key];
  for (let i = 0; i < 32; i++) writeFileSync(`${out}/${mat}_run_${String(i).padStart(2, "0")}.svg`, side(runPose((2 * Math.PI * i) / 32, X0), M));
  for (let i = 0; i < 24; i++) { const n = String(i).padStart(2, "0"), ph = (2 * Math.PI * i) / 24; writeFileSync(`${out}/${mat}_runb_${n}.svg`, fv("back", runBack(ph), M)); writeFileSync(`${out}/${mat}_runf_${n}.svg`, fv("front", runFront(ph), M)); }
  writeFileSync(`${out}/${mat}_idleb.svg`, fv("back", { ...runBack(0), bob: 0, armL: [12, 10], armR: [12, 10], handL: "relax", handR: "relax" }, M));
  const FF = { mouth: "press", brow: -0.3, look: [3, 0] };
  writeFileSync(`${out}/${mat}_idle.svg`, side(PZ({ ...REST, face: FF }), M)); writeFileSync(`${out}/${mat}_ant.svg`, side({ ...ANT, face: { ...(ANT.face ?? {}), ...FF } }, M));
  writeFileSync(`${out}/${mat}_kick.svg`, side(KICK, M)); writeFileSync(`${out}/${mat}_celeb.svg`, side(CELEB, M));
  // voo do goleiro (braços além da cabeça, corpo esticado) e voleio de meia altura
  writeFileSync(`${out}/${mat}_fly.svg`, side(PZ({ ...REST, lean: -4, footN: [X0 + 40, 1560 - 30], footNAng: -10, upN: -168, foreN: -8, upF: -176, foreF: -6, handN: "open", handF: "open", headRot: -10, face: { mouth: "o", brow: 0.6, look: [3, -3] } }), M));
  writeFileSync(`${out}/${mat}_volley.svg`, side(PZ({ ...KICK, lean: -18, footN: [X0 + 250, 1560 - 380], footNAng: -10, upN: 60, upF: -80 }), M)); }
console.log("ok");
