// Card four: the self-playing film. A DNA double helix tree of light turns slowly in real 3D (Three.js).
// Five glass ornaments wear the CADIEUX circle while closed. As each one comes round to the front it
// leaves the tree, floats towards the viewer, clears to its photo, holds, and settles back.
// Then light runs up the helix to the star. Drag spins the tree; a tap on an ornament shows it again.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/* ---------------------------------------------------------------- geometry */
const H = 6, TURNS = 3.2, RB = 1.75, RT = 0.1, R_ORN = 0.27, FOV = 30;
const TAU = Math.PI * 2;
const radius = (u) => RB + (RT - RB) * Math.pow(u, 0.9);
const angle = (u, s) => -u * TURNS * TAU + s * Math.PI;
const helixPoint = (u, s, out = new THREE.Vector3(), extra = 0) => {
  const r = radius(u) + extra, a = angle(u, s);
  return out.set(r * Math.sin(a), u * H, r * Math.cos(a));
};
const wrap = (a) => a - TAU * Math.round(a / TAU);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // cubic in-out
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const backOut = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// Ornaments: each one comes to the front STEP radians of tree turn after the previous one.
const STEP = THREE.MathUtils.degToRad(158);
const U0 = 0.13, U_GAP = 0.165;
function ornamentSlots() {
  const a0 = angle(U0, 0);
  const slots = [{ u: U0, s: 0, a: a0 }];
  for (let i = 1; i < 5; i++) {
    const ai = a0 - i * STEP, want = U0 + i * U_GAP;
    let best = null;
    for (const s of [0, 1]) for (let k = -8; k <= 8; k++) {
      const u = (s * Math.PI - ai - TAU * k) / (TURNS * TAU);
      if (u < 0.05 || u > 0.86) continue;
      if (!best || Math.abs(u - want) < Math.abs(best.u - want)) best = { u, s, a: ai };
    }
    slots.push(best);
  }
  return slots;
}

/* ----------------------------------------------------------------- shaders */
const RAD_GLSL = `uniform float uRB, uRT; float rAt(float u){ return uRB + (uRT - uRB) * pow(clamp(u, 0.0, 1.0), 0.9); }`;
const strandVS = `${RAD_GLSL}
varying float vU; varying float vF;
void main(){
  vU = uv.x;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vF = clamp(wp.z / max(rAt(vU), 0.06), -1.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const strandFS = `
uniform float uDraw, uPulse, uWarm, uTime; uniform vec3 uColor;
varying float vU; varying float vF;
void main(){
  if (vU > uDraw) discard;
  float front = pow((vF + 1.0) * 0.5, 1.3);
  // pearl: white with a faint iridescent sheen that drifts along the strand
  vec3 sheen = 0.5 + 0.5 * cos(6.2831 * (vU * 2.4 + vF * 0.4 + uTime * 0.04 + vec3(0.0, 0.33, 0.67)));
  vec3 pearl = mix(vec3(0.98, 0.97, 0.96), vec3(0.9, 0.92, 0.98) * 0.55 + sheen * 0.45, 0.2 + 0.12 * (1.0 - front));
  vec3 c = pearl * mix(0.3, 1.1, front);
  float head = exp(-pow((uDraw - vU) / 0.03, 2.0)) * (1.0 - step(0.999, uDraw));
  float p = exp(-pow((vU - uPulse) / 0.045, 2.0)) * mix(1.0, 0.3, smoothstep(0.7, 1.0, vU));
  c += vec3(1.0, 0.96, 0.9) * (head * 0.8 + p * 1.1) * mix(0.35, 1.0, front);
  c = mix(c, c * vec3(1.06, 1.0, 0.92) + vec3(0.05, 0.04, 0.025) * front, uWarm);
  gl_FragColor = vec4(c, 1.0);
}`;
const rungVS = `${RAD_GLSL}
attribute float aU; attribute float aSide;
varying float vU; varying float vF; varying float vSide;
void main(){
  vU = aU; vSide = aSide;
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vF = clamp(wp.z / max(rAt(vU), 0.06), -1.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const rungFS = `
uniform float uDraw, uPulse, uWarm;
varying float vU; varying float vF; varying float vSide;
void main(){
  float on = smoothstep(vU, vU + 0.06, uDraw);
  float front = pow((vF + 1.0) * 0.5, 1.6);
  vec3 c = mix(vec3(0.97, 0.96, 0.95), vec3(0.86, 0.88, 0.95), vSide);
  float p = exp(-pow((vU - uPulse) / 0.05, 2.0));
  float a = on * mix(0.05, 0.42, front) * (1.0 + p * 1.6 + uWarm * 0.25);
  gl_FragColor = vec4(c, a);
}`;
const pointsVS = `${RAD_GLSL}
uniform float uPx, uTime, uDraw, uPulse, uWarm;
attribute float aU; attribute float aSize; attribute float aTw; attribute float aKind; attribute vec3 aCol;
varying vec3 vCol; varying float vA;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float f = clamp(wp.z / max(rAt(aU), 0.06), -1.0, 1.0);
  float front = pow((f + 1.0) * 0.5, 1.6);
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  float on = smoothstep(aU, aU + 0.03, uDraw);
  float tw = aKind > 1.5 ? 0.1 + pow(0.5 + 0.5 * sin(uTime * (1.4 + fract(aTw) * 2.2) + aTw), 10.0) * 1.6
    : (aKind > 0.5 ? 0.65 + 0.35 * sin(uTime * 1.3 + aTw) : 1.0);
  float p = exp(-pow((aU - uPulse) / 0.06, 2.0)) * mix(1.0, 0.25, smoothstep(0.7, 1.0, aU));
  vA = on * mix(aKind > 1.5 ? 0.35 : 0.12, 1.0, front) * tw * (1.0 + p * 2.2 + uWarm * min(aKind, 1.0) * 0.5);
  vCol = aCol;
  gl_PointSize = aSize * (1.0 + p * 0.9) * uPx / -mv.z;
}`;
const pointsFS = `
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 4.5) * (1.0 - smoothstep(0.85, 1.0, d));
  gl_FragColor = vec4(vCol, a * vA);
}`;
const dustVS = `
uniform float uPx, uTime;
attribute float aSize; attribute float aTw; attribute float aSpeed;
varying float vA;
void main(){
  vec3 p = position;
  p.y = mod(p.y - uTime * aSpeed + 1.5, 10.0) - 1.5;
  p.x += sin(uTime * 0.15 + aTw) * 0.25;
  vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vA = (0.35 + 0.35 * sin(uTime * 0.9 + aTw * 3.0)) * smoothstep(-1.5, -0.5, p.y) * (1.0 - smoothstep(7.5, 8.5, p.y));
  gl_PointSize = aSize * uPx / -mv.z;
}`;
const dustFS = `
uniform float uAlpha;
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 5.0) * (1.0 - smoothstep(0.85, 1.0, d));
  gl_FragColor = vec4(vec3(0.89, 0.88, 0.88), a * vA * uAlpha);
}`;

class HelixCurve extends THREE.Curve {
  constructor(s) { super(); this.s = s; }
  getPoint(t, out = new THREE.Vector3()) { return helixPoint(t, this.s, out); }
  // keep the tube's uv.x equal to the height fraction (the shaders rely on it)
  getPointAt(t, out) { return this.getPoint(t, out); }
  getTangentAt(t, out) { return this.getTangent(t, out); }
}

/* ---------------------------------------------------------------- textures */
function canvasTex(size, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const glowTex = () => canvasTex(128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.45)");
  r.addColorStop(0.6, "rgba(255,255,255,.1)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});
function loadImage(src) {
  return new Promise((res, rej) => { const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
// the opened ornament: the photo in a round window with a thin white ring
async function photoTex(src) {
  const im = await loadImage(src);
  return canvasTex(1024, (g, s) => {
    const r = s / 2;
    g.save(); g.beginPath(); g.arc(r, r, r * 0.985, 0, TAU); g.clip();
    const k = Math.max(s / im.width, s / im.height);
    g.drawImage(im, (s - im.width * k) / 2, (s - im.height * k) / 2, im.width * k, im.height * k);
    // glass: soft inner shade at the rim and a faint highlight top left
    const v = g.createRadialGradient(r, r, r * 0.55, r, r, r);
    v.addColorStop(0, "rgba(11,12,15,0)"); v.addColorStop(1, "rgba(11,12,15,.42)");
    g.fillStyle = v; g.fillRect(0, 0, s, s);
    const hl = g.createRadialGradient(r * 0.62, r * 0.5, 0, r * 0.62, r * 0.5, r * 0.75);
    hl.addColorStop(0, "rgba(255,255,255,.16)"); hl.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = hl; g.fillRect(0, 0, s, s);
    g.restore();
    g.lineWidth = s * 0.014; g.strokeStyle = "rgba(255,255,255,.92)";
    g.beginPath(); g.arc(r, r, r * 0.985 - g.lineWidth / 2, 0, TAU); g.stroke();
  });
}

/* --------------------------------------------------------------------- film */
const TONES = ["#5a4a39", "#393e50", "#2c3541", "#3a3542", "#1d2836"]; // bronze, dusk, slate, plum, midnight
const TONE_C = TONES.map((c) => new THREE.Color(c));
const OPEN_TONE = new THREE.Color("#d8d5d2");
const DT_MAX = +(new URLSearchParams(location.search).get("dtmax") || 0.05);
const FLY = 1.5, HOLD = 4.2, BACK = 1.3;

export function webglOK() {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch { return false; }
}

export class Film {
  constructor(canvas, { photos, reduced = false }) {
    this.canvas = canvas;
    this.reduced = reduced;
    this.listeners = {};
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-4, 8, 10); this.scene.add(key);
    this.scene.add(new THREE.AmbientLight(0x8a93b0, 0.25));

    this.U = { uRB: { value: RB }, uRT: { value: RT }, uDraw: { value: 0 }, uPulse: { value: -1 }, uWarm: { value: 0 },
      uTime: { value: 0 }, uPx: { value: 500 }, uColor: { value: new THREE.Color(0.89, 0.88, 0.88) } };
    this.tree = new THREE.Group();
    this.scene.add(this.tree);
    this.buildHelix();
    this.buildDust();
    this.glow = glowTex();

    // the veil sits between the tree and an ornament that has come forward
    this.veil = new THREE.Mesh(new THREE.PlaneGeometry(400, 400),
      new THREE.MeshBasicMaterial({ color: 0x0b0c0f, transparent: true, opacity: 0, depthWrite: false }));
    this.veil.position.z = RB + 0.9; this.veil.renderOrder = 5;
    this.scene.add(this.veil);

    // star halo (the star itself is crisp SVG above the canvas)
    this.starPos = new THREE.Vector3(0, H + 0.42, 0);
    this.starHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: 0xc9cfe6, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.starHalo.position.copy(this.starPos); this.starHalo.scale.setScalar(2.2); this.starHalo.renderOrder = 2;
    this.scene.add(this.starHalo);

    this.slots = ornamentSlots();
    this.orns = this.slots.map((sl, i) => this.buildOrnament(sl, i));
    this.ready = Promise.all([
      ...photos.map((src, i) => photoTex(src).then((t) => { const m = this.orns[i].photo.material; m.map = t; m.needsUpdate = true; this.orns[i].photo.visible = true; })),
    ]);

    // motion state
    this.omega = THREE.MathUtils.degToRad(reduced ? 12 : 26);
    this.theta = wrap(-0.32 - this.slots[0].a - this.omega * 5.2);
    this.spin = 1; this.dragVel = 0; this.dragging = false;
    this.time = 0; this.drawT = -1; this.active = null; this.next = 0; this.auto = false; this.done = false;
    this.readyAt = Infinity;
    this.veilTo = 0;
    this.tmp = new THREE.Vector3(); this.tmp2 = new THREE.Vector3();
    this.ray = new THREE.Raycaster();
    this.bindInput();
    this.bounds = null;
    this.resize();
    this.clock = new THREE.Timer();
    this.renderer.setAnimationLoop(() => this.frame());
  }

  on(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  emit(ev, ...a) { (this.listeners[ev] || []).forEach((f) => f(...a)); }

  buildHelix() {
    const U = this.U;
    const smat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: strandVS, fragmentShader: strandFS });
    for (const s of [0, 1]) this.tree.add(new THREE.Mesh(new THREE.TubeGeometry(new HelixCurve(s), 900, 0.018, 6, false), smat));

    // base pairs: two halves per rung with a small gap in the middle (mist / warm stone)
    const N = Math.round(TURNS * 10), count = N * 2;
    const cyl = new THREE.CylinderGeometry(0.0075, 0.0075, 1, 5, 1, true); cyl.translate(0, 0.5, 0);
    const rung = new THREE.InstancedMesh(cyl, new THREE.ShaderMaterial({ uniforms: U, vertexShader: rungVS, fragmentShader: rungFS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), count);
    const aU = new Float32Array(count), aSide = new Float32Array(count);
    const A = new THREE.Vector3(), B = new THREE.Vector3(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
    for (let k = 0; k < N; k++) {
      const u = ((k + 0.5) / N) * 0.97;
      helixPoint(u, 0, A); helixPoint(u, 1, B);
      [[A, B, 0], [B, A, 1]].forEach(([p, o, side], j) => {
        dir.subVectors(o, p); const len = dir.length() * 0.46; dir.normalize();
        q.setFromUnitVectors(up, dir);
        M.compose(p, q, new THREE.Vector3(1, len, 1));
        rung.setMatrixAt(k * 2 + j, M); aU[k * 2 + j] = u; aSide[k * 2 + j] = side;
      });
    }
    cyl.setAttribute("aU", new THREE.InstancedBufferAttribute(aU, 1));
    cyl.setAttribute("aSide", new THREE.InstancedBufferAttribute(aSide, 1));
    rung.frustumCulled = false;
    this.tree.add(rung);

    // pearly glow along the strands, twinkling white lights, and white glitter around the tree
    const pos = [], au = [], size = [], tw = [], kind = [], col = [];
    const P = new THREE.Vector3();
    const white = [1, 0.99, 0.98], ice = [0.9, 0.93, 1.0], soft = [0.92, 0.93, 1.0];
    for (const s of [0, 1]) {
      for (let i = 0; i <= 520; i++) {
        const u = i / 520; helixPoint(u, s, P);
        pos.push(P.x, P.y, P.z); au.push(u); size.push(0.3); tw.push(0); kind.push(0); col.push(...soft.map((c) => c * 0.13));
      }
      const L = Math.round(TURNS * 13);
      for (let i = 0; i < L; i++) {
        const u = (i + 0.5 + s * 0.5) / L * 0.985; helixPoint(u, s, P, 0.02);
        const c = i % 3 === 0 ? ice : white;
        pos.push(P.x, P.y, P.z); au.push(u); size.push(i % 3 === 0 ? 0.15 : 0.11); tw.push(Math.random() * TAU); kind.push(1); col.push(...c);
      }
    }
    for (let i = 0; i < 900; i++) {
      const u = Math.pow(Math.random(), 0.85) * 1.02, a = Math.random() * TAU, rr = radius(Math.min(u, 1)) * (0.55 + Math.random() * 0.8) + 0.08;
      pos.push(rr * Math.sin(a), u * H + (Math.random() - 0.5) * 0.25, rr * Math.cos(a)); au.push(Math.min(u, 1));
      size.push(0.035 + Math.random() * 0.06); tw.push(Math.random() * 100); kind.push(2); col.push(...(Math.random() < 0.25 ? ice : white));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aU", new THREE.Float32BufferAttribute(au, 1));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
    g.setAttribute("aTw", new THREE.Float32BufferAttribute(tw, 1));
    g.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
    g.setAttribute("aCol", new THREE.Float32BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: pointsVS, fragmentShader: pointsFS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.frustumCulled = false;
    this.tree.add(pts);

    // two drawing heads during the intro
    this.heads = [0, 1].map(() => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xdfe3f2, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.scale.setScalar(0.55); this.scene.add(sp); return sp;
    });
  }

  buildDust() {
    const n = 380, pos = [], size = [], tw = [], sp = [];
    for (let i = 0; i < n; i++) {
      pos.push((Math.random() * 2 - 1) * 7, Math.random() * 10 - 1.5, Math.random() * 9 - 5);
      size.push(0.025 + Math.random() * 0.05); tw.push(Math.random() * TAU); sp.push(0.06 + Math.random() * 0.14);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
    g.setAttribute("aTw", new THREE.Float32BufferAttribute(tw, 1));
    g.setAttribute("aSpeed", new THREE.Float32BufferAttribute(sp, 1));
    this.dustU = { uPx: this.U.uPx, uTime: this.U.uTime, uAlpha: { value: 0 } };
    const d = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.dustU, vertexShader: dustVS, fragmentShader: dustFS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    d.frustumCulled = false;
    this.scene.add(d);
  }

  buildOrnament(slot, i) {
    const g = new THREE.Group();
    const local = helixPoint(slot.u, slot.s, new THREE.Vector3(), 0.2);
    local.y -= 0.04;
    const mat = new THREE.MeshPhysicalMaterial({ color: TONES[i], metalness: 0.25, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.34 });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(R_ORN, 48, 32), mat);
    sphere.userData.i = i;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(R_ORN * 0.22, R_ORN * 0.26, R_ORN * 0.26, 20),
      new THREE.MeshStandardMaterial({ color: 0xbaa084, metalness: 0.9, roughness: 0.32 }));
    cap.position.y = R_ORN * 0.98;
    const sprite = (map, opacity, scale, blending = THREE.NormalBlending) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity, depthWrite: false, blending }));
      sp.scale.setScalar(scale); sp.visible = !!map; g.add(sp); return sp;
    };
    g.add(sphere, cap);
    const halo = sprite(this.glow, 0, R_ORN * 5, THREE.AdditiveBlending); halo.material.color.set(0xd7dbea);
    const photo = sprite(null, 0, R_ORN * 1.72);
    this.scene.add(g);
    return { i, g, sphere, mat, cap, halo, photo, local, world: new THREE.Vector3(), open: 1, openTo: 1, pop: 0, fly: null, scale: 1 };
  }

  /* ------------------------------------------------------------ layout */
  setBounds(b, ease = false) { this.bounds = b; this.resize(ease); }
  resize(ease = false) {
    const w = innerWidth, h = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, w < 760 ? 1.75 : 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const stacked = w / h < 0.9 || w < 760;
    const span = H + 1.15, mid = (H + 0.85 - 0.3) / 2;
    const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const B = this.bounds;
    const L = stacked
      ? (B ? { cx: 0.5, cy: (B.top + B.bottom) / 2 / h, frac: (B.bottom - B.top) / h, fracW: 0.9 } : { cx: 0.5, cy: 0.56, frac: 0.52, fracW: 0.9 })
      : { cx: w / h > 1.5 ? 0.665 : 0.7, cy: 0.5, frac: 0.8, fracW: 0.5 };
    let dist = span / (2 * t * L.frac);
    dist = Math.max(dist, (2 * (RB + 0.5)) / (2 * t * (w / h) * L.fracW));
    this.camT = { dist, cx: L.cx, cy: L.cy };
    if (!ease || !this.camC) this.camC = { ...this.camT };
    this.U.uPx.value = (h * dpr) / (2 * t);
    this.dist = dist;
    this.applyCam();
    // where an ornament comes forward to, in CSS px
    const top = B ? B.top : h * 0.3, avail = B ? B.bottom - B.top : h * 0.52;
    const d = stacked ? Math.min(w * 0.62, avail * 0.56) : Math.min(h * 0.46, w * 0.3);
    const target = stacked ? { x: w * 0.5, y: top + avail * 0.34, d } : { x: w * L.cx, y: h * 0.48, d };
    this.layout = { w, h, stacked, target, star: this.starScreen(), treeX: L.cx * w };
    this.emit("layout", this.layout);
  }
  // camera framing (eased when the bounds change, e.g. when Share slides in on phones)
  applyCam() {
    const w = innerWidth, h = innerHeight, c = this.camC, cam = this.camera;
    const mid = (H + 0.85 - 0.3) / 2;
    cam.aspect = w / h;
    cam.position.set(0, mid + c.dist * 0.11, c.dist);
    cam.lookAt(0, mid, 0);
    cam.setViewOffset(w, h, (0.5 - c.cx) * w, (0.5 - c.cy) * h, w, h);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
  starScreen() {
    const w = innerWidth, h = innerHeight, cam = this.camera;
    const sp = this.starPos.clone().project(cam), sp2 = this.starPos.clone().add(new THREE.Vector3(0.36, 0, 0)).project(cam);
    return { x: (sp.x + 1) / 2 * w, y: (1 - sp.y) / 2 * h, size: Math.abs(sp2.x - sp.x) / 2 * w * 2 };
  }

  targetWorld() {
    const { x, y, d } = this.layout.target, { w, h } = this.layout, cam = this.camera;
    const p = new THREE.Vector3((x / w) * 2 - 1, -(y / h) * 2 + 1, 0.5).unproject(cam);
    const dir = p.sub(cam.position).normalize();
    const fwd = cam.getWorldDirection(new THREE.Vector3());
    const D = Math.min(6, (this.dist - RB - 1.2) * 0.6);
    const pos = cam.position.clone().addScaledVector(dir, D / dir.dot(fwd));
    const rW = (d / 2) * D * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) / (h / 2);
    return { pos, scale: rW / R_ORN };
  }

  /* ------------------------------------------------------------ input */
  bindInput() {
    const c = this.canvas;
    let x0 = 0, y0 = 0, lx = 0, lt = 0, moved = 0, id = null;
    c.addEventListener("pointerdown", (e) => {
      id = e.pointerId; x0 = lx = e.clientX; y0 = e.clientY; lt = performance.now(); moved = 0;
      this.dragging = true; this.dragVel = 0;
    });
    addEventListener("pointermove", (e) => {
      if (e.pointerId !== id || !this.dragging) return;
      const dx = e.clientX - lx, now = performance.now();
      moved = Math.max(moved, Math.hypot(e.clientX - x0, e.clientY - y0));
      if (moved > 6) {
        const k = 2.6 / this.layout.w * Math.PI;
        this.theta += dx * k;
        this.dragVel = (dx * k) / Math.max(16, now - lt) * 16;
      }
      lx = e.clientX; lt = now;
    });
    const up = (e) => {
      if (e.pointerId !== id) return;
      this.dragging = false; id = null;
      if (moved <= 6) { this.dragVel = 0; this.tap(e.clientX, e.clientY); }
    };
    addEventListener("pointerup", up); addEventListener("pointercancel", up);
    c.addEventListener("pointermove", (e) => {
      if (this.dragging || e.pointerType !== "mouse") return;
      c.style.cursor = this.hit(e.clientX, e.clientY) != null ? "pointer" : "grab";
    });
  }
  hit(x, y) {
    if (this.drawT < 1) return null;
    const v = new THREE.Vector2((x / this.layout.w) * 2 - 1, -(y / this.layout.h) * 2 + 1);
    this.ray.setFromCamera(v, this.camera);
    const hits = this.ray.intersectObjects(this.orns.map((o) => o.sphere), false);
    return hits.length ? hits[0].object.userData.i : null;
  }
  tap(x, y) {
    const i = this.hit(x, y);
    if (i != null && !this.active) this.reveal(i);
  }

  /* ------------------------------------------------------------ story */
  start() { this.drawT = 0; this.auto = true; this.readyAt = 5.0; }
  reveal(i) {
    const o = this.orns[i];
    this.active = { o, t: 0, phase: "fly", from: o.world.clone() };
    o.g.children.forEach((c) => (c.renderOrder = 10));
    this.emit("reveal", i);
  }
  replay() {
    this.next = 0; this.done = false; this.auto = true; this.readyAt = this.time + 1.2;
    this.warmTo = 0;
  }
  pulse(dur = 2.8) {
    return new Promise((res) => { this.pulseAnim = { t: 0, dur, res }; });
  }

  /* ------------------------------------------------------------ frame */
  frame() {
    this.clock.update(); const dt = Math.min(this.clock.getDelta(), DT_MAX);
    this.time += dt;
    const U = this.U;
    U.uTime.value = this.time;
    const cc = this.camC, ct = this.camT;
    if (Math.abs(cc.dist - ct.dist) > 1e-3 || Math.abs(cc.cy - ct.cy) > 1e-4) {
      const k = Math.min(1, dt * 2.2);
      cc.dist += (ct.dist - cc.dist) * k; cc.cy += (ct.cy - cc.cy) * k; cc.cx += (ct.cx - cc.cx) * k;
      this.applyCam();
      this.layout.star = this.starScreen();
      this.emit("star", this.layout.star);
    }

    // intro: the helix draws itself from the root up
    if (this.drawT >= 0 && this.drawT < 1) {
      this.drawT = Math.min(1, this.drawT + dt / (this.reduced ? 1.2 : 3.8));
      U.uDraw.value = ease(this.drawT) * 1.02;
      if (this.drawT >= 1) this.emit("drawn");
    }
    const drawing = this.drawT >= 0 && this.drawT < 1;
    this.heads.forEach((h, s) => {
      h.material.opacity += ((drawing ? 0.9 : 0) - h.material.opacity) * Math.min(1, dt * 6);
      helixPoint(Math.min(U.uDraw.value, 1), s, h.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.theta);
    });
    this.dustU.uAlpha.value += ((this.drawT >= 0 ? 1 : 0) - this.dustU.uAlpha.value) * Math.min(1, dt * 0.8);

    // spin: slower while an ornament is held; faster while waiting for the next one to come round
    let want = 1;
    const a = this.active;
    if (a && a.phase === "hold") want = 0.55;
    if (!a && this.auto && this.next < 5 && this.drawT >= 1) {
      const d = wrap(this.slots[this.next].a + this.theta);
      if (d < -0.6) want = 1 + 2.2 * smooth(0.6, 2.2, -d);
    }
    this.spin += (want - this.spin) * Math.min(1, dt * 1.6);
    if (!this.dragging) {
      this.theta += this.omega * this.spin * dt + this.dragVel;
      this.dragVel *= Math.pow(0.04, dt);
    }
    this.tree.rotation.y = this.theta;

    // auto reveal when the next ornament comes round to the front
    if (!a && this.auto && this.drawT >= 1 && this.time >= this.readyAt && this.next < 5) {
      const d = wrap(this.slots[this.next].a + this.theta);
      if (d > -0.34 && d < 1.3) this.reveal(this.next);
    }

    // finale light
    if (this.pulseAnim) {
      const p = this.pulseAnim; p.t += dt;
      const k = clamp01(p.t / p.dur);
      U.uPulse.value = -0.08 + ease(k) * 1.2;
      this.warmTo = 1;
      if (k >= 1) { this.pulseAnim = null; U.uPulse.value = -1; p.res(); }
    }
    U.uWarm.value += ((this.warmTo || 0) - U.uWarm.value) * Math.min(1, dt * 0.9);
    const starOn = this.drawT >= 1 ? 0.1 + U.uWarm.value * 0.2 : 0;
    this.starHalo.material.opacity += (starOn - this.starHalo.material.opacity) * Math.min(1, dt * 2);

    // ornaments
    const cam = this.camera.position;
    for (const o of this.orns) {
      o.world.copy(o.local).applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.theta);
      // pop in once the strand has reached it
      const popTo = U.uDraw.value > this.slots[o.i].u + 0.03 ? 1 : 0;
      if (popTo && o.pop < 1) o.pop = Math.min(1, o.pop + dt / 0.7);
      let pos = o.world, scale = backOut(o.pop) * (o.pop > 0 ? 1 : 0);
      if (a && a.o === o) {
        a.t += dt;
        const tgt = this.targetWorld();
        if (a.phase === "fly") {
          const k = ease(clamp01(a.t / FLY));
          pos = this.tmp.lerpVectors(o.world, tgt.pos, k); pos.y += Math.sin(k * Math.PI) * 0.35;
          scale = 1 + (tgt.scale - 1) * k;
          o.openTo = 1; o.open = Math.max(o.open, smooth(0.12, 0.72, a.t / FLY));
          this.veilTo = 0.62;
          if (a.t >= FLY) { a.phase = "hold"; a.t = 0; this.emit("hold", o.i); }
        } else if (a.phase === "hold") {
          const b = 1 + Math.sin(a.t * 1.4) * 0.012;
          pos = this.tmp.copy(tgt.pos); pos.y += Math.sin(a.t * 0.9) * 0.03;
          scale = tgt.scale * b;
          if (a.t >= HOLD) { a.phase = "back"; a.t = 0; this.emit("leave", o.i); }
        } else {
          const k = ease(clamp01(a.t / BACK));
          pos = this.tmp.lerpVectors(tgt.pos, o.world, k); pos.y += Math.sin(k * Math.PI) * 0.25;
          scale = tgt.scale + (1 - tgt.scale) * k;
          this.veilTo = 0;
          if (a.t >= BACK) {
            this.active = null; o.g.children.forEach((c) => (c.renderOrder = 0));
            this.emit("settled", o.i);
            if (this.auto && o.i === this.next) {
              this.next++;
              if (this.next >= 5 && !this.done) { this.done = true; this.auto = false; this.emit("done"); }
            }
          }
        }
      }
      o.g.position.copy(pos);
      o.g.scale.setScalar(Math.max(scale, 0.0001));
      if (!(a && a.o === o)) o.open += ((o.openTo) - o.open) * Math.min(1, dt * 3);
      // sprites sit on the face of the sphere that looks at the camera
      const dir = this.tmp2.subVectors(cam, pos).normalize().multiplyScalar(R_ORN * 1.02);
      o.photo.position.copy(dir); o.halo.position.copy(dir).multiplyScalar(-0.2);
      const op = o.open;
      o.photo.material.opacity = smooth(0.1, 0.75, op);
      o.photo.scale.setScalar(R_ORN * 1.72 * (0.55 + 0.45 * easeOut(clamp01(op))));
      const isActive = a && a.o === o;
      o.halo.material.opacity = (isActive ? 0.22 : 0.1 * op) * (o.pop);
      o.mat.color.copy(TONE_C[o.i]).lerp(OPEN_TONE, smooth(0.5, 1, op) * 0.8);
      o.mat.metalness = 0.25 - op * 0.15; o.mat.envMapIntensity = 0.34 + op * 0.4;
    }
    this.veil.material.opacity += (this.veilTo - this.veil.material.opacity) * Math.min(1, dt * 2.4);
    this.renderer.render(this.scene, this.camera);
  }
}
