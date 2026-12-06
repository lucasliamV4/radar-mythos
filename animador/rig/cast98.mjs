// Elenco do vídeo 1 (Croácia × Alemanha, França 98) — traços tirados das fotos da época (time posado nas quartas e a comemoração do bronze).
// Só traços: corte/cor de cabelo, barba, pele, porte. Número e nome nas costas de cada um.
import { CRO98 } from "./kits.mjs";
import { GER98 } from "./kits2.mjs";
import { player } from "./chars.mjs";
export const T98 = {
  suker:    { skin: "clara", hair: "escuro",    style: "medio",    number: "9",  name: "ŠUKER" },
  boban:    { skin: "clara", hair: "escuro",    style: "curto",    beard: "rala", number: "10", name: "BOBAN" },
  stimac:   { skin: "clara", hair: "escuro",    style: "longo",    number: "4",  name: "ŠTIMAC" },
  asanovic: { skin: "clara", hair: "escuro",    style: "careca",   beard: "rala", number: "7",  name: "ASANOVIĆ" },
  stanic:   { skin: "clara", hair: "platinado", style: "raspado",  number: "13", name: "STANIĆ" },
  jarni:    { skin: "clara", hair: "escuro",    style: "curto",    number: "17", name: "JARNI" },
  vlaovic:  { skin: "clara", hair: "castanho",  style: "espetado", number: "19", name: "VLAOVIĆ" },
  bilic:    { skin: "clara", hair: "escuro",    style: "raspado",  build: { arm: 1.12 }, number: "6", name: "BILIĆ" },
  kohler:   { skin: "clara", hair: "escuro",    style: "calvo",    build: { arm: 1.12 }, number: "4",  name: "KOHLER" },
  matthaus: { skin: "clara", hair: "claro",     style: "curto",    number: "8",  name: "MATTHÄUS" },
  klinsmann:{ skin: "clara", hair: "loiro",     style: "medio",    number: "18", name: "KLINSMANN" },
  bierhoff: { skin: "clara", hair: "escuro",    style: "curto",    number: "20", name: "BIERHOFF" },
  heinrich: { skin: "clara", hair: "claro",     style: "longo",    number: "13", name: "HEINRICH" },
  worns:    { skin: "clara", hair: "castanho",  style: "espetado", number: "21", name: "WÖRNS" },
};
export const CRO_IDS = ["suker", "boban", "stimac", "asanovic", "stanic", "jarni", "vlaovic", "bilic"];
export const GER_IDS = ["kohler", "matthaus", "klinsmann", "bierhoff", "heinrich", "worns"];
export const P98 = Object.fromEntries(Object.entries(T98).map(([k, t]) => [k, player(CRO_IDS.includes(k) ? CRO98 : GER98, t)]));
