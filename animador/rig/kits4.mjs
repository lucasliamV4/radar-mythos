// Camisas e roupas do lote 1 (Dortmund "camisetas impressas", Maradona 1983, United 1999).
// Sem escudo, sem patrocinador, sem marca. Só cor, listra, gola, número e nome.
import { kit, rect } from "./kits2.mjs";
const crew = (color, w = 9, inner) => ({ type: "crew", color, w, ...(inner ? { inner } : {}) });
const shorts = (base, trim, line = "#1a1a1a") => ({ base, sh: base, line, rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim });
const sock = (base, band, line = "#1a1a1a") => ({ base, sh: base, line, band });

// Barcelona 1982-83 (Meyba): listras verticais largas azul e grená, calção azul, meião azul com faixa grená. Sem nome nas costas.
const BA = { blue: "#1d3f95", garnet: "#9b1630" };
const baStripes = [-1.6, -1.12, -0.64, -0.16, 0.32, 0.8, 1.28].map((x) => ({ pts: rect(x, x + 0.24, -0.4, 1.3), fill: BA.blue }));
export const BAR8283 = kit({ base: BA.garnet, line: "#3d0712", shc: "#1a0207", sho: 0.26, hem: "#7e1026", collar: crew(BA.blue, 8), cuff: BA.blue,
  front: baStripes, back: baStripes, side: baStripes, flatFront: baStripes, flatBack: baStripes,
  name: "", number: "10", numStyle: { fill: "#f6f3e8" }, numScale: 1.0,
  shorts: shorts(BA.blue, BA.garnet, "#0a1a44"), sock: sock(BA.blue, BA.garnet, "#0a1a44") });

// Real Madrid 1982-83: toda branca, gola e punhos roxo-escuro. Sem nome nas costas.
export const RMA8283 = kit({ base: "#f7f6f1", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#4b2a6e", 7), cuff: "#4b2a6e",
  name: "", number: "", numStyle: { fill: "#4b2a6e" },
  shorts: shorts("#f7f6f1", "#4b2a6e", "#7a8290"), sock: sock("#f7f6f1", "#4b2a6e", "#8f98a3") });

// Manchester United, final de 1999: vermelha, gola branca, calção branco, meião preto.
const MU = { red: "#d6121f", white: "#f6f6f3", black: "#141414" };
export const MUN9899 = kit({ base: MU.red, line: "#4a0408", shc: "#2a0005", sho: 0.28, rim: "#ff9a9a", rimo: 0.35, hem: "#b30f1a",
  collar: crew(MU.white, 9, MU.black), cuff: MU.white,
  name: "SHERINGHAM", number: "10", nameStyle: { fill: MU.white, ls: 0.03 }, numStyle: { fill: MU.white }, numScale: 1.0,
  shorts: shorts(MU.white, MU.red, "#7a8290"), sock: sock(MU.black, MU.red, "#000") });

// Bayern, final de 1999: camisa prata/cinza com ombros vinho, calção vinho, meião cinza.
const BY = { grey: "#b9bcc2", wine: "#6e1527" };
const byShoulders = [-1, 1].map((s) => ({ pts: [[s * 0.25, -0.4], [s * 1.6, -0.4], [s * 1.6, 0.06], [s * 0.4, 0.06]], fill: BY.wine }));
export const BAY99 = kit({ base: BY.grey, line: "#4c4f56", shc: "#1d2026", sho: 0.2, hem: "#a3a6ad", collar: crew(BY.wine, 9), cuff: BY.wine,
  front: byShoulders, back: byShoulders, side: byShoulders,
  name: "BASLER", number: "14", nameStyle: { fill: BY.wine, ls: 0.03 }, numStyle: { fill: BY.wine }, numScale: 1.0,
  shorts: shorts(BY.wine, BY.grey, "#2a0610"), sock: sock(BY.grey, BY.wine, "#4c4f56") });

// Bayern 2022-23 (vermelha) e Köln 2022-23 (branca) para a tela dividida do Dortmund
export const BAY2223 = kit({ base: "#d00027", line: "#4a000d", shc: "#2a0005", sho: 0.28, hem: "#a8001f", collar: crew("#f6f6f3", 8), cuff: "#f6f6f3",
  name: "", number: "42", numStyle: { fill: "#f6f6f3" }, shorts: shorts("#d00027", "#f6f6f3", "#4a000d"), sock: sock("#d00027", "#f6f6f3", "#4a000d") });
export const KOE2223 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#d4111e", 8), cuff: "#d4111e",
  name: "", number: "", numStyle: { fill: "#d4111e" }, shorts: shorts("#f6f6f3", "#d4111e", "#7a8290"), sock: sock("#f6f6f3", "#d4111e", "#8f98a3") });

// camiseta amarela de "campeão" (lisa, sem escrita, sem logo) e agasalho preto do técnico
export const TEE_YEL = kit({ base: "#fde100", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#e3c900", collar: crew("#e3c900", 6), cuff: "#fde100",
  name: "", number: "", shorts: shorts("#2b3a55", "#2b3a55", "#141c2b"), sock: sock("#f2f2f2", "#f2f2f2", "#9aa0a8") });
export const COACH = kit({ base: "#17181c", line: "#000", shc: "#000", sho: 0.3, hem: "#101114", collar: { type: "v", color: "#fde100", deep: 6 }, cuff: "#fde100",
  front: [{ pts: rect(-0.025, 0.025, -0.2, 1.2), fill: "#fde100" }], name: "", number: "",
  shorts: shorts("#17181c", "#17181c", "#000"), sock: sock("#17181c", "#17181c", "#000") });

// terno (dirigentes): paletó grafite, camisa branca no decote, gravata; calça e meia grafite
export const SUIT = (tie = "#7a1c2b", base = "#33363d") => kit({ base, line: "#0d0e11", shc: "#000", sho: 0.3, hem: "#2a2c32", collar: { type: "v", color: "#f2f2ef", deep: 30, inner: "#cfd2d6", w: 9 }, cuff: "#33363d",
  front: [{ pts: rect(-0.05, 0.05, -0.32, 0.55), fill: tie }, { pts: [[-0.05, 0.55], [0.05, 0.55], [0, 0.64]], fill: tie }], name: "", number: "",
  shorts: shorts("#33363d", "#33363d", "#0d0e11"), sock: sock("#33363d", "#33363d", "#0d0e11") });

// árbitro (preto) e goleiros genéricos
export const REF = kit({ base: "#141414", line: "#000", shc: "#000", sho: 0.3, hem: "#0e0e0e", collar: crew("#f2f2ef", 7), cuff: "#141414",
  name: "", number: "", shorts: shorts("#141414", "#141414", "#000"), sock: sock("#141414", "#f2f2ef", "#000") });
export const gk = (base, line, num = "1") => kit({ base, line, shc: "#101010", sho: 0.26, hem: base, collar: crew(line, 8), cuff: line, name: "", number: num, numStyle: { fill: "#f4f4f0" },
  shorts: shorts(line, base, "#000"), sock: sock(base, line) });

// Portugal 2004 (vermelha, gola e punhos verdes, calção verde, meião vermelho) e 2016 (vermelha, detalhes verdes, calção vermelho)
const PT = { red: "#c8102e", green: "#00664b" };
export const POR04 = kit({ base: PT.red, line: "#4a0410", shc: "#2a0005", sho: 0.28, hem: "#a50d26", collar: crew(PT.green, 9), cuff: PT.green,
  name: "", number: "17", numStyle: { fill: "#f4e7b0" }, shorts: shorts(PT.green, PT.red, "#00261b"), sock: sock(PT.red, PT.green, "#4a0410") });
export const POR16 = kit({ base: PT.red, line: "#4a0410", shc: "#2a0005", sho: 0.28, hem: "#a50d26", collar: { type: "v", color: PT.green, w: 7 }, cuff: PT.green,
  front: [{ pts: rect(-1.6, 1.6, -0.2, 0.02), fill: "#a50d26" }], name: "", number: "7", numStyle: { fill: "#f4f4f0" }, shorts: shorts(PT.red, PT.green, "#4a0410"), sock: sock(PT.red, PT.green, "#4a0410") });
// Grécia 2004 (branca com detalhes azuis, calção azul)
export const GRE04 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#1f4fa3", 8), cuff: "#1f4fa3",
  front: [{ pts: rect(-1.6, 1.6, 0.1, 0.16), fill: "#1f4fa3" }], name: "", number: "9", numStyle: { fill: "#1f4fa3" }, shorts: shorts("#1f4fa3", "#f6f6f3", "#0d2550"), sock: sock("#f6f6f3", "#1f4fa3", "#8f98a3") });

// Brasil 2021 (amarela, gola verde, calção azul, meião branco) e Argentina 2021 (listras celeste e branca, calção preto, meião branco)
export const BRA21 = kit({ base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 9), cuff: "#009b3a",
  name: "NEYMAR JR", number: "10", nameStyle: { fill: "#0a3d91", ls: 0.03 }, numStyle: { fill: "#0a3d91" }, shorts: shorts("#0a3d91", "#f7d117", "#051e4a"), sock: sock("#f4f4f0", "#009b3a", "#8f98a3") });
const AR = { sky: "#75aadb", white: "#f6f6f3" };
const arStripes = [-1.5, -0.9, -0.3, 0.3, 0.9].map((x) => ({ pts: rect(x - 0.15, x + 0.15, -0.4, 1.3), fill: AR.sky }));
export const ARG21 = kit({ base: AR.white, line: "#5a6b7a", shc: "#1d2430", sho: 0.16, hem: "#dfe6ec", collar: crew("#1b1d22", 8), cuff: AR.sky,
  front: arStripes, back: arStripes, side: arStripes, name: "MESSI", number: "10", nameStyle: { fill: "#1b1d22", ls: 0.03 }, numStyle: { fill: "#1b1d22" },
  shorts: shorts("#1b1d22", AR.sky, "#000"), sock: sock(AR.white, AR.sky, "#8f98a3") });
