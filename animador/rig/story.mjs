// "Vestiu a 10" — roteiro com o Luca e a camisa do Barça (24 fps, 1080×1920)
import { writeFileSync, mkdirSync } from "fs";
import { characterOrdered, LUCA, resetIds, COLLAR0, circle, id, f2 } from "./char4.mjs";
import { POSES } from "./pose4.mjs";
import { view } from "./views.mjs";
import { flyingJersey, sparkles, rays, star, rng } from "./jersey.mjs";

const FPS = 24, G = 1560, X0 = 470, HIP0 = G - 24 - 335;
export const GREY = { ...LUCA, jersey: { ...LUCA.jersey, base: "#c3c6cb", stripe: "#c3c6cb", line: "#6d727a", trim: "#8f949c", shc: "#2c3038", sho: 0.22, rim: "#ffffff", rimo: 0.4, hem: "#e6e8eb" } };
export const BARCA = { ...LUCA, jersey: { ...LUCA.jersey, base: "#a6113c", stripe: "#1c4a9c", line: "#2a1438", trim: "#121d45", shc: "#1a0420", sho: 0.3, rim: "#ffc2d6", rimo: 0.35, hem: "#e9b84a", name: "", number: "10", numCol: "#f2c544", numLine: "#5a0f2a" } };

// ---------- curvas, poses ----------
const E = { io: (u) => u * u * u * (u * (6 * u - 15) + 10), back: (u) => { const s = 1.9; u -= 1; return u * u * ((s + 1) * u + s) + 1; }, in: (u) => u * u * u, out: (u) => 1 - (1 - u) ** 3, lin: (u) => u };
const R = POSES.repouso;
const P = (o) => ({ ...R, ...o, face: { ...R.face, ...(o.face ?? {}) } });
const WANT = P({ hip: [X0 - 6, HIP0 + 10], lean: 4, footN: [X0 - 50, G - 90], footNAng: 40, upN: -20, foreN: -20, upF: 26, foreF: -20, headRot: 8, face: { mouth: "press", brow: -0.6, look: [3, 2] } });
const WCONT = P({ hip: [X0, HIP0 + 6], lean: 0, footN: [X0 + 52, G - 40], footNAng: -5, upN: 18, foreN: -20, upF: -22, foreF: -20, headRot: 10, face: { mouth: "press", brow: -0.6, look: [3, 2] } });
const WFOLL = P({ hip: [X0 + 8, HIP0 - 4], lean: -13, footN: [X0 + 150, G - 120], footNAng: -20, upN: 44, foreN: -30, upF: -64, foreF: -40, headRot: -6, face: { mouth: "o", brow: 0.8, look: [2, -1] } });
const SAD = P({ hip: [X0, HIP0 + 8], lean: 8, headRot: 20, upN: 4, foreN: -8, upF: -4, foreF: -8, handN: "relax", handF: "relax", face: { mouth: "sad", brow: 0.6, look: [1, 3] } });
const NOTICE = P({ ...SAD, lean: 2, headRot: -26, face: { mouth: "o", brow: 1, look: [1, -3] } });
const RECEIVE = P({ hip: [X0, HIP0 - 4], lean: -4, upN: -125, foreN: -22, upF: -138, foreF: -18, handN: "open", handF: "open", headRot: -24, face: { mouth: "o", brow: 1, look: [1, -3] } });
const LOOKSHIRT = P({ lean: 4, headRot: 26, upN: 30, foreN: -80, upF: 20, foreF: -70, handN: "open", handF: "open", face: { mouth: "grin", brow: 1, look: [2, 3] } });
const PROUD = P({ lean: 1, headRot: -4, face: { mouth: "smile", brow: -0.4, look: [3, 0] } });
const DETERM = P({ lean: 3, headRot: 8, face: { mouth: "press", brow: -1, look: [3, 2] } });
const ANT = P({ hip: [X0 - 10, HIP0 + 16], lean: 8, footN: [X0 - 120, G - 130], footNAng: 58, upN: -46, foreN: -30, upF: 40, foreF: -24, handN: "fist", handF: "fist", headRot: 8, face: { mouth: "press", brow: -1, look: [3, 2] } });
const CONT = P({ hip: [X0 - 2, HIP0 + 8], lean: 2, footN: [X0 + 60, G - 40], footNAng: -8, upN: 10, foreN: -24, upF: -30, foreF: -24, handN: "fist", handF: "open", headRot: 10, face: { mouth: "press", brow: -1, look: [3, 2] } });
const KICK = P({ hip: [X0 - 4, HIP0 + 4], lean: -9, footN: [X0 + 232, G - 262], footNAng: -38, upN: 46, foreN: -18, upF: -64, foreF: -24, handN: "open", handF: "open", headRot: -6, face: { mouth: "o", brow: -0.4, look: [3, -2] } });
const CROUCH = P({ hip: [X0, HIP0 + 20], lean: 7, upN: 24, foreN: -70, upF: 10, foreF: -60, handN: "fist", handF: "fist", face: { mouth: "press", brow: -0.5 } });
const CELEB = P({ hip: [X0, HIP0 - 8], lean: -5, footN: [X0 + 52, G - 24], upN: -62, foreN: -100, upF: -158, foreF: -16, handN: "fist", handF: "fist", headRot: -12, face: { eyes: "happy", mouth: "grin", brow: 1 } });

function mix(a, b, u) { if (typeof a === "number") return a + (b - a) * u; if (Array.isArray(a)) return a.map((v, i) => v + (b[i] - v) * u); if (a && typeof a === "object") { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = a[k] === undefined ? b[k] : b[k] === undefined ? a[k] : mix(a[k], b[k], u); return o; } return u < 0.5 ? a : b; }
const track = (keys) => (f) => { if (f <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) { const [f1, p1, e = "io"] = keys[i], [f0, p0] = keys[i - 1]; if (f <= f1) return mix(p0, p1, E[e]((f - f0) / (f1 - f0))); } return keys[keys.length - 1][1]; };
const ramp = (f, a, b, e = "io") => E[e](Math.min(1, Math.max(0, (f - a) / (b - a))));
// flash: sobe em 6 quadros, desce em 8 (regra da skill)
const flashAt = (f, peak) => (f < peak - 6 || f > peak + 8 ? 0 : f <= peak ? E.io((f - (peak - 6)) / 6) : 1 - E.io((f - peak) / 8));

// ---------- personagem com molas (cabelo, gola, barra) e pose viva ----------
export function makeSim() {
  const col = { xb: { x: COLLAR0.xb, v: 0 }, xf: { x: COLLAR0.xf, v: 0 } }, hem = { f: { x: 0, v: 0 }, m: { x: 0, v: 0 } }; let hx = 0, hv = 0, prev = null;
  const sp = (st, target, k, c) => { for (let i = 0; i < 6; i++) { const dt = 1 / FPS / 6; st.v += (k * (target - st.x) - c * st.v) * dt; st.x += st.v * dt; } };
  return (p, M, t, live = 1, late = null) => {
    p = { ...p, face: { ...p.face } };
    if (late) { p.foreN = late.foreN; p.foreF = late.foreF; } // continuidade: antebraço chega depois
    const br = Math.sin((2 * Math.PI * t) / 2.4), sw = Math.sin((2 * Math.PI * t) / 1.7);
    p.sq = 1 + br * 0.014 * live; p.hip = [p.hip[0] + 3 * sw * live, p.hip[1] + br * 2 * live]; p.lean += 1 * sw * live; p.upN += 2.5 * sw * live; p.upF -= 2.5 * sw * live;
    const blink = (t * FPS + 40) % 70; if (blink < 3 && p.face.eyes !== "happy") p.face.eyes = "closed";
    const head = (p.lean ?? 0) + (p.headRot ?? 0); if (prev !== null) { hv += (-230 * hx - 12 * hv) / FPS - (head - prev) * 6; hx += hv / FPS; } prev = head; p.hairOff = hx;
    resetIds(); const j = characterOrdered(p, M).joints;
    for (const [key, sgn] of [["xb", -1], ["xf", 1]]) { const e = col[key], need = j.collarNeed[key], target = sgn < 0 ? Math.min(COLLAR0.xb, need) : Math.max(COLLAR0.xf, need); sp(e, target, 300, 20); if (sgn < 0 ? e.x > need : e.x < need) { e.x = need; e.v = 0; } }
    for (const key of ["f", "m"]) { const e = hem[key], need = j.hemLift[key]; sp(e, need, 260, 22); if (e.x < need) { e.x = need; e.v = Math.max(0, e.v); } }
    resetIds(); const r = characterOrdered({ ...p, collar: { xb: col.xb.x, xf: col.xf.x }, hemLift: { f: hem.f.x, m: hem.m.x } }, M);
    return { svg: r.svg, hip: p.hip, neck: r.joints.neck };
  };
}

// ---------- bola ----------
function ball(p, r, spin, sq = 1, ang = 0) {
  const c = id("clip"), pent = (cx, cy, rr, a0) => "M" + [0, 1, 2, 3, 4].map((i) => { const a = ((a0 + i * 72 - 90) * Math.PI) / 180; return `${f2(cx + Math.cos(a) * rr)},${f2(cy + Math.sin(a) * rr)}`; }).join(" L") + " Z";
  let pan = pent(0, 0, r * 0.3, 0); for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; pan += " " + pent(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.27, 36); }
  return `<g transform="translate(${f2(p[0])} ${f2(p[1])}) rotate(${f2(ang)}) scale(${f2(1 / sq)} ${f2(sq)}) rotate(${f2(-ang)})"><clipPath id="${c}"><path d="${circle([0, 0], r)}"/></clipPath>` +
    `<path d="${circle([0, 0], r)}" fill="#f6f5f0"/><g clip-path="url(#${c})"><g transform="rotate(${f2(spin)})"><path d="${pan}" fill="#1f2430"/></g><path d="${circle([-r * 0.32, r * 0.32], r * 1.05)}" fill="#2b3d55" fill-opacity="0.18"/></g>` +
    `<path d="${circle([0, 0], r)}" fill="none" stroke="#3b4350" stroke-width="3.2"/></g>`;
}

// ---------- cenário (coordenadas de mundo) ----------
const hexMix = (a, b, k) => "#" + [0, 2, 4].map((i) => Math.round(parseInt(a.substr(1 + i, 2), 16) * (1 - k) + parseInt(b.substr(1 + i, 2), 16) * k).toString(16).padStart(2, "0")).join("");
function BG(warm, rayOp, t, shadows = []) {
  let s = `<rect x="-800" y="-1200" width="2700" height="2700" fill="url(#skyDay)"/>`;
  if (warm > 0) s += `<rect x="-800" y="-1200" width="2700" height="2700" fill="url(#skyGold)" fill-opacity="${f2(warm)}"/><circle cx="560" cy="-80" r="1100" fill="url(#glow)" fill-opacity="${f2(0.8 * warm)}"/>`;
  s += rays(560, -150, t, rayOp);
  s += `<path d="M-800,1300 Q120,1150 420,1240 Q700,1120 1900,1260 L1900,1420 L-800,1420 Z" fill="${hexMix("#9fb59a", "#c9b27a", warm * 0.6)}"/>`;
  s += [[-40, 1225, 90], [70, 1210, 70], [180, 1232, 80], [760, 1200, 95], [890, 1215, 70], [1020, 1200, 85]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hexMix("#7d9c80", "#a8995f", warm * 0.5)}"/><circle cx="${x + r * 0.3}" cy="${y - r * 0.25}" r="${r * 0.55}" fill="${hexMix("#93b294", "#c2b273", warm * 0.5)}"/>`).join("");
  s += `<path d="M-800,1330 L1900,1330" stroke="#c9b79c" stroke-width="5"/>` + Array.from({ length: 34 }, (_, i) => `<path d="M${-780 + i * 80},1300 L${-780 + i * 80},1340" stroke="#c9b79c" stroke-width="6"/>`).join("");
  s += `<path d="M820,1345 L820,1225 L1010,1225 L1010,1345" stroke="#f2efe6" stroke-width="9" fill="none" stroke-linejoin="round"/>`;
  s += `<rect x="-800" y="1330" width="2700" height="1200" fill="url(#grass)"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${-700 + i * 260},2600 L${-560 + i * 200},1330 L${-470 + i * 200},1330 L${-440 + i * 260},2600 Z" fill="#fff" fill-opacity="0.05"/>`).join("");
  if (warm > 0) s += `<rect x="-800" y="1330" width="2700" height="1200" fill="#ffcf6a" fill-opacity="${f2(warm * 0.18)}"/>`;
  s += shadows.map(([x, w, o]) => `<ellipse cx="${f2(x - 16)}" cy="${G + 4}" rx="${f2(w)}" ry="${f2(w * 0.1)}" fill="#2b3d2a" fill-opacity="${f2(o)}"/>`).join("");
  return s;
}
const DEFS = `<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa6dc"/><stop offset="0.5" stop-color="#bfdcef"/><stop offset="0.9" stop-color="#f2e6cf"/></linearGradient>
<linearGradient id="skyGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b55a"/><stop offset="0.45" stop-color="#ffd98a"/><stop offset="0.9" stop-color="#fff0cf"/></linearGradient>
<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbf63"/><stop offset="0.25" stop-color="#6fa64c"/><stop offset="1" stop-color="#3f7334"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7cf"/><stop offset="0.35" stop-color="#f6d062"/><stop offset="0.7" stop-color="#d99a26"/><stop offset="1" stop-color="#9c6414"/></linearGradient>
<linearGradient id="jshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.3"/><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.15"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#fff2b8" stop-opacity="0.95"/><stop offset="0.45" stop-color="#ffd76a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<radialGradient id="aura"><stop offset="0.3" stop-color="#ffe38a" stop-opacity="0.8"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1c2433" stop-opacity="0.42"/></radialGradient>
<linearGradient id="rayG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity="0.45"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>`;

// ---------- cenas ----------
const VB_BODY = [205, 520, 660, 1173], VB_WIDE = [130, 200, 820, 1458], VB_KICK = [120, 300, 860, 1529];
const BALL0 = [X0 + 170, G - 46], BR = 46;

const S1keys = track([[0, R], [12, R], [24, WANT, "io"], [28, WCONT, "in"], [36, WFOLL, "out"], [48, WFOLL], [60, SAD, "io"], [84, SAD]]);
const S2keys = track([[0, SAD], [16, SAD], [26, NOTICE, "back"], [84, NOTICE]]);
const S4keys = track([[0, RECEIVE], [36, RECEIVE], [46, LOOKSHIRT, "back"], [52, LOOKSHIRT], [60, PROUD, "io"]]);
const S5keys = track([[0, DETERM], [8, DETERM], [18, ANT, "io"], [21, CONT, "in"], [28, KICK, "out"], [38, KICK], [46, P({ ...R, face: { mouth: "o", brow: 1, look: [3, -2] } }), "io"], [54, CROUCH, "io"], [62, CELEB, "back"], [84, CELEB]]);

function weakBall(lf) { if (lf < 28) return { p: BALL0, spin: 0 }; const u = E.out(Math.min(1, (lf - 28) / 26)), dx = 95 * u; return { p: [BALL0[0] + dx, BALL0[1]], spin: (dx / BR) * 57.3 }; }
function strongBall(lf) {
  if (lf < 21) return { p: BALL0, spin: 0, sq: 1 };
  const t = (lf - 21) / FPS, p = [BALL0[0] + 2500 * t, BALL0[1] - 1450 * t + 0.5 * 2600 * t * t];
  return { p, spin: t * 1400, sq: lf < 23 ? 0.78 : lf < 26 ? 1.18 : 1, ang: Math.atan2(-1450 + 2600 * t, 2500) * 57.3 + 90 };
}

const SHOTS = [
  { n: 84, name: "1_errando" }, { n: 84, name: "2_a_luz" }, { n: 84, name: "3_a_camisa" },
  { n: 60, name: "4_vestindo" }, { n: 84, name: "5_o_chute" }, { n: 60, name: "6_o_10" },
];
export const TOTAL = SHOTS.reduce((a, s) => a + s.n, 0);

export function renderStory(dir) {
  mkdirSync(dir, { recursive: true });
  let f = 0, sim = null, prevKey = null;
  for (const [si, shot] of SHOTS.entries()) {
    sim = makeSim();
    for (let lf = 0; lf < shot.n; lf++, f++) {
      const t = f / FPS; let vb = VB_BODY, bg = "", body = "", over = "", shake = [0, 0];
      if (si === 0) { // errando
        const c = sim(S1keys(lf), GREY, t, 1, S1keys(Math.max(0, lf - 2))), b = weakBall(lf);
        body = c.svg + ball(b.p, BR, b.spin);
        bg = BG(0, 0, t, [[c.hip[0], 140, 0.3], [b.p[0], 40, 0.3]]);
      } else if (si === 1) { // a luz
        vb = VB_WIDE;
        const warm = ramp(lf, 4, 40), c = sim(S2keys(lf), GREY, t, 1, S2keys(Math.max(0, lf - 2))), b = weakBall(99);
        const jy = 120 + 470 * E.out(ramp(lf, 20, 84, "lin")), jx = X0 + 60 + 30 * Math.sin(t * 1.6);
        body = c.svg + ball(b.p, BR, b.spin) + flyingJersey({ x: jx, y: jy, s: 0.55, rot: 8 * Math.sin(t * 1.9), turn: 18 * Math.sin(t * 1.3), gold: 1, flash: 0, t, J: BARCA.jersey, glow: ramp(lf, 18, 40) }) + sparkles(jx, jy, 170, 18, t, ramp(lf, 20, 40), 11);
        bg = BG(warm, warm * 0.9, t, [[c.hip[0], 140, 0.3], [b.p[0], 40, 0.3]]);
      } else if (si === 2) { // a camisa
        resetIds(); vb = [0, 0, 1080, 1920];
        const turn = lf < 28 ? 12 * Math.sin(t * 2) : 180 * E.io(ramp(lf, 28, 50, "lin")), gold = 1 - E.io(ramp(lf, 52, 62, "lin")), fl = flashAt(lf, 58);
        const s = 2.25 + 0.12 * ramp(lf, 0, 84, "lin"), y = 880 + 18 * Math.sin(t * 2.2);
        body = flyingJersey({ x: 540, y, s, rot: 4 * Math.sin(t * 1.7), turn, gold, flash: fl, t, J: BARCA.jersey });
        if (lf >= 54) { const u = ramp(lf, 54, 76, "out"); body += `<circle cx="540" cy="${f2(y)}" r="${f2(120 + 900 * u)}" fill="none" stroke="#fff3c4" stroke-width="${f2(26 * (1 - u))}" stroke-opacity="${f2(0.9 * (1 - u))}"/>`; }
        body += sparkles(540, y, 760, 46, t, 1, 23) + (lf >= 56 ? sparkles(540, y, 300 + 600 * ramp(lf, 56, 80), 30, t * 1.5, 1 - ramp(lf, 60, 84), 31, "#ffffff") : "");
        bg = BG(1, 1, t);
      } else if (si === 3) { // vestindo
        vb = VB_WIDE;
        const pre = lf < 36, M = pre ? GREY : BARCA, c = sim(S4keys(lf), M, t, pre ? 0.4 : 1, S4keys(Math.max(0, lf - 2))), b = weakBall(99);
        body = c.svg + ball(b.p, BR, b.spin);
        if (lf < 36) { const u = E.in(ramp(lf, 0, 34, "lin")), target = [c.hip[0] + 4, c.hip[1] - 112]; body += flyingJersey({ x: X0 + 40 + (target[0] - X0 - 40) * u, y: 330 + (target[1] - 330) * u, s: 0.55 - 0.13 * u, rot: 6 * (1 - u) * Math.sin(t * 2), turn: 180 - 90 * u, gold: 0, flash: 0, t, J: BARCA.jersey }); }
        const aura = lf >= 34 ? 1 - ramp(lf, 36, 60) : 0;
        if (aura > 0) body = `<ellipse cx="${f2(c.hip[0])}" cy="${f2(c.hip[1] - 200)}" rx="${f2(260 + 80 * (1 - aura))}" ry="${f2(420 + 80 * (1 - aura))}" fill="url(#aura)" fill-opacity="${f2(aura)}"/>` + body + sparkles(c.hip[0], c.hip[1] - 220, 330, 26, t, aura, 41);
        over = `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#fffbe8" fill-opacity="${f2(0.92 * flashAt(lf, 36))}"/>`;
        bg = BG(1 - 0.5 * ramp(lf, 36, 60), 0.6 * (1 - ramp(lf, 36, 60)), t, [[c.hip[0], 140, 0.3], [b.p[0], 40, 0.3]]);
      } else if (si === 4) { // o chute
        vb = VB_KICK;
        const c = sim(S5keys(lf), BARCA, t, lf < 8 || lf > 62 ? 1 : 0.3, S5keys(Math.max(0, lf - 2))), b = strongBall(lf);
        let trail = "";
        if (lf >= 21 && lf < 40) for (let k = 1; k <= 4; k++) { const q = strongBall(lf - k * 0.6); trail += `<path d="${circle(q.p, BR * (1 - k * 0.12))}" fill="#ffe38a" fill-opacity="${f2(0.4 - k * 0.08)}"/>`; }
        body = c.svg + trail + (b.p[0] < 1300 ? ball(b.p, BR, b.spin, b.sq, b.ang ?? 0) : "") + (lf >= 21 && lf < 40 ? sparkles(b.p[0] - 60, b.p[1] + 20, 90, 12, t * 2, 1 - ramp(lf, 21, 40), 51) : "");
        if (lf > 62) body += sparkles(c.hip[0], c.hip[1] - 300, 380, 24, t, ramp(lf, 62, 70), 61);
        if (lf >= 21 && lf < 25) shake = [(lf % 2 ? -1 : 1) * 7 * (1 - (lf - 21) / 4), 3 * (1 - (lf - 21) / 4)];
        bg = BG(0.35, 0, t, [[c.hip[0], 140, 0.3], [b.p[0], 40, Math.max(0, 0.3 - (G - b.p[1]) / 600)]]);
      } else { // o 10 (costas)
        resetIds();
        const u = lf < 6 ? 0 : lf < 22 ? E.back((lf - 6) / 16) : 1, hold = lf >= 22 ? Math.sin((2 * Math.PI * (lf - 22)) / 14) : 0, up = 8 + 142 * u + 4 * hold;
        body = `<g transform="translate(0 ${f2(-6 * Math.abs(hold))})">` + view("back", { armL: [up, 5 + 7 * u], armR: [up, 5 + 7 * u], handL: u > 0.3 ? "fist" : "relax", handR: u > 0.3 ? "fist" : "relax" }, BARCA) + `</g>`;
        const r = rng(77); let conf = "";
        for (let i = 0; i < 40; i++) { const x0 = 200 + r() * 700, sp = 120 + r() * 160, ph = r() * 1500, y = 500 + ((ph + lf * sp / FPS * 3) % 1200), sz = 6 + r() * 8; conf += `<path d="${star(x0 + 20 * Math.sin(t * 2 + i), y, sz)}" fill="${i % 3 ? "#ffd76a" : "#fff6d0"}" fill-opacity="${f2(ramp(lf, 14, 26))}"/>`; }
        body += conf;
        bg = BG(0.6, 0.35, t, [[540, 150, 0.3]]);
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="${vb.join(" ")}"><defs>${DEFS}</defs>` +
        `<g transform="translate(${f2(shake[0])} ${f2(shake[1])})">${bg}${body}</g>${over}<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="url(#vig)"/></svg>`;
      writeFileSync(`${dir}/f${String(f).padStart(4, "0")}.svg`, svg);
    }
  }
  return f;
}
if ((process.argv[1] ?? "").endsWith("story.mjs")) console.log("quadros", renderStory(process.argv[2] || "frames8"));
export { R, P, DETERM, ANT, CONT, KICK, CROUCH, CELEB, track, E, X0, G, FPS };
