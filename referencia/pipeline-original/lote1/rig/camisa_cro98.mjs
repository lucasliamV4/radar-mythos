// /fj camisa Croácia 1998 · 9 · ŠUKER — folha parada: frente, costas, lado (no corpo do rig) + camisa solta frente/costas
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, resetIds } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
import { view } from "./views.mjs";
import { flyingJersey } from "./jersey.mjs";
import { CRO98 } from "./kits.mjs";

const dir = process.argv[2] || "camisa_cro98"; mkdirSync(dir, { recursive: true });
const BG = `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#e9e6df"/>`;
const wrap = (inner, vb, w = 720, h = 1000) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${BG}${inner}</svg>`;
const JSHADE = `<defs><linearGradient id="jshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.1"/></linearGradient></defs>`;

const VB = "180 620 720 1000";
const out = {};
resetIds(); out["1_frente"] = wrap(view("front", { face: { eyes: "open", mouth: "smile", brow: 0.3 } }, CRO98), VB);
resetIds(); out["2_costas"] = wrap(view("back", {}, CRO98), VB);
resetIds(); out["3_lado"] = wrap(characterOrdered(POSES.repouso, CRO98).svg, VB);
// detalhe sem corpo: a camisa sozinha, para conferir padrão, gola, número e nome
resetIds(); out["4_solta_frente"] = wrap(JSHADE + flyingJersey({ x: 0, y: 140, s: 1.6, rot: 0, turn: 0, gold: 0, flash: 0, t: 0, J: CRO98.jersey, glow: 0 }), "-360 -360 720 1000");
resetIds(); out["5_solta_costas"] = wrap(JSHADE + flyingJersey({ x: 0, y: 140, s: 1.6, rot: 0, turn: 180, gold: 0, flash: 0, t: 0, J: CRO98.jersey, glow: 0 }), "-360 -360 720 1000");
for (const [k, v] of Object.entries(out)) writeFileSync(`${dir}/${k}.svg`, v);
console.log(Object.keys(out).join(" "));
