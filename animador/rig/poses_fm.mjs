// Poses do Football Mythos para as vistas de frente/costas (views.mjs).
// Passo a passo de verdade: cada pé tem apoio (60% do ciclo, plantado, vai ficando para trás) e balanço (40%, o calcanhar sobe
// pouco e o pé passa à frente). Pé à frente = mais longe da câmera = mais alto na tela (groundL/R negativo).
// O corpo fica mais alto quando um pé passa pelo outro e mais baixo no apoio duplo (3 px, sem pulinho) e o quadril
// leva o peso para o pé de apoio. Pés levemente separados (afastados um pouco além da largura do quadril).
const fr = (x) => x - Math.floor(x), ss = (k) => k * k * (3 - 2 * k);
function foot(u, S, H, heel) { // u = fase do pé (0..1)
  if (u < 0.6) { const k = u / 0.6; return { g: -S + 2 * S * k, lift: k > 0.82 ? heel * (k - 0.82) / 0.18 : 0 }; }
  const k = (u - 0.6) / 0.4; return { g: S - 2 * S * ss(k), lift: H * Math.sin(Math.PI * k) + heel * (1 - k) };
}
function gait(p, o) {
  const u = fr(p / (2 * Math.PI)), L = foot(u, o.S, o.H, o.heel), R = foot(fr(u + 0.5), o.S, o.H, o.heel);
  return { u, groundL: L.g, groundR: R.g, liftL: L.lift, liftR: R.lift, bob: -o.bob * Math.cos(2 * Math.PI * 2 * (u - 0.3)), hipX: -o.sway * Math.cos(2 * Math.PI * (u - 0.3)), stance: o.stance };
}
// túnel: braços quase esticados, cotovelos levemente para fora, punhos fechados, balanço curto (tensão)
export function walkTense(p, extra = {}) {
  const g = gait(p, { S: 18, H: 14, heel: 10, bob: 3, sway: 5, stance: 38 }), sw = Math.sin(2 * Math.PI * g.u); // braço oposto à perna
  const { u, ...pz } = g;
  return { ...pz, armL: [19 - 1.5 * sw, -14 - 2 * Math.max(0, sw)], armR: [19 + 1.5 * sw, -14 - 2 * Math.max(0, -sw)], handL: "fist", handR: "fist", ...extra };
}
// corrida (vista quase de costas ou de frente): rápida, tronco levemente inclinado para a frente. Braços para FRENTE e para TRÁS
// (nunca para o lado), com estalo: um vai à frente como um mini soco (cotovelo abre, punho na altura do peito) enquanto o
// outro vai para trás numa mini cotovelada (cotovelo sobe e abre, braço encurta em perspectiva). Braço oposto à perna da frente.
const snap = (c) => Math.sign(c) * Math.abs(c) ** 0.55; // passa rápido pelo meio e segura nos extremos (o "estalo")
export function runBack(p, extra = {}, front = false) {
  const g = gait(p, { S: 32, H: 48, heel: 24, bob: 5, sway: 3, stance: 32 }), A = 52, c = snap(Math.cos(2 * Math.PI * g.u));
  const { u, ...pz } = g, sL = -A * c, sR = A * c, fL = Math.max(0, sL / A), fR = Math.max(0, sR / A), bL = Math.max(0, -sL / A), bR = Math.max(0, -sR / A);
  return { ...pz, leanFwd: 1, swingL: sL, swingR: sR,
    flexL: 92 - 22 * fL + 14 * bL, flexR: 92 - 22 * fR + 14 * bR,        // soco: cotovelo abre; cotovelada: cotovelo fecha
    armOutL: 12 + 12 * bL, armOutR: 12 + 12 * bR, foreIn: -0.55,        // cotovelada abre o cotovelo para fora
    armFrontL: front && fL > 0.3, armFrontR: front && fR > 0.3,          // de frente, o soco passa por cima do peito
    wristL: 30, wristR: 30, handL: "fist", handR: "fist", ...extra };
}
export const runFront = (p, extra = {}) => runBack(p, extra, true);

// chute visto de costas (perna direita): k 0→1. Armação (perna vai para trás, calcanhar sobe) até 0.3, contato em 0.35,
// acompanhamento (pé vai à frente e sobe, fica mais alto na tela) até 1. Braço esquerdo abre para equilibrar.
export const KICK_CONTACT = 0.35;
export function kickBack(k, extra = {}) {
  const sm = (a, b, u) => a + (b - a) * (u * u * (3 - 2 * u));
  let gR, lR;
  if (k < 0.3) { const u = k / 0.3; gR = sm(0, 46, u); lR = sm(0, 70, u); }
  else if (k < 0.35) { const u = (k - 0.3) / 0.05; gR = sm(46, -6, u); lR = sm(70, 8, u); }
  else { const u = Math.min(1, (k - 0.35) / 0.4); gR = sm(-6, -120, u); lR = sm(8, 110, u); }
  const op = Math.sin(Math.PI * Math.min(1, k / 0.8));
  return { groundL: 0, liftL: 0, groundR: gR, liftR: lR, bob: 4 - 6 * op, hipX: -6 * op, stance: 36,
    armL: [20 + 40 * op, -10], armR: [14, -10 - 30 * op], handL: "open", handR: "fist", leanFwd: 0.4, ...extra };
}
