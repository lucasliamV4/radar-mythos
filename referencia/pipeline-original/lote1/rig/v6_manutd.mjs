// Football Mythos — vídeo 6 · Man Utd 03-04 · Ronaldo. 1080×1920, 24 fps, 720 quadros, 120 BPM.
import { BZ, blurG, f2, E, clamp, spring, rng, LIME, svgFrame, makeText, vig, flashRect, flashAt, emblemEnd, who, crowd, T, ballSvg, confetti, trophy, floodlights,
  runPose, PZ, REST, X0, HIP0, track, CROUCH, resetIds, scoped } from "./fmkit.mjs";
import { flyingJersey } from "./jersey.mjs";
import { castOf } from "./casts.mjs";
import { player } from "./chars.mjs";
import { MUN0304 } from "./kits2.mjs";
import { gk } from "./kits3.mjs";
const C = castOf("v6_manutd");
const GHOSTS = ["BEST", "CANTONA", "BECKHAM"].map((n) => player(MUN0304, { skin: "clara", hair: "escuro", style: "curto", name: n, number: "7" }));
const BOSS = player(gk("#16181d", "#16181d"), { skin: "clara", hair: "grisalho", style: "curto" });
export const PLANES = [[0, 72], [72, 216], [216, 288], [288, 432], [432, 600], [600, 720]];
export const TEXT = [["He asked for the 28.", 3], ["August 2003. An 18-year-old runs riot against United.", 4], ["A week later, he was theirs.", 3],
  ["The boss handed him the 7. Best. Cantona. Beckham.", 6], ["FA Cup final. He scored first.", 3], ["Where the 7 began.", 1]];
const text = makeText(TEXT);
const SHADE = `<linearGradient id="sh6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d" stop-opacity="0.9"/><stop offset="1" stop-color="#07090d" stop-opacity="0"/></linearGradient><rect width="1080" height="880" fill="url(#sh6)"/>`;
function stadium(l, cols, camX = 0, y = 560, h = 520) {
  let s = `<rect width="1080" height="1920" fill="#0b1220"/>` + floodlights(l, 140, 3, 0.9);
  s += `<g transform="translate(${f2(-camX * 0.35 % 60)} 0)"><rect x="-100" y="${y - 30}" width="1300" height="${h + 60}" fill="#161d2b"/>${crowd(-80, y, 1300, h, cols, 66, l, 0.6, 10, 28)}</g>`;
  s += `<rect y="${y + h + 30}" width="1080" height="${1920 - y - h - 30}" fill="#2f6f2c"/>`;
  for (let i = -6; i < 14; i++) { const x0 = i * 220 - (camX % 440); s += `<path d="M${f2(x0)},${y + h + 30} L${f2(x0 + 110)},${y + h + 30} L${f2(x0 + 170)},1920 L${f2(x0 + 30)},1920 Z" fill="#37802f"/>`; }
  return s;
}

// ---------------- plano 1 · placa de substituição com o 28; um risco verde-limão corta o número ----------------
function board28(cx, cy, s, l, strike = 0) {
  let g = `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})" filter="url(#fmShadow)"><rect x="-260" y="-170" width="520" height="340" rx="22" fill="#121418" stroke="#2c3038" stroke-width="10"/>`;
  // dígitos de LED (pontos)
  const D = { 2: ["11111", "00001", "00001", "11111", "10000", "10000", "11111"], 8: ["11111", "10001", "10001", "11111", "10001", "10001", "11111"] };
  ["2", "8"].forEach((d, k) => D[d].forEach((row, j) => [...row].forEach((c, i) => { g += `<circle cx="${-190 + k * 210 + i * 34}" cy="${-110 + j * 36}" r="13" fill="${c === "1" ? "#ff3b3b" : "#2a1212"}"${c === "1" ? ` fill-opacity="${f2(0.85 + 0.15 * Math.sin(l * 0.7 + i + j))}"` : ""}/>`; })));
  g += `<rect x="-60" y="170" width="120" height="260" rx="14" fill="#d9b48f"/>`; // mão segurando
  if (strike > 0) g += `<path d="M-250,130 L${f2(-250 + 520 * strike)},${f2(130 - 280 * strike)}" stroke="${LIME}" stroke-width="34" stroke-linecap="round"/>`;
  return g + `</g>`;
}
function plane1(l, t) {
  let s = blurG(8, stadium(l, ["#d0101e", "#f4f4f0", "#141414", "#d0101e"]));
  const strike = BZ.out(clamp((l - 18) / 12));
  s += board28(540, 1250 + 6 * Math.sin(t * 1.6), 1.25, l, strike);
  return s + SHADE + vig() + text(0, l + 40, { style: "blur", size: 120 });
}

// ---------------- plano 2 · Lisboa, agosto de 2003: ele dribla três de vermelho ----------------
const DEF = [[700, "oshea"], [1300, "gneville"], [1900, "silvestre"]];
const SPEED = (l) => 14 + 2 * Math.sin(l * 0.1);
function plane2(l, t) {
  let wx = 0; for (let i = 0; i < l; i++) wx += SPEED(i);
  const camX = wx - 420; let s = stadium(l, ["#0c7a3e", "#f6f6f2", "#0c7a3e", "#141414"], camX);
  const GY = 1760, SC = 0.82;
  // defensores: esperam, dão o bote quando ele chega e ficam para trás (desequilibrados)
  for (const [x, k] of DEF) { const d = x - wx, sx = x - camX;
    if (sx < -300 || sx > 1400) continue;
    const lunge = clamp(1 - Math.abs(d) / 160), fall = d < -40 ? clamp((-d - 40) / 140) : 0;
    const pose = d > 140 ? PZ({ ...REST, lean: 4, headRot: 6 }) : PZ({ ...CROUCH, hip: [X0, HIP0 + 20 + 30 * lunge], lean: 12 + 30 * fall, footN: [X0 - 120 * lunge, 1536], footNAng: 20 * lunge });
    s += `<g transform="rotate(${f2(-25 * fall)} ${f2(sx)} ${GY - 70})">${who("side", pose, C[k], sx + 40, GY - 70, SC * 0.88, { mirror: true })}</g>`; } // um pouco atrás dele (profundidade)
  s += who("side", runPose((2 * Math.PI * l) / 12, X0, { lean: 14 }), C.ronaldo28, 420, GY, SC);
  // bola: à frente dele; perto de cada zagueiro ele a levanta por cima do bote
  let bx = 420 + 92 * SC + 6 * Math.sin(l * 0.9), by = GY - 46 * SC;
  for (const [x] of DEF) { const d = x - wx; if (d < 120 && d > -60) { const u = clamp((120 - d) / 180); by -= 130 * Math.sin(Math.PI * u); bx += 30 * Math.sin(Math.PI * u); } }
  s += ballSvg([bx, by], 40, l * 26);
  return s + SHADE + vig() + text(1, l - 6, { style: "ink", size: 96, maxW: 860 });
}

// ---------------- plano 3 · ele gira e a camisa vira vermelha ----------------
function plane3(l, t) {
  let s = stadium(l, ["#d0101e", "#f4f4f0", "#141414", "#d0101e"], -BZ.io(clamp((l - 18) / 30)) * 200);
  const k1 = clamp((l - 16) / 9), k2 = clamp((l - 25) / 8), k3 = clamp((l - 33) / 9), X = 540, Y = 1800, S = 1.0, br = Math.sin(t * 2.4);
  let w;
  if (l < 25) w = `<g transform="translate(${X} 0) scale(${f2(1 - 0.8 * BZ.in(k1))} 1) translate(${-X} 0)">` + blurG(6 * k1 * k1, who("front", { bob: br * 2, armL: [12, 8], armR: [12, 8], face: { mouth: "smile", brow: 0.4 } }, C.ronaldo28, X, Y, S)) + `</g>`;
  else if (l < 33) w = `<g transform="translate(${X} 0) scale(${f2(0.2 + 0.8 * Math.sin(Math.PI * k2))} 1) translate(${-X} 0)">` + blurG(6 - 3 * Math.sin(Math.PI * k2), who("side", PZ({ ...REST }), k2 < 0.5 ? C.ronaldo28 : C.ronaldo, X, Y, S)) + `</g>`;
  else w = `<g transform="translate(${X} 0) scale(${f2(0.2 + 0.8 * BZ.out(k3))} 1) translate(${-X} 0)">` + blurG(6 * (1 - k3) ** 2, who("back", { bob: br * 2, armL: [16, -12], armR: [16, -12], handL: "fist", handR: "fist" }, C.ronaldo, X, Y, S)) + `</g>`;
  s += w;
  return s + SHADE + vig() + text(2, l - 34, { style: "letters", size: 110 });
}

// ---------------- plano 4 · vestiário: três 7 fantasmas; uma silhueta sem rosto entrega a camisa ----------------
function plane4(l, t) {
  const pan = BZ.io(clamp((l - 64) / 30)), push = 1 + 0.18 * (0.8 * clamp(l / 144) + 0.2 * BZ.drift(clamp(l / 144)));
  let s = `<rect width="1080" height="1920" fill="#08090c"/>`;
  let w = "";
  for (let i = 0; i < 5; i++) { const x = -40 + i * 232; w += `<rect x="${x}" y="300" width="224" height="1300" rx="6" fill="#111419" stroke="#1c2129" stroke-width="4"/><rect x="${x + 186}" y="900" width="10" height="70" rx="5" fill="#2a2f37"/>`; }
  w += `<rect x="-40" y="1600" width="1160" height="400" fill="#0b0c0f"/><path d="M490,60 L590,60 L1040,1700 L40,1700 Z" fill="url(#cone)"/>`;
  { const r = rng(17); for (let i = 0; i < 30; i++) { const x = 200 + r() * 680, y = 300 + ((r() * 1300 - l * (8 + r() * 10)) % 1300 + 1300) % 1300; w += `<circle cx="${f2(x + 10 * Math.sin(t + i))}" cy="${f2(y)}" r="${f2(1.5 + r() * 2)}" fill="#fff6e0" fill-opacity="0.35"/>`; } }
  // três 7 fantasmas, de costas, translúcidos, cada um entra numa nota
  GHOSTS.forEach((M, i) => { const a = BZ.out(clamp((l - 8 - i * 14) / 12)), fl = 0.85 + 0.15 * Math.sin(t * 3 + i);
    w += `<g opacity="${f2(0.5 * a * fl)}">` + blurG(1.4, `${who("back", { bob: 8 * Math.sin(t * 1.4 + i), armL: [10 + 3 * Math.sin(t + i), -8], armR: [10, -8] }, M, 230 + i * 310 + 12 * Math.sin(t * 0.7 + i), 1180 + 24 * Math.sin(t + i), 0.62, { shadow: false })}`) + `<rect x="${130 + i * 310}" y="700" width="200" height="500" fill="#9fc4ff" fill-opacity="0.05"/></g>`; });
  // o chefe (silhueta) entrega a camisa; ele de costas recebe
  const give = BZ.out(clamp((l - 90) / 22));
  w += `<g filter="url(#silDark)">${who("front", { armL: [12, 8], armR: [40 + 30 * give, 70 - 40 * give], handL: "relax", handR: "open" }, BOSS, 760, 1900, 1.0, { shadow: false })}</g>`;
  resetIds(); w += scoped(flyingJersey({ x: 620 - 120 * give, y: 1330 + 20 * Math.sin(t * 2), s: 0.85, rot: -6 + 6 * give, turn: 180, gold: 0, flash: 0, t, J: C.ronaldo.jersey, glow: 0.15 }));
  w += who("back", { bob: 2 * Math.sin(t * 2.4), armL: [16, -10], armR: [16 + 40 * give, 20 + 30 * give], handL: "fist", handR: "open" }, C.ronaldo, 330, 2000, 1.05);
  s += `<g transform="translate(540 ${f2(1100 + 500 * pan)}) scale(${f2(push)}) translate(-540 ${f2(-1100 - 500 * pan)}) translate(0 ${f2(-260 * pan)})">${w}</g>`;
  return s + SHADE + vig() + text(3, l - 4, { style: "blur", size: 96, maxW: 840 });
}

// ---------------- plano 5 · Cardiff, maio de 2004: cruzamento, ele sobe e cabeceia; rede ----------------
const st5 = (l) => (l < 60 ? l : l < 100 ? 60 + (l - 60) * 0.5 : 80 + (l - 100)); // câmera lenta na cabeçada
const JUMP = (h) => PZ({ hip: [X0, HIP0 - h], lean: -14, footN: [X0 + 30, 1536 - h - 70], footF: [X0 - 70, 1536 - h - 30], footNAng: 30, footFAng: 50, upN: -120, foreN: -40, upF: 70, foreF: -50, handN: "fist", handF: "open", headRot: 22, face: { mouth: "press", brow: -1, look: [3, -3] } });
const head5 = track([[0, PZ({ ...REST })], [6, PZ({ ...CROUCH })], [12, JUMP(80), "out"], [22, JUMP(160), "out"], [30, JUMP(150)], [40, JUMP(40), "in"], [46, PZ({ ...CROUCH })], [60, PZ({ ...REST, face: { eyes: "happy", mouth: "grin", brow: 1 } })]]);
function plane5(l, t) {
  const s5 = st5(l), camX = 0;
  let s = stadium(l, ["#d0101e", "#f4f4f0", "#16307a", "#d0101e", "#f4f4f0"], camX + s5 * 2, 520, 520);
  const GY = 1780, SC = 0.95, RX = 520;
  // gol à direita
  s += `<path d="M960,${GY} L960,${GY - 520} L1080,${GY - 480}" fill="none" stroke="#f7f7f4" stroke-width="16"/>`;
  const net = s5 >= 74 ? 40 * Math.exp(-(s5 - 74) / 5) : 0;
  for (let i = 0; i < 9; i++) s += `<path d="M960,${GY - 520 + i * 60} Q${f2(1020 + net)},${GY - 500 + i * 60} 1080,${GY - 480 + i * 58}" stroke="#eef3f7" stroke-opacity="0.4" stroke-width="2" fill="none"/>`;
  // zagueiro do Millwall subindo atrasado
  const dj = Math.max(0, Math.sin(clamp((s5 - 50) / 24) * Math.PI)) * 110;
  s += who("side", JUMP(dj), C.cahill, RX + 300, GY - 60, SC * 0.82, { mirror: true }); // atrás dele, subindo atrasado
  // ele: corre, salta (pico em s5 = 66), cabeceia, cai e comemora
  const p = s5 < 44 ? runPose((2 * Math.PI * s5) / 12, X0, { lean: 12 }) : head5(s5 - 44);
  const x = RX - 260 + 260 * BZ.soft(clamp(s5 / 50));
  s += who("side", p, C.ronaldo, x, GY, SC);
  // bola: cruzamento da esquerda (arco) até a cabeça no s5 = 66, depois vai para a rede (s5 = 74)
  const headPt = [x + 40 * SC, GY - (1560 - 713) * SC - 70 * SC]; // testa no pico do salto
  let b;
  if (s5 < 66) { const u = clamp((s5 - 30) / 36), a = [-80, 900]; b = [a[0] + (headPt[0] - a[0]) * u, a[1] + (headPt[1] - a[1]) * u - 260 * Math.sin(Math.PI * u)]; }
  else if (s5 < 74) { const u = (s5 - 66) / 8; b = [headPt[0] + (1000 - headPt[0]) * u, headPt[1] + (GY - 300 - headPt[1]) * u]; }
  else { const u = clamp((s5 - 74) / 14); b = [1000 + 20 * u, GY - 300 + 250 * u * u]; }
  if (s5 > 28) s += ballSvg(b, 38, s5 * 24);
  return s + SHADE + vig() + text(4, l - 100, { style: "wipe", size: 112 });
}

// ---------------- plano 6 · o time ergue a FA Cup; papel picado; emblema ----------------
function plane6(l, t) {
  const up = spring(clamp((l - 6) / 28), 2.2, 0.6), rise = 140 * (1 - BZ.out(clamp(l / 48)));
  let s = `<rect width="1080" height="1920" fill="#0a0a12"/><ellipse cx="540" cy="900" rx="760" ry="900" fill="#d0101e" fill-opacity="0.2"/>`;
  s += `<g transform="translate(0 ${f2(rise + 160)})">`;
  const team = [[170, C.scholes, 150, 40], [355, C.vnistelrooy, 40, 150], [725, C.gneville, 150, 160], [910, C.giggs, 160, 30]];
  for (const [x, M, a, b] of team) s += who("front", { bob: -5 * up, armL: [10 + (a - 10) * up, 15], armR: [10 + (b - 10) * up, 15], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, M, x, 2000, 1.0, { shadow: false });
  s += trophy(540, 1165 - 110 * up, 1.5, "#e9edf2", "#ffffff", "#7a8594"); // a base da taça nas mãos dele
  s += who("front", { bob: -8 * up, armL: [10 + 158 * up, 6], armR: [10 + 158 * up, 6], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.ronaldo, 540, 2010, 1.12, { shadow: false }) + `</g>`;
  s += confetti(l, ["#d0101e", "#f4f4f0", "#141414"], 31, 110, 1);
  return s + SHADE + vig() + text(5, l - 8, { style: "blur", size: 130, out: 86 }) + emblemEnd(l, 96);
}

export function frame(f) {
  const t = f / 24; let body;
  if (f < 72) body = plane1(f, t); else if (f < 216) body = plane2(f - 72, t); else if (f < 288) body = plane3(f - 216, t);
  else if (f < 432) body = plane4(f - 288, t); else if (f < 600) body = plane5(f - 432, t); else body = plane6(f - 600, t);
  body += flashRect(flashAt(f, 72) * 0.5) + flashRect(flashAt(f, 288) * 0.6) + flashRect(flashAt(f, 432) * 0.5) + flashRect(flashAt(f, 600) * 0.6, "#ffe1e1");
  return svgFrame(body);
}
