// Adversários e camisas de apoio dos vídeos 2–6 (sem escudo, sem patrocinador, sem marca).
import { kit, rect } from "./kits2.mjs";
const crew = (color, w = 9) => ({ type: "crew", color, w });
const shorts = (base, trim, line = "#1a1a1a") => ({ base, sh: base, line, rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim });
const sock = (base, band, line = "#1a1a1a") => ({ base, sh: base, line, band });
// Real Madrid 2016-17 (branca, detalhes cinza-chumbo)
export const RMA1617 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#dcdee2", collar: crew("#3a3f4a", 8), cuff: "#3a3f4a",
  name: "", number: "", numStyle: { fill: "#3a3f4a" }, shorts: shorts("#f6f6f3", "#3a3f4a", "#7a8290"), sock: sock("#f6f6f3", "#3a3f4a", "#8f98a3") });
// México 2022 (verde-escuro, calção branco, meia vermelha)
export const MEX22 = kit({ base: "#0f5a3a", line: "#062a1b", shc: "#021a10", sho: 0.28, hem: "#0b4a30", collar: crew("#0b3a26", 9), cuff: "#0b3a26",
  name: "", number: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#0f5a3a", "#7a8290"), sock: sock("#b81f2b", "#f4f4f0") });
// Arábia Saudita 2022 contra a Polônia (verde, detalhes brancos)
export const KSA22 = kit({ base: "#12703f", line: "#073a20", shc: "#03200f", sho: 0.28, hem: "#0d5a32", collar: { type: "v", color: "#f4f4f0", deep: 4 }, cuff: "#f4f4f0",
  name: "", number: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#12703f", "#f4f4f0", "#073a20"), sock: sock("#12703f", "#f4f4f0", "#073a20") });
// Mainz 2022-23 (vermelha)
export const M0523 = kit({ base: "#d4111e", line: "#5a050b", shc: "#2a0005", sho: 0.28, hem: "#a90d18", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#d4111e", "#f4f4f0", "#5a050b"), sock: sock("#d4111e", "#f4f4f0", "#5a050b") });
// Millwall 2003-04 (azul-escuro, calção branco)
export const MIL04 = kit({ base: "#16307a", line: "#08163d", shc: "#030a20", sho: 0.28, hem: "#102563", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#16307a", "#7a8290"), sock: sock("#16307a", "#f4f4f0", "#08163d") });
// Sporting 2002-03 (listras horizontais verdes e brancas, calção preto) — Ronaldo 28
const SP = { green: "#0c7a3e", white: "#f6f6f2" };
const hoops = Array.from({ length: 8 }, (_, i) => ({ pts: rect(-1.6, 1.6, -0.2 + i * 0.17, -0.2 + i * 0.17 + 0.085), fill: SP.green }));
export const SCP0203 = kit({ base: SP.white, line: "#3d4a42", shc: "#1d2a22", sho: 0.18, hem: "#dfe3df", collar: crew(SP.green, 8), cuff: SP.green,
  front: hoops, back: hoops, side: hoops, name: "", number: "28", numStyle: { fill: "#141414" },
  shorts: shorts("#141414", SP.green, "#000"), sock: sock(SP.green, SP.white, "#063d1f") });
// camisa lisa genérica (não-profissional, sem escudo) e adversário da várzea
export const PLAIN_BLUE = kit({ base: "#2a5bd7", line: "#0d2466", shc: "#06143f", sho: 0.26, hem: "#2149b0", collar: crew("#1a3a99", 8), cuff: "#1a3a99",
  name: "", number: "9", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#1a3a99", "#f4f4f0", "#0d2466"), sock: sock("#1a3a99", "#f4f4f0", "#0d2466") });
export const PLAIN_RED = kit({ base: "#b5222c", line: "#4a0a0f", shc: "#2a0005", sho: 0.26, hem: "#951a23", collar: crew("#2a2a2a", 8), cuff: "#2a2a2a",
  name: "", number: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#2a2a2a", "#b5222c", "#000"), sock: sock("#b5222c", "#2a2a2a", "#4a0a0f") });
// goleiros (cor lisa)
export const gk = (base, line) => kit({ base, line, shc: "#101010", sho: 0.26, hem: base, collar: crew(line, 8), cuff: line, name: "", number: "1", numStyle: { fill: "#f4f4f0" },
  shorts: shorts(line, base, "#000"), sock: sock(base, line) });
