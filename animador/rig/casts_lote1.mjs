// Elencos do lote 1 (roteiros 7–18): traços de fotos da época sobre o rosto estilizado do rig.
import { BVB2223, MUN0304 } from "./kits2.mjs";
import { M0523, SCP0203 } from "./kits3.mjs";
import { PSG1314, AND1314, BRA50, URU50, BRA54, ZAI74, REF74, JUV0809, JUV0809C, RMA0809, CMR90, COL90, CAR99, PLY99, TEE_CREAM, SHIRT_DAD, BRA58, SWE58, MIL63W, MIL03W, MILHOME, MILHOME3, GRA92, BAR0405, CARDIGAN, TRACK, BRA14NEY, BRA14, BRA14C, GER14A, HOODIE, POR22, POR22CR, POR22GR, SUI22A, FRA31, ENG31, BRA70, ENG70, FRA02, KOR02, POR16CR, POR16CRX, POR16ED, POR16N, FRA16, MEDIC, ARG66, ENG66, REF66, FRA06Z, FRA06, ITA06, ENG06, WHT94, BRA94, ITA82, WHU96, WHU96_16, WHU96_10, KITMAN, REDG } from "./kits5.mjs";
import { BAR8283, RMA8283, MUN9899, BAY99, BAY2223, TEE_YEL, COACH, SUIT, REF, gk, POR04, POR16, GRE04, BRA21, ARG21 } from "./kits4.mjs";
import { player } from "./chars.mjs";
const team = (kit, list) => Object.fromEntries(Object.entries(list).map(([k, t]) => [k, { kit, ...t }]));
export const CASTS_L1 = {
  r5_dortmund: { title: "DORTMUND × MAINZ · 27/05/2023 · AS CAMISETAS JÁ IMPRESSAS", groups: [
    ["Borussia Dortmund 2022-23", team(BVB2223, {
      bellingham: { skin: "morena", hair: "preto", style: "curto", number: "22", name: "BELLINGHAM", note: "lesionado, no banco" },
      haller: { skin: "retinta", hair: "preto", style: "raspado", beard: "barba", build: { arm: 1.15 }, number: "9", name: "HALLER", note: "pênalti defendido" },
      sule: { skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: { arm: 1.2 }, number: "25", name: "SÜLE", note: "empate aos 96'" },
      reus: { skin: "clara", hair: "claro", style: "curto", beard: "rala", number: "11", name: "REUS" },
      kobel: { kit: gk("#7a3fd0", "#1b1d22"), skin: "clara", hair: "loiro", style: "curto", number: "1", name: "KOBEL" },
      guerreiro: { skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "13", name: "GUERREIRO" },
      adeyemi: { skin: "negra", hair: "preto", style: "curto", number: "27", name: "ADEYEMI" } })],
    ["Mainz 2022-23", team(M0523, {
      hancheolsen: { label: "HANCHE-OLSEN", skin: "clara", hair: "loiro", style: "curto", number: "25", note: "cabeceio aos 15'" },
      onisiwo: { label: "ONISIWO", skin: "negra", hair: "preto", style: "raspado", number: "9", note: "cabeceio aos 24'" },
      m3: { label: "MAINZ 8", skin: "clara", hair: "castanho", style: "medio", number: "8" },
      m4: { label: "MAINZ 7", skin: "media", hair: "escuro", style: "curto", beard: "rala", number: "7" },
      zentner: { label: "ZENTNER", kit: gk("#1f9a5a", "#1b1d22"), skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "27", note: "defende o pênalti" } })],
    ["fora de campo e tela dividida", {
      terzic: { label: "TERZIĆ", kit: COACH, skin: "clara", hair: "escuro", style: "curto", beard: "rala", note: "técnico, chora na frente da torcida" },
      fa: { label: "TORCEDOR 1", kit: TEE_YEL, skin: "clara", hair: "castanho", style: "medio", beard: "barba", note: "torcedor com a camiseta de campeão" },
      fb: { label: "TORCEDOR 2", kit: TEE_YEL, skin: "negra", hair: "preto", style: "raspado", note: "torcedor" },
      fc: { label: "TORCEDORA 3", kit: TEE_YEL, skin: "clara", hair: "loiro", style: "longo", note: "torcedora" },
      musiala: { label: "MUSIALA", kit: BAY2223, skin: "morena", hair: "preto", style: "curto", number: "42", note: "Bayern, gol aos 89' (outro estádio)" } }] ] },

  r4_maradona: { title: "REAL MADRID × BARCELONA · 26/06/1983 · ELE ESPEROU", groups: [
    ["Barcelona 1982-83", team(BAR8283, {
      maradona: { label: "MARADONA", skin: "media", hair: "preto", build: { arm: 1.1 }, number: "10", note: "cacheado, baixo e forte; canhoto" },
      carrasco: { label: "CARRASCO", skin: "clara", hair: "castanho", style: "medio", number: "11", note: "Lobo Carrasco, o passe" },
      schuster: { label: "SCHUSTER", skin: "clara", hair: "loiro", style: "medio", number: "8", note: "Schuster" } })],
    ["Real Madrid 1982-83", team(RMA8283, {
      juanjose: { label: "JUAN JOSÉ", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", number: "2", note: "Juan José, bate na trave" },
      agustin: { label: "AGUSTÍN", kit: gk("#f4f4f0", "#4b2a6e"), skin: "media", hair: "preto", style: "medio", beard: "bigode", number: "1", note: "Agustín, goleiro driblado" },
      real6: { label: "ZAGUEIRO 6", skin: "clara", hair: "castanho", style: "medio", beard: "bigode", number: "6" },
      real9: { label: "REAL 9", skin: "media", hair: "escuro", style: "curto", number: "9" } })] ] },

  r2_united99: { title: "MAN UTD × BAYERN · 26/05/1999 · ELE ESTAVA NO ELEVADOR", groups: [
    ["Manchester United 1998-99", team(MUN9899, {
      sheringham: { skin: "clara", hair: "castanho", style: "curto", number: "10", name: "SHERINGHAM", note: "empate aos 91'" },
      solskjaer: { skin: "clara", hair: "loiro", style: "curto", number: "20", name: "SOLSKJÆR", note: "virada aos 93'" },
      beckham: { skin: "clara", hair: "loiro", style: "medio", number: "7", name: "BECKHAM", note: "bate os escanteios" },
      yorke: { skin: "negra", hair: "preto", style: "raspado", number: "19", name: "YORKE" },
      schmeichel: { kit: gk("#2f8a4a", "#141414"), skin: "clara", hair: "loiro", style: "curto", build: { arm: 1.15 }, number: "1", name: "SCHMEICHEL" } })],
    ["Bayern 1998-99", team(BAY99, {
      basler: { skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "20", name: "SALIHAMIDŽIĆ", note: "entrou aos 89' (no lugar de Basler)" },
      matthaus: { skin: "clara", hair: "castanho", style: "medio", number: "16", name: "FINK", note: "entrou aos 80' (no lugar de Matthäus)" },
      kuffour: { skin: "retinta", hair: "preto", style: "raspado", number: "4", name: "KUFFOUR", note: "chora no gramado" },
      kahn: { kit: gk("#2f8f5a", "#141414"), skin: "clara", hair: "loiro", style: "espetado", number: "1", name: "KAHN" } })],
    ["tribuna e arbitragem", {
      johansson: { label: "JOHANSSON", kit: SUIT("#1f3f7a"), skin: "clara", hair: "grisalho", style: "calvo", build: { arm: 1.05 }, note: "presidente da UEFA, alto" },
      charlton: { label: "CHARLTON", kit: SUIT("#c8102e", "#22252b"), skin: "clara", hair: "grisalho", style: "medio", note: "Bobby Charlton" },
      collina: { label: "COLLINA", kit: REF, skin: "clara", hair: "grisalho", style: "careca", note: "árbitro" } }] ] },
};
CASTS_L1.r8_portugal = { title: "PORTUGAL × GRÉCIA · EURO 2004 · O MESMO TIME DUAS VEZES", groups: [
  ["Portugal 2004", team(POR04, {
    ronaldo: { label: "RONALDO 19", skin: "media", hair: "castanho", style: "espetado", number: "17", note: "19 anos, magro, mechas claras" },
    figo: { label: "FIGO", skin: "clara", hair: "escuro", style: "medio", beard: "rala", number: "7" },
    costinha: { label: "COSTINHA", skin: "media", hair: "escuro", style: "raspado", number: "6" },
    carvalho: { label: "R. CARVALHO", skin: "clara", hair: "escuro", style: "curto", number: "16" },
    ricardo: { kit: gk("#1b1d22", "#c8102e"), label: "RICARDO", skin: "clara", hair: "escuro", style: "raspado", number: "1" } })],
  ["Grécia 2004", team(GRE04, {
    charisteas: { label: "CHARISTEAS", skin: "clara", hair: "escuro", style: "curto", number: "9", build: { arm: 1.08 }, note: "cabeceio aos 57'" },
    basinas: { label: "BASINAS", skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "6", note: "bate o escanteio" },
    zagorakis: { label: "ZAGORAKIS", skin: "clara", hair: "escuro", style: "careca", number: "7" },
    dellas: { label: "DELLAS", skin: "clara", hair: "loiro", style: "medio", number: "5" },
    nikopolidis: { kit: gk("#2f8f5a", "#141414"), label: "NIKOPOLIDIS", skin: "clara", hair: "grisalho", style: "curto", number: "1" } })],
  ["2016", { ronaldo16: { kit: POR16, label: "RONALDO 31", skin: "media", hair: "castanho", style: "espetado", number: "7", build: { arm: 1.12 } } }] ] };
CASTS_L1.r6_brasil = { title: "BRASIL × ARGENTINA · 10/07/2021 · ELE ABRAÇOU O VENCEDOR", groups: [
  ["Brasil 2021", team(BRA21, {
    neymar: { label: "NEYMAR", skin: "media", hair: "castanho", style: "curto", number: "10", name: "NEYMAR JR", note: "chora de joelhos" },
    casemiro: { label: "CASEMIRO", skin: "media", hair: "preto", style: "raspado", beard: "rala", number: "5" },
    lodi: { label: "RENAN LODI", skin: "clara", hair: "escuro", style: "curto", number: "6" },
    marquinhos: { label: "MARQUINHOS", skin: "media", hair: "preto", style: "curto", beard: "rala", number: "4" },
    richarlison: { label: "RICHARLISON", skin: "negra", hair: "preto", style: "raspado", number: "7" },
    ederson: { kit: gk("#2f8f5a", "#141414"), label: "EDERSON", skin: "clara", hair: "loiro", style: "raspado", beard: "barba", number: "23", note: "encoberto aos 22'" } })],
  ["Argentina 2021", team(ARG21, {
    messi: { label: "MESSI", skin: "clara", hair: "castanho", style: "curto", beard: "barba", number: "10", name: "MESSI", note: "primeiro título pela seleção" },
    dimaria: { label: "DI MARÍA", skin: "clara", hair: "castanho", style: "medio", number: "11", name: "DI MARÍA", note: "encobre o goleiro aos 22'" },
    depaul: { label: "DE PAUL", skin: "clara", hair: "castanho", style: "medio", beard: "barba", number: "7", name: "DE PAUL", note: "o lançamento" },
    otamendi: { label: "OTAMENDI", skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "19" },
    dibumartinez: { kit: gk("#6f7682", "#141414"), label: "E. MARTÍNEZ", skin: "clara", hair: "escuro", style: "raspado", beard: "rala", number: "23" } })] ] };
CASTS_L1.r1_adriano = { title: "BRASIL × ARGENTINA · LIMA · 25/07/2004 · NOVE DIAS DEPOIS", groups: [
  ["Brasil 2004", team(BRA21, {
    adriano: { label: "ADRIANO", skin: "negra", hair: "preto", style: "raspado", number: "7", name: "ADRIANO", note: "empata aos 93', bate na disputa" },
    alex: { label: "ALEX", skin: "clara", hair: "castanho", style: "curto", number: "10" },
    luisfabiano: { label: "LUÍS FABIANO", skin: "media", hair: "preto", style: "raspado", beard: "rala", number: "9" },
    juan: { label: "JUAN", skin: "negra", hair: "preto", style: "raspado", number: "3" },
    juliocesar: { kit: gk("#2f8f5a", "#141414"), label: "JÚLIO CÉSAR", skin: "media", hair: "preto", style: "raspado", number: "1" } })],
  ["Argentina 2004", team(ARG21, {
    ayala: { label: "AYALA", skin: "clara", hair: "escuro", style: "medio", number: "2" },
    heinze: { label: "HEINZE", skin: "clara", hair: "escuro", style: "raspado", number: "6" },
    lucho: { label: "L. GONZÁLEZ", skin: "clara", hair: "escuro", style: "medio", number: "8" },
    abbondanzieri: { kit: gk("#6f7682", "#141414"), label: "ABBONDANZIERI", skin: "clara", hair: "escuro", style: "curto", number: "1" } })] ] };
CASTS_L1.r7_ronaldo = { title: "SPORTING × MAN UTD · LISBOA · 06/08/2003 · O 28 VIROU 7", groups: [
  ["Sporting 2003", { ronaldo28: { kit: SCP0203, label: "RONALDO 18", skin: "media", hair: "castanho", style: "espetado", number: "28", note: "18 anos, magro" } }],
  ["Man Utd 2003-04", team(MUN0304, {
    ronaldo7: { label: "RONALDO 7", skin: "media", hair: "castanho", style: "espetado", number: "7", name: "RONALDO" },
    oshea: { label: "O'SHEA", skin: "clara", hair: "castanho", style: "curto", number: "22" },
    silvestre: { label: "SILVESTRE", skin: "negra", hair: "preto", style: "raspado", number: "27" },
    ferdinand: { label: "FERDINAND", skin: "negra", hair: "preto", style: "raspado", number: "6" },
    best: { label: "BEST", skin: "clara", hair: "escuro", style: "medio", number: " ", name: "BEST" },
    cantona: { label: "CANTONA", skin: "clara", hair: "escuro", style: "curto", number: " ", name: "CANTONA" },
    beckham: { label: "BECKHAM", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "BECKHAM" } })] ] };
CASTS_L1.r3_zlatan = { title: "ANDERLECHT × PSG · BRUXELAS · 23/10/2013 · APLAUDIDO PELO RIVAL", groups: [
  ["PSG 2013-14", team(PSG1314, {
    zlatan: { label: "IBRAHIMOVIĆ", skin: "clara", hair: "escuro", style: "coque", beard: "barba", build: { arm: 1.05 }, number: "10", name: "IBRAHIMOVIĆ", note: "alto, coque, quatro gols" },
    cavani: { label: "CAVANI", skin: "media", hair: "preto", style: "longo", beard: "rala", number: "9" },
    psg2: { label: "PSG 14", skin: "clara", hair: "castanho", style: "curto", number: "14" } })],
  ["Anderlecht 2013-14", team(AND1314, {
    and4: { label: "ZAGUEIRO 4", skin: "negra", hair: "preto", style: "raspado", number: "4" },
    and5: { label: "ZAGUEIRO 5", skin: "clara", hair: "castanho", style: "curto", number: "5" },
    and8: { label: "VOLANTE 8", skin: "media", hair: "escuro", style: "curto", beard: "rala", number: "8" },
    proto: { label: "PROTO", kit: gk("#f08a24", "#1b1d22"), skin: "clara", hair: "escuro", style: "raspado", beard: "rala", number: "1", note: "goleiro" } })] ] };
CASTS_L1.p1_maracanazo = { title: "BRASIL × URUGUAI · MARACANÃ · 16/07/1950 · O SILÊNCIO", groups: [
  ["Brasil 1950", team(BRA50, {
    friaca: { label: "FRIAÇA", skin: "clara", hair: "escuro", style: "curto", note: "gol aos 47'" },
    zizinho: { label: "ZIZINHO", skin: "negra", hair: "preto", style: "raspado" },
    ademir: { label: "ADEMIR", skin: "media", hair: "preto", style: "curto" },
    bigode: { label: "BIGODE", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", note: "lateral que marcava Ghiggia" },
    juvenal: { label: "JUVENAL", skin: "media", hair: "preto", style: "curto" },
    barbosa: { label: "BARBOSA", kit: gk("#3a3d44", "#1b1b1b"), skin: "negra", hair: "preto", style: "raspado", note: "goleiro" } })],
  ["Uruguai 1950", team(URU50, {
    ghiggia: { label: "GHIGGIA", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", note: "ponta-direita, gol aos 79'" },
    schiaffino: { label: "SCHIAFFINO", skin: "clara", hair: "escuro", style: "curto", note: "gol aos 66'" },
    varela: { label: "OBDULIO VARELA", skin: "morena", hair: "preto", style: "curto", note: "capitão" },
    maspoli: { label: "MÁSPOLI", kit: gk("#1b1b1b", "#7fb8e6"), skin: "clara", hair: "escuro", style: "curto", note: "goleiro" } })],
  ["Brasil 1954", team(BRA54, {
    y1: { label: "BRASIL 54 · 1", skin: "negra", hair: "preto", style: "raspado" },
    y2: { label: "BRASIL 54 · 2", skin: "clara", hair: "escuro", style: "curto" },
    y3: { label: "BRASIL 54 · 3", skin: "media", hair: "preto", style: "curto" } })] ] };
CASTS_L1.p2_mwepu = { title: "BRASIL × ZAIRE · GELSENKIRCHEN · 22/06/1974 · A FALTA", groups: [
  ["Zaire 1974", team(ZAI74, {
    mwepu: { label: "MWEPU ILUNGA", skin: "negra", hair: "preto", style: "afro", number: "2", note: "zagueiro, sai da barreira" },
    z5: { label: "ZAIRE 5", skin: "negra", hair: "preto", style: "afro", beard: "bigode", number: "5" },
    z6: { label: "ZAIRE 6", skin: "negra", hair: "preto", style: "curto", number: "6" },
    z8: { label: "ZAIRE 8", skin: "negra", hair: "preto", style: "afro", number: "8" },
    z10: { label: "ZAIRE 10", skin: "negra", hair: "preto", style: "medio", beard: "bigode", number: "10" },
    kazadi: { label: "KAZADI", kit: gk("#e86f2a", "#1b1b1b"), skin: "negra", hair: "preto", style: "curto", number: "1", note: "goleiro" } })],
  ["Brasil 1974", team(BRA54, {
    rivellino: { label: "RIVELLINO", skin: "media", hair: "escuro", style: "medio", beard: "bigode", number: " " },
    jairzinho: { label: "JAIRZINHO", skin: "negra", hair: "preto", style: "afro", number: " " } })],
  ["Arbitragem", team(REF74, { ref: { label: "ÁRBITRO", skin: "clara", hair: "escuro", style: "curto", number: " " } })] ] };
CASTS_L1.p3_delpiero = { title: "REAL MADRID × JUVENTUS · BERNABÉU · 05/11/2008 · APLAUDIDO", groups: [
  ["Juventus 2008-09", team(JUV0809, {
    delpiero: { label: "DEL PIERO", skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "10", name: "DEL PIERO", note: "capitão, dois gols" },
    delpieroC: { label: "DEL PIERO (CAPITÃO)", kit: JUV0809C, skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "10", name: "DEL PIERO", note: "capitão, dois gols" },
    juv8: { label: "JUVENTUS 8", skin: "clara", hair: "castanho", style: "curto", number: "8" },
    juv9: { label: "JUVENTUS 9", skin: "media", hair: "preto", style: "raspado", number: "9" } })],
  ["Real Madrid 2008-09", team(RMA0809, {
    rm4: { label: "MADRID 4", skin: "clara", hair: "castanho", style: "medio", number: " " },
    rm3: { label: "MADRID 3", skin: "media", hair: "preto", style: "raspado", number: " " },
    rm5: { label: "MADRID 5", skin: "clara", hair: "escuro", style: "curto", number: " " },
    rm12: { label: "MADRID 12", skin: "media", hair: "preto", style: "medio", number: " " },
    casillas: { label: "GOLEIRO", kit: gk("#2d6b3a", "#141414"), skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: " ", note: "goleiro" } })] ] };
export const castL1 = (v) => Object.fromEntries(CASTS_L1[v].groups.flatMap(([, g]) => Object.entries(g).map(([k, t]) => [k, player(t.kit, t)])));
// sem nome nas costas (antes da revelação): só o número
// #49 · Portugal 6–1 Suíça · Lusail · 06/12/2022 · Ronaldo começa no banco; Gonçalo Ramos (21) faz hat-trick na 1ª partida como titular
CASTS_L1.p49_ronaldo = { title: "PORTUGAL × SUÍÇA · COPA 2022 · RONALDO NO BANCO", groups: [
  ["Portugal 2022", team(POR22, {
    ronaldo: { kit: POR22CR, label: "RONALDO (37)", skin: "media", hair: "escuro", style: "curto", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "no banco, braços cruzados" },
    ramos: { kit: POR22GR, label: "GONÇALO RAMOS (21)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "1ª vez titular, hat-trick" },
    por2: { label: "PORTUGAL 2", skin: "media", hair: "preto", style: "curto", beard: "barba", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    por3: { label: "PORTUGAL 3", skin: "clara", hair: "castanho", style: "medio", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } } })],
  ["Suíça 2022", team(SUI22A, {
    sui1: { label: "SUÍÇA 1", skin: "clara", hair: "castanho", style: "curto", beard: "rala", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    sui2: { label: "SUÍÇA 2", skin: "negra", hair: "preto", style: "raspado", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    sommer: { kit: gk("#2b2f38", "#f2c400"), label: "GOLEIRO SUÍÇO", skin: "clara", hair: "castanho", style: "curto", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } } })],
  ["arbitragem", { bandeira: { kit: REF, label: "ASSISTENTE", skin: "media", hair: "preto", style: "raspado", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "bandeira de impedimento" } }] ] };

// #52 · por que os jogadores trocam de camisa: França 5–2 Inglaterra (Colombes, 1931) · Pelé e Bobby Moore (Guadalajara, 1970)
const AD52 = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 };
CASTS_L1.p52_troca = { title: "TROCA DE CAMISAS · 1931 E 1970", groups: [
  ["França 1931", team(FRA31, {
    fr1: { label: "FRANÇA 1", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", build: AD52 },
    fr2: { label: "FRANÇA 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    fr3: { label: "FRANÇA 3", skin: "media", hair: "preto", style: "curto", build: AD52 } })],
  ["Inglaterra 1931", team(ENG31, {
    en1: { label: "INGLATERRA 1", skin: "clara", hair: "loiro", style: "curto", build: AD52 } })],
  ["1970", {
    pele: { kit: BRA70, label: "PELÉ (29)", skin: "negra", hair: "preto", style: "curto", build: AD52, note: "Brasil 1–0 Inglaterra, Guadalajara" },
    moore: { kit: ENG70, label: "BOBBY MOORE (29)", skin: "clara", hair: "loiro", style: "curto", build: AD52, note: "capitão da Inglaterra" },
    peleT: { kit: ENG70, label: "PELÉ COM A 6", skin: "negra", hair: "preto", style: "curto", build: AD52 },
    mooreT: { kit: BRA70, label: "MOORE COM A 10", skin: "clara", hair: "loiro", style: "curto", build: AD52 } }] ] };

// #24 · Part 2 de 1999: Matthäus (38) pede para sair aos 80'; do banco, vê o United virar nos acréscimos (Camp Nou, 26/05/1999)
CASTS_L1.p24_matthaus = { title: "MAN UTD × BAYERN · 1999 · MATTHÄUS PEDE PARA SAIR", groups: [
  ["Bayern 1998-99", team(BAY99, {
    lothar: { label: "MATTHÄUS (38)", skin: "clara", hair: "castanho", style: "medio", number: " ", name: "", build: AD52, note: "líbero, campeão do mundo em 1990" },
    by2: { label: "BAYERN 2", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 },
    kahn: { kit: gk("#2f8f5a", "#141414"), label: "KAHN", skin: "clara", hair: "loiro", style: "espetado", number: " ", name: "", build: AD52 } })],
  ["Manchester United 1998-99", team(MUN9899, {
    mu1: { label: "UNITED 1", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 },
    mu2: { label: "UNITED 2", skin: "negra", hair: "preto", style: "raspado", number: " ", name: "", build: AD52 },
    mu3: { label: "UNITED 3", skin: "clara", hair: "castanho", style: "curto", number: " ", name: "", build: AD52 },
    schmeichel: { kit: gk("#2f8a4a", "#141414"), label: "SCHMEICHEL", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 } })] ] };

// #39 · Zidane na Copa de 2002: lesão na coxa no amistoso contra a Coreia do Sul (Suwon, 26/05/2002); França cai na fase de grupos sem marcar gol
CASTS_L1.p39_zidane = { title: "FRANÇA 2002 · O REI MACHUCADO", groups: [
  ["França 2002", team(FRA02, {
    zidane: { label: "ZIDANE (29)", skin: "media", hair: "escuro", style: "careca", build: AD52, note: "coxa esquerda" },
    fr2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", number: " ", build: AD52 },
    fr3: { label: "FRANÇA 3", skin: "clara", hair: "castanho", style: "curto", number: " ", build: AD52 },
    fr4: { label: "FRANÇA 4", skin: "media", hair: "preto", style: "curto", beard: "rala", number: " ", build: AD52 } })],
  ["Coreia do Sul 2002", team(KOR02, {
    kr1: { label: "COREIA 1", skin: "clara", hair: "preto", style: "curto", build: AD52 } })] ] };

// #17 · final da Euro 2016 (Saint-Denis, 10/07/2016): Ronaldo sai de maca aos 25', vira "técnico" na beira do campo; Éder decide aos 109'
CASTS_L1.p17_euro16 = { title: "PORTUGAL × FRANÇA · FINAL DA EURO 2016", groups: [
  ["Portugal 2016", team(POR16N, {
    ronaldo: { kit: POR16CR, label: "RONALDO (31)", skin: "media", hair: "castanho", style: "espetado", build: AD52, note: "capitão, joelho esquerdo" },
    ronaldoX: { kit: POR16CRX, label: "RONALDO SEM BRAÇADEIRA", skin: "media", hair: "castanho", style: "espetado", build: AD52 },
    eder: { kit: POR16ED, label: "ÉDER (28)", skin: "negra", hair: "preto", style: "curto", beard: "rala", build: AD52, note: "entrou no 2º tempo, gol aos 109'" },
    por2: { label: "PORTUGAL 2", skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: AD52 },
    por3: { label: "PORTUGAL 3", skin: "media", hair: "preto", style: "raspado", build: AD52 },
    santos: { kit: SUIT("#1f2a44", "#2a2d34"), label: "TÉCNICO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 } })],
  ["França 2016", team(FRA16, {
    fra1: { label: "FRANÇA 1", skin: "clara", hair: "castanho", style: "raspado", beard: "barba", build: AD52, note: "o choque no joelho" },
    fra2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    gkF: { kit: gk("#2b2f38", "#9aa3b2", " "), label: "GOLEIRO FRANCÊS", skin: "clara", hair: "escuro", style: "curto", build: AD52 } })],
  ["equipe médica", team(MEDIC, {
    med1: { label: "MÉDICO 1", skin: "clara", hair: "escuro", style: "curto", build: AD52 },
    med2: { label: "MÉDICO 2", skin: "media", hair: "preto", style: "raspado", build: AD52 } })] ] };

// #77 · origem dos cartões: Inglaterra × Argentina (Wembley, 23/07/1966), o capitão argentino expulso não sai · Ken Aston no semáforo de Londres
CASTS_L1.p77_cartoes = { title: "WEMBLEY 1966 · O SEMÁFORO DE KEN ASTON", groups: [
  ["Argentina 1966", team(ARG66, { capt: { label: "CAPITÃO ARGENTINO", skin: "media", hair: "preto", style: "curto", build: { ...AD52, sy: 1.3 }, note: "alto, braçadeira" } })],
  ["Inglaterra 1966", team(ENG66, { eng1: { label: "INGLATERRA 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 }, eng2: { label: "INGLATERRA 2", skin: "clara", hair: "loiro", style: "calvo", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "escuro", style: "calvo", build: AD52, note: "baixo, careca" },
    aston: { kit: SUIT("#2a2d34", "#2f333b"), label: "KEN ASTON", skin: "clara", hair: "escuro", style: "curto", build: AD52, note: "chefe dos árbitros, de terno" } }] ] };

// #79 · Pickles (1966): o dono que passeia com o collie no sul de Londres (não identificável), de sobretudo
CASTS_L1.p79_pickles = { title: "PICKLES · A TAÇA ROUBADA (1966)", groups: [
  ["Londres 1966", { dono: { kit: SUIT("#5a4632", "#4a3a2a"), label: "O DONO", skin: "clara", hair: "escuro", style: "curto", build: AD52, note: "sobretudo, passeio com o cão" },
    guarda: { kit: SUIT("#1b2a4e", "#16203c"), label: "POLICIAL", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };

// #74 · Ronaldinho: 5 coisas — Brasil (amarela, 10) no close · Barcelona 2004-05 (Ronaldinho 10, Messi 30 de costas) · o menino do futsal
const RON = { label: "RONALDINHO", skin: "negra", hair: "preto", style: "longo", build: AD52, note: "cabelo comprido preso com faixa, sorriso largo" };
CASTS_L1.p74_ronaldinho = { title: "RONALDINHO · 5 COISAS", groups: [
  ["Brasil", { ron: { ...RON, kit: BRA70 } }],
  ["Barcelona 2004-05", team(BAR0405, { ronB: { ...RON, number: "10" }, messi30: { label: "MESSI (17)", skin: "clara", hair: "castanho", style: "medio", number: "30", build: AD52, note: "de costas, 1º gol oficial (01/05/2005)" },
    bar3: { label: "BARÇA 3", skin: "clara", hair: "escuro", style: "curto", number: " ", build: AD52 } })],
  ["adversário", { gkA: { kit: gk("#2b2f38", "#f2c400", " "), label: "GOLEIRO", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }],
  ["infância", { kid: { kit: TEE_YEL, label: "O MENINO (13)", skin: "negra", hair: "preto", style: "curto", build: { head: 1.0 }, note: "criança" } }] ] };

// #18 · Zidane, final da Copa 2006 (Berlim, 09/07/2006): último jogo; cavadinha aos 7', cabeçada defendida, expulsão na prorrogação, passa ao lado da taça
CASTS_L1.p18_zidane06 = { title: "FRANÇA × ITÁLIA · BERLIM 2006 · O ÚLTIMO JOGO", groups: [
  ["França 2006", team(FRA06, { zidane: { kit: FRA06Z, label: "ZIDANE (34)", skin: "media", hair: "escuro", style: "careca", build: AD52, note: "capitão, último jogo" },
    fr2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 } })],
  ["Itália 2006", team(ITA06, { def: { label: "ZAGUEIRO ITALIANO", skin: "clara", hair: "escuro", style: "raspado", beard: "barba", build: { ...AD52, sy: 1.25 }, note: "alto; não identificável" },
    it2: { label: "ITÁLIA 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    gkI: { kit: gk("#2b2f38", "#9aa3b2", " "), label: "GOLEIRO ITALIANO", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "castanho", style: "calvo", build: AD52 } }] ] };

// #75 · ranking: as 5 comemorações mais malucas (Crouch 2006 · Klinsmann 1994 · Bebeto 1994 · Tardelli 1982 · Milla 1990). Só o protagonista de cada item é parecido; o resto é genérico.
CASTS_L1.p75_comemora = { title: "RANKING · 5 COMEMORAÇÕES", groups: [
  ["#5 Inglaterra 2006", team(ENG06, { crouch: { label: "CROUCH (25)", skin: "clara", hair: "castanho", style: "raspado", build: { ...AD52, sx: 0.98, sy: 1.42 }, note: "muito alto e magro" },
    eng2: { label: "INGLATERRA 2", skin: "clara", hair: "loiro", style: "curto", build: AD52 } })],
  ["#4 time inglês 1994", team(WHT94, { klins: { label: "KLINSMANN (29)", skin: "clara", hair: "loiro", style: "medio", build: AD52 },
    tm2: { label: "COMPANHEIRO", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["#3 Brasil 1994", team(BRA94, { bebeto: { label: "BEBETO (30)", skin: "media", hair: "preto", style: "curto", build: AD52 },
    br2: { label: "BRASIL 2", skin: "negra", hair: "preto", style: "raspado", number: " ", build: AD52 },
    br3: { label: "BRASIL 3", skin: "media", hair: "preto", style: "medio", number: " ", build: AD52 } })],
  ["#2 Itália 1982", team(ITA82, { tardelli: { label: "TARDELLI (27)", skin: "media", hair: "escuro", style: "medio", build: AD52, note: "cabelo escuro cheio" } })],
  ["#1 Camarões 1990", team(CMR90, { milla: { label: "ROGER MILLA (38)", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", number: "9", build: AD52 } })] ] };

// #76 · Futre exige a 10 (1996): só Futre é parecido; roupeiro, técnico e o companheiro são genéricos (sem nomes na tela).
CASTS_L1.p76_futre = { title: "FUTRE · A CAMISA 10 · 1996", groups: [
  ["time inglês 1996", team(WHU96, { futre: { label: "FUTRE (30)", skin: "clara", hair: "escuro", style: "medio", build: AD52, note: "cabelo escuro médio" },
    futre16: { kit: WHU96_16, label: "FUTRE COM A 16", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    futre10: { kit: WHU96_10, label: "FUTRE COM A 10", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    mate: { kit: WHU96_10, label: "COMPANHEIRO DA 10", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["comissão", { kitman: { kit: KITMAN, label: "ROUPEIRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 },
    boss: { kit: SUIT("#2a2f3a"), label: "TÉCNICO", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };

// #83 · origem da regra do recuo (1992): todos genéricos (nenhum jogador real).
CASTS_L1.p83_recuo = { title: "A REGRA DO RECUO · 1992", groups: [
  ["time de branco", team(WHT94, { def1: { label: "ZAGUEIRO 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    def2: { label: "ZAGUEIRO 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    gk: { kit: gk("#2f8a3a", "#1a5a24", " "), label: "GOLEIRO", skin: "clara", hair: "loiro", style: "medio", build: AD52 } })],
  ["time de vermelho", team(REDG, { att: { label: "ATACANTE", skin: "media", hair: "preto", style: "medio", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 } }] ] };

export const castL1Plain = (v) => Object.fromEntries(CASTS_L1[v].groups.flatMap(([, g]) => Object.entries(g).map(([k, t]) => [k, player(t.kit, t, { name: "", drawName: () => "" })])));

CASTS_L1.p4_milla = { title: "CAMARÕES × COLÔMBIA · NÁPOLES · 23/06/1990 · A DANÇA", groups: [
  ["Camarões 1990", team(CMR90, {
    milla: { label: "ROGER MILLA", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", number: "9", note: "38 anos, entra do banco" },
    millaold: { label: "MILLA 1994", skin: "negra", hair: "grisalho", style: "raspado", beard: "bigode", number: "9", note: "42 anos" },
    omam: { label: "OMAM-BIYIK", skin: "negra", hair: "preto", style: "curto", number: "7" },
    c4: { label: "CAMARÕES 4", skin: "negra", hair: "preto", style: "afro", number: "4" },
    c20: { label: "CAMARÕES 20", skin: "negra", hair: "preto", style: "curto", number: "20" } })],
  ["Colômbia 1990", team(COL90, {
    higuita: { label: "GOLEIRO", kit: gk("#2a2a2e", "#141414"), skin: "media", hair: "preto", style: "longo", number: "1", note: "cabelo cacheado comprido" },
    col2: { label: "COLÔMBIA 2", skin: "media", hair: "preto", style: "medio", number: " " },
    col3: { label: "COLÔMBIA 3", skin: "negra", hair: "preto", style: "curto", number: " " } })] ] };

CASTS_L1.p5_glass = { title: "CARLISLE × PLYMOUTH · BRUNTON PARK · 08/05/1999 · O GOLEIRO", groups: [
  ["Carlisle 1999", team(CAR99, {
    glass: { label: "JIMMY GLASS", kit: gk("#c8202a", "#5a0d12", " "), skin: "clara", hair: "castanho", style: "curto", note: "goleiro emprestado, camisa vermelha" },
    dobie: { label: "CABECEIO", skin: "clara", hair: "castanho", style: "curto" },
    car4: { label: "CARLISLE 4", skin: "clara", hair: "preto", style: "raspado" },
    car6: { label: "CARLISLE 6", skin: "media", hair: "escuro", style: "medio" },
    boss: { label: "TÉCNICO", kit: SUIT("#1d3f94"), skin: "clara", hair: "escuro", style: "curto" } })],
  ["Plymouth 1999", team(PLY99, {
    plygk: { label: "GOLEIRO PLYMOUTH", kit: gk("#e8c21a", "#5a4a00", " "), skin: "clara", hair: "loiro", style: "curto" },
    ply2: { label: "PLYMOUTH 2", skin: "clara", hair: "castanho", style: "medio" },
    ply3: { label: "PLYMOUTH 3", skin: "negra", hair: "preto", style: "curto" },
    ply4: { label: "PLYMOUTH 4", skin: "clara", hair: "loiro", style: "raspado" } })] ] };

CASTS_L1.p7_maldini = { title: "WEMBLEY 1963 → OLD TRAFFORD 2003 · PAI E FILHO", groups: [
  ["Milan 1963 (branco)", team(MIL63W, { cesare: { label: "CESARE 1963", skin: "clara", hair: "escuro", style: "curto" } })],
  ["Casa (anos 70)", team(SHIRT_DAD, { pai: { label: "CESARE (PAI)", skin: "clara", hair: "escuro", style: "curto" } })],
  ["Milan listrado", team(MILHOME, { kid: { label: "PAOLO 8", skin: "clara", hair: "castanho", style: "curto" }, teen: { label: "PAOLO 16", skin: "clara", hair: "castanho", style: "medio" } })],
  ["Milan nº 3", team(MILHOME3, { adult: { label: "PAOLO", skin: "clara", hair: "castanho", style: "medio" } })],
  ["Milan 2003 (branco)", team(MIL03W, { paolo: { label: "PAOLO 2003", skin: "clara", hair: "castanho", style: "medio" } })] ] };
CASTS_L1.p8_messi = { title: "ROSARIO 1990s · A AVÓ CELIA", groups: [
  ["Grandoli", team(GRA92, { leo: { label: "LEO (5)", skin: "clara", hair: "castanho", style: "curto" }, leo10: { label: "LEO (10)", skin: "clara", hair: "castanho", style: "medio" },
    k1: { label: "COLEGA", skin: "media", hair: "preto", style: "curto" }, k2: { label: "COLEGA 2", skin: "clara", hair: "loiro", style: "curto" } })],
  ["Família", team(CARDIGAN, { celia: { label: "AVÓ CELIA", skin: "clara", hair: "grisalho", style: "coque" } })],
  ["Técnico", team(TRACK, { coach: { label: "TÉCNICO", skin: "clara", hair: "escuro", style: "curto", beard: "bigode" } })],
  ["Barcelona 2004-05", team(BAR0405, { messi: { label: "MESSI", skin: "clara", hair: "castanho", style: "medio" } })] ] };
CASTS_L1.p9_maracanazo = { title: "MARACANÃ · 16/07/1950", groups: [
  ["Brasil 1950", team(BRA50, { bra1: { label: "BRASIL", skin: "media", hair: "preto", style: "curto" }, bra2: { label: "BRASIL 2", skin: "negra", hair: "preto", style: "raspado" }, gkb: { kit: gk("#8a8a86", "#1d1d1f", " "), label: "GOLEIRO", skin: "negra", hair: "preto", style: "raspado" } })],
  ["Uruguai 1950", team(URU50, { ghiggia: { label: "GHIGGIA", skin: "clara", hair: "escuro", style: "curto", number: "7" }, uru: { label: "URUGUAI", skin: "clara", hair: "escuro", style: "curto" } })] ] };
CASTS_L1.p6_pele = { title: "BAURU 1950 → ESTOCOLMO 1958 · A PROMESSA", groups: [
  ["Bauru 1950", team(TEE_CREAM, {
    dico: { label: "O MENINO (9)", skin: "negra", hair: "preto", style: "raspado", note: "descalço" },
    dad: { label: "O PAI", kit: SHIRT_DAD, skin: "negra", hair: "preto", style: "raspado", beard: "bigode" },
    viz1: { label: "VIZINHO", kit: SHIRT_DAD, skin: "media", hair: "escuro", style: "curto" },
    viz2: { label: "VIZINHO 2", skin: "clara", hair: "grisalho", style: "curto" } })],
  ["Suécia 1958", team(BRA58, {
    p17: { label: "17 ANOS", skin: "negra", hair: "preto", style: "raspado", number: "10" },
    gk58: { label: "GOLEIRO", kit: gk("#2a2a2e", "#141414", " "), skin: "media", hair: "preto", style: "curto" },
    bra2: { label: "BRASIL", skin: "media", hair: "preto", style: "curto", number: " " } })],
  ["Suécia", team(SWE58, { swe: { label: "SUÉCIA", skin: "clara", hair: "loiro", style: "curto" } })] ] };
CASTS_L1.p10_neymar = { title: "BRASIL 2014 · A CAMISA SEM O JOGADOR", groups: [
  ["Brasil 2014", team(BRA14, { neymar: { kit: BRA14NEY, label: "NEYMAR (22)", skin: "media", hair: "preto", style: "espetado" },
    tsilva: { kit: BRA14C, label: "THIAGO SILVA", skin: "media", hair: "preto", style: "raspado" },
    dluiz: { label: "DAVID LUIZ", skin: "clara", hair: "castanho", style: "afro" },
    jcesar: { kit: gk("#3a8a3c", "#111", "12"), label: "JULIO CÉSAR", skin: "clara", hair: "preto", style: "raspado" },
    bra: { label: "BRASIL", skin: "negra", hair: "preto", style: "raspado" } })],
  ["Alemanha 2014", team(GER14A, { ger: { label: "ALEMANHA", skin: "clara", hair: "loiro", style: "curto" }, ger2: { label: "ALEMANHA 2", skin: "clara", hair: "castanho", style: "curto" } })],
  ["Casa", team(HOODIE, { neyhome: { label: "NEYMAR EM CASA", skin: "media", hair: "preto", style: "espetado" } })],
  ["Colômbia", team(REF74, { col: { label: "ADVERSÁRIO (silhueta)", skin: "media", hair: "preto", style: "curto" } })] ] };
