// Personagens do acervo para o Football Mythos: corpo do rig do Luca; cada jogador ganha os TRAÇOS do jogador real
// (corte e cor de cabelo, barba, tom de pele, porte) a partir de fotos da época — o rosto segue o desenho estilizado do rig.
import { LUCA } from "./char4.mjs";
export const SKIN = {
  clara: { base: "#e9bc98", sh: "#c99273", line: "#8c5538", rim: "#ffe4cc", rimo: 0.5, shc: "#5a2a22", sho: 0.24 },
  media: { base: "#d29c74", sh: "#b07854", line: "#7a4630", rim: "#ffd9b8", rimo: 0.5, shc: "#4a1f22", sho: 0.26 },
  morena: LUCA.skin,
  negra: { base: "#8a5a3c", sh: "#6b4029", line: "#3a2215", rim: "#d79d76", rimo: 0.45, shc: "#2a120c", sho: 0.3 },
  retinta: { base: "#5e3a26", sh: "#462a1b", line: "#24140c", rim: "#b07a58", rimo: 0.45, shc: "#1a0a06", sho: 0.32 },
};
export const HAIR = {
  escuro: { base: "#2b1b13", sh: "#1b100b", line: "#0e0806", rim: "#6e4b36", rimo: 0.55 },
  castanho: { base: "#5b3b25", sh: "#3e2717", line: "#24150b", rim: "#a87650", rimo: 0.55 },
  loiro: { base: "#caa055", sh: "#a27c35", line: "#5c4318", rim: "#f4d996", rimo: 0.55 },
  preto: { base: "#16100d", sh: "#0c0806", line: "#050302", rim: "#4a3a32", rimo: 0.5 },
  platinado: { base: "#ece0b4", sh: "#cbbb86", line: "#7d6c3c", rim: "#fffbe8", rimo: 0.6 },
  claro: { base: "#a8814d", sh: "#866237", line: "#4c3519", rim: "#dcb985", rimo: 0.55 },
  grisalho: { base: "#8d8a86", sh: "#6c6965", line: "#3a3836", rim: "#d6d3cf", rimo: 0.5 },
  ruivo: { base: "#a5532a", sh: "#7c3a1b", line: "#41200e", rim: "#e09060", rimo: 0.55 },
};
export const person = (kit, skin, hair, extra = {}) => ({ ...kit, skin: SKIN[skin] ?? skin, hair: HAIR[hair] ?? hair, ...extra });
// traços: { skin, hair (cor), style (corte), beard, build:{arm} } — o kit entra na hora de vestir
export const player = (kit, t, jerseyExtra = {}) => person(kit, t.skin, t.hair, { hairStyle: t.style, beard: t.beard, build: t.build, ...(t.number || t.name ? { jersey: { ...kit.jersey, ...(t.number ? { number: t.number } : {}), ...(t.name ? { name: t.name } : {}), ...jerseyExtra } } : {}) });
