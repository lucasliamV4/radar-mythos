// Football Mythos — vídeo 5 · Dortmund 22-23 · Bellingham. 1080×1920, 24 fps, 720 quadros, 120 BPM.
import { BZ, blurG, f2, E, clamp, spring, rng, LIME, svgFrame, makeText, vig, flashRect, flashAt, emblemEnd, who, crowd, T, ballSvg, confetti, sitSide, runPose, PZ, REST, X0, HIP0, characterOrdered, resetIds } from "./fmkit.mjs";
import { castOf } from "./casts.mjs";
const C = castOf("v5_dortmund");
export const PLANES = [[0, 72], [72, 216], [216, 312], [312, 480], [480, 600], [600, 720]];
export const TEXT = [["He couldn't play the biggest game of his life.", 4], ["2022-23: a 19-year-old ran the league.", 3], ["Final day. Beat Mainz and they're champions.", 5],
  ["He was injured. He could only watch.", 4], ["2–2. Bayern won it in the 89th minute.", 4], ["Weeks later, he left for Madrid.", 3]];
const text = makeText(TEXT);
export let P3DIR = null; export const setP3 = (d) => { P3DIR = d; };
const YW = ["#e8cf00", "#d9c200", "#141414", "#e8cf00", "#c4ae00", "#2a2a2a"];
let satN = 0; const sat = (v, content) => (v >= 0.99 ? content : `<filter id="sat_${satN++}"><feColorMatrix type="saturate" values="${f2(v)}"/></filter><g filter="url(#sat_${satN - 1})">${content}</g>`);
const SHADE = `<linearGradient id="sh5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d" stop-opacity="0.9"/><stop offset="1" stop-color="#07090d" stop-opacity="0"/></linearGradient><rect width="1080" height="880" fill="url(#sh5)"/>`;

// muro amarelo pulando (Südtribüne), banco de reservas, faixa no joelho
const wall = (l, jump = 1, y = 540, h = 820) => `<rect width="1080" height="1920" fill="#120f05"/><rect y="${y - 40}" width="1080" height="${h + 80}" fill="#1c1806"/>` + crowd(-20, y, 1120, h, YW, 55, l, jump, 11, 30);
function bench(y, empty = false) {
  return `<rect x="-40" y="${y - 230}" width="1160" height="40" fill="#2a2f38"/><rect x="-40" y="${y - 190}" width="1160" height="150" fill="#1b1f27" fill-opacity="0.9"/>` +
    `<rect x="-40" y="${y - 60}" width="1160" height="60" rx="8" fill="#3a404c"/><rect x="-40" y="${y - 60}" width="1160" height="12" fill="#596172"/><rect x="-40" y="${y}" width="1160" height="40" fill="#14171d"/>`;
}
function bandageAt(pose, M, x, y, s) { // faixa branca no joelho de perto
  resetIds(); const j = characterOrdered(pose, M).joints, k = j.lN.knee, hx = pose.hip[0];
  const cx = x + (k[0] - hx) * s, cy = y + (k[1] - 1560) * s;
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})"><rect x="-30" y="-26" width="60" height="52" rx="16" fill="#f4f4f0" stroke="#b9bec8" stroke-width="3"/>` +
    [-12, 0, 12].map((d) => `<path d="M-28,${d} L28,${d + 4}" stroke="#c9ced8" stroke-width="2.4"/>`).join("") + `</g>`;
}
function seated(l, t, x, y, s, blur = 0) {
  const br = Math.sin((2 * Math.PI * t) / 3);
  const pose = sitSide(X0, { headRot: 18 + 4 * br, upN: 30, foreN: -70, upF: 24, foreF: -64, face: { mouth: "press", brow: 0.9, look: [3, -1] }, dy: br * 2 });
  const g = who("side", pose, C.bellingham, x, y, s, { shadow: false }) + bandageAt(pose, C.bellingham, x, y, s);
  return blur ? blurG(blur, g) : g;
}

// ---------------- plano 1 · no banco, de costas para nós; à frente o muro amarelo pulando ----------------
function plane1(l, t) {
  const push = 1 + 0.05 * BZ.drift(clamp(l / 72));
  let s = `<g transform="translate(540 900) scale(${f2(push)}) translate(-540 -900)">` + wall(l, 1) + `</g>`;
  s += bench(1700) + seated(l, t, 330, 1700, 0.95, 2.2);
  return s + SHADE + vig() + text(0, l + 40, { style: "blur", size: 104 });
}

// ---------------- plano 2 · a temporada: desarme, arrancada, comemoração (cortes na batida) ----------------
const SLIDE = PZ({ hip: [X0, HIP0 + 170], lean: -38, footN: [X0 + 300, 1530], footNAng: -50, footF: [X0 + 70, 1536], upN: -110, foreN: -30, upF: 70, foreF: -40, handN: "open", handF: "open", headRot: 18, face: { mouth: "press", brow: -0.8, look: [3, 3] } });
function plane2(l, t) {
  const c = Math.min(2, Math.floor(l / 48)), lc = l - c * 48;
  let s = "";
  const par = (k) => `<g transform="translate(${f2(-lc * 6 * k)} 0)">` + wall(l, 1, 440, 580) + `</g>`;
  if (c === 0) { // desarme: ele entra deslizando e tira a bola do adversário
    s += par(1) + `<rect y="1020" width="1080" height="900" fill="#2f6f2c"/>`;
    const u = BZ.out(clamp(lc / 20)), x = 1180 - 640 * u;
    s += who("side", runPose((2 * Math.PI * lc) / 14, X0, { lean: 10 }), C.mainz1, 380 - lc * 2, 1700, 0.8, { mirror: true });
    s += who("side", lc < 8 ? runPose((2 * Math.PI * lc) / 12, X0, { lean: 14 }) : SLIDE, C.bellingham, x, 1730, 0.85, { mirror: true });
    const bx = lc < 14 ? 300 - lc * 2 : 300 - 28 - (lc - 14) * 22, by = 1700 - 40 * 0.8;
    s += ballSvg([bx, by], 36, -lc * 30);
  } else if (c === 1) { // arrancada com a bola, câmera acompanhando
    s += par(2.2) + `<rect y="1020" width="1080" height="900" fill="#2f6f2c"/>`;
    for (let i = 0; i < 8; i++) { const y = 1100 + i * 100; s += `<path d="M${f2(1200 - ((lc * 50 + i * 170) % 1500))},${y} l-180,0" stroke="#ffffff" stroke-opacity="0.25" stroke-width="4"/>`; }
    s += who("side", runPose((2 * Math.PI * lc) / 11, X0, { lean: 16 }), C.bellingham, 500, 1760, 0.95);
    s += ballSvg([500 + 92 * 0.95 + 8 * Math.sin(lc * 0.9), 1760 - 46 * 0.95], 44, lc * 25);
  } else { // comemoração de frente, braços abertos, pulo
    const up = spring(clamp(lc / 18), 2.4, 0.55), jump = Math.max(0, Math.sin(lc * 0.26)) * 40;
    s += wall(l, 1.6, 440, 580) + `<rect y="1020" width="1080" height="900" fill="#2f6f2c"/>`;
    s += who("front", { bob: -jump, armL: [20 + 80 * up, 8], armR: [20 + 80 * up, 8], handL: "fist", handR: "fist", face: { eyes: "happy", mouth: "grin", brow: 1 } }, C.bellingham, 540, 1880, 1.0);
    s += confetti(lc, ["#fde100", "#141414"], 22, 60, 1.2);
  }
  return s + SHADE + vig() + text(1, l - 6, { style: "ink", size: 108 });
}

// ---------------- plano 3 · tabela: Dortmund em 1º, 2 pontos à frente do Bayern ----------------
const TABLE = [["1", "DORTMUND", "70"], ["2", "BAYERN", "68"], ["3", "LEIPZIG", "63"], ["4", "UNION BERLIN", "59"]];
function plane3(l, t) {
  const push = 1 + 0.1 * (0.7 * clamp(l / 96) + 0.3 * BZ.drift(clamp(l / 96)));
  let s = `<rect width="1080" height="1920" fill="#0b0c10"/><ellipse cx="${f2(540 + 120 * Math.sin(t * 0.8))}" cy="1150" rx="700" ry="600" fill="#fde100" fill-opacity="0.07"/><g transform="translate(540 1150) scale(${f2(push)}) translate(-540 -1150)">`;
  s += T(120, 860, "BUNDESLIGA · BEFORE THE FINAL DAY", 40, { w: 700, fill: "#9aa0ab", italic: false, font: "Inter, sans-serif", ls: 2 });
  TABLE.forEach(([pos, name, pts], i) => { const y = 920 + i * 150, a = BZ.out(clamp((l - 6 - i * 8) / 14)), hl = i === 0 ? BZ.io(clamp((l - 44) / 12)) : 0;
    s += `<g opacity="${f2(a)}" transform="translate(${f2((1 - a) * 60)} 0)"><rect x="100" y="${y}" width="880" height="124" rx="16" fill="${hl > 0 ? "#fde100" : "#171a22"}" fill-opacity="${f2(hl > 0 ? 0.15 + 0.85 * hl : 1)}"/>` +
      T(150, y + 86, pos, 62, { w: 900, fill: hl > 0.5 ? "#141414" : "#ffffff" }) + T(240, y + 86, name, 62, { w: 800, fill: hl > 0.5 ? "#141414" : "#ffffff" }) + T(930, y + 86, pts, 62, { anchor: "end", w: 900, fill: hl > 0.5 ? "#141414" : LIME }) + `</g>`; });
  s += `</g>`;
  return s + vig() + text(2, l - 4, { style: "wipe", size: 104 });
}

// ---------------- plano 4 · campo 3D: Mainz 1–0, pênalti defendido, Mainz 2–0; corte para ele no banco ----------------
function plane4(l, t) {
  let s;
  if (l < 144) { s = P3DIR ? `<image href="${P3DIR}/f${String(l).padStart(4, "0")}.png" x="0" y="0" width="1080" height="1920"/>` : `<rect width="1080" height="1920" fill="#2f6a2c"/>`;
    const g = l >= 37 ? (l >= 96 + 35 ? 2 : 1) : 0;
    s += `<g filter="url(#fmShadow)"><rect x="620" y="1660" width="340" height="96" rx="12" fill="#0a0b0d" fill-opacity="0.85"/>` + T(790, 1728, `BVB 0–${g} M05`, 52, { anchor: "middle", w: 800 }) + `</g>`; }
  else { const k = BZ.out(clamp((l - 144) / 12)); s = wall(l, 0.3) + bench(1700) + `<g transform="translate(330 1700) scale(${f2(1 + 0.15 * k)}) translate(-330 -1700)">${seated(l, t, 330, 1700, 0.95)}</g>`; }
  return s + SHADE + vig() + text(3, l - 4, { style: "blur", size: 104 });
}

// ---------------- plano 5 · 2–2 no fim; ao lado, Köln 1–2 Bayern, 89'; o amarelo vira cinza ----------------
function plane5(l, t) {
  const g = 1 - BZ.io(clamp((l - 30) / 50)), push = 1 + 0.14 * (0.7 * clamp(l / 120) + 0.3 * BZ.drift(clamp(l / 120)));
  let s = `<g transform="translate(540 1080) scale(${f2(push)}) translate(-540 -1080)">` + sat(g, wall(l, 0.4 + 0.3 * g) + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.45 + 0.25 * (1 - g))}"/>`) + `</g>`;
  const a = BZ.out(clamp(l / 14)), b = BZ.out(clamp((l - 24) / 14));
  s += `<g filter="url(#fmShadow)" transform="translate(${f2(-300 * (1 - a))} 0)" opacity="${f2(a)}"><rect x="60" y="980" width="460" height="200" rx="16" fill="#0a0b0d" fill-opacity="0.92"/>` + T(290, 1050, "DORTMUND · MAINZ", 40, { anchor: "middle", w: 800, fill: "#cfd3da" }) + T(290, 1150, "2–2", 110, { anchor: "middle", w: 900, fill: "#ffffff" }) + `</g>`;
  s += `<g filter="url(#fmShadow)" transform="translate(${f2(300 * (1 - b))} 0)" opacity="${f2(b)}"><rect x="560" y="980" width="460" height="200" rx="16" fill="#0a0b0d" fill-opacity="0.92"/>` + T(790, 1050, "KÖLN · BAYERN  89'", 40, { anchor: "middle", w: 800, fill: "#cfd3da" }) + T(790, 1150, "1–2", 110, { anchor: "middle", w: 900, fill: LIME }) + `</g>`;
  s += `<path d="M540,960 L540,1200" stroke="#ffffff" stroke-opacity="${f2(0.4 * b)}" stroke-width="3"/>`;
  return s + vig() + text(4, l - 36, { style: "ink", size: 104 });
}

// ---------------- plano 6 · o banco vazio, só a faixa do joelho; o amarelo volta devagar; emblema ----------------
function plane6(l, t) {
  const g = 0.15 + 0.85 * BZ.io(clamp(l / 80)), push = 1 + 0.04 * BZ.drift(clamp(l / 96));
  let s = `<g transform="translate(540 1500) scale(${f2(push)}) translate(-540 -1500)">` + sat(g, wall(l, 0.15, 540, 820) + bench(1700)) +
    `<g transform="translate(430 1655) rotate(-8)"><rect x="-46" y="-26" width="92" height="40" rx="18" fill="#f4f4f0" stroke="#b9bec8" stroke-width="3"/><path d="M-40,-8 L40,-4 M-40,4 L40,8" stroke="#c9ced8" stroke-width="2.4"/><path d="M46,-6 C70,-4 84,8 96,22" stroke="#f4f4f0" stroke-width="10" fill="none" stroke-linecap="round"/></g></g>`;
  return s + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.35 * (1 - g))}"/>` + SHADE + vig() + text(5, l, { style: "blur", size: 110, out: 84 }) + emblemEnd(l, 96);
}

export function frame(f) {
  const t = f / 24; satN = 0; let body;
  if (f < 72) body = plane1(f, t); else if (f < 216) body = plane2(f - 72, t); else if (f < 312) body = plane3(f - 216, t);
  else if (f < 480) body = plane4(f - 312, t); else if (f < 600) body = plane5(f - 480, t); else body = plane6(f - 600, t);
  body += flashRect(flashAt(f, 72) * 0.5, "#fff6a8") + flashRect(flashAt(f, 120) * 0.35) + flashRect(flashAt(f, 168) * 0.35) + flashRect(flashAt(f, 312) * 0.6) + flashRect(flashAt(f, 456) * 0.4);
  return svgFrame(body);
}
