// Luca — vistas de FRENTE e de COSTAS (mesmas proporções, mesmas regras de junção do perfil)
import { hairStyled, beardStyled } from "./hair.mjs";
import { seg, circle, place, tp, add, rot, along, f2, fused, solid, id, shade, handParts, HANDPOSE, hairDeco, eyeOpen, fine, LUCA, L } from "./char4.mjs";

const CX = 540, G = 1560, HIPY = -(24 + L.thigh + L.shin - 5);
const W = (x, y) => [CX + x, G + y];
const ell = (cx, cy, rx, ry) => circle([0, 0], 1).replace(/[-\d.]+,[-\d.]+/g, (m) => { const [u, v] = m.split(",").map(Number); return `${f2(cx + u * rx)},${f2(cy + v * ry)}`; });
const mirror = (d) => tp(d, (p) => [-p[0], p[1]]);

// pz: { armL:[abre, dobra], armR:[abre, dobra], handL, handR, face:{eyes,mouth,brow,look}, stance }
export function view(kind, pz = {}, M = LUCA) {
  const back = kind === "back", sk = M.skin, J = M.jersey, S = M.shorts;
  const hip = W(pz.hipX ?? 0, HIPY + (pz.bob ?? 0)), T = (d) => tp(d, (p) => add(hip, p));
  let s = "";
  // ---------- pernas ----------
  const st = pz.stance ?? 28;
  for (const sd of [-1, 1]) {
    // passo (vista de frente/costas): lift = quanto o pé sobe (a canela encurta em perspectiva), ground = deslocamento vertical do pé apoiado
    const lift = (sd < 0 ? pz.liftL : pz.liftR) ?? 0, gnd = ((sd < 0 ? pz.groundL : pz.groundR) ?? 0) + (pz.ground ?? 0);
    const h = add(hip, [sd * 27, 0]);
    let ank = W(sd * st + (pz.hipX ?? 0) * 0.15, -24 - lift + gnd), kn = [(h[0] + ank[0]) / 2 + sd * lift * 0.06, (h[1] + ank[1]) / 2 + 4 + lift * 0.35];
    // de joelhos (vista de frente/costas): coxa desce até o joelho no chão; a canela deita na direção da câmera (curta, mais baixa na tela)
    if (pz.kneel) { kn = W(sd * (st - 6), -40); ank = W(sd * (st - 2), back ? 26 : -60); }
    const thigh = seg(h, kn, 46, 38, 2), shin = seg(kn, ank, 38, 28, 2);
    const sockTop = [kn[0] + (ank[0] - kn[0]) * 0.42, kn[1] + (ank[1] - kn[1]) * 0.42];
    const B = (d) => place(d, ank, 0); // pés retos, paralelos
    s += `<g id="${id(sd < 0 ? "perna_esq" : "perna_dir")}">` + fused("pele", [thigh, shin], sk, { s: 10 }) +
      solid("meia", seg(sockTop, ank, 41, 34), { base: M.sock.base, line: M.sock.line, shc: "#56606c", sho: 0.25, rim: "#fff", rimo: 0.5 }, { s: 8, lw: 2.6 }) +
      `<path d="M${f2(sockTop[0] - 19.5)},${f2(sockTop[1] + 3)} L${f2(sockTop[0] + 19.5)},${f2(sockTop[1] + 3)} L${f2(sockTop[0] + 19)},${f2(sockTop[1] + 13)} L${f2(sockTop[0] - 19)},${f2(sockTop[1] + 13)} Z" fill="${M.sock.band}"/>` +
      (pz.kneel && back ? solid("sola", B("M-15,-6 C-20,6 -20,40 -12,52 C-6,60 6,60 12,52 C20,40 20,6 15,-6 C8,-12 -8,-12 -15,-6 Z"), { ...M.boot, base: M.boot.sole ?? "#2b2f38" }, { s: 4 }) +
        [[-8, 6], [8, 6], [-9, 26], [9, 26], [-6, 46], [6, 46]].map(([x, y]) => `<circle cx="${f2(ank[0] + x)}" cy="${f2(ank[1] + y)}" r="3.4" fill="${M.boot.line}"/>`).join("") : "") +
      (pz.kneel && back ? "" : solid("chuteira", B("M-17,-17 C-22,-2 -28,12 -26,19 L26,19 C28,12 22,-2 17,-17 C8,-21 -8,-21 -17,-17 Z"), M.boot, { s: 7 })) +
      (pz.kneel && back ? "" : `<path d="${B("M-26,14 L26,14 L26,20 L-26,20 Z")}" fill="${M.boot.sole}"/>` +
      [-20, 12].map((x) => `<path d="${B(`M${x},20 L${x + 8},20 L${x + 7},24 L${x + 1},24 Z`)}" fill="${M.boot.line}"/>`).join("") +
      (back ? `<path d="${B("M-6,-17 L-6,6 C-2,9 2,9 6,6 L6,-17")}" fill="none" stroke="#8b93a8" stroke-width="2.4" stroke-opacity="0.7"/>`
        : [[-6, -8, 6, -8], [-7, -1, 7, -1], [-8, 6, 8, 6]].map(([a, b, c, d]) => `<path d="${B(`M${a},${b} L${c},${d}`)}" stroke="#e9e9ef" stroke-width="2.2" stroke-linecap="round"/>`).join(""))) + `</g>`;
  }
  // ---------- calção (cós + duas pernas = uma peça) ----------
  const legSh = "M-47,-10 L1,-10 L-1,94 C-18,101 -40,101 -59,94 C-58,60 -54,30 -47,-10 Z";
  s += `<g id="${id("calcao")}">` + fused("tecido", [T(legSh), T(mirror(legSh)), T("M-47,-12 L47,-12 L52,30 L-52,30 Z")], S, { s: 9 }) +
    `<path d="${T("M0,34 L0,60")}" stroke="${S.line}" stroke-width="2.4" stroke-opacity="0.8" stroke-linecap="round"/>` +
    [1, -1].map((k) => `<path d="${T(k > 0 ? "M-59,90 C-40,97 -18,97 -2,90" : "M59,90 C40,97 18,97 2,90")}" fill="none" stroke="${S.trim}" stroke-width="4"/>`).join("") + `</g>`;
  // ---------- pescoço (atrás do tronco) ----------
  const iNeck = s.length; let frontArms = "";
  const neckBase = add(hip, [0, -198]), headC = add(hip, [0, -232 - 96]);
  s += `<g id="${id("pescoco")}">` + solid("pescoco", seg(neckBase, add(headC, [0, 40]), 44, 40), sk, { s: 8 }) + `</g>`;
  // ---------- braços (pele: braço + antebraço + mão = uma silhueta); mais grossos e um pouco mais curtos, como na referência ----------
  const arms = [], UP = 106, FO = 96;
  for (const sd of [-1, 1]) {
    const [out, bend] = (sd < 0 ? pz.armL : pz.armR) ?? [8, 5];
    const ln = (sd < 0 ? pz.armLenL : pz.armLenR) ?? 1; // encurtamento em perspectiva (braço indo para trás/para a frente)
    const sh = add(hip, [sd * 70, -186]);
    let a1 = -sd * out, a2 = a1 - sd * bend, el = add(sh, along(a1, UP * ln)), wr = add(el, along(a2, FO * (0.55 + 0.45 * ln)));
    // balanço para frente/para trás (corrida) visto de frente ou de costas: o braço gira no plano do corpo e a tela só vê a
    // projeção — o braço não abre para o lado; o que muda é o comprimento aparente (perspectiva) de braço e antebraço
    const sw = sd < 0 ? pz.swingL : pz.swingR;
    if (sw !== undefined) {
      const R = Math.PI / 180, th = sw * R, fl = ((sd < 0 ? pz.flexL : pz.flexR) ?? 90) * R, o = ((sd < 0 ? pz.armOutL : pz.armOutR) ?? pz.armOut ?? 12) * R, fwd = Math.max(0, Math.sin(th));
      const up = [sd * UP * Math.sin(o), UP * Math.cos(o) * Math.cos(th)];
      const fo = [sd * FO * (pz.foreIn ?? (0.1 - 0.42 * fwd)), FO * Math.cos(th + fl)];
      el = add(sh, up); wr = add(el, fo);
      a1 = Math.atan2(-up[0], up[1]) / R; a2 = Math.hypot(...fo) > FO * 0.25 ? Math.atan2(-fo[0], fo[1]) / R : a1 + (Math.cos(th + fl) < 0 ? 180 : 0);
    }
    const HP = HANDPOSE[(sd < 0 ? pz.handL : pz.handR) ?? "relax"], Hh = handParts(HP), hx = -sd * (back ? -1 : 1) * 1.3;
    const Hd = (d) => place(d, wr, a2 + sd * ((sd < 0 ? pz.wristL : pz.wristR) ?? 0), hx, 1.3); // punho dobrado: a mão não segue reta o antebraço
    s += `<g id="${id(sd < 0 ? "braco_esq" : "braco_dir")}">` + fused("pele", [seg(sh, el, 39 * (M.build?.arm ?? 1), 33 * (M.build?.arm ?? 1), 2), seg(el, wr, 33 * (M.build?.arm ?? 1), 27 * (M.build?.arm ?? 1), 2), Hd(Hh.palm), ...Hh.fingers.map(Hd), ...Hh.thumb.map(Hd)], sk, { s: 9 }) +
      Hh.seps.map((d) => fine(Hd(d), sk.line, 2.2, 0.9)).join("") + `</g>`;
    // braço que vem na direção da câmera (soco à frente, de frente): antebraço e mão passam POR CIMA do tronco
    if (sd < 0 ? pz.armFrontL : pz.armFrontR) frontArms += `<g id="${id(sd < 0 ? "antebraco_frente_esq" : "antebraco_frente_dir")}">` + fused("pele", [seg(el, wr, 33 * (M.build?.arm ?? 1), 27 * (M.build?.arm ?? 1), 2), Hd(Hh.palm), ...Hh.fingers.map(Hd), ...Hh.thumb.map(Hd)], sk, { s: 9 }) + Hh.seps.map((d) => fine(Hd(d), sk.line, 2.2, 0.9)).join("") + `</g>`;
    arms.push({ sh, a1, sd });
  }
  if (M.shirtless) {
    // ---------- sem camisa: tronco de pele mais fino, sem mangas e sem gola. Braço e tronco são o mesmo material:
    // o tronco passa por cima do alto do braço e uma peça de ombro (pele, contorno só por fora) esconde a emenda.
    const sk2 = M.skin, B = T(`M-48,18 C-46,-16 -46,-46 -49,-84 C-52,-124 -56,-160 -58,-212 C-46,-222 -34,-228 -22,-232 ${back ? "C-10,-226 10,-226" : "C-12,-214 12,-214"} 22,-232 C34,-228 46,-222 58,-212 C56,-160 52,-124 49,-84 C46,-46 46,-16 48,18 C26,25 -26,25 -48,18 Z`);
    s += `<g id="${id("tronco_pele")}">` + solid("tronco", B, sk2, { s: 12 });
    for (const a of arms) { const c = add(a.sh, [a.sd * -2, 6]);
      s += `<path d="${circle(c, 30)}" fill="${sk2.base}"/>` +
        `<path d="M${f2(c[0] + a.sd * 4)},${f2(c[1] - 30)} A30,30 0 0 ${a.sd > 0 ? 1 : 0} ${f2(c[0] + a.sd * 30)},${f2(c[1] + 6)}" fill="none" stroke="${sk2.line}" stroke-width="3" stroke-linecap="round"/>`; }
    // anatomia mínima: costas = coluna e escápulas; frente = clavículas, peito, umbigo
    const ln = (d, op = 0.45, w = 2.6) => fine(T(d), sk2.line, w, op);
    if (back) s += ln("M0,-205 C2,-150 -2,-90 0,-20", 0.35) + ln("M-40,-180 C-30,-160 -28,-140 -38,-122", 0.35) + ln("M40,-180 C30,-160 28,-140 38,-122", 0.35);
    else s += ln("M-44,-214 C-28,-206 -14,-206 -4,-210", 0.4) + ln("M44,-214 C28,-206 14,-206 4,-210", 0.4) + ln("M-40,-150 C-26,-136 -12,-136 -2,-146", 0.35) + ln("M40,-150 C26,-136 12,-136 2,-146", 0.35) + ln("M0,-60 C-3,-56 -3,-52 0,-50", 0.6, 3);
    s += `</g>`;
  } else {
  // ---------- camisa: tronco + mangas numa só silhueta. Tronco masculino: mais largo em cima (ombros/peito), afinando até a cintura.
  // A linha sai do pescoço, desce pelo trapézio até o ombro e continua na manga sem quebra; o tronco fica por cima das mangas.
  const neckD = back ? "C-10,-226 10,-226" : "C-12,-210 12,-210";
  const body = T(`M-53,18 C-51,-16 -51,-46 -54,-84 C-57,-124 -61,-160 -63,-215 C-50,-223 -38,-229 -24,-233 ${neckD} 24,-233 C38,-229 50,-223 63,-215 C61,-160 57,-124 54,-84 C51,-46 51,-16 53,18 C28,26 -28,26 -53,18 Z`);
  const SLV = "M-32,-4 C-32,-40 32,-40 32,-4 L37,54 C18,63 -18,63 -37,54 Z";
  const sleeves = arms.map((a) => ({ ...a, d: place(SLV, a.sh, a.a1), SP: (d) => place(d, a.sh, a.a1) }));
  const lw = 3.2, jparts = [body, ...sleeves.map((x) => x.d)];
  s += `<g id="${id("camisa")}"><g id="${id("contorno")}">${jparts.map((d) => `<path d="${d}" fill="${J.line}" stroke="${J.line}" stroke-width="${2 * lw}" stroke-linejoin="round"/>`).join("")}</g>`;
  for (const sl of sleeves) {
    const sc = id("clip");
    s += `<g id="${id(sl.sd < 0 ? "manga_esq" : "manga_dir")}"><path d="${sl.d}" fill="${J.base}"/><clipPath id="${sc}"><path d="${sl.d}"/></clipPath><g clip-path="url(#${sc})">` +
      (J.paint ? J.paint("sleeve", { SP: sl.SP, sd: sl.sd, back, J }) : [-15, 15].map((x) => `<path d="${sl.SP(`M${x - 9},-60 L${x + 9},-60 L${x + 10.5},80 L${x - 10.5},80 Z`)}" fill="${J.stripe}"/>`).join("")) +
      `<path d="${sl.SP(sl.sd < 0 ? "M10,-50 L40,-50 L44,80 L18,80 Z" : "M-10,-50 L-40,-50 L-44,80 L-18,80 Z")}" fill="${J.shc}" fill-opacity="0.16"/>` + // sombra do tronco na manga
      `<path d="${sl.SP("M-38,52 C-18,61 18,61 38,52")}" stroke="${J.cuff ?? J.trim}" stroke-width="9" fill="none"/>${J.extra?.("cuff", { SP: sl.SP, J, sd: sl.sd, back }) ?? ""}</g></g>`;
  }
  const bc = id("clip");
  s += `<g id="${id("tronco")}"><path d="${body}" fill="${J.base}"/><clipPath id="${bc}"><path d="${body}"/></clipPath><g clip-path="url(#${bc})">` +
    (J.paint ? J.paint("torso", { T, back, J }) : [-44, 0, 44].map((x) => `<path d="${T(`M${x - 12},-250 L${x + 12},-250 L${f2(x * 0.84 + 11)},40 L${f2(x * 0.84 - 11)},40 Z`)}" fill="${J.stripe}"/>`).join("")) + // listras afinam junto com a cintura (ou padrão do material)
    `<path d="${T("M-70,-220 L-52,-220 C-48,-150 -44,-60 -44,30 L-70,30 Z")}" fill="${J.shc}" fill-opacity="0.14"/>` +
    ["M-40,-20 C-30,-28 -20,-30 -10,-28", "M16,-10 C26,-18 36,-20 46,-18"].map((d) => fine(T(d), J.shc, 3.4, 0.28)).join("") + `</g>` +
    // costura da cava: linha suave do ombro até a axila (a única marca entre tronco e manga)
    [-1, 1].map((k) => `<path d="${T(`M${k * 62},-214 C${k * 59},-190 ${k * 58},-166 ${k * 57},-140`)}" fill="none" stroke="${J.line}" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round"/>`).join("") +
    (J.drawNumber ? (back ? J.drawName({ text: J.name, x: hip[0], y: hip[1] - 172, size: 20 }) + J.drawNumber({ text: J.number, name: J.name, x: hip[0], y: hip[1] - 72, size: 92 }) : J.frontNumber ? J.drawNumber({ text: J.number, x: hip[0], y: hip[1] - 108, size: 42, front: true }) : "") : back ? `<text x="${hip[0]}" y="${hip[1] - 166}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="27" letter-spacing="1" fill="${J.numCol ?? J.trim}" stroke="${J.numLine ?? "none"}" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">${J.name ?? "LUCA"}</text>` +
      `<text x="${hip[0]}" y="${hip[1] - 70}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="92" fill="${J.numCol ?? J.trim}" stroke="${J.numLine ?? "none"}" stroke-width="${J.numW ?? 4}" paint-order="stroke" stroke-linejoin="round">${J.number ?? "10"}</text>`
      : J.frontNumber ? `<text x="${hip[0]}" y="${hip[1] - 132}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${J.numCol ?? J.trim}" stroke="${J.numLine ?? "none"}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${J.number ?? "10"}</text>` : "") +
    `<path d="${T("M-51,12 C-28,20 28,20 51,12")}" stroke="${J.hem ?? "#c7d3de"}" stroke-width="3" fill="none"/>` +
    `<path id="${id("gola")}" d="${T(`M-25,-234 ${neckD} 25,-234`)}" stroke="${J.trim}" stroke-width="8" fill="none" stroke-linecap="round"/>${J.extra?.(back ? "collar_back" : "collar_front", { T, J }) ?? ""}</g></g>`;
  }
  s += frontArms;
  // ---------- cabeça ----------
  const iHead = s.length;
  const hs = M.build?.head ?? 1, hx = M.build?.hx ?? hs, hy = M.build?.hy ?? hs, H = (d) => tp(d, (p) => add(headC, [p[0] * hx, p[1] * hy + 75 * (1 - hy)])), face = pz.face ?? {};
  const AD = !!M.build?.adult;
  const FACE = AD ? "M-72,-20 C-74,-70 -44,-94 0,-94 C44,-94 74,-70 72,-20 C72,8 70,30 63,48 C55,64 40,80 18,86 C8,88 -8,88 -18,86 C-40,80 -55,64 -63,48 C-70,30 -72,8 -72,-20 Z" : "M-74,-20 C-76,-70 -44,-94 0,-94 C44,-94 76,-70 74,-20 C74,4 72,22 65,38 C59,51 45,64 27,71 C16,75 -16,75 -27,71 C-45,64 -59,51 -65,38 C-72,22 -74,4 -74,-20 Z";
  // orelhas: achatadas (vistas de lado, em perspectiva) e ATRÁS do rosto — o contorno do rosto passa por cima e faz a ligação
  const earD = "M66,-20 C78,-27 87,-17 86,0 C85,14 79,25 66,20 Z";
  s += `<g id="${id("cabeca")}">`;
  for (const mk of [(d) => d, mirror]) s += `<g id="${id("orelha")}"><path d="${H(mk(earD))}" fill="${sk.base}" stroke="${sk.line}" stroke-width="2.6" stroke-linejoin="round"/>` +
    (back ? "" : fine(H(mk("M74,-12 C80,-13 82,-5 81,3 C80,9 78,13 75,13")), sk.line, 2.2, 0.55)) + `</g>`;
  s += solid("rosto", H(FACE), sk, { s: 14, soft: true }) + beardStyled(back ? "back" : "front", H, M);
  const C = (l) => l.map(([x, y, r]) => circle(add(headC, [x, y]), r));
  if (!back) {
    for (const sd of [-1, 1]) {
      const x = sd * 31, y = -4, lk = face.look ?? [0, 0];
      s += `<path d="${H(ell(sd * 34, 26, 15, 8))}" fill="${M.blush}" fill-opacity="${M.build?.adult ? 0 : 0.22}"/>`;
      if (face.eyes === "happy") s += fine(H(`M${x - 13},${y + 5} Q${x},${y - 11} ${x + 13},${y + 5}`), M.eye, 4.4);
      else if (face.eyes === "closed") s += fine(H(`M${x - 13},${y + 1} Q${x},${y + 10} ${x + 13},${y + 1}`), M.eye, 4.2);
      else {
        const He = AD ? (d) => H(tp(d, (p) => [x + (p[0] - x) * 0.82, y + 2 + (p[1] - y) * 0.74])) : H;
        s += eyeOpen(He, x, y, 1, sd, lk, M, sk);
      }
      const b = face.brow ?? 0.3; // sobrancelha: ponta de dentro desce quando franze
      s += `<path d="${H(`M${sd * 14},${f2(-30 + (b < 0 ? 6 : 0) - b * 2)} C${sd * 24},${f2(-37 - b * 3)} ${sd * 38},${f2(-38 - b * 3)} ${sd * 48},${f2(-31 - b * 2)} C${sd * 38},${f2(-33 - b * 2)} ${sd * 24},${f2(-31 - b)} ${sd * 14},${f2(-30 + (b < 0 ? 6 : 0) - b * 2)} Z`)}" fill="${M.brow ?? "#150a06"}"/>`;
    }
    if (AD) { const b = face.brow ?? 0.3; for (const sd of [-1, 1]) s += `<path d="${H(`M${sd * 14},${f2(-31 - b * 2)} C${sd * 24},${f2(-38 - b * 3)} ${sd * 38},${f2(-39 - b * 3)} ${sd * 48},${f2(-32 - b * 2)}`)}" stroke="${M.hair?.line ?? "#2a1a10"}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      s += `<path d="${H("M3,-8 C1,2 5,10 2,15")}" stroke="${sk.line}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-opacity="0.55"/><path d="${H("M-14,72 Q0,78 14,72")}" stroke="${sk.line}" stroke-width="2" fill="none" stroke-opacity="0.3"/>`; }
    s += `<g id="${id("nariz")}"><path d="${H("M-8,17 C-4,22 4,22 8,17 C4,20 -4,20 -8,17 Z")}" fill="${sk.sh}" fill-opacity="0.7"/><path d="${H("M-8,12 C-8,19 8,19 8,12")}" fill="none" stroke="${sk.line}" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.8"/></g>`;
    const mouth = face.mouth ?? "smile";
    if (face.tears) { const t = face.tears; for (const sd of [-1, 1]) { const x = sd * 31, y0 = 10, L = 10 + 40 * t; s += `<path d="${H(`M${x - sd * 2},${y0} C${x - sd * 6},${y0 + L * 0.4} ${x - sd * 3},${y0 + L * 0.8} ${x - sd * 5},${y0 + L}`)}" stroke="#bfe3ff" stroke-opacity="${Math.min(0.9, 0.3 + t)}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${H(`M${x - sd * 5},${y0 + L}`).slice(1).split(",")[0]}" cy="${H(`M${x - sd * 5},${y0 + L}`).slice(1).split(",")[1]}" r="4" fill="#d8efff" fill-opacity="${Math.min(0.9, 0.3 + t)}"/>`; } }
    if (mouth === "grin") { const md = H("M-22,34 C-10,38 10,38 22,34 C20,52 12,60 0,60 C-12,60 -20,52 -22,34 Z"), mc = id("clip"); s += `<g id="${id("boca_grin")}"><path d="${md}" fill="${M.mouth}"/><clipPath id="${mc}"><path d="${md}"/></clipPath><g clip-path="url(#${mc})"><path d="${H("M-24,32 L24,32 L24,43 C10,46 -10,46 -24,43 Z")}" fill="#fff"/><path d="${H(ell(0, 57, 11, 6))}" fill="${M.tongue}"/></g><path d="${md}" fill="none" stroke="${M.mouth}" stroke-width="2.2" stroke-linejoin="round"/></g>`; }
    else if (mouth === "o") s += `<path d="${H(ell(0, 44, 8, 10))}" fill="${M.mouth}"/>`;
    else s += `<path id="${id("boca_" + mouth)}" d="${H(mouth === "press" ? "M-14,42 Q0,40 14,42" : mouth === "sad" ? "M-15,48 Q0,37 15,48" : mouth === "wobble" ? "M-16,46 Q-8,40 0,44 Q8,40 16,46" : "M-17,38 Q0,51 17,38")}" stroke="${M.mouth}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  }
  if (M.hairStyle && M.hairStyle !== "cacheado") s += hairStyled(back ? "back" : "front", H, M);
  else {
  // cabelo: nuvem simétrica; de frente desce até o alto das orelhas com curva; de costas cobre a cabeça toda até a nuca
  const half = back ? [[-72, 4, 11], [-77, -20, 15], [-76, -50, 19], [-64, -80, 22], [-44, -100, 24], [-16, -110, 25]] : [[-71, -34, 12], [-76, -56, 17], [-66, -80, 21], [-46, -99, 23], [-17, -109, 25]];
  const cloud = [...half, ...half.map(([x, y, r]) => [-x, y, r])];
  const cap = back ? "M-72,8 C-88,-60 -62,-120 0,-120 C62,-120 88,-60 72,8 C68,32 58,46 40,52 C20,58 -20,58 -40,52 C-56,46 -68,32 -72,8 Z"
    : "M-72,-28 C-70,-42 -62,-50 -50,-52 C-30,-58 30,-58 50,-52 C62,-50 70,-42 72,-28 L78,-34 C90,-80 62,-120 0,-120 C-62,-120 -90,-80 -78,-34 Z";
  const fringe = back ? [[-60, 42, 12], [-38, 54, 13], [-13, 58, 13], [13, 58, 13], [38, 54, 13], [60, 42, 12], [-68, 24, 11], [68, 24, 11]] : [[-52, -52, 12], [-32, -56, 13], [-11, -57, 13], [11, -57, 13], [32, -56, 13], [52, -52, 12], [-66, -38, 9], [66, -38, 9]];
  const parts = [...C(cloud), H(cap), ...C(fringe)];
  s += fused("cabelo", parts, { ...M.hair, sh: M.hair.base }, { s: 0 });
  const HCc = (l) => l.map(([x, y, r]) => ({ c: add(headC, [x, y]), r }));
  const IN = (l) => l.map(([x, y, r, li]) => [headC[0] + x, headC[1] + y, r, li]);
  s += hairDeco(HCc(cloud), add(headC, [0, back ? -30 : -44]), M, { inner: IN(back ? [[-30, -60, 22, 0], [20, -40, 22, 0], [-20, 0, 21, 0], [34, 14, 19, 0], [30, -84, 19, 1], [-4, -92, 19, 1]] : [[-30, -80, 19, 0], [10, -84, 19, 0], [-52, -66, 15, 0], [38, -84, 16, 1]]) });
  }
  s += `</g>`;
  // tronco inclinado para a frente (corrida): de costas/de frente isso aparece como tronco mais curto e cabeça mais baixa
  const k = pz.leanFwd ?? 0;
  if (k) { const sy = 1 - 0.09 * k, hy = hip[1], drop = 330 * 0.09 * k + 12 * k;
    s = s.slice(0, iNeck) + `<g transform="translate(0 ${f2(hy)}) scale(1 ${f2(sy)}) translate(0 ${f2(-hy)})">` + s.slice(iNeck, iHead) + `</g><g transform="translate(0 ${f2(drop)})">` + s.slice(iHead) + `</g>`; }
  return s;
}
