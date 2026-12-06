// /fj camisa em lote — folha parada (frente, costas, lado no corpo do rig + camisa solta frente/costas) para cada material
// uso: node camisas.mjs pasta [chave ...]   (chaves de KITS em kits2.mjs; sem chave = todas)
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, resetIds } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
import { view } from "./views.mjs";
import { flyingJersey } from "./jersey.mjs";
import { KITS } from "./kits2.mjs";

const out = process.argv[2] || "camisas";
const keys = process.argv.length > 3 ? process.argv.slice(3) : Object.keys(KITS);
const BG = `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#e9e6df"/>`;
const wrap = (inner, vb) => `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1000" viewBox="${vb}">${BG}${inner}</svg>`;
const JSHADE = `<defs><linearGradient id="jshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.1"/></linearGradient></defs>`;
const VB = "180 620 720 1000";
for (const k of keys) {
  const M = KITS[k], dir = `${out}/${k}`; mkdirSync(dir, { recursive: true });
  const v = {};
  resetIds(); v["1_frente"] = wrap(view("front", { face: { eyes: "open", mouth: "smile", brow: 0.3 } }, M), VB);
  resetIds(); v["2_costas"] = wrap(view("back", {}, M), VB);
  resetIds(); v["3_lado"] = wrap(characterOrdered(POSES.repouso, M).svg, VB);
  resetIds(); v["4_solta_frente"] = wrap(JSHADE + flyingJersey({ x: 0, y: 140, s: 1.6, rot: 0, turn: 0, gold: 0, flash: 0, t: 0, J: M.jersey, glow: 0 }), "-360 -360 720 1000");
  resetIds(); v["5_solta_costas"] = wrap(JSHADE + flyingJersey({ x: 0, y: 140, s: 1.6, rot: 0, turn: 180, gold: 0, flash: 0, t: 0, J: M.jersey, glow: 0 }), "-360 -360 720 1000");
  for (const [n, s] of Object.entries(v)) writeFileSync(`${dir}/${n}.svg`, s);
}
console.log(keys.join(" "));
