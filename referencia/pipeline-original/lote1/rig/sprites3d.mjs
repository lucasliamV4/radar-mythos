// cartões 2D dos jogadores para o campo 3D do vídeo 1: ciclo de corrida (16 quadros), parado, chute e comemoração.
// SVG com fundo transparente, pé em y = 1560 (recorte fixo), convertidos depois para PNG.
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, resetIds } from "./char4.mjs";
import { runPose, shiftPose, scoped } from "./video_cro98.mjs";
import { view } from "./views.mjs";
import { P98 } from "./cast98.mjs";
import { player } from "./chars.mjs";
import { GER98 } from "./kits2.mjs";
import { runBack, runFront } from "./poses_fm.mjs";
import { P as PZ, ANT, KICK, CELEB, X0, R as REST } from "./story.mjs";
const out = process.argv[2] || "../mundo3d/sp"; mkdirSync(out, { recursive: true });
const KP = player(GER98, { skin: "clara", hair: "castanho", style: "curto" }); // Köpke
const KEEPER = { ...KP, jersey: { ...KP.jersey, base: "#2e8b57", stripe: "#2e8b57", paint: undefined, extra: undefined, line: "#0f3a22", trim: "#16181a", cuff: "#16181a", shc: "#06200f" } };
// elenco do campo 3D: gols de Jarni (tm1), Vlaović (tm2) e Šuker; zaga alemã Kohler, Heinrich e Matthäus
const MATS = { suker: P98.suker, tm1: P98.jarni, tm2: P98.vlaovic, ger: P98.kohler, ger2: P98.heinrich, ger3: P98.matthaus, keeper: KEEPER };
const VB = `${X0 - 330} 600 660 1000`; // 660×1000 → cartão 0,66:1
const wrap = (svg) => `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="500" viewBox="${VB}">${svg}</svg>`;
const draw = (p, M) => { resetIds(); return wrap(scoped(characterOrdered(p, M).svg)); };
const VBV = "210 600 660 1000", wrapV = (svg) => `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="500" viewBox="${VBV}">${svg}</svg>`;
const drawV = (kind, p, M) => { resetIds(); return wrapV(scoped(view(kind, p, M))); };
for (const [k, M] of Object.entries(MATS)) {
  for (let i = 0; i < 16; i++) writeFileSync(`${out}/${k}_run_${String(i).padStart(2, "0")}.svg`, draw(runPose((2 * Math.PI * i) / 16, X0), M));
  // corrida quase de costas (indo para o gol) e de frente (vindo para a câmera): ciclo de 12 quadros
  for (let i = 0; i < 12; i++) { const n = String(i).padStart(2, "0"), ph = (2 * Math.PI * i) / 12;
    writeFileSync(`${out}/${k}_runb_${n}.svg`, drawV("back", runBack(ph), M)); writeFileSync(`${out}/${k}_runf_${n}.svg`, drawV("front", runFront(ph), M)); }
  writeFileSync(`${out}/${k}_idle.svg`, draw(PZ({ ...REST }), M));
  writeFileSync(`${out}/${k}_ant.svg`, draw(ANT, M));
  writeFileSync(`${out}/${k}_kick.svg`, draw(KICK, M));
  writeFileSync(`${out}/${k}_celeb.svg`, draw(CELEB, M));
}
console.log("ok");
