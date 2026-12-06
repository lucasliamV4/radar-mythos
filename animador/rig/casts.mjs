// Elencos dos vídeos 2–6 — traços tirados de fotos da época (comemorações, times posados, lances do jogo).
// Só traços: corte/cor de cabelo, barba, pele, porte. O rosto segue o desenho estilizado do rig.
import { LEI1516, BAR1617, POL22, BVB2223, MUN0304 } from "./kits2.mjs";
import { RMA1617, MEX22, KSA22, M0523, MIL04, SCP0203, PLAIN_BLUE, PLAIN_RED, gk } from "./kits3.mjs";
import { player } from "./chars.mjs";
const F = (kit, t) => player(kit, t);
const team = (kit, list) => Object.fromEntries(Object.entries(list).map(([k, t]) => [k, { kit, ...t }]));
export const CASTS = {
  v2_leicester: { title: "LEICESTER 2015-16", groups: [
    ["Leicester City 2015-16", team(LEI1516, {
      vardy:  { skin: "clara", hair: "claro", style: "espetado", beard: "rala", number: "9", name: "VARDY" },
      mahrez: { skin: "morena", hair: "preto", style: "curto", beard: "rala", number: "26", name: "MAHREZ" },
      kante:  { skin: "retinta", hair: "preto", style: "raspado", number: "14", name: "KANTÉ" },
      morgan: { skin: "retinta", hair: "preto", style: "raspado", beard: "barba", build: { arm: 1.2 }, number: "5", name: "MORGAN" },
      drinkwater: { skin: "clara", hair: "castanho", style: "curto", beard: "barba", number: "4", name: "DRINKWATER" },
      okazaki: { skin: "clara", hair: "preto", style: "medio", number: "20", name: "OKAZAKI" },
      huth:   { skin: "clara", hair: "claro", style: "curto", build: { arm: 1.15 }, number: "6", name: "HUTH" } })],
    ["2011 · várzea (camisa lisa, sem escudo)", { vardy11: { kit: PLAIN_BLUE, skin: "clara", hair: "claro", style: "espetado", number: "9" },
      rival1: { kit: PLAIN_RED, skin: "clara", hair: "escuro", style: "calvo", beard: "barba" }, rival2: { kit: PLAIN_RED, skin: "negra", hair: "preto", style: "raspado" } }] ] },
  v3_barca: { title: "BARCELONA × REAL MADRID · 2017", groups: [
    ["Barcelona 2016-17", team(BAR1617, {
      messi: { skin: "clara", hair: "escuro", style: "medio", beard: "barba", number: "10", name: "MESSI" },
      alba:  { skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "18", name: "JORDI ALBA" },
      sroberto: { skin: "clara", hair: "escuro", style: "espetado", beard: "rala", number: "20", name: "SERGI ROBERTO" },
      suarez: { skin: "media", hair: "escuro", style: "curto", beard: "rala", number: "9", name: "SUÁREZ" },
      pique: { skin: "clara", hair: "castanho", style: "curto", beard: "barba", build: { arm: 1.12 }, number: "3", name: "PIQUÉ" } })],
    ["Real Madrid 2016-17", team(RMA1617, {
      marcelo: { skin: "morena", hair: "preto", style: "cacheado", number: "12", name: "MARCELO" },
      carvajal: { skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "2", name: "CARVAJAL" },
      casemiro: { skin: "morena", hair: "preto", style: "raspado", beard: "rala", build: { arm: 1.12 }, number: "14", name: "CASEMIRO" },
      kroos: { skin: "clara", hair: "loiro", style: "curto", number: "8", name: "KROOS" },
      navas: { kit: gk("#2b2f36", "#c8f040"), skin: "media", hair: "escuro", style: "curto", beard: "barba", number: "1", name: "NAVAS" } })] ] },
  v4_polonia: { title: "POLÔNIA · CATAR 2022", groups: [
    ["Polônia 2022", team(POL22, {
      lewandowski: { skin: "clara", hair: "escuro", style: "curto", build: { arm: 1.1 }, number: "9", name: "LEWANDOWSKI" },
      zielinski: { skin: "clara", hair: "castanho", style: "espetado", beard: "rala", number: "20", name: "ZIELIŃSKI" },
      glik: { skin: "clara", hair: "escuro", style: "raspado", beard: "barba", build: { arm: 1.12 }, number: "15", name: "GLIK" } })],
    ["Arábia Saudita 2022", team(KSA22, {
      almalki: { skin: "media", hair: "preto", style: "curto", beard: "barba", number: "8", name: "AL-MALKI" },
      albulaihi: { skin: "media", hair: "preto", style: "careca", beard: "barba", number: "5", name: "AL-BULAIHI" },
      alowais: { kit: gk("#f08a24", "#2b2f36"), skin: "media", hair: "preto", style: "raspado", beard: "cavanhaque", number: "21", name: "AL-OWAIS" },
      torcedor: { skin: "morena", hair: "preto", style: "medio", beard: "bigode", number: "" } })],
    ["México 2022", { ochoa: { kit: gk("#e9e2c8", "#2b2f36"), skin: "media", hair: "castanho", style: "cacheado", number: "13", name: "OCHOA" } }],
    ["apoio", { torcedorPL: { kit: POL22, skin: "morena", hair: "preto", style: "medio", beard: "bigode", number: "" },
      sen1: { kit: gk("#f4f4f0", "#0c7a3e"), skin: "retinta", hair: "preto", style: "raspado", number: "3" }, col1: { kit: gk("#f2c400", "#1f3a7a"), skin: "media", hair: "escuro", style: "curto", number: "4" },
      jpn1: { kit: PLAIN_BLUE, skin: "clara", hair: "preto", style: "medio", number: "5" }, gk18: { kit: gk("#2b2f36", "#f08a24"), skin: "media", hair: "escuro", style: "curto", number: "1" } }] ] },
  v5_dortmund: { title: "DORTMUND × MAINZ · 2023", groups: [
    ["Borussia Dortmund 2022-23", team(BVB2223, {
      bellingham: { skin: "morena", hair: "preto", style: "curto", number: "22", name: "BELLINGHAM" },
      haller: { skin: "retinta", hair: "preto", style: "raspado", beard: "barba", build: { arm: 1.15 }, number: "9", name: "HALLER" },
      reus: { skin: "clara", hair: "claro", style: "curto", beard: "rala", number: "11", name: "REUS" },
      guerreiro: { skin: "media", hair: "escuro", style: "curto", number: "13", name: "GUERREIRO" },
      sule: { skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: { arm: 1.2 }, number: "25", name: "SÜLE" },
      adeyemi: { skin: "negra", hair: "preto", style: "espetado", number: "27", name: "ADEYEMI" } })],
    ["Mainz 2022-23", team(M0523, {
      mainz1: { skin: "clara", hair: "loiro", style: "curto", number: "25" }, mainz2: { skin: "negra", hair: "preto", style: "raspado", number: "9" },
      mainz3: { skin: "clara", hair: "castanho", style: "espetado", number: "6" }, mainz4: { skin: "media", hair: "escuro", style: "curto", beard: "barba", number: "4" } })],
    ["apoio", { kobel: { kit: gk("#7a3fd0", "#1b1d22"), skin: "clara", hair: "loiro", style: "curto", number: "1" }, mainzgk: { kit: gk("#1f9a5a", "#1b1d22"), skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "27" } }] ] },
  v6_manutd: { title: "MAN UTD 2003-04 · RONALDO", groups: [
    ["Manchester United 2003-04", team(MUN0304, {
      ronaldo: { skin: "media", hair: "escuro", style: "medio", number: "7", name: "RONALDO" },
      vnistelrooy: { skin: "clara", hair: "castanho", style: "raspado", number: "10", name: "VAN NISTELROOY" },
      gneville: { skin: "clara", hair: "escuro", style: "curto", number: "2", name: "G. NEVILLE" },
      keane: { skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "16", name: "KEANE" },
      giggs: { skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "11", name: "GIGGS" },
      silvestre: { skin: "negra", hair: "preto", style: "raspado", number: "27", name: "SILVESTRE" },
      scholes: { skin: "clara", hair: "ruivo", style: "curto", number: "18", name: "SCHOLES" } })],
    ["Sporting 2002-03 e adversários", { ronaldo28: { kit: SCP0203, skin: "media", hair: "escuro", style: "medio", number: "28" },
      oshea: { kit: MUN0304, skin: "clara", hair: "castanho", style: "curto", number: "22", name: "O'SHEA" },
      cahill: { kit: MIL04, skin: "clara", hair: "escuro", style: "curto", number: "4" }, millwall2: { kit: MIL04, skin: "negra", hair: "preto", style: "raspado", number: "5" } }] ] },
};
export const castOf = (v) => Object.fromEntries(CASTS[v].groups.flatMap(([, g]) => Object.entries(g).map(([k, t]) => [k, F(t.kit, t)])));
