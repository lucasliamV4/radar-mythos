// Football Mythos — Maradona 1983 · "He could have scored. Instead, he waited." (roteiro 4, lote 7–18)
import { timeline, camBlock, freezeT, text, textStatic, SHADE, darken, sat, resetSat, whip, svgFrame, vig, flashRect, f2, T, who, crowd, ballSvg,
  BZ, blurX, E, clamp, rng } from "./fm2.mjs";
import { PZ, REST, X0, HIP0, runPose, runFront } from "./fmkit.mjs";
import { f4 } from "./fm2.mjs";
import { castL1 } from "./casts_lote1.mjs";
const C = castL1("r4_maradona");
const FANCOL = [["#2b3a55", "#1d2840"], ["#8d939c", "#6e747c"], ["#f4f4f0", "#d9d9d2"]]; // casacos de torcedor, sem o friso roxo do uniforme
const CF = [C.real6, C.real9, C.juanjose].map((M, i) => ({ ...M, jersey: { ...M.jersey, number: "", base: FANCOL[i][0], stripe: FANCOL[i][0], trim: FANCOL[i][1], cuff: FANCOL[i][1], hem: FANCOL[i][1], line: "#2a2d33" } }));
export const TL = timeline("maradona", { gap: 10, reveal: 6, pre: { 2: 14, 3: 18, 4: 16, 5: 8, 6: 8 }, tail: 24 });
const S = TL.starts, N = TL.N;
export const FREEZE = [S[6] - 20, S[6]];
export const HOLDS = [FREEZE, [TL.qOn + 14, TL.loopAt]];
const WH = ["#f4f4f0", "#e9e9e3", "#ffffff", "#d9d9d2", "#4b2a6e", "#f4f4f0", "#c9c9c2"];
const plate = (i) => `<image href="p3/f${String(Math.max(0, Math.min(257, Math.round(i)))).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>`;

// ---------- cena 2D da linha do gol (câmera baixa, de frente para o gol vazio) ----------
const GL = 1500, PL = 150, PR = 930, BAR = 760;
function goalScene(l, o = {}) {
  let s = `<linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c9fe0"/><stop offset="1" stop-color="#cfe3f7"/></linearGradient><rect width="1080" height="1920" fill="url(#dsky)"/>`;
  s += `<rect y="200" width="1080" height="560" fill="#d8d8d0"/>` + crowd(-20, 220, 1120, 520, WH, 41, l, o.jump ?? 0.15, 9, 24);
  s += `<rect y="740" width="1080" height="70" fill="#4b2a6e"/><rect y="760" width="1080" height="8" fill="#f4f4f0" fill-opacity="0.7"/>`;
  s += `<rect y="810" width="1080" height="1110" fill="#3b8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${810 + i * 160}" width="1080" height="80" fill="#469a44" fill-opacity="0.6"/>`).join("");
  // rede (fundo) e traves
  const net = o.net ?? 0; let nt = "";
  for (let i = 0; i <= 18; i++) { const x = PL + 40 + i * ((PR - PL - 80) / 18), bul = net * 70 * Math.exp(-((x - (o.netX ?? 600)) ** 2) / 12000); nt += `<path d="M${f2(x)},${BAR + 70} L${f2(x + bul * 0.3)},${GL - 60 + bul}" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2.4"/>`; }
  for (let j = 0; j <= 9; j++) { const y = BAR + 70 + j * ((GL - 60 - BAR - 70) / 9); nt += `<path d="M${PL + 40},${f2(y)} L${PR - 40},${f2(y)}" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2.4"/>`; }
  s += `<path d="M${PL + 40},${BAR + 70} L${PR - 40},${BAR + 70} L${PR - 40},${GL - 60} L${PL + 40},${GL - 60} Z" fill="#2f6f2e" fill-opacity="0.5"/>` + (o.ballIn ? ballSvg([o.ballIn[0], o.ballIn[1]], o.ballIn[2], 0) : "") + nt;
  s += `<path d="M${PL + 40},${BAR + 70} L${PL},${BAR} M${PR - 40},${BAR + 70} L${PR},${BAR} M${PL + 40},${GL - 60} L${PL},${GL} M${PR - 40},${GL - 60} L${PR},${GL}" stroke="#e8e8e0" stroke-width="5"/>`;
  const vib = o.vib ?? 0; // trave direita vibrando com a pancada
  s += `<rect x="${PL - 14}" y="${BAR - 14}" width="28" height="${GL - BAR + 14}" fill="#fbfbf6" stroke="#9aa1ab" stroke-width="3"/>` +
    `<rect x="${f2(PR - 14 + vib)}" y="${BAR - 14}" width="28" height="${GL - BAR + 14}" fill="#fbfbf6" stroke="#9aa1ab" stroke-width="3"/>` +
    `<rect x="${PL - 14}" y="${BAR - 14}" width="${PR - PL + 28}" height="28" fill="#fbfbf6" stroke="#9aa1ab" stroke-width="3"/>`;
  s += `<path d="M-20,${GL} L1100,${GL}" stroke="#f4f4ee" stroke-width="10"/>`;
  return s;
}
// Maradona parado sobre a bola, de perfil olhando para trás (para a esquerda)
function diego(l, t, x, o = {}) {
  const br = Math.sin((2 * Math.PI * t) / 2.4);
  const pose = o.pose ?? PZ({ ...REST, lean: 4, headRot: -24 + br * 2, footN: [X0 + 70, 1560 - (o.sole ?? 46)], footNAng: -12, upN: -14, foreN: -30, upF: 18, foreF: -30, handN: "open", handF: "relax", face: { mouth: "press", brow: 0.2, look: [-4, 0] } });
  return who("side", pose, C.maradona, x, 1580, 0.95, { mirror: true });
}
// zagueiro deslizando (carrinho): perfil deitado, pés na frente
function slider(x, y, s, rot = -72) { const pose = PZ({ ...REST, lean: -20, upN: -100, foreN: -20, upF: 80, foreF: -30, handN: "open", handF: "open", face: { mouth: "o", brow: -0.8, look: [3, 0] } });
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${rot})">${who("side", pose, C.juanjose, 0, 0, s, { shadow: false })}</g>`; }
function dust(l, x, y, n = 12, seed = 4) { const r = rng(seed); let s = ""; for (let i = 0; i < n; i++) { const a = r() * Math.PI, d = (l % 40) * (2 + r() * 3); s += `<circle cx="${f2(x - Math.cos(a) * d)}" cy="${f2(y - Math.sin(a) * d * 0.4)}" r="${f2(6 + r() * 10)}" fill="#d9caa0" fill-opacity="${f2(Math.max(0, 0.5 - (l % 40) / 60))}"/>`; } return s; }

function shot0(l, t) { // gancho: ele parado na linha com a bola, olhando para trás (freeze do lance), push-in e punch-in em q42
  const c = camBlock(l, 42, [{ s0: 1, s1: 1.05 }, { s0: 1.22, s1: 1.27, x0: -30, x1: -40 }, { s0: 1.27, s1: 1.29, x0: -40, x1: -44 }], 560, 1420);
  return c.open + goalScene(l, { jump: 0.25 }) + diego(l, t, 640) + ballSvg([470, 1546], 40, 0) + c.close + SHADE(700, 0.5);
}
function shot1(l, t) { // Madri, 1983: estádio gigante de dia, arquibancada branca hostil
  const b = Math.floor(l / 42);
  if (b === 0) { const c = camBlock(l, 42, [{ s0: 1, s1: 1.05 }]); return c.open + `<rect width="1080" height="1920" fill="#9cc4ee"/><rect y="380" width="1080" height="1100" fill="#d8d8d0"/>` + crowd(-20, 400, 1120, 1060, WH, 33, l, 0.6, 11, 30) + `<rect y="1470" width="1080" height="450" fill="#3b8a3a"/>` + c.close + SHADE(700, 0.5); }
  if (b === 1) { const c = camBlock(l - 42, 42, [{ s0: 1.4, s1: 1.32, x0: 60, x1: -60 }], 540, 1000); return c.open + `<rect width="1080" height="1920" fill="#d8d8d0"/>` + crowd(-20, 200, 1120, 1700, WH, 34, l, 1.1, 14, 36) + c.close + SHADE(700, 0.5); }
  const c = camBlock(l - 84, 44, [{ s0: 1.0, s1: 1.04, y0: 0, y1: -30 }]);
  return c.open + goalScene(l, { jump: 0.6 }) + c.close + SHADE(700, 0.5);
}
function shot2(l) { const c = camBlock(l, 35, [{ s0: 1, s1: 1.04 }, { s0: 1.3, s1: 1.34 }, { s0: 1.6, s1: 1.64 }], 540, 1250); return c.open + plate(Math.min(79, l * 0.77)) + c.close + SHADE(700, 0.55); } // passe longo e arrancada
function shot3(l) { // drible no goleiro em câmera lenta
  const k = l < 28 ? l : l < 60 ? 28 + (l - 28) * 0.5 : 44 + (l - 60);
  const c = camBlock(l, 40, [{ s0: 1, s1: 1.04 }, { s0: 1.32, s1: 1.36 }, { s0: 1.36, s1: 1.39 }], 540, 1150);
  return c.open + plate(80 + Math.min(79, k)) + c.close + SHADE(700, 0.55);
}
function shot4(l, t) { // para em cima da linha; o zagueiro vem correndo ao fundo
  const c = camBlock(l, 36, [{ s0: 1.0, s1: 1.05 }, { s0: 1.18, s1: 1.23, x0: 20, x1: -20 }, { s0: 1.3, s1: 1.33, x0: 80, x1: 40 }], 560, 1450);
  // espelhado: o zagueiro entra pela direita (como no 3D a seguir) e o Maradona olha para ele; o zagueiro percorre a tela de verdade
  const run = clamp(l / 87), jx = -260 + 420 * BZ.io(run), js = 0.55 + 0.35 * run;
  return c.open + `<g transform="translate(1080 0) scale(-1 1)">` + goalScene(l) + who("side", runPose((2 * Math.PI * l) / 11, X0, { lean: 16 }), C.juanjose, jx, 1600 + 60 * run, js) + diego(l, t, 640) + ballSvg([470, 1546], 40, 0) + `</g>` + c.close + SHADE(700, 0.5);
}
// clímax de perfil: gol à direita (trave e rede de lado), zagueiro vem da esquerda em carrinho deitado, pés na frente
const GY = 1600, POST = 880;
function sideGoal(l, o = {}) {
  let s = `<linearGradient id="dsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8d6"/><stop offset="1" stop-color="#bcd7ea"/></linearGradient><rect x="-400" width="2000" height="1920" fill="url(#dsky2)"/>`;
  s += `<rect x="-400" y="380" width="2000" height="620" fill="#d8d8d0"/>` + crowd(-400, 400, 2000, 580, WH, 44, l, o.jump ?? 0.2, 10, 26) + `<rect x="-400" y="990" width="2000" height="60" fill="#4b2a6e"/>`;
  s += `<rect x="-400" y="1050" width="2000" height="870" fill="#3b8a3a"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="-400" y="${1050 + i * 150}" width="2000" height="75" fill="#469a44" fill-opacity="0.6"/>`).join("");
  // rede de lado: do poste até a borda direita; bojo em volta da bola
  const b = o.bulge ?? 0, bx = o.bx ?? 990, by = o.by ?? 1420; let nt = "";
  const dz = (x, y) => b * 60 * Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / 26000);
  for (let i = 0; i <= 8; i++) { const x0 = POST + 10 + i * 24; let d = ""; for (let k = 0; k <= 12; k++) { const y = 1010 + k * 49; d += `${k ? " L" : "M"}${f2(x0 + dz(x0, y))},${y}`; } nt += `<path d="${d}" stroke="#fff" stroke-opacity="0.6" stroke-width="2.6" fill="none"/>`; }
  for (let k = 0; k <= 12; k++) { const y = 1010 + k * 49; let d = ""; for (let i = 0; i <= 8; i++) { const x = POST + 10 + i * 24; d += `${i ? " L" : "M"}${f2(x + dz(x, y))},${f2(y + 0.3 * dz(x, y))}`; } nt += `<path d="${d}" stroke="#fff" stroke-opacity="0.55" stroke-width="2.4" fill="none"/>`; }
  s += `<rect x="${POST}" y="1000" width="200" height="600" fill="#2f6f2e" fill-opacity="0.45"/><path d="M${POST + 200},1000 L${POST + 200},1600" stroke="#fff" stroke-opacity="0.5" stroke-width="3"/>` + (o.ballIn ? ballSvg([o.ballIn[0], o.ballIn[1]], o.ballIn[2], 0) : "") + nt;
  const vib = o.vib ?? 0;
  s += `<rect x="${f2(POST - 14 + vib)}" y="990" width="28" height="${GY - 990}" fill="#fbfbf6" stroke="#9aa1ab" stroke-width="3"/><rect x="${POST - 14}" y="990" width="220" height="26" fill="#fbfbf6" stroke="#9aa1ab" stroke-width="3"/>`;
  s += `<path d="M-400,${GY} L1600,${GY}" stroke="#f4f4ee" stroke-width="8" stroke-opacity="0.5"/>`;
  return s;
}
const BAND = `<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.25" stop-color="#000" stop-opacity="0.38"/><stop offset="0.75" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="300" width="1080" height="520" fill="url(#band)"/>`;
function clap(l, y0, y1) { // mãos batendo palmas espalhadas na arquibancada (ritmo de 6 q, fases por semente)
  const r = rng(21); let g = "";
  for (let i = 0; i < 46; i++) { const x = 20 + r() * 1040, y = y0 + r() * (y1 - y0), ph = Math.floor(r() * 6), o = ((l + ph) % 6) < 3 ? 4 : 14, sk = ["#f1c9a5", "#d9a77f", "#b9825a"][i % 3];
    g += `<ellipse cx="${f2(x - o)}" cy="${f2(y)}" rx="9" ry="12" fill="${sk}"/><ellipse cx="${f2(x + o)}" cy="${f2(y)}" rx="9" ry="12" fill="${sk}"/>`; }
  return g;
}
function slideLying(xFeet, s, rot = -66, hurt = 0) { // carrinho: quadril no chão, perna da frente esticada até a trave, a de trás dobrada, tronco erguido num cotovelo
  const pose = PZ({ ...REST, lean: 0, footN: [X0 + 30, 1560], footF: [X0 - 70, 1440], upN: 62, foreN: 6, upF: 40 - 30 * hurt, foreF: 60 * hurt, handN: "open", handF: "open", headRot: 8, face: { mouth: hurt ? "o" : "press", brow: -0.9, look: [3, 0] } });
  return `<g transform="translate(${f2(xFeet)} ${GY - 14}) rotate(${f2(rot)})">${who("side", pose, C.juanjose, 0, 0, s, { shadow: false })}</g><ellipse cx="${f2(xFeet - 260 * s)}" cy="${GY + 4}" rx="${f2(300 * s)}" ry="16" fill="#000" fill-opacity="0.35"/>`;
}
// Clímax em 3D (jogada 3 do cfg, quadros p3 160–257, câmera lenta contínua a partir do toque — sem quadro repetido):
// 0–18 zagueiro corre · 22 carrinho · 26–34 Maradona corta com a bola · 46 trave · 67 toque · ~85 rede · 97 freeze
const HIT = 46, TAP = 81;
function shot5(l, t) {
  const lf = freezeT(l, FREEZE[0] - S[5], 40);
  const c = camBlock(lf, 48, [{ s0: 1.0, s1: 1.03 }, { s0: 1.06, s1: 1.1, y0: -20, y1: -30 }], 540, 900, 12);
  return c.open + plate(160 + Math.min(97, lf)) + c.close + flashRect(lf >= HIT && lf < HIT + 8 ? 0.26 * (1 - (lf - HIT) / 8) : 0) + SHADE(600, 0.4);
}
function shot6(l, t) { // revelação: ele corre com o braço erguido (nome) → a arquibancada se levanta → close dos torcedores batendo palmas
  if (l < 36) { const k = l, c = camBlock(k, 36, [{ s0: 1.0, s1: 1.06 }], 540, 1500), p = (() => { const q = runFront((2 * Math.PI * k) / 14, { handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }); delete q.swingR; delete q.flexR; delete q.armOutR; delete q.armFrontR; q.armR = [170, 0]; return q; })();
    return c.open + goalScene(l, { jump: 1.2 }) + who("front", p, C.maradona, 290 + 9.5 * k, 1760 + 3 * k, 0.8 + 0.008 * k) + c.close + SHADE(600, 0.45); }
  if (l < 64) { const k = l - 36, up = BZ.out(clamp(k / 20)), c = camBlock(k, 28, [{ s0: 1.0, s1: 1.05 }]);
    return c.open + `<rect width="1080" height="1920" fill="#8fbcea"/><rect y="${f2(400 - 40 * up)}" width="1080" height="1100" fill="#d8d8d0"/><g transform="translate(0 ${f2(-40 * up)})">` + crowd(-20, 400, 1120, 1060, WH, 33, l, 2.2 * up, 11, 30) + clap(l, 420, 1440) + `</g><rect y="1470" width="1080" height="450" fill="#3b8a3a"/>` + c.close + SHADE(600, 0.45); }
  const k = l - 64, c = camBlock(k, 40, [{ s0: 1.0, s1: 1.04, x0: 20, x1: -20 }], 540, 1100);
  const fan = (x, y, i) => { const on = Math.floor((l + i * 2) / 3) % 2;
    return who("front", { bob: on * 4, armL: on ? [62, 132] : [44, 118], armR: on ? [62, 132] : [44, 118], handL: "open", handR: "open", face: { eyes: i % 2 ? "happy" : undefined, mouth: i % 3 ? "grin" : "o", brow: 0.8 } }, CF[i % 3], x, y + 420, 0.8); };
  const wall = (y) => `<rect x="-60" y="${y}" width="1200" height="${1980 - y}" fill="#bdbdb4"/><rect x="-60" y="${y}" width="1200" height="18" fill="#e4e4dc"/><rect x="-60" y="${y + 18}" width="1200" height="6" fill="#8d8d86"/>`;
  const fans = [[190, 1300], [430, 1340], [670, 1300], [890, 1340]].map(([x, y], i) => fan(x, y, i)).join("") + wall(1440) + [[310, 1600], [770, 1600]].map(([x, y], i) => fan(x, y, i + 4)).join("") + wall(1740);
return c.open + `<rect width="1080" height="1920" fill="#d8d8d0"/>` + crowd(-20, 150, 1120, 1750, WH, 35, l, 2.4, 15, 38) + fans + c.close + SHADE(600, 0.45);
}
const TX = [["HE WAITED", 1], ["MADRID · 1983", 2], ["MARADONA ·|APPLAUDED IN MADRID", 2], ["GENIUS OR DISRESPECT?", 2]];
const txt = (i, f, o = {}) => text(TX[i][0], TX[i][1], f, { size: 150, y: 480, ...o });
export function frame(f) {
  const t = f / 24; resetSat(); let body;
  if (f < S[1]) body = shot0(f, t) + textStatic(TX[0][0], TX[0][1], { size: 170, y: 520 });
  else if (f < S[2]) body = shot1(f - S[1], t) + BAND + txt(1, f - S[1], { size: 160, style: "wipe" });
  else if (f < S[3]) body = whip(f - S[2], S[3] - S[2], shot2(f - S[2]));
  else if (f < S[4]) body = shot3(f - S[3]);
  else if (f < S[5]) body = shot4(f - S[4], t);
  else if (f < S[6]) body = shot5(f - S[5], t);
  else if (f < TL.qOn) body = shot6(f - S[6], t) + BAND + txt(2, f - S[6], { size: 132, style: "letters", maxW: 768 });
  else { const back = N - 1 - f, k = 1 + 0.06 * BZ.drift(clamp(back / (N - TL.qOn)));
    body = `<g transform="translate(560 1420) scale(${f4(k)}) translate(-560 -1420)">` + goalScene(back, { jump: 0.25 }) + diego(back, back / 24, 640) + ballSvg([470, 1546], 40, 0) + `</g>` + SHADE(700, 0.5);
    body += txt(3, f - TL.qOn, { size: 150, style: "blur", out: TL.loopAt - TL.qOn, stagger: 1 });
    if (f >= TL.loopAt) body += `<g opacity="${f2(clamp((f - TL.loopAt + 1) / (N - TL.loopAt)))}">${textStatic(TX[0][0], TX[0][1], { size: 170, y: 520 })}</g>`; }
  return svgFrame(body + vig());
}
