// Football Mythos · formato "história afetiva" — Maracanazo 1950 (PART 1; a Part 2 é o Pelé)
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, sat, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng, spring, board } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { fans, ROWS_FAR } from "./torcida.mjs";

const NAR = "/work/animador/lote3/narr";
const SEG = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).maracanazo, TXT = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).maracanazo;
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
export const N = q(59.45) + 36;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: N - 50, loopAt: N, virada: q(29.1), silence: [q(53.5), q(54.2)] };
export const FREEZE = [];
export const HOLDS = [[q(37.0), q(39.0)], [q(52.2), q(54.3)], [q(54.3), N]];
const P6 = castL1Plain("p6_pele"), P9 = castL1Plain("p9_maracanazo");
const AD = { head: 0.82, arm: 1.15, sx: 1.06, sy: 1.22, adult: 1 }, adult = (M, o = {}) => ({ ...M, ...o, build: AD });
const bare = (M) => ({ ...M, boot: { base: M.skin.base, line: M.skin.line, rim: M.skin.rim, rimo: 0.3, shc: M.skin.shc, sho: 0.3, sole: M.skin.sh }, sock: { base: M.skin.base, sh: M.skin.sh, line: M.skin.line, band: M.skin.base } });
const HOME = { sock: { base: "#2a2a30", sh: "#22222a", line: "#111", band: "#2a2a30" }, boot: { base: "#5a3a22", line: "#2a1a10", rim: "#8a5a3a", rimo: 0.3, shc: "#000", sho: 0.3, sole: "#2a1a10" } };
const C = { dico: bare(P6.dico), dad: adult(P6.dad, { beard: "barba", ...HOME }), viz1: adult(P6.viz1, { beard: "bigode", ...HOME }), viz2: adult(P6.viz2, HOME), bra2x: 0, bra1: adult(P9.bra1, { beard: "bigode" }), bra2: adult(P9.bra2, { beard: "bigode" }), gkb: adult(P9.gkb, { beard: "rala" }), ghiggia: adult(P9.ghiggia), uru: adult(P9.uru) };
// ---------- traço "memória": doodle quente (tremor de linha a cada 3 quadros + sépia + papel) ----------
let ddN = 0;
export let DOODLE = 0;
function doodle(f, content, warm = 1) {
  if (process.env.FM_POST) { DOODLE = warm; return content; }
  const id = `dd${ddN++}`, seed = Math.floor(f / 3) % 6;
  return `<filter id="${id}" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="tex/disp${seed}.png" x="0" y="0" width="1080" height="1920" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>` +
    `<feColorMatrix in="d" type="matrix" values="${f2(1 - 0.12 * warm)} ${f2(0.18 * warm)} ${f2(0.06 * warm)} 0 ${f2(0.03 * warm)}  ${f2(0.1 * warm)} ${f2(0.92)} ${f2(0.04 * warm)} 0 ${f2(0.015 * warm)}  ${f2(0.06 * warm)} ${f2(0.12 * warm)} ${f2(0.74 + 0.1 * (1 - warm))} 0 0  0 0 0 1 0"/></filter>` +
    `<g filter="url(#${id})">${content}</g>` + paper(f);
}
const paper = (f) => `<image href="tex/paper${Math.floor(f / 3) % 4}.png" x="0" y="0" width="1080" height="1920" opacity="0.7"/>`;

// ---------- legenda queimada (todas as falas) ----------
function caption(f, low = false) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 0; i < SEG.length; i++) {
    const a = q(SEG[i][0]) - 2, b = i + 1 < SEG.length ? Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3) : q(SEG[i][1]) + 10;
    if (f >= a && f < b) { const t = TXT[i].replace(/\s+/g, " ").replace(/…(?=\S)/g, "… ").replace(/"/g, "“").replace(/“$/, "”");
      return text(t.toUpperCase(), 99, f - a, { size: 84, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 }); }
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="420" fill="url(#bandT)"/>`;
const BAND = `<linearGradient id="bandB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient><rect y="1040" width="1080" height="300" fill="url(#bandB)"/>`;

// ---------- cenário 1950: sala da casa ----------
function room(l, o = {}) {
  const gold = o.gold ?? 0;
  let s = `<rect width="1080" height="1920" fill="${gold ? "#d9a45a" : "#b98a52"}"/><rect y="1480" width="1080" height="440" fill="#7a5233"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="0" y="${1500 + i * 48}" width="1080" height="3" fill="#5e3e26" fill-opacity="0.6"/>`;
  s += `<rect x="640" y="520" width="300" height="420" fill="${gold ? "#ffe7a8" : "#f3d9a0"}" stroke="#5e3e26" stroke-width="16"/><rect x="784" y="520" width="12" height="420" fill="#5e3e26"/><rect x="640" y="720" width="300" height="12" fill="#5e3e26"/>`;
  s += `<path d="M640,940 L560,1480 L1080,1480 L1080,1300 L940,940 Z" fill="#fff2c8" fill-opacity="${f2(0.12 + 0.25 * gold)}"/>`;
  if (o.photo) s += `<g transform="translate(150 560)"><rect width="230" height="290" fill="#3e2a1a"/><rect x="14" y="14" width="202" height="262" fill="#f1e3c4"/>` + `<g transform="translate(14 14)"><clipPath id="phc"><rect width="202" height="262"/></clipPath><g clip-path="url(#phc)">` + who("front", { face: { mouth: "smile" }, armL: [8, 6], armR: [24, 30] }, C.dad, 70, 330, 0.36) + who("front", { face: { mouth: "smile" }, armL: [24, 30], armR: [8, 6] }, C.dico, 150, 330, 0.27) + `</g></g></g>`;
  return s;
}
function table(x, y, w = 360) { return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="#6b4424" stroke="#3e2a1a" stroke-width="5"/><rect x="${x - w / 2 + 24}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/><rect x="${x + w / 2 - 42}" y="${y + 26}" width="18" height="${1500 - y}" fill="#4e3220"/>`; }
function radio(x, y, s = 1, glow = 1, l = 0) {
  const g = 0.55 + 0.15 * Math.sin(l * 0.4) * glow;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="170" ry="16" fill="#000" fill-opacity="0.25"/><path d="M-150,0 L-150,-170 Q-150,-250 0,-250 Q150,-250 150,-170 L150,0 Z" fill="#8a5630" stroke="#3e2410" stroke-width="8"/>` +
    `<path d="M-115,-20 L-115,-160 Q-115,-215 0,-215 Q115,-215 115,-160 L115,-20 Z" fill="#d7b57a" stroke="#3e2410" stroke-width="5"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M${-95 + i * 38},-35 L${-95 + i * 38},-170" stroke="#8a5630" stroke-width="7"/>`).join("") +
    `<rect x="-80" y="-60" width="160" height="34" rx="8" fill="#ffd36b" fill-opacity="${f2(g)}" stroke="#3e2410" stroke-width="4"/><circle cx="-110" cy="-10" r="0" /><circle cx="-60" cy="22" r="18" fill="#5e3a1e"/><circle cx="60" cy="22" r="18" fill="#5e3a1e"/></g>`;
}
function chair(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-232" width="190" height="22" rx="5" fill="#5a3a22"/><rect x="-118" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="50" y="-210" width="16" height="210" fill="#4a2f1c"/><rect x="-130" y="-560" width="20" height="350" fill="#4a2f1c"/></g>`; }
// close do rosto (de frente): cabeça centrada em (x, hy)
const face = (M, fc, x, hy, s, o = {}) => who("front", { face: fc, armL: [8, 6], armR: [8, 6], headRot: o.rot ?? 0, bob: 0 }, M, x, hy + 700 * s, s, { close: true });
const sock = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${f2(rot)}) scale(${s})"><circle r="46" fill="#cfc2a6" stroke="#5e4a2a" stroke-width="6"/><path d="M-40,-14 Q0,-30 40,-12 M-44,12 Q0,-4 42,16 M-20,-42 Q-6,0 -18,44" stroke="#8a7650" stroke-width="5" fill="none"/><path d="M30,-34 q22,-16 30,-2 q-10,8 -24,10" fill="#cfc2a6" stroke="#5e4a2a" stroke-width="5"/></g>`;

function shMara(l, o = {}) { const c = camBlock(l, 72, [{ s0: 1.0, s1: 1.06 }], 540, 1000);
  // o Maracanã visto do alto: o anel da arquibancada lotada e parada, o campo vazio
  let s = `<rect width="1080" height="1920" fill="#d9ccb0"/><ellipse cx="540" cy="1020" rx="700" ry="470" fill="#8c8474" stroke="#4e463a" stroke-width="8"/>`;
  s += `<clipPath id="mrR"><path d="M-160,1020 a700,470 0 1,0 1400,0 a700,470 0 1,0 -1400,0 Z M150,1020 a390,240 0 1,1 780,0 a390,240 0 1,1 -780,0 Z" clip-rule="evenodd"/></clipPath><g clip-path="url(#mrR)">`;
  for (let r = 0; r < 26; r++) { const R = rng(70 + r), rx = 400 + r * 12, ry = 248 + r * 8.6; for (let a = 0; a < 90; a++) { const t = (a / 90) * 2 * Math.PI + R() * 0.05; s += `<circle cx="${f2(540 + rx * Math.cos(t))}" cy="${f2(1020 + ry * Math.sin(t))}" r="4.5" fill="${["#efe9dc", "#bcb4a2", "#d8d2c2", "#6e665a"][(a + r) % 4]}"/>`; } }
  s += `</g><ellipse cx="540" cy="1020" rx="390" ry="240" fill="none" stroke="#4e463a" stroke-width="7"/><ellipse cx="540" cy="1020" rx="360" ry="215" fill="#8a9a62"/>`;
  s += `<rect x="290" y="890" width="500" height="260" fill="none" stroke="#f4efe2" stroke-width="5"/><path d="M540,890 L540,1150" stroke="#f4efe2" stroke-width="5"/><ellipse cx="540" cy="1020" rx="52" ry="34" fill="none" stroke="#f4efe2" stroke-width="5"/>`;
  s += `<ellipse cx="540" cy="1020" rx="700" ry="470" fill="none" stroke="#4e463a" stroke-width="14"/>`;
  return doodle(l, c.open + (o.silent ? sat(0.45, s) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.2"/>` : s) + c.close, 1.4); }
function street(l, dusk = 0) {
  let s = `<linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk ? "#3b3260" : "#f3c27a"}"/><stop offset="1" stop-color="${dusk ? "#e08a5a" : "#f8e2b4"}"/></linearGradient><rect width="1080" height="1920" fill="url(#stSky)"/>`;
  if (dusk) for (let i = 0; i < 26; i++) { const R = rng(400 + i); s += `<circle cx="${f2(R() * 1080)}" cy="${f2(250 + R() * 600)}" r="${f2(2 + R() * 3)}" fill="#fff" fill-opacity="${f2(0.4 + 0.5 * Math.abs(Math.sin(l * 0.1 + i)))}"/>`; }
  for (let i = 0; i < 5; i++) s += `<rect x="${-40 + i * 240}" y="${900 + (i % 2) * 40}" width="210" height="${330 - (i % 2) * 40}" fill="${["#e7c48e", "#d9a873", "#efd3a3"][i % 3]}" stroke="#7a5233" stroke-width="6"/><path d="M${-50 + i * 240},${905 + (i % 2) * 40} L${65 + i * 240},${820 + (i % 2) * 40} L${180 + i * 240},${905 + (i % 2) * 40}" fill="#a8583a" stroke="#6b3a24" stroke-width="6"/>`;
  s += `<rect y="1230" width="1080" height="690" fill="#c99560"/>` + Array.from({ length: 14 }, (_, i) => { const R = rng(90 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1280 + R() * 600)}" rx="${f2(20 + R() * 40)}" ry="6" fill="#a87a48" fill-opacity="0.6"/>`; }).join("");
  return s;
}

// ---------- cenários próprios ----------
const SEP = { cols: ["#e9e2d0", "#c9bfa6", "#a89d84", "#f4efe2"], sky: ["#cdbf9f", "#efe5cc"], night: false, standCol: "#8c8474", grass: "#7f8a5a" };
const bunting = (l, y, n = 12) => { let s = `<path d="M-20,${y} Q540,${y + 60} 1100,${y}" stroke="#5e4a2a" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < n; i++) { const x = -20 + (i + 0.5) * (1120 / n), yy = y + 60 * (1 - Math.pow((x - 540) / 560, 2)) * 0.95 + 4 * Math.sin(l * 0.2 + i); s += `<path d="M${f2(x - 26)},${f2(yy)} L${f2(x + 26)},${f2(yy)} L${f2(x)},${f2(yy + 52)} Z" fill="${["#2f8a4a", "#f2cf1a", "#f4f4f0", "#2a5aa8"][i % 4]}" stroke="#5e4a2a" stroke-width="3"/>`; } return s; };
// 0 · gancho: a rua enfeitada para a festa, ninguém ainda — a festa pronta
function shHook(l) { const c = l < 52 ? camBlock(l, 52, [{ s0: 1.04, s1: 1.09 }], 540, 1200) : camBlock(l - 52, q(4.6) - 52, [{ s0: 1.25, s1: 1.32 }], 540, 1450);
  let s = street(l) + bunting(l, 520) + bunting(l + 9, 760, 10);
  s += who("front", { bob: 0, armL: [160, 10], armR: [150, 20], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, C.viz1, 200, 1760, 0.75) + who("front", { bob: -6 * Math.abs(Math.sin(l * 0.25)), armL: [120, 30], armR: [40, 20], handL: "open", face: { mouth: "smile", look: [-3, -3] } }, C.dad, 880, 1780, 0.75);
  s += `<g transform="translate(540 1500)"><rect x="-190" y="-40" width="380" height="30" rx="6" fill="#6b4424" stroke="#3e2a1a" stroke-width="5"/><path d="M-120,-40 L-100,-120 L100,-120 L120,-40 Z" fill="#f4efe2" stroke="#5e4a2a" stroke-width="5"/><path d="M-100,-90 L100,-90" stroke="#2f8a4a" stroke-width="10"/><path d="M-60,-120 L-60,-150 M0,-120 L0,-158 M60,-120 L60,-150" stroke="#f2cf1a" stroke-width="8" stroke-linecap="round"/><rect x="-170" y="-10" width="12" height="160" fill="#4e3220"/><rect x="158" y="-10" width="12" height="160" fill="#4e3220"/></g>`;
  for (let i = 0; i < 6; i++) { const R = rng(30 + i), x = 120 + R() * 840; s += `<g transform="translate(${f2(x)} ${f2(1700 + R() * 120)})"><rect x="-6" y="-80" width="12" height="80" fill="#b24a3a" stroke="#5e2a1e" stroke-width="3"/><path d="M0,-80 L0,-96" stroke="#5e4a2a" stroke-width="3"/></g>`; }
  return doodle(l, c.open + s + c.close); }
// 1 · Rio, 16/07/1950: o Maracanã visto do alto (cheio, vivo)
function shRio(l) { return shMara(l).replace(/fill="\#6e665a"/g, 'fill="#efe9dc"'); }
// 2 · "Brazil only need a draw." — o placar
function shDraw(l) { const c = camBlock(l, q(10.8) - q(8.3), [{ s0: 1.0, s1: 1.05 }], 540, 1000);
  return doodle(l, c.open + stadium(l, { ...SEP, y0: 300, h: 900, jump: 0.3 }) + `<g transform="translate(0 ${f2(30 * (1 - BZ.out(clamp(l / 12))))})">` + board(220, 960, "BRA", "0–0", "URU", { w: 640, h: 140, fs: 70 }) +
    `<text x="540" y="1200" text-anchor="middle" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="64" fill="#f4efe2" stroke="#3e2a1a" stroke-width="6" paint-order="stroke">A DRAW = CHAMPIONS</text></g>` + c.close, 1.3); }
// 3 · "Nearly two hundred thousand": a arquibancada pulando
function shCrowd(l) { const c = camBlock(l, q(14.7) - q(10.8), [{ s0: 1.0, s1: 1.08, y0: 40, y1: -20 }], 540, 960);
  return doodle(l, c.open + stadium(l, { ...SEP, y0: 200, h: 1300, jump: 1.0 }) + c.close, 1.3); }
// 4 · o jornal da manhã: "Estes são os campeões do mundo" (O Mundo, 16/07/1950)
function shPaper(l) { const c = camBlock(l, q(18.4) - q(14.7), [{ s0: 1.0, s1: 1.07 }], 540, 960), r = -4 + 2 * BZ.out(clamp(l / 30));
  let s = `<rect width="1080" height="1920" fill="#6b4424"/><g transform="translate(0 150) rotate(${f2(r)} 540 960)"><rect x="130" y="380" width="820" height="1160" fill="#efe7d4" stroke="#8a7650" stroke-width="6"/>`;
  s += `<text x="540" y="500" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="86" fill="#2a2018">O MUNDO</text><rect x="170" y="530" width="740" height="6" fill="#2a2018"/>`;
  s += `<text x="540" y="640" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="74" fill="#2a2018">ESTES SÃO OS CAMPEÕES</text><text x="540" y="720" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="74" fill="#2a2018">DO MUNDO</text>`;
  s += `<rect x="190" y="770" width="700" height="420" fill="#bdb29a" stroke="#6e6450" stroke-width="4"/>`;
  for (let i = 0; i < 6; i++) s += who("front", { bob: 0, armL: [8, 6], armR: [8, 6], face: { mouth: "smile" } }, i % 2 ? C.bra2 : C.bra1, 260 + i * 112, 1300, 0.3, { shadow: false, filter: "silDark" });
  for (let i = 0; i < 6; i++) s += `<rect x="190" y="${1220 + i * 46}" width="${700 - (i % 3) * 90}" height="16" fill="#8a7e66"/>`;
  return doodle(l, c.open + s + `</g>` + c.close, 1.1); }
// 5 · RITUAL: todo rádio ligado — a mesma sala (é o enquadramento que abre a Part 2)
function shRadios(l) { const k = l % 22, which = Math.floor(l / 22) % 3, c = camBlock(k, 22, [{ s0: 1.25, s1: 1.3 }], 540, 1150);
  return doodle(l, c.open + room(l, { gold: which === 2 ? 0.4 : 0 }) + table(540, 1300, 560) + radio(540, 1300, 1.5, 1, l) + (which === 1 ? who("side", sitSide(470, { headRot: 14 }), C.dad, 200, 1560, 0.8) : "") + c.close); }
function shStreet(l) { const c = camBlock(l, q(23.9) - q(21.2), [{ s0: 1.0, s1: 1.05, x0: 10, x1: -10 }], 540, 1200);
  return doodle(l, c.open + street(l) + bunting(l, 640) + `<rect x="430" y="1260" width="220" height="10" fill="#8a7050" fill-opacity="0.4"/>` + c.close); }
// lance no estádio (sépia, épico contido): x0 corre, chuta, a bola entra na rede do gol à direita
function goalShot(l, M, D, o = {}) { const k = l, c = camBlock(k, o.len, [{ s0: 1.04, s1: 1.08, x0: 15, x1: -15 }], 540, 1300), x = 160 + k * 10;
  const shot = k >= 20, bx = shot ? Math.min(380 + (k - 20) * 34, 800) : Math.min(x, 300) + 110, by = shot ? (bx >= 800 ? 1560 + Math.min(40, (k - 33) * 6) : 1640 - 110 * Math.sin(clamp((bx - 380) / 420) * Math.PI)) : 1640;
  let s = stadium(l, { ...SEP, y0: 300, h: 640, jump: o.jump ?? 0.4 });
  s += `<g transform="translate(700 1660)"><rect x="-10" y="-330" width="14" height="330" fill="#f4efe2"/><rect x="-10" y="-330" width="260" height="14" fill="#f4efe2"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 22},-318 L${4 + i * 22 + (k >= 33 ? 10 * Math.sin(i) : 0)},0" stroke="#f4efe2" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L200,${-290 + i * 30}" stroke="#f4efe2" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`;
  s += who("side", runPose((2 * Math.PI * k) / 11, X0, { lean: 10 }), D, Math.min(x, 300) - 200, 1660, 0.85);
  s += who("side", k < 20 ? runPose((2 * Math.PI * k) / 10, X0, { lean: 14 }) : PZ({ ...REST, hip: [X0, 1560 - 24 - 335 + 8], lean: -8, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -40, foreF: -30 }), M, Math.min(x, 300), 1700, 0.95);
  s += who("side", PZ({ ...REST, lean: 4 - 10 * clamp((k - 26) / 6), upN: -20 - 140 * clamp((k - 26) / 6), foreN: -10, upF: -10 - 120 * clamp((k - 26) / 6), foreF: -10, headRot: -6 }), C.gkb, 800 + (k > 26 ? 20 : 0), 1690, 0.9, { mirror: true });
  s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="20" fill="#f4efe2" stroke="#3e2a1a" stroke-width="4"/>`;
  return doodle(l, c.open + s + c.close + flashRect(k >= 33 && k < 42 ? 0.25 * (1 - (k - 33) / 9) : 0), 1.3); }
function shBraGoal(l) { return goalShot(l, C.bra1, C.uru, { len: q(26.1) - q(23.9), jump: 1.0 }).replace(/<g transform="translate\(\d+(\.\d+)? 1690\)[^]*?<\/g>(?=<circle)/, (m) => m); }
// "The country starts celebrating." — a sala explode (a mesma sala)
function shParty(l) { const c = camBlock(l, q(29.1) - q(26.1), [{ s0: 1.0, s1: 1.05 }], 540, 1250), ph = l * 0.35;
  return doodle(l, c.open + room(l) + table(560, 1290, 300) + radio(560, 1290, 0.75, 1, l) + who("front", { bob: -12 * Math.abs(Math.sin(ph)), armL: [160, 10], armR: [160, 10], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, C.dad, 260, 1640, 0.8) +
    who("front", { bob: -10 * Math.abs(Math.sin(ph + 1)), armL: [150, 20], armR: [150, 20], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, C.viz1, 870, 1620, 0.78) +
    who("front", { bob: -14 * Math.abs(Math.sin(ph + 2)), armL: [165, 10], armR: [165, 10], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, C.viz2, 560, 1700, 0.82) + c.close); }
// "Then Uruguay equalise." — o celeste marca; a arquibancada para
function shUruGoal(l) { return goalShot(l, C.uru, C.bra2, { len: q(32.6) - q(29.1), jump: 0.1 }); }
// Ghiggia pela direita, chute no canto: 2–1 — e o Maracanã em silêncio
function shGhiggia(l) { if (l < q(35.0) - q(32.6)) return `<g transform="translate(1080 0) scale(-1 1)">` + goalShot(l, C.ghiggia, C.bra2, { len: q(35.0) - q(32.6), jump: 0.1 }) + `</g>` + board(220, 690, "BRA", l >= 33 ? "1–2" : "1–1", "URU", { w: 640, h: 110, fs: 56 });
  return shMara(l - (q(35.0) - q(32.6)), { silent: 1 }); }
// cartela de lugar: RIO → BAURU (salto no espaço, 1,4 s)
function card(l, a, b) { const u = BZ.out(clamp(l / 12)), v = BZ.out(clamp((l - 8) / 12)), z = 1 + 0.0015 * l;
  return `<rect width="1080" height="1920" fill="#14110d"/>` + `<g transform="translate(540 1060) scale(${f2(z)}) translate(-540 -1060)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle"><text x="540" y="${f2(900 - 20 * (1 - u))}" font-size="170" fill="#f4ecd8" opacity="${f2(u)}">${a}</text>` +
    `<text x="540" y="1040" font-size="120" fill="#f4ecd8" opacity="${f2(v)}">↓</text><text x="540" y="${f2(1240 + 20 * (1 - v))}" font-size="170" fill="#b8f135" opacity="${f2(v)}">${b}</text></g>`; }
// o menino entra na sala e vê o pai chorando (o mesmo quadro que abre a Part 2)
function shBoy(l) {
  if (l > 70) { const c = camBlock(l - 70, 60, [{ s0: 1.0, s1: 1.05 }], 540, 950); return doodle(l, c.open + room(l) + face(C.dico, { mouth: "o", brow: -0.4, look: [4, 3] }, 540, 960, 2.4) + c.close); }
  const c = camBlock(l, 70, [{ s0: 1.0, s1: 1.06, x0: 10, x1: -10 }], 540, 1300), w = clamp(l / 60);
  return doodle(l, c.open + room(l) + table(820, 1290, 300) + radio(820, 1290, 0.75, 0.3, l) + chair(470, 1500, 0.85) + who("side", sitSide(470, { headRot: 26 + 2 * Math.sin(l * 0.1), lean: 14, face: { look: [2, 6] } }), C.dad, 470, 1500, 0.85) +
    `<rect x="0" y="300" width="230" height="1300" fill="#2a1a10" fill-opacity="0.85"/>` + who("back", { bob: 0, armL: [6, 4], armR: [6, 4], headRot: 4 }, C.dico, 170 + 60 * w, 1880 - 30 * w, 0.9 - 0.05 * w) + c.close); }
function shDad(l) { const c = camBlock(l, 80, [{ s0: 1.0, s1: 1.05 }], 540, 900);
  return doodle(l, c.open + room(l) + radio(860, 1500, 0.9, 0.3, l) + face(C.dad, { tears: 0.75 + 0.1 * Math.sin(l * 0.2), mouth: "wobble", brow: -0.8, look: [0, 5] }, 520, 1000, 2.8, { rot: -3 + 2 * Math.sin(l * 0.08) }) + c.close); }
// "What he said next changed football forever." — o rosto do menino (decidido)
function shKid(l, hy = 960) { const c = camBlock(l, 90, [{ s0: 1.0, s1: 1.06 }], 540, 950);
  return doodle(l, c.open + room(l) + face(C.dico, { mouth: "press", brow: 0.8, look: [-3, 1] }, 540, hy, 2.4) + c.close); }
function shPart2(l) { const u = BZ.out(clamp(l / 10)), z = 1 + 0.002 * l;
  return `<rect width="1080" height="1920" fill="#14110d"/>` + paper(l) + `<g transform="translate(540 960) scale(${f2(z)}) translate(-540 -960)" font-family="Barlow Condensed" font-style="italic" font-weight="800" text-anchor="middle" opacity="${f2(u)}"><text x="540" y="930" font-size="200" fill="#b8f135">PART 2</text><text x="540" y="1080" font-size="110" fill="#f4ecd8">TONIGHT</text></g>`; }

const S = { hook: 0, rio: q(4.6) - 4, draw: q(8.3) - 3, crowd: q(10.8) - 3, paper: q(14.7) - 3, radios: q(18.4) - 3, street: q(21.2) - 3, bra: q(23.9) - 3, party: q(26.1) - 3, uru: q(29.1) - 3, ghig: q(32.6) - 3,
  card: q(39.3) - 24, boy: q(39.3) + 10, dad: q(45.0), kid: q(48.8) - 3, part2: q(52.4), close: q(53.6), end: N - 50 };
export function frame(f) {
  resetSat(); ddN = 0; DOODLE = 0; let sc = "", tx = "", cap = true;
  if (f < S.rio) { sc = `<g transform="translate(540 1260) scale(1.12) translate(-540 -1100)">` + shPaper(f + 20) + `</g>` + SHADE(700, 0.7); tx = textStatic("CHAMPIONS…|BEFORE KICK-OFF?", 1, { size: 130, y: 330, maxW: 900 }); cap = false; }
  else if (f < S.draw) { const l = f - S.rio; sc = shRio(l); tx = text("MARACANÃ ·|JULY 16, 1950", 1, l - 2, { size: 104, y: 1000, style: "wipe" }); }
  else if (f < S.crowd) sc = shDraw(f - S.draw);
  else if (f < S.paper) sc = shCrowd(f - S.crowd);
  else if (f < S.radios) sc = shPaper(f - S.paper);
  else if (f < S.street) sc = shRadios(f - S.radios);
  else if (f < S.bra) sc = shStreet(f - S.street);
  else if (f < S.party) sc = shBraGoal(f - S.bra);
  else if (f < S.uru) sc = shParty(f - S.party);
  else if (f < S.ghig) sc = shUruGoal(f - S.uru);
  else if (f < S.card) sc = shGhiggia(f - S.ghig);
  else if (f < S.boy) sc = card(f - S.card, "RIO", "BAURU");
  else if (f < S.dad) sc = shBoy(f - S.boy);
  else if (f < S.kid) sc = shDad(f - S.dad);
  else if (f < S.part2) sc = shKid(f - S.kid);
  else if (f < S.close) { sc = shPart2(f - S.part2); cap = false; }
  else sc = shKid(f - S.close, 1230);
  const isCard = (f >= S.card && f < S.boy) || (f >= S.part2 && f < S.close);
  const END = q(54.2);
  if (f < END && cap && !isCard) { if (!process.env.FM_NOTEXT && !isCard) sc += TOPB; tx += caption(f); }
  if (f >= END) { const l = f - END, u = BZ.out(clamp(l / 10));
    sc += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.45 * u)}"/>`; tx += text("SADDEST DAY IN|BRAZIL'S FOOTBALL…|OR THE 7–1?", 5, l, { size: 104, y: 600, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
