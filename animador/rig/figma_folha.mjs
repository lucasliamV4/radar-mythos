// Folha de personagem para o Figma: frente, costas e lado lado a lado, em vetor (SVG), com grupos nomeados.
// Uso: FIGMA=1 node figma_folha.mjs <elenco> <personagem> [saida.svg] [--adulto]
//   ex.: FIGMA=1 node figma_folha.mjs p8_messi messi /tmp/messi.svg --adulto
// O código é a fonte da verdade; o Figma guarda a folha para ver e aprovar (ver referencia/metodos/processo-animacao.md, parte A).
import { writeFileSync } from "fs";
import { CASTS_L1 } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { who } from "./fm2.mjs";
import { REST, PZ } from "./fmkit.mjs";
const [key, nome, out = `/tmp/folha_${key}_${nome}.svg`] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const adulto = process.argv.includes("--adulto");
const C = CASTS_L1[key]; if (!C) throw new Error(`elenco ${key} não existe: ${Object.keys(CASTS_L1).join(", ")}`);
const t = Object.fromEntries(C.groups.flatMap(([, g]) => Object.entries(g)))[nome]; if (!t) throw new Error(`personagem ${nome} não está em ${key}`);
let M = player(t.kit, t); if (adulto) M = { ...M, build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } };
const S = 0.85, W = 1500, H = 1250;
const vista = (v, x) => `<g id="${nome} · ${v}">` + who(v, v === "side" ? PZ(REST) : { bob: 0, armL: [8, 6], armR: [8, 6] }, M, x, 1180, S, { shadow: true }) + `</g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect id="fundo" width="${W}" height="${H}" fill="#16181d"/>` +
  vista("front", 300) + vista("back", 750) + vista("side", 1200) + `</svg>`;
writeFileSync(out, svg); console.log(out, svg.length, "bytes");
