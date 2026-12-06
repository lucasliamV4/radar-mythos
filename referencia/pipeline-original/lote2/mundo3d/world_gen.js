// Campo 3D genérico (vídeos 2–6): cena, estádio e jogadores lidos de /cfg/<nome>.json (?cfg=nome). Jogadores em cartão 2D.
// Metros. Linha do gol em z = 0 (gol centrado em x = 0); o campo cresce para +z. Quadros locais 0..143 (gols em 36, 84, 132).
import * as THREE from "three";
const CFG = await (await fetch(`/cfg/${new URLSearchParams(location.search).get("cfg")}.json`)).json();
const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, W / H, 0.5, 400);
const rnd = (() => { let a = 4242; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const toonGrad = (() => { const t = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: toonGrad, ...extra });

// céu de fim de tarde em Lyon + luz de refletor
scene.background = canvasTex(4, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); const S = CFG.sky ?? ["#1b2a46", "#3b5578", "#c9a27a"]; gr.addColorStop(0, S[0]); gr.addColorStop(0.55, S[1]); gr.addColorStop(1, S[2]); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
scene.fog = new THREE.Fog(0x31445f, 70, 190);
scene.add(new THREE.HemisphereLight(0xdde8ff, 0x355a2c, 1.25));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.0); sun.position.set(-20, 40, 30); sun.target.position.set(0, 0, 12);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 120 }); sun.shadow.bias = -0.0005;
scene.add(sun, sun.target);

// gramado com faixas e marcações desenhadas na textura (x −40..40, z −10..70)
const GX0 = -40, GZ0 = -10, GS = 80, PX = 2048 / GS;
const grassTex = canvasTex(2048, 2048, (g, w, h) => {
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#3f8a3a" : "#4a9a43"; g.fillRect(0, i * (h / 16), w, h / 16); }
  for (let i = 0; i < 40000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "20,60,20" : "170,220,120"},${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  const P = (x, z) => [(x - GX0) * PX, (z - GZ0) * PX]; g.strokeStyle = "rgba(245,245,240,0.95)"; g.lineWidth = 0.12 * PX;
  const L = (pts) => { g.beginPath(); pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke(); };
  L([[-34, 0], [34, 0]]); L([[-34, 0], [-34, 70]]); L([[34, 0], [34, 70]]);
  L([[-20.16, 0], [-20.16, 16.5], [20.16, 16.5], [20.16, 0]]); L([[-9.16, 0], [-9.16, 5.5], [9.16, 5.5], [9.16, 0]]);
  L([[-34, 52.5], [34, 52.5]]);
  g.beginPath(); { const [a, b] = P(0, 11); g.arc(a, b, 9.15 * PX, 0.93, Math.PI - 0.93); } g.stroke();
  g.beginPath(); { const [a, b] = P(0, 52.5); g.arc(a, b, 9.15 * PX, Math.PI, 2 * Math.PI); } g.stroke();
  g.fillStyle = "rgba(245,245,240,0.95)"; { const [a, b] = P(0, 11); g.beginPath(); g.arc(a, b, 0.09 * PX, 0, 7); g.fill(); }
  for (const sx of [-1, 1]) { const [a, b] = P(34 * sx, 0); g.beginPath(); g.arc(a, b, 1 * PX, sx > 0 ? Math.PI / 2 : 0, sx > 0 ? Math.PI : Math.PI / 2); g.stroke(); }
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(GS, GS), new THREE.MeshLambertMaterial({ map: grassTex }));
ground.rotation.x = -Math.PI / 2; ground.position.set(GX0 + GS / 2, 0, GZ0 + GS / 2); ground.receiveShadow = true; scene.add(ground);
const outer = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: 0x2f6a2c })); outer.rotation.x = -Math.PI / 2; outer.position.y = -0.02; scene.add(outer);

// bandeirinhas de escanteio
for (const sx of [-1, 1]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 8), toon(0xf4f2ec)); pole.position.set(34 * sx, 0.8, 0); scene.add(pole);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36), new THREE.MeshBasicMaterial({ color: new THREE.Color(CFG.cornerFlag ?? "#e8c547"), side: THREE.DoubleSide })); fl.position.set(34 * sx - 0.25 * sx, 1.42, 0); scene.add(fl); }
// gol
const goal = new THREE.Group(); scene.add(goal);
const white = toon(0xf4f2ec), ink = new THREE.MeshBasicMaterial({ color: 0x2b2f38, side: THREE.BackSide });
const bar = (len, pos, rot) => { for (const [m, k] of [[white, 1], [ink, 1.4]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 12), m); p.scale.set(k, 1.01, k); p.position.copy(pos); if (rot) p.rotation.z = rot; p.castShadow = m === white; goal.add(p); } };
bar(2.44, new THREE.Vector3(-3.66, 1.22, 0)); bar(2.44, new THREE.Vector3(3.66, 1.22, 0)); bar(7.32, new THREE.Vector3(0, 2.44, 0), Math.PI / 2);
const netTex = canvasTex(256, 256, (g, w, h) => { g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo((i * w) / 8, 0); g.lineTo((i * w) / 8, h); g.stroke(); g.beginPath(); g.moveTo(0, (i * h) / 8); g.lineTo(w, (i * h) / 8); g.stroke(); } });
netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
const netMat = (rx, ry) => { const t = netTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshLambertMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }); };
const backNet = new THREE.Mesh(new THREE.PlaneGeometry(7.32, 2.44, 40, 16), netMat(22, 8)); backNet.position.set(0, 1.22, -2); goal.add(backNet);
const netBase = backNet.geometry.attributes.position.array.slice();
const topNet = new THREE.Mesh(new THREE.PlaneGeometry(7.32, 2), netMat(22, 6)); topNet.rotation.x = Math.PI / 2; topNet.position.set(0, 2.44, -1); goal.add(topNet);
for (const sx of [-1, 1]) { const sn = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.44), netMat(6, 8)); sn.rotation.y = Math.PI / 2; sn.position.set(3.66 * sx, 1.22, -1); goal.add(sn); }

// arquibancadas (atrás do gol e nas laterais) com torcida em pontos
const crowdTex = canvasTex(2048, 512, (g, w, h) => { g.fillStyle = CFG.standBg ?? "#1c2232"; g.fillRect(0, 0, w, h); const cols = CFG.crowd ?? ["#d2142c", "#f4f2ec", "#1d3f94", "#16181a", "#e9c49c"];
  for (let r = 0; r < 18; r++) for (let i = 0; i < 300; i++) { const x = (i + (r % 2) * 0.5) * (w / 300), y = 14 + r * 28; g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } });
const stand = (w, pos, rotY) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 14, 1), [toon(0x2a3245), toon(0x2a3245), toon(0x3a445c), toon(0x2a3245), new THREE.MeshLambertMaterial({ map: crowdTex }), toon(0x2a3245)]);
  m.position.copy(pos); m.rotation.y = rotY; m.rotation.x = -0.55; scene.add(m); };
stand(110, new THREE.Vector3(0, 6, -16), 0); stand(110, new THREE.Vector3(-48, 6, 30), Math.PI / 2); stand(110, new THREE.Vector3(48, 6, 30), -Math.PI / 2);
for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(6, 0.9, 0.2), toon(i % 2 ? (CFG.boards?.[0] ?? 0x1d3f94) : (CFG.boards?.[1] ?? 0x2a3140))); b.position.set(-33 + i * 6, 0.45, -6); scene.add(b); }
for (const [x, z] of [[-45, -14], [45, -14], [-45, 60], [45, 60]]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 36, 8), toon(0x1a2232)); pole.position.set(x, 18, z); scene.add(pole);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(7, 3, 0.6), new THREE.MeshBasicMaterial({ color: 0xfff6dc })); lamp.position.set(x, 36, z); lamp.lookAt(0, 0, 20); scene.add(lamp); }

// bola
const BR = 0.16;
const ballTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#f6f5f0"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f2430"; for (const [x, y] of [[32, 64], [96, 30], [96, 98], [160, 64], [224, 30], [224, 98]]) { g.beginPath(); for (let k = 0; k < 5; k++) { const a = ((k * 72 - 90) * Math.PI) / 180; g.lineTo(x + Math.cos(a) * 17, y + Math.sin(a) * 15); } g.fill(); } });
const ball = new THREE.Group(); const ballCore = new THREE.Mesh(new THREE.SphereGeometry(BR, 24, 12), toon(0xffffff, { map: ballTex })); ballCore.castShadow = true;
ball.add(ballCore, new THREE.Mesh(new THREE.SphereGeometry(BR * 1.15, 24, 12), ink)); scene.add(ball);
const blobTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(10,30,10,0.6)"); gr.addColorStop(1, "rgba(10,30,10,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const blob = (s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.6), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.02; scene.add(m); return m; };
const ballBlob = blob(0.6);


// ---------------- jogadores e lances (config) ----------------
const loader = new THREE.TextureLoader(), texCache = {}, SP = CFG.spDir ?? "sp";
const tex = (name, flip) => { const k = name + (flip ? "_f" : ""); if (!texCache[k]) { const t = loader.load(`/${SP}/${name}.png`); t.colorSpace = THREE.SRGBColorSpace; if (flip) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; } texCache[k] = t; } return texCache[k]; };
const SPH = 2.4, SPW = SPH * 0.66;
const bez = (x1, y1, x2, y2) => { const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  return (u) => { u = Math.min(1, Math.max(0, u)); let t = u; for (let i = 0; i < 8; i++) { const e = ((ax * t + bx) * t + cx) * t - u, d = (3 * ax * t + 2 * bx) * t + cx; if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; } return ((ay * t + by) * t + cy) * t; }; };
const io = bez(0.65, 0, 0.35, 1);
const lerp = (a, b, k) => a + (b - a) * k;
const path = (keys, f) => { if (f <= keys[0][0]) return keys[0].slice(1, 3); for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) { const [f0, x0, z0] = keys[i - 1], [f1, x1, z1] = keys[i], k = (f - f0) / (f1 - f0); return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k]; } return keys[keys.length - 1].slice(1, 3); };
const mats = new Set(); for (const P of CFG.plays) for (const p of Object.values(P.players)) mats.add(p.mat);
const pool = {}; const sprite = (key) => { if (!pool[key]) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(`${[...mats][0]}_idle`), transparent: true, alphaTest: 0.05 })); sp.center.set(0.5, 0.04); sp.scale.set(SPW, SPH, 1); scene.add(sp); pool[key] = { sp, sh: blob(1.3) }; } return pool[key]; };
const starts = []; { let a = 0; for (const P of CFG.plays) { starts.push(a); a += P.n; } }
const playAt = (f) => { let i = 0; while (i < CFG.plays.length - 1 && f >= starts[i + 1]) i++; return [i, f - starts[i]]; };
// bola: segmentos { f0, f1, type: carry|fly|rest, who, from, to, arc }
function ballAt(P, lf) {
  const segs = P.ball; let sg = segs[0]; for (const s of segs) if (lf >= s.f0) sg = s;
  const k = Math.min(1, Math.max(0, (lf - sg.f0) / Math.max(1, sg.f1 - sg.f0)));
  const at = (w, f) => { const [x, z] = path(P.players[w].keys, f), [x2, z2] = path(P.players[w].keys, f + 1), d = Math.hypot(x2 - x, z2 - z) || 1; const dir = d > 0.02 ? [(x2 - x) / d, (z2 - z) / d] : (P.players[w].face ?? [0, -1]); return new THREE.Vector3(x + dir[0] * 0.7, BR, z + dir[1] * 0.7); };
  const pt = (v, f) => (typeof v === "string" ? at(v, f) : new THREE.Vector3(v[0], v[1] ?? BR, v[2] ?? v[1]));
  if (sg.type === "carry") return at(sg.who, lf);
  if (sg.type === "rest") return pt(sg.at, lf);
  const a = pt(sg.from, sg.f0), b = pt(sg.to, sg.f1), u = sg.ease ? io(k) : k, p = a.clone().lerp(b, u); p.y += (sg.arc ?? 0) * Math.sin(Math.PI * k);
  if (sg.drop) p.y = lerp(a.y, BR, k * k) + Math.abs(Math.sin(k * 6)) * 0.25 * (1 - k);
  return p;
}
window.renderFrame = async (f) => {
  const [pi, lf] = playAt(f), P = CFG.plays[pi], C = P.cam ?? {};
  const av = (fn) => { const s = new THREE.Vector3(); let w = 0; for (let k = -8; k <= 8; k++) { const wt = 1 - Math.abs(k) / 9; s.add(fn(Math.max(0, Math.min(P.n - 1, lf + k))).multiplyScalar(wt)); w += wt; } return s.divideScalar(w); };
  const bs = av((q) => ballAt(P, Math.min(C.hold && q < C.hold ? 0 : Math.max(0, q - (C.delay ?? 0)), C.lockAt ?? 1e9))), G0 = new THREE.Vector3(0, 0, 2);
  let cl = new THREE.Vector3(bs.x * 0.8, 0, bs.z * 0.55 + G0.z * 0.45);
  if (C.follow != null) cl = new THREE.Vector3(bs.x * (C.xk ?? 0.9), 0, bs.z - C.follow);
  if (C.fix) cl = new THREE.Vector3(C.fix[0], 0, C.fix[1]);
  if (C.entry) { const [gx, gz] = path(P.players[C.entry].keys, lf), ke = io((lf - 4) / 16), c0 = new THREE.Vector3(gx * 0.8, 0, gz * 0.55 + G0.z * 0.45); cl = c0.lerp(cl, ke); }
  const [h0, d0] = C.off ?? [22, 26], [h1, d1] = C.off2 ?? C.off ?? [22, 26], kk = io(lf / P.n);
  let cp = new THREE.Vector3(cl.x + (C.side ?? 0), lerp(h0, h1, kk), cl.z + lerp(d0, d1, kk));
  if (C.close && lf > C.close.f) { const k = io((lf - C.close.f) / 13), [sx, sz] = path(P.players[C.close.who].keys, lf); cp.lerp(new THREE.Vector3(sx + 1.5, 3.2, sz + 7), k); cl.lerp(new THREE.Vector3(sx, 1.0, sz), k); }
  const wl = C.noWhip ? 0 : lf < 3 && pi > 0 ? (3 - lf) / 3 : lf > P.n - 3 && pi < CFG.plays.length - 1 ? -(lf - P.n + 3) / 3 : 0; cp.x += wl * 9; cl.x += wl * 9;
  camera.fov = C.fov ?? 40; camera.position.copy(cp); camera.lookAt(cl); camera.updateProjectionMatrix();
  const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), camFwd = new THREE.Vector3(); camera.getWorldDirection(camFwd); camFwd.y = 0; camFwd.normalize();
  for (const pl of Object.values(pool)) { pl.sp.visible = false; pl.sh.visible = false; }
  for (const [k, pd] of Object.entries(P.players)) {
    const pl = sprite(`${pi}_${k}`); pl.sp.visible = pl.sh.visible = true;
    const keys = pd.keys, [x, z] = path(keys, lf), [xp, zp] = path(keys, Math.max(0, lf - 1)), [xn, zn] = path(keys, lf + 1);
    let dist = 0; for (let i = 1; i <= lf; i++) { const [x1, z1] = path(keys, i), [x0, z0] = path(keys, i - 1); dist += Math.hypot(x1 - x0, z1 - z0); }
    const vel = new THREE.Vector3(xn - xp, 0, zn - zp), speed = vel.length() / 2, lat = Math.abs(vel.dot(camRight)), dep = vel.dot(camFwd);
    let name, flip = vel.dot(camRight) < 0, rot = 0;
    if (speed < 0.04) { name = `${pd.mat}_idle`; flip = pd.faceLeft ?? false; }
    else if (lat > Math.abs(dep) * 1.3) name = `${pd.mat}_run_${String(Math.floor((dist / 4.2) * 32) % 32).padStart(2, "0")}`;
    else name = `${pd.mat}_${dep > 0 ? "runb" : "runf"}_${String(Math.floor((dist / 3.6) * 24) % 24).padStart(2, "0")}`;
    let lift = 0, yOv = null;
    for (const [a0, a1, act, opt, dy] of pd.acts ?? []) if (lf >= a0 && lf < a1) { if (dy != null) yOv = dy; if (act === "dive") { name = `${pd.mat}_ant`; rot = opt ?? 1.2; } else if (act === "head") { name = `${pd.mat}_ant`; lift = (opt ?? 0.7) * Math.sin(Math.PI * (lf - a0) / (a1 - a0)); } else if (act === "fly") { name = `${pd.mat}_fly`; rot = opt ?? 1.3; } else if (act === "lie") { name = `${pd.mat}_idle`; rot = opt ?? 1.45; } else { name = `${pd.mat}_${act}`; if (opt != null) flip = !!opt; } }
    const mirror = /_run[bf]_/.test(name) ? false : flip;
    pl.sp.material.map = tex(name, mirror); pl.sp.material.rotation = rot; pl.sp.material.needsUpdate = true;
    pl.sp.position.set(x, yOv ?? ((rot ? 0.5 : 0) + lift), z); if (pd.onTop) { pl.sp.material.depthTest = false; pl.sp.renderOrder = 5; } else { pl.sp.material.depthTest = true; pl.sp.renderOrder = 0; } pl.sh.position.set(x + 0.15, 0.02, z + 0.1);
  }
  const b = ballAt(P, lf); ball.position.copy(b); ballCore.rotation.x = f * 0.5; ballBlob.position.set(b.x, 0.02, b.z); ballBlob.material.opacity = Math.max(0.1, 1 - b.y / 2.5);
  const pos = backNet.geometry.attributes.position, NT = P.net;
  for (let i = 0; i < pos.count; i++) { let amp = 0; if (NT) { const x = netBase[i * 3], y = netBase[i * 3 + 1] + 1.22, d2 = (x - NT.target[0]) ** 2 + (y - NT.target[1]) ** 2, tt = (lf - NT.f) / 24; amp = lf < NT.f ? 0 : 0.9 * Math.exp(-tt * 4) * Math.cos(tt * 14) * Math.exp(-d2 / 0.8); } pos.setZ(i, netBase[i * 3 + 2] - amp); }
  pos.needsUpdate = true;
  await new Promise((r) => setTimeout(r, 0));
  renderer.render(scene, camera);
  return true;
};
const names = []; for (const m of mats) { for (let i = 0; i < 32; i++) names.push(`${m}_run_${String(i).padStart(2, "0")}`); for (let i = 0; i < 24; i++) names.push(`${m}_runb_${String(i).padStart(2, "0")}`, `${m}_runf_${String(i).padStart(2, "0")}`); names.push(`${m}_fly`, `${m}_volley`, `${m}_idleb`); names.push(`${m}_idle`, `${m}_ant`, `${m}_kick`, `${m}_celeb`); }
Promise.all(names.flatMap((n) => [false, true].map((fl) => new Promise((res) => { const t = tex(n, fl); if (t.image) res(); else loader.load(`/${SP}/${n}.png`, () => res(), undefined, () => res()); })))).then(() => setTimeout(() => { window.ready = true; }, 800));
