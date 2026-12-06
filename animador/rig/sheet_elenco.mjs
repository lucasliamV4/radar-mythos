// Folha de elenco: cada personagem de frente e de costas, com nome e nota. Uso: node sheet_elenco.mjs <chave> <saida.svg>
import { writeFileSync } from "fs";
import { CASTS_L1 } from "./casts_lote1.mjs";
import { player } from "./chars.mjs";
import { who } from "./fmkit.mjs";
const [key, out] = process.argv.slice(2);
const C = CASTS_L1[key];
const CW = 300, CH = 520, COLS = 6, S = 0.27;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
let y = 150, body = "";
for (const [gname, list] of C.groups) {
  body += `<text x="60" y="${y}" font-family="Barlow Condensed" font-weight="800" font-style="italic" font-size="40" fill="#b8f135">${esc(gname.toUpperCase())}</text>`;
  y += 30;
  Object.entries(list).forEach(([k, t], i) => {
    const cx = 60 + (i % COLS) * CW, cy = y + Math.floor(i / COLS) * CH;
    const M = player(t.kit, t);
    body += `<rect x="${cx}" y="${cy}" width="${CW - 16}" height="${CH - 16}" rx="14" fill="#16181d"/>`;
    body += who("front", {}, M, cx + 78, cy + 400, S, { shadow: true });
    body += who("back", {}, M, cx + 206, cy + 400, S, { shadow: true });
    body += `<text x="${cx + 142}" y="${cy + 440}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="30" fill="#fff">${esc((t.label || t.name || k).toUpperCase())}</text>`;
    if (t.note) body += `<text x="${cx + 142}" y="${cy + 472}" text-anchor="middle" font-family="Barlow Condensed" font-weight="500" font-size="21" fill="#9aa1ad">${esc(t.note)}</text>`;
  });
  y += Math.ceil(Object.keys(list).length / COLS) * CH + 40;
}
const W = 60 * 2 + COLS * CW - 16, H = y + 20;
writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#0b0c0f"/>` +
  `<text x="60" y="95" font-family="Barlow Condensed" font-weight="800" font-style="italic" font-size="56" fill="#fff">${esc(C.title)}</text>${body}</svg>`);
console.log(out, W, H);
