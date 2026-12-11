// Camisas do roteiro 3 (Anderlecht × PSG · Bruxelas · 23/10/2013). Sem escudo, patrocinador ou marca.
import { kit, rect } from "./kits2.mjs";
const crew = (color, w = 9, inner) => ({ type: "crew", color, w, ...(inner ? { inner } : {}) });
const shorts = (base, trim, line = "#1a1a1a") => ({ base, sh: base, line, rim: "#ffffff", rimo: 0.35, shc: "#000", sho: 0.3, trim });
const sock = (base, band, line = "#1a1a1a") => ({ base, sh: base, line, band });
// PSG 2013-14 (azul-marinho com a faixa vermelha central entre dois filetes brancos)
const PS = { navy: "#1a2346", red: "#d2202f", white: "#f4f4f0" };
const hechter = [{ pts: rect(-0.4, -0.31, -0.3, 1.3), fill: PS.white }, { pts: rect(0.31, 0.4, -0.3, 1.3), fill: PS.white }, { pts: rect(-0.31, 0.31, -0.3, 1.3), fill: PS.red }];
export const PSG1314 = kit({ base: PS.navy, line: "#070b1a", shc: "#02040c", sho: 0.3, rim: "#6f86c9", rimo: 0.35, hem: "#141c3a", collar: crew(PS.navy, 9, PS.white), cuff: PS.white,
  front: hechter, back: hechter, side: [{ pts: rect(0.55, 1.1, -0.3, 1.3), fill: PS.red }, { pts: rect(0.45, 0.55, -0.3, 1.3), fill: PS.white }],
  name: "", number: "10", nameStyle: { fill: PS.white, stroke: PS.navy, sw: 0.05 }, numStyle: { fill: PS.white, stroke: PS.navy, sw: 0.05 },
  shorts: shorts(PS.navy, PS.red, "#070b1a"), sock: sock(PS.navy, PS.red, "#070b1a") });
// Anderlecht 2013-14 (roxa, detalhes brancos)
const AN = { purple: "#4b2a7b", white: "#f4f4f0" };
export const AND1314 = kit({ base: AN.purple, line: "#1e0f36", shc: "#0f061f", sho: 0.28, rim: "#a58ad6", rimo: 0.35, hem: "#3d2266", collar: crew(AN.white, 8), cuff: AN.white,
  name: "", number: "", numStyle: { fill: AN.white }, shorts: shorts(AN.purple, AN.white, "#1e0f36"), sock: sock(AN.purple, AN.white, "#1e0f36") });
// Brasil 1950 (branca, gola azul, calção branco) · Uruguai 1950 (celeste, calção preto) · Brasil 1954 (amarela, gola verde, calção azul)
export const BRA50 = kit({ base: "#f6f6f2", line: "#5d6670", shc: "#1d2430", sho: 0.16, hem: "#e2e4e6", collar: crew("#1f3f8a", 10), cuff: "#1f3f8a",
  name: "", number: " ", numStyle: { fill: "#1f3f8a" }, shorts: shorts("#f6f6f2", "#1f3f8a", "#7a8290"), sock: sock("#f6f6f2", "#1f3f8a", "#7a8290") });
export const URU50 = kit({ base: "#7fb8e6", line: "#2b5a80", shc: "#0f2a44", sho: 0.24, hem: "#6aa4d4", collar: crew("#f4f4f0", 8), cuff: "#7fb8e6",
  name: "", number: " ", numStyle: { fill: "#141414" }, shorts: shorts("#161616", "#161616", "#000"), sock: sock("#161616", "#7fb8e6", "#000") });
export const BRA54 = kit({ base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 10), cuff: "#009b3a",
  name: "", number: " ", numStyle: { fill: "#1f3f8a" }, shorts: shorts("#1f3f8a", "#f4f4f0", "#0d1f4a"), sock: sock("#f6f6f2", "#f6f6f2", "#7a8290") });
// Zaire 1974 (verde, gola e punhos amarelos, calção amarelo) · árbitro (preto)
export const ZAI74 = kit({ base: "#0e8a3e", line: "#043a18", shc: "#021c0b", sho: 0.26, hem: "#0b7534", collar: crew("#f5c800", 10), cuff: "#f5c800",
  name: "", number: "2", numStyle: { fill: "#f5c800" }, shorts: shorts("#f5c800", "#0e8a3e", "#6b5600"), sock: sock("#0e8a3e", "#f5c800", "#043a18") });
export const REF74 = kit({ base: "#1b1b1d", line: "#000", shc: "#000", sho: 0.3, hem: "#111", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#1b1b1d", "#1b1b1d", "#000"), sock: sock("#1b1b1d", "#f4f4f0", "#000") });
// Juventus 2008-09 (listras pretas e brancas, calção branco) · Real Madrid 2008-09 (todo branco)
const juvStripes = [-1.3, -0.82, -0.34, 0.14, 0.62, 1.1].map((x) => ({ pts: rect(x, x + 0.24, -0.3, 1.3), fill: "#111111" }));
const JUVP = { base: "#f6f6f2", line: "#2a2a2a", shc: "#000", sho: 0.2, hem: "#e6e6e2", collar: crew("#111111", 9), cuff: "#111111",
  front: juvStripes, back: juvStripes, side: juvStripes,
  name: "", number: "10", nameStyle: { fill: "#f6f6f2", stroke: "#111", sw: 0.07 }, numStyle: { fill: "#f6f6f2", stroke: "#111", sw: 0.08 },
  shorts: shorts("#f6f6f2", "#111111", "#7a7f86"), sock: sock("#f6f6f2", "#111111", "#7a7f86") };
export const JUV0809 = kit(JUVP);
export const JUV0809C = kit({ ...JUVP, armband: "#e8b400" }); // capitão: braçadeira na manga
export const RMA0809 = kit({ base: "#f7f7f4", line: "#5d6670", shc: "#1d2430", sho: 0.16, hem: "#e4e6e8", collar: crew("#24305e", 9), cuff: "#24305e",
  name: "", number: " ", numStyle: { fill: "#24305e" }, shorts: shorts("#f7f7f4", "#24305e", "#7a8290"), sock: sock("#f7f7f4", "#24305e", "#7a8290") });
// Camarões × Colômbia, Nápoles 23/06/1990: Camarões de verde (gola e punho brancos, calção vermelho, meia verde; o único amarelo era o escudo); Colômbia de amarelo, meia amarela
export const CMR90 = kit({ base: "#0c7a3a", line: "#03381a", shc: "#011c0c", sho: 0.26, hem: "#0a6a32", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: "9", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#c8202a", "#f4f4f0", "#5a0d12"), sock: sock("#0c7a3a", "#f4f4f0", "#03381a") });
export const COL90 = kit({ base: "#f6d21a", line: "#6b5600", shc: "#3a2e00", sho: 0.22, hem: "#e3c010", collar: crew("#1f3f8a", 8), cuff: "#1f3f8a",
  name: "", number: " ", numStyle: { fill: "#1f3f8a" }, shorts: shorts("#1f3f8a", "#f6d21a", "#0b1a40"), sock: sock("#f6d21a", "#1f3f8a", "#6b5600") });
// Carlisle × Plymouth, Brunton Park 08/05/1999: Carlisle de azul (calção branco), Plymouth de verde; o goleiro Glass de vermelho (foto EMPICS "Jimmy Glass (red)")
export const CAR99 = kit({ base: "#1d4fa3", line: "#0b2350", shc: "#06132e", sho: 0.26, hem: "#1a4794", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#1d4fa3", "#9aa3b0"), sock: sock("#1d4fa3", "#f4f4f0", "#0b2350") });
export const PLY99 = kit({ base: "#0e5c3a", line: "#04291a", shc: "#021509", sho: 0.26, hem: "#0c5233", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#0e5c3a", "#f4f4f0", "#04291a"), sock: sock("#0e5c3a", "#f4f4f0", "#04291a") });
// lote 3 — roupas do dia a dia (anos 50) e Brasil 1958 (final de azul, Suécia de amarelo)
export const TEE_CREAM = kit({ base: "#e9dcc0", line: "#7a6a4a", shc: "#3a2e1a", sho: 0.22, hem: "#dccfb2", collar: crew("#d6c7a4", 6), cuff: "#e9dcc0",
  name: "", number: "", shorts: shorts("#6b5a3e", "#6b5a3e", "#3a2e1a"), sock: sock("#6b5a3e", "#6b5a3e", "#3a2e1a") });
export const SHIRT_DAD = kit({ base: "#f1ece0", line: "#6e6656", shc: "#2e2a22", sho: 0.24, hem: "#e3ddcf", collar: { type: "v", color: "#e3ddcf", deep: 14 }, cuff: "#f1ece0",
  name: "", number: "", shorts: shorts("#4a4a52", "#4a4a52", "#22222a"), sock: sock("#2a2a30", "#2a2a30", "#111") });
export const BRA58 = kit({ base: "#1f4fb8", line: "#0b2260", shc: "#041030", sho: 0.26, hem: "#1c47a6", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: "10", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#1f4fb8", "#9aa3b0"), sock: sock("#f4f4f0", "#1f4fb8", "#9aa3b0") });
export const SWE58 = kit({ base: "#f2cf1a", line: "#6b5600", shc: "#3a2e00", sho: 0.22, hem: "#e0bd10", collar: crew("#1f4fb8", 8), cuff: "#1f4fb8",
  name: "", number: " ", numStyle: { fill: "#1f4fb8" }, shorts: shorts("#1f4fb8", "#f2cf1a", "#0b2260"), sock: sock("#f2cf1a", "#1f4fb8", "#6b5600") });
// lote 3 — Milan: branco nas finais de 1963 (Wembley) e 2003 (Old Trafford) · listrado rossonero no dia a dia
const milStripes = [-1.3, -0.82, -0.34, 0.14, 0.62, 1.1].map((x) => ({ pts: rect(x, x + 0.24, -0.3, 1.3), fill: "#151515" }));
export const MIL63W = kit({ base: "#f4f2ec", line: "#6a6a66", shc: "#2a2a28", sho: 0.16, hem: "#e4e2dc", collar: crew("#e8e6e0", 9), cuff: "#f4f2ec",
  name: "", number: " ", numStyle: { fill: "#151515" }, shorts: shorts("#f4f2ec", "#f4f2ec", "#8a8a86"), sock: sock("#f4f2ec", "#f4f2ec", "#8a8a86"), armband: "#e8b400" });
export const MIL03W = kit({ base: "#f7f7f4", line: "#5d6670", shc: "#1d2430", sho: 0.16, hem: "#e6e7e8", collar: crew("#151515", 9, "#c8102e"), cuff: "#c8102e",
  name: "", number: "3", numStyle: { fill: "#151515" }, shorts: shorts("#f7f7f4", "#c8102e", "#7a8290"), sock: sock("#f7f7f4", "#151515", "#7a8290"), armband: "#e8b400" });
export const MILHOME = kit({ base: "#c8102e", line: "#4a0610", shc: "#1a0004", sho: 0.26, hem: "#b00e28", collar: crew("#151515", 8), cuff: "#151515",
  front: milStripes, back: milStripes, side: milStripes, name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#151515", "#8a8a86"), sock: sock("#151515", "#c8102e", "#000") });
export const MILHOME3 = kit({ base: "#c8102e", line: "#4a0610", shc: "#1a0004", sho: 0.26, hem: "#b00e28", collar: crew("#151515", 8), cuff: "#151515",
  front: milStripes, back: milStripes, side: milStripes, name: "", number: "3", numStyle: { fill: "#f4f4f0", stroke: "#151515", sw: 0.06 }, shorts: shorts("#f4f4f0", "#151515", "#8a8a86"), sock: sock("#151515", "#c8102e", "#000"), armband: "#e8b400" });
// lote 3 — Messi: Grandoli (camisa vermelha, anos 90) · Barcelona 2004-05 (listras azul-grená) · a avó Celia (cardigã e saia) · técnico de agasalho
export const GRA92 = kit({ base: "#d2202a", line: "#5a0a0e", shc: "#2a0205", sho: 0.26, hem: "#b81a24", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#d2202a", "#8a8a86"), sock: sock("#d2202a", "#f4f4f0", "#5a0a0e") });
const barStripes = [-1.3, -0.72, -0.14, 0.44, 1.02].map((x) => ({ pts: rect(x, x + 0.29, -0.3, 1.3), fill: "#1a3f8f" }));
export const BAR0405 = kit({ base: "#a3123a", line: "#3d0712", shc: "#1a0207", sho: 0.26, hem: "#8e1033", collar: crew("#1a3f8f", 8), cuff: "#1a3f8f",
  front: barStripes, back: barStripes, side: barStripes, name: "", number: " ", numStyle: { fill: "#f2c200" }, shorts: shorts("#1a3f8f", "#a3123a", "#0b1d45"), sock: sock("#1a3f8f", "#a3123a", "#0b1d45") });
export const CARDIGAN = kit({ base: "#8a5a72", line: "#3a2230", shc: "#1e1018", sho: 0.24, hem: "#7a4e64", collar: { type: "v", color: "#e9dcc0", deep: 16 }, cuff: "#8a5a72",
  name: "", number: "", shorts: shorts("#4a3a46", "#4a3a46", "#221a20"), sock: sock("#d9b49a", "#d9b49a", "#7a5a48") });
export const TRACK = kit({ base: "#4a5a6e", line: "#1c2430", shc: "#0c1018", sho: 0.26, hem: "#425064", collar: { type: "v", color: "#f4f4f0", deep: 8 }, cuff: "#f4f4f0",
  name: "", number: "", shorts: shorts("#2a3240", "#f4f4f0", "#101620"), sock: sock("#2a3240", "#2a3240", "#101620") });
// Brasil 2014 (amarela, gola e punhos verdes, calção azul, meião branco; nome e número verdes nas costas) · Alemanha 2014 fora (listras horizontais vermelhas e pretas)
const BRA14P = { base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 10), cuff: "#009b3a",
  nameStyle: { fill: "#009b3a", ls: 0.03 }, numStyle: { fill: "#009b3a" }, shorts: shorts("#1f3f8a", "#f4f4f0", "#0d1f4a"), sock: sock("#f6f6f2", "#f6f6f2", "#7a8290") };
export const BRA14NEY = kit({ ...BRA14P, name: "NEYMAR JR", number: "10" });
export const BRA14 = kit({ ...BRA14P, name: "", number: " " });
export const BRA14C = kit({ ...BRA14P, name: "", number: "3", armband: "#f4f4f0" });
const gerHoops = [0.05, 0.2, 0.35].map((y) => ({ pts: rect(-1.3, 1.3, y, y + 0.08), fill: "#c8102e" }));
export const GER14A = kit({ base: "#141414", line: "#000", shc: "#000", sho: 0.3, hem: "#101010", collar: crew("#c8102e", 8), cuff: "#141414",
  front: gerHoops, back: gerHoops, side: gerHoops, name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#141414", "#7a7f86"), sock: sock("#141414", "#c8102e", "#000") });
export const HOODIE = kit({ base: "#2a3340", line: "#0e1218", shc: "#05070a", sho: 0.3, hem: "#242c38", collar: crew("#2a3340", 10), cuff: "#2a3340", name: "", number: " ", numStyle: { fill: "#fff" } });
// Portugal 2022 titular (Copa do Catar): vermelha "Pepper Red" com a faixa verde em diagonal (do ombro direito de quem veste até o quadril esquerdo,
// frente e costas), calção verde, meião vermelho. Suíça 2022 fora: branca com gola e punhos vermelhos, calção e meião brancos. Sem escudo nem marca.
const P22 = { red: "#d0213a", green: "#0b5a3c", dark: "#4a0410" };
const p22Diag = [{ pts: [[-1.5, -0.45], [-1.08, -0.45], [1.5, 1.02], [1.5, 1.34], [-1.5, -0.2]], fill: P22.green }];
const POR22P = { base: P22.red, line: P22.dark, shc: "#2a0005", sho: 0.28, hem: "#b81c32", collar: crew("#b81c32", 8), cuff: P22.red,
  front: p22Diag, back: p22Diag.map((p) => ({ ...p, pts: p.pts.map(([x, y]) => [-x, y]) })), side: p22Diag, numStyle: { fill: "#f4f4f0" },
  shorts: shorts(P22.green, P22.red, "#03261a"), sock: sock(P22.red, P22.red, P22.dark) };
export const POR22 = kit({ ...POR22P, name: "", number: " " });
export const POR22CR = kit({ ...POR22P, name: "", number: "7" });
export const POR22GR = kit({ ...POR22P, name: "", number: "26" });
export const SUI22A = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#d52b1e", 8), cuff: "#d52b1e",
  name: "", number: " ", numStyle: { fill: "#d52b1e" }, shorts: shorts("#f6f6f3", "#d52b1e", "#6b7079"), sock: sock("#f6f6f3", "#d52b1e", "#8f98a3") });
// #52 troca de camisas — França × Inglaterra (Colombes, 14/05/1931): França de azul com gola branca, Inglaterra de branco com calção escuro ·
// Brasil × Inglaterra (Guadalajara, 07/06/1970): Brasil amarelo com gola verde e calção azul; Inglaterra de branco. Sem escudo nem marca.
export const FRA31 = kit({ base: "#1f3f9a", line: "#0b1a48", shc: "#050d2a", sho: 0.28, hem: "#1b378a", collar: crew("#f4f4f0", 11), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#f4f4f0", "#8a919c"), sock: sock("#c8102e", "#1f3f9a", "#5a0612") });
export const ENG31 = kit({ base: "#f4f2ea", line: "#6a6a66", shc: "#2a2a28", sho: 0.16, hem: "#e2e0d8", collar: crew("#1b2a4e", 10), cuff: "#f4f2ea",
  name: "", number: " ", numStyle: { fill: "#1b2a4e" }, shorts: shorts("#1b2a4e", "#1b2a4e", "#0a1224"), sock: sock("#1b2a4e", "#f4f2ea", "#0a1224") });
export const BRA70 = kit({ base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 11), cuff: "#009b3a",
  name: "", number: "10", numStyle: { fill: "#009b3a" }, shorts: shorts("#1f3f8a", "#f4f4f0", "#0d1f4a"), sock: sock("#f6f6f2", "#f6f6f2", "#7a8290") });
export const ENG70 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#1b2a4e", 10), cuff: "#f6f6f3",
  name: "", number: "6", numStyle: { fill: "#1b2a4e" }, shorts: shorts("#f6f6f3", "#1b2a4e", "#8a919c"), sock: sock("#f6f6f3", "#1b2a4e", "#8a919c") });
// #39 Zidane 2002 — França (azul, gola e detalhes brancos/vermelhos, calção branco, meião vermelho) · Coreia do Sul (vermelha) no amistoso de Suwon. Sem escudo nem marca.
export const FRA02 = kit({ base: "#1a3c8f", line: "#0a1a48", shc: "#040c26", sho: 0.28, rim: "#7f9be0", rimo: 0.3, hem: "#173580", collar: crew("#f4f4f0", 10, "#d0213a"), cuff: "#f4f4f0",
  name: "", number: "10", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#1a3c8f", "#8a919c"), sock: sock("#d0213a", "#f4f4f0", "#5a0612") });
export const KOR02 = kit({ base: "#d0213a", line: "#5a0612", shc: "#2a0005", sho: 0.28, hem: "#b81a30", collar: crew("#141414", 9), cuff: "#141414",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#1f3f8a", "#d0213a", "#0d1f4a"), sock: sock("#d0213a", "#141414", "#5a0612") });
// #17 Euro 2016 (final, Saint-Denis, 10/07/2016) — Portugal de vermelho (gola em V e punhos verdes, calção vermelho), França de azul-marinho
// com calção branco e meião vermelho. Equipe médica de verde. Sem escudo nem marca.
const PT16 = { red: "#c8102e", green: "#00664b" };
const POR16P = { base: PT16.red, line: "#4a0410", shc: "#2a0005", sho: 0.28, hem: "#a50d26", collar: { type: "v", color: PT16.green, w: 7 }, cuff: PT16.green,
  front: [{ pts: rect(-1.6, 1.6, -0.2, 0.02), fill: "#a50d26" }], name: "", numStyle: { fill: "#f4f4f0" }, shorts: shorts(PT16.red, PT16.green, "#4a0410"), sock: sock(PT16.red, PT16.green, "#4a0410") };
export const POR16CR = kit({ ...POR16P, number: "7", armband: "#e8b400" });
export const POR16CRX = kit({ ...POR16P, number: "7" });              // sem a braçadeira (depois de tirar)
export const POR16ED = kit({ ...POR16P, number: "9" });
export const POR16N = kit({ ...POR16P, number: " " });
export const FRA16 = kit({ base: "#1d2c66", line: "#0a1236", shc: "#040820", sho: 0.28, rim: "#7f93d6", rimo: 0.3, hem: "#19285c", collar: crew("#d0213a", 7), cuff: "#1d2c66",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#1d2c66", "#8a919c"), sock: sock("#d0213a", "#1d2c66", "#5a0612") });
export const MEDIC = kit({ base: "#2f7d4a", line: "#103a20", shc: "#05190c", sho: 0.28, hem: "#2a7042", collar: crew("#f4f4f0", 7), cuff: "#2f7d4a",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#1b1d22", "#1b1d22", "#000"), sock: sock("#1b1d22", "#1b1d22", "#000") });
// #77 cartões — Inglaterra × Argentina (Wembley, 23/07/1966): Argentina de listras celeste e branca com calção preto; árbitro de preto. Sem escudo nem marca.
const ARG66S = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((x) => ({ pts: rect(x - 0.15, x + 0.15, -0.4, 1.3), fill: "#7fb8e6" }));
export const ARG66 = kit({ base: "#f4f4f0", line: "#5a6b7a", shc: "#1d2430", sho: 0.16, hem: "#e2e6ea", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  front: ARG66S, back: ARG66S, side: ARG66S, name: "", number: " ", numStyle: { fill: "#1b1d22" }, shorts: shorts("#1b1d22", "#1b1d22", "#000"), sock: sock("#1b1d22", "#1b1d22", "#000"), armband: "#f4f4f0" });
export const ENG66 = kit({ base: "#f4f2ea", line: "#6a6a66", shc: "#2a2a28", sho: 0.16, hem: "#e2e0d8", collar: crew("#f4f2ea", 9), cuff: "#f4f2ea",
  name: "", number: " ", numStyle: { fill: "#1b2a4e" }, shorts: shorts("#1b2a4e", "#1b2a4e", "#0a1224"), sock: sock("#f4f2ea", "#f4f2ea", "#8a919c") });
export const REF66 = kit({ base: "#141414", line: "#000", shc: "#000", sho: 0.3, hem: "#0e0e0e", collar: crew("#f2f2ef", 7), cuff: "#141414",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#141414", "#141414", "#000"), sock: sock("#141414", "#141414", "#000") });
// #18 Zidane, final da Copa 2006 (Berlim, 09/07/2006): França de branco (camisa da final), Itália de azul com calção branco. Sem escudo nem marca.
const FRA06P = { base: "#f4f4f0", line: "#6a6f78", shc: "#2a2d34", sho: 0.16, hem: "#e2e4e8", collar: crew("#1a3c8f", 9, "#d0213a"), cuff: "#1a3c8f",
  front: [{ pts: rect(-1.55, -1.35, -0.4, 1.3), fill: "#1a3c8f" }, { pts: rect(1.35, 1.55, -0.4, 1.3), fill: "#d0213a" }], name: "", numStyle: { fill: "#1a3c8f" },
  shorts: shorts("#f4f4f0", "#1a3c8f", "#8a919c"), sock: sock("#f4f4f0", "#1a3c8f", "#8a919c") };
export const FRA06Z = kit({ ...FRA06P, number: "10", armband: "#1a3c8f" });
export const FRA06 = kit({ ...FRA06P, number: " " });
export const ITA06 = kit({ base: "#1f4fa8", line: "#0a1f4a", shc: "#04102a", sho: 0.28, rim: "#8fb0f0", rimo: 0.3, hem: "#1b469a", collar: crew("#f4f4f0", 8), cuff: "#1f4fa8",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#1f4fa8", "#8a919c"), sock: sock("#1f4fa8", "#f4f4f0", "#0a1f4a") });
// #75 ranking de comemorações. Sem escudo, patrocinador ou marca.
// Inglaterra 2006 (branca, calção azul-marinho) · time inglês de 1994 de branco e azul-marinho (genérico) · Brasil 1994 · Itália 1982
export const ENG06 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#1b2a4e", 9), cuff: "#f6f6f3",
  name: "", number: " ", numStyle: { fill: "#1b2a4e" }, shorts: shorts("#1b2a4e", "#c8102e", "#0b1428"), sock: sock("#f6f6f3", "#1b2a4e", "#7a8290") });
export const WHT94 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#14204a", 10), cuff: "#14204a",
  name: "", number: " ", numStyle: { fill: "#14204a" }, shorts: shorts("#14204a", "#f6f6f3", "#060c22"), sock: sock("#f6f6f3", "#14204a", "#7a8290") });
export const BRA94 = kit({ base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 10), cuff: "#009b3a",
  name: "", number: "7", numStyle: { fill: "#1f3f8a" }, shorts: shorts("#1f3f8a", "#f4f4f0", "#0d1f4a"), sock: sock("#f6f6f2", "#f6f6f2", "#7a8290") });
export const ITA82 = kit({ base: "#2b5fb3", line: "#0d2552", shc: "#061633", sho: 0.28, rim: "#8fb0f0", rimo: 0.3, hem: "#2556a6", collar: crew("#2b5fb3", 9, "#f4f4f0"), cuff: "#2b5fb3",
  name: "", number: "14", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#2b5fb3", "#8a919c"), sock: sock("#2b5fb3", "#f4f4f0", "#0d2552") });
// #76 Futre no time inglês de 1996: corpo grená, mangas azul-celeste (cores do clube, sem escudo nem patrocinador). 16 e 10 nas costas.
const WHUP = { base: "#7a1f3d", line: "#3a0716", shc: "#1e0008", sho: 0.28, rim: "#d77a98", rimo: 0.3, hem: "#6c1a36", collar: crew("#8fc6ea", 10), cuff: "#7a1f3d",
  sleeve: (o) => `<path d="${o.SP("M-120,-140 L120,-140 L120,140 L-120,140 Z")}" fill="#8fc6ea"/><path d="${o.SP("M-120,-140 L120,-140 L120,-120 L-120,-120 Z")}" fill="#5e9cc4" fill-opacity="0.5"/>`,
  name: "", numStyle: { fill: "#f4f4f0", stroke: "#3a0716", sw: 0.04 }, shorts: shorts("#f4f4f0", "#7a1f3d", "#8a919c"), sock: sock("#7a1f3d", "#8fc6ea", "#3a0716") };
export const WHU96 = kit({ ...WHUP, number: " " });
export const WHU96_16 = kit({ ...WHUP, number: "16" });
export const WHU96_10 = kit({ ...WHUP, number: "10" });
export const KITMAN = kit({ base: "#2a2f3a", line: "#0b0d14", shc: "#04060a", sho: 0.3, hem: "#232833", collar: crew("#2a2f3a", 9), cuff: "#2a2f3a", name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#2a2f3a", "#2a2f3a", "#0b0d14"), sock: sock("#2a2f3a", "#2a2f3a", "#0b0d14") });
// #83 regra do recuo: time genérico de vermelho (sem escudo, sem país)
export const REDG = kit({ base: "#c8202a", line: "#5a0612", shc: "#2a0005", sho: 0.28, hem: "#b81a24", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#f4f4f0" }, shorts: shorts("#f4f4f0", "#c8202a", "#8a919c"), sock: sock("#c8202a", "#f4f4f0", "#5a0612") });
