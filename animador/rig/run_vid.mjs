// gera os SVGs de um vídeo: node run_vid.mjs ./v2_leicester.mjs <pasta> <ini-fim | lista>
import { writeFileSync, mkdirSync } from "fs";
const [, , mod, dir, sel] = process.argv; const M = await import(mod);
if (M.setP3) M.setP3("p3");
mkdirSync(dir, { recursive: true });
const list = sel.includes("-") ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(sel.split("-").map(Number)) : sel.split(",").map(Number);
for (const f of list) writeFileSync(`${dir}/f${String(f).padStart(4, "0")}.svg`, M.frame(f));
