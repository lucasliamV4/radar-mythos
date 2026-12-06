// Campo 3D (three.js) + Luca como cartão 2D — cena do chute. Unidades em metros; o Luca fica na origem, olhando para +x.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const W = 1080, H = 1920, FPS = 24;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene(), over = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 300);
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rnd = (() => { let a = 1234567; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();

// ---------- céu, névoa, luz ----------
scene.background = canvasTex(4, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5f9bd6"); gr.addColorStop(0.45, "#a9d0ec"); gr.addColorStop(0.78, "#f1dfbd"); gr.addColorStop(1, "#f6e7c9"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
scene.fog = new THREE.Fog(0xead9b8, 18, 110);
const toonGrad = (() => { const t = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: toonGrad, ...extra });
for (const s of [scene, over]) s.add(new THREE.HemisphereLight(0xd6e8ff, 0x6f9050, 1.15));
const sun = new THREE.DirectionalLight(0xfff0d6, 2.3); sun.position.set(-7, 12, 8); sun.target.position.set(3, 0, -3);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
sun.shadow.camera.layers.enable(1); // a sombra do cartão do Luca fica na camada 1 (invisível para a câmera)
scene.add(sun, sun.target);
const sun2 = sun.clone(); sun2.castShadow = false; over.add(sun2, sun2.target);

// ---------- gramado ----------
const grassTex = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#6fa94b" : "#7cb556"; g.fillRect(0, (i * h) / 8, w, h / 8); } for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "40,80,30" : "190,230,140"},${0.06 + rnd() * 0.08})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } });
grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(10, 10); grassTex.rotation = 0.6;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshLambertMaterial({ map: grassTex }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

// ---------- gol (de frente para o Luca) ----------
export const GOAL = new THREE.Vector3(11, 0, -6);
const goal = new THREE.Group(); goal.position.copy(GOAL); goal.rotation.y = Math.atan2(-GOAL.x, -GOAL.z); scene.add(goal);
const white = toon(0xf4f2ec), ink = new THREE.MeshBasicMaterial({ color: 0x2b2f38, side: THREE.BackSide });
const post = (len, pos, rotZ = 0) => { const geo = new THREE.CylinderGeometry(0.055, 0.055, len, 16); for (const [m, k] of [[white, 1], [ink, 1.35]]) { const p = new THREE.Mesh(geo, m); p.scale.set(k, 1.01, k); p.position.copy(pos); p.rotation.z = rotZ; p.castShadow = m === white; goal.add(p); } };
post(2.0, new THREE.Vector3(-1.5, 1.0, 0)); post(2.0, new THREE.Vector3(1.5, 1.0, 0)); post(3.0, new THREE.Vector3(0, 2.0, 0), Math.PI / 2);
const netTex = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo((i * w) / 8, 0); g.lineTo((i * w) / 8, h); g.stroke(); g.beginPath(); g.moveTo(0, (i * h) / 8); g.lineTo(w, (i * h) / 8); g.stroke(); } });
netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
const netMat = (rx, ry) => { const t = netTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshLambertMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }); };
const backNet = new THREE.Mesh(new THREE.PlaneGeometry(3, 2, 30, 20), netMat(10, 7)); backNet.position.set(0, 1, -1.2); goal.add(backNet);
const netBase = backNet.geometry.attributes.position.array.slice();
for (const sx of [-1, 1]) { const side = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2), netMat(4, 7)); side.position.set(1.5 * sx, 1, -0.6); side.rotation.y = Math.PI / 2; goal.add(side); }
const topNet = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.2), netMat(10, 4)); topNet.position.set(0, 2, -0.6); topNet.rotation.x = Math.PI / 2; goal.add(topNet);
// linhas da área
const line = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: 0xf4f2ec })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.006, z); m.receiveShadow = true; goal.add(m); };
line(10, 0.09, 0, 5); line(0.09, 5, -5, 2.5); line(0.09, 5, 5, 2.5); line(30, 0.09, 0, 0); line(4.5, 0.09, 0, 2); line(0.09, 2, -2.25, 1); line(0.09, 2, 2.25, 1);
{ const spot = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), new THREE.MeshLambertMaterial({ color: 0xf4f2ec })); spot.rotation.x = -Math.PI / 2; spot.position.set(0, 0.006, 7.5); goal.add(spot); }

// ---------- arquibancada e torcida (grená, azul e dourado) ----------
const crowdTex = canvasTex(2048, 256, (g, w, h) => { g.fillStyle = "#3d4a63"; g.fillRect(0, 0, w, h); const cols = ["#a6113c", "#1c4a9c", "#f2c544", "#f4f2ec", "#a6113c", "#1c4a9c", "#e07a5f", "#2b2f38"]; for (let r = 0; r < 9; r++) for (let i = 0; i < 260; i++) { const x = (i + (r % 2) * 0.5) * (w / 260), y = 18 + r * 26; g.fillStyle = "#e3b58f"; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fillRect(x - 5, y + 4, 10, 12); } });
const stand = new THREE.Mesh(new THREE.BoxGeometry(110, 5, 8), [toon(0x55607a), toon(0x55607a), toon(0x6b7690), toon(0x55607a), new THREE.MeshLambertMaterial({ map: crowdTex }), toon(0x55607a)]);
stand.position.set(12, 2.5, -46); stand.rotation.x = -0.35; scene.add(stand);
const roof = new THREE.Mesh(new THREE.BoxGeometry(112, 0.5, 10), toon(0x8b95ab)); roof.position.set(12, 6.4, -48); scene.add(roof);
for (let i = 0; i < 10; i++) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), new THREE.MeshLambertMaterial({ color: [0xa6113c, 0x1c4a9c, 0xf2c544][i % 3], side: THREE.DoubleSide })); fl.position.set(-25 + i * 8, 7.4, -45); scene.add(fl); }
// árvores e morros ao fundo (esquerda)
for (let i = 0; i < 34; i++) { const x = -70 + i * 4.6 + rnd() * 2, z = -62 - rnd() * 10, r = 2.6 + rnd() * 2.2; const t = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), toon(rnd() < 0.5 ? 0x5f8c58 : 0x6f9b62)); t.position.set(x, r * 0.6 + 3.5, z); t.castShadow = false; scene.add(t); }
{ const hill = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), toon(0x8fae78)); hill.scale.set(3, 0.12, 1); hill.position.set(0, -3, -95); scene.add(hill); }
// placas de publicidade sem marca, atrás do gol
for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.9, 0.15), toon([0x1c4a9c, 0xa6113c][i % 2])); b.position.set(2 + i * 5.8, 0.45, -16); b.castShadow = true; scene.add(b); }

// ---------- bola (toon com contorno) ----------
const BR = 0.072;
const ballTex = canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#f6f5f0"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f2430"; for (const [x, y] of [[64, 128], [192, 60], [192, 196], [320, 128], [448, 60], [448, 196], [0, 40], [512, 40], [256, 10], [256, 246]]) { g.beginPath(); for (let k = 0; k < 5; k++) { const a = (k * 72 - 90) * Math.PI / 180; g.lineTo(x + Math.cos(a) * 34, y + Math.sin(a) * 30); } g.fill(); } });
const ball = new THREE.Group(); const ballCore = new THREE.Mesh(new THREE.SphereGeometry(BR, 32, 16), toon(0xffffff, { map: ballTex })); ballCore.castShadow = true;
const ballInk = new THREE.Mesh(new THREE.SphereGeometry(BR * 1.12, 32, 16), ink); ball.add(ballCore, ballInk);
const blobTex = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(30,45,25,0.55)"); gr.addColorStop(1, "rgba(30,45,25,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const blob = (s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.5), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.008; scene.add(m); return m; };
const ballBlob = blob(0.3), charBlob = blob(0.9);

// rastro dourado e brilhos
const glowTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,240,180,1)"); gr.addColorStop(0.4, "rgba(255,210,100,0.6)"); gr.addColorStop(1, "rgba(255,210,100,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const sprites = Array.from({ length: 40 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.visible = false; scene.add(s); return s; });

// ---------- Luca: cartão 2D virado para a câmera ----------
const PX = 0.0015, CW = 900 * PX, CH = 1220 * PX;
const charPivot = new THREE.Group(); over.add(charPivot);
const cardMat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, toneMapped: false });
const card = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), cardMat); card.position.set(0.15, CH / 2 - 40 * PX, 0); charPivot.add(card);
// a mesma silhueta projeta sombra no gramado (camada 1: só a luz enxerga)
const shadowPivot = new THREE.Group(); scene.add(shadowPivot);
const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaTest: 0.5 });
const caster = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5 }));
caster.customDepthMaterial = depthMat; caster.castShadow = true; caster.layers.set(1); caster.position.copy(card.position); shadowPivot.add(caster);
const loader = new THREE.TextureLoader();

// ---------- pós: desfoque de lente ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 3.3, aperture: 0.004, maxblur: 0.018 }); composer.addPass(bokeh);
composer.addPass(new OutputPass());

// ---------- linha do tempo (quadros locais 0..107) ----------
const io = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * u * (u * (6 * u - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k, V = (x, y, z) => new THREE.Vector3(x, y, z);
const B0 = V(0.255, BR, 0), CONTACT = 23, HIT = 50;
const goalPoint = (x, y, z) => goal.localToWorld(V(x, y, z));
goal.updateMatrixWorld(true);
const T1 = goalPoint(0.35, 1.05, -1.1), REST = goalPoint(0.4, BR, -0.9);
function ballAt(f) {
  if (f <= CONTACT) return { p: B0.clone(), spin: 0 };
  if (f <= HIT) { const T = (HIT - CONTACT) / FPS, t = (f - CONTACT) / FPS, g = -5; const v = T1.clone().sub(B0).divideScalar(T); v.y -= 0.5 * g * T; return { p: B0.clone().addScaledVector(v, t).add(V(0, 0.5 * g * t * t, 0)), spin: t * 28 }; }
  const u = Math.min(1, (f - HIT) / 14), p = T1.clone().lerp(REST, u); p.y = lerp(T1.y, BR, u * u) + Math.abs(Math.sin(u * Math.PI * 2)) * 0.12 * (1 - u);
  return { p, spin: 0.75 + u * 3 };
}
const CAM = [[0, V(0.55, 0.95, 3.7), 34], [22, V(0.5, 0.9, 3.25), 34], [50, V(2.3, 1.35, 3.1), 24], [56, V(2.3, 1.35, 3.1), 24], [69, V(0.75, 0.95, 3.35), 34], [107, V(0.7, 0.95, 3.2), 34]];
function camAt(f) { for (let i = 1; i < CAM.length; i++) if (f <= CAM[i][0]) { const [f0, p0, v0] = CAM[i - 1], [f1, p1, v1] = CAM[i], k = io((f - f0) / (f1 - f0)); return { pos: p0.clone().lerp(p1, k), fov: lerp(v0, v1, k) }; } const l = CAM[CAM.length - 1]; return { pos: l[1].clone(), fov: l[2] }; }
const CHAR_LOOK = V(0.12, 0.8, 0);

window.renderFrame = async (f) => {
  const tex = await loader.loadAsync(`/char/c${String(f).padStart(4, "0")}.png`); tex.colorSpace = THREE.SRGBColorSpace;
  if (cardMat.map) cardMat.map.dispose(); cardMat.map = tex; cardMat.needsUpdate = true; caster.material.map = tex; caster.material.needsUpdate = true; depthMat.map = tex; depthMat.needsUpdate = true;
  const t = f / FPS, b = ballAt(f), c = camAt(f);
  // câmera: olha para o Luca, acompanha a bola até a rede e volta
  const w = f < 25 ? 0 : f < 37 ? io((f - 25) / 12) : f < 56 ? 1 : f < 68 ? 1 - io((f - 56) / 12) : 0;
  const look = CHAR_LOOK.clone().lerp(f < HIT ? b.p : T1, w);
  camera.position.copy(c.pos); camera.fov = c.fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  if (f >= CONTACT && f < CONTACT + 5) { const k = 1 - (f - CONTACT) / 5; camera.position.x += (f % 2 ? -1 : 1) * 0.02 * k; camera.position.y += 0.01 * k; }
  camera.position.x += Math.sin(t * 0.9) * 0.006; camera.position.y += Math.sin(t * 1.3) * 0.004; // câmera na mão, bem leve
  // cartão e sombra viram para a câmera (só no eixo vertical)
  const yaw = Math.atan2(camera.position.x, camera.position.z); charPivot.rotation.y = yaw; shadowPivot.rotation.y = yaw;
  charBlob.position.set(0.05, 0.008, 0);
  // bola: perto do Luca fica na cena da frente (nítida); depois vai para o mundo (entra no desfoque e na rede)
  const near = f < 30; (near ? over : scene).add(ball);
  ball.position.copy(b.p); ballCore.rotation.z = -b.spin * 10; ballCore.rotation.y = b.spin * 3;
  const sq = f >= CONTACT && f < CONTACT + 2 ? 0.8 : f >= CONTACT + 2 && f < CONTACT + 5 ? 1.15 : 1; ball.scale.set(1 / sq, sq, 1 / sq);
  ballBlob.position.set(b.p.x, 0.009, b.p.z); ballBlob.material.opacity = Math.max(0, 1 - (b.p.y - BR) / 2.5);
  // rede estufa onde a bola bate (mola amortecida)
  const pos = backNet.geometry.attributes.position, hitL = backNet.worldToLocal(T1.clone());
  for (let i = 0; i < pos.count; i++) { const x = netBase[i * 3], y = netBase[i * 3 + 1], d2 = (x - hitL.x) ** 2 + (y - hitL.y) ** 2, tt = (f - HIT) / FPS; const amp = f < HIT ? 0 : 0.55 * Math.exp(-tt * 4) * Math.cos(tt * 14) * Math.exp(-d2 / 0.35); pos.setZ(i, netBase[i * 3 + 2] - amp); }
  pos.needsUpdate = true;
  // rastro dourado atrás da bola e brilhos na comemoração
  let k = 0; for (const s of sprites) s.visible = false;
  if (f >= CONTACT && f < HIT + 4) for (let j = 1; j <= 10; j++) { const q = ballAt(f - j * 0.5).p, s = sprites[k++]; s.visible = true; s.position.copy(q); s.scale.setScalar(0.32 * (1 - j / 11)); s.material.opacity = 0.75 * (1 - j / 11); }
  if (f > 78) for (let j = 0; j < 24; j++) { const s = sprites[k++]; const a = j * 2.4 + t, r = 0.45 + (j % 5) * 0.12; s.visible = true; s.position.set(0.2 + Math.cos(a) * r, 0.5 + ((j * 0.37 + t * 0.6) % 1.4), Math.sin(a) * r * 0.6); s.scale.setScalar(0.06 + 0.05 * Math.abs(Math.sin(t * 5 + j))); s.material.opacity = Math.min(1, (f - 78) / 8) * Math.abs(Math.sin(t * 4 + j)); }
  // foco: no Luca, depois na bola/gol, depois de volta
  const fc = camera.position.distanceTo(CHAR_LOOK), fb = camera.position.distanceTo(f < HIT ? b.p : T1);
  bokeh.uniforms.focus.value = lerp(fc, fb, w); bokeh.uniforms.aperture.value = lerp(0.004, 0.0016, w);
  renderer.autoClear = true; composer.render();
  renderer.autoClear = false; renderer.clearDepth(); renderer.render(over, camera); renderer.autoClear = true;
  return true;
};
window.ready = true;
