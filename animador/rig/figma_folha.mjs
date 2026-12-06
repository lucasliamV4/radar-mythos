// Folha de personagem para o Figma: frente, costas e lado lado a lado, em vetor (SVG), com grupos nomeados.
// Uso: FIGMA=1 node figma_folha.mjs <elenco> <personagem> [saida.svg] [--adulto] [--vistas]
//   --vistas: em vez de 1 SVG de 3 vistas (~180 KB, só sobe por upload_assets), grava 3 SVGs pequenos
//             (<saida>_front.svg, _back.svg, _side.svg, números inteiros, < 50 KB cada) para subir com use_figma + figma.createNodeFromSvg
//             quando a rede do ambiente recusar o servidor de upload do Figma.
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
if (process.argv.includes("--vistas")) {
  // reduz só a geometria (d dos paths → inteiro; coordenadas → 1 casa). Escala, opacidade e transform ficam intactas.
  const mini = (t) => t.replace(/ d="([^"]*)"/g, (_, d) => ` d="${d.replace(/(-?\d+\.\d+)/g, (n) => String(Math.round(+n)))}"`)
    .replace(/ (cx|cy|x|y|x1|x2|y1|y2|width|height|r|rx|ry|stroke-width)="(-?\d+\.\d+)"/g, (_, a, n) => ` ${a}="${Math.round(+n * 10) / 10}"`)
    .replace(/ points="([^"]*)"/g, (_, d) => ` points="${d.replace(/(-?\d+\.\d+)/g, (n) => String(Math.round(+n)))}"`).replace(/>\s+</g, "><");
  for (const [v, x] of [["front", 250], ["back", 250], ["side", 250]]) {
    const one = mini(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="${H}" viewBox="0 0 500 ${H}"><rect id="fundo" width="500" height="${H}" fill="#16181d"/>` + vista(v, x) + `</svg>`);
    const f = out.replace(/\.svg$/, "") + `_${v}.svg`; writeFileSync(f, one); console.log(f, one.length, "bytes", one.length < 49500 ? "ok (< 49,5 KB: cabe no use_figma)" : "GRANDE DEMAIS para use_figma (use upload_assets)");
  }
} else { writeFileSync(out, svg); console.log(out, svg.length, "bytes"); }
