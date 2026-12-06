// gera os SVGs do vídeo 1 com o plano 3 apontando para os PNGs do three.js
import { writeFileSync, mkdirSync } from "fs";
import { frame, setP3 } from "./video_cro98.mjs";
setP3("p3");
const dir = process.argv[2]; mkdirSync(dir, { recursive: true });
const list = process.argv[3].includes("-") ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(process.argv[3].split("-").map(Number)) : process.argv[3].split(",").map(Number);
for (const f of list) writeFileSync(`${dir}/f${String(f).padStart(4, "0")}.svg`, frame(f));
