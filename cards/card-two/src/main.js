import "./style.css";
import { animate } from "motion/mini";
import { logoSVG, monogramSVG } from "./logo.js";
import { prepLogo, drawLogo, showLogo, closeAgain, hoverLogo } from "./logo-motion.js";
import { share, initShare, setShareData } from "./share.js";
import { LANGS, pickLang, saveLang, dict, fmt, flagSVG } from "./i18n.js";
import { sound } from "./sound.js";

/* ------------------------------------------------------------------ data */
const SITE_URL = "https://cadieux-marketing-website.vercel.app";

// Tree geometry, in the 1440x900 design frame (viewBox 560 30 740 900).
const TREE = { cx: 930, apex: 170, base: 770, R: 300, turns: 4.5 };
const ORN = [
  { n: "01", pillar: "Nutrition", dx: -175, y: 690, d: 116, img: "01-nutrition", title: "Food as <em>medicine.</em>", body: "Fill half your plate with colour. What you eat today quietly shapes the years ahead." },
  { n: "02", pillar: "Movement", dx: 0, y: 700, d: 116, img: "02-movement", title: "Move a little, <em>often.</em>", body: "A brisk walk after a festive meal is one of the simplest gifts you can give your body." },
  { n: "03", pillar: "Sleep", dx: 175, y: 690, d: 116, img: "03-sleep", title: "Rest is <em>the real luxury.</em>", body: "Keep the same bedtime through the holidays. Seven to nine hours is when the body repairs." },
  { n: "04", pillar: "Stress", dx: -100, y: 515, d: 104, img: "04-stress", title: "Calm is <em>a skill.</em>", body: "Six slow breaths before the next busy moment. Practised daily, calm compounds." },
  { n: "05", pillar: "Connection", dx: 100, y: 515, d: 104, img: "05-connection", title: "Time is <em>the new luxury.</em>", body: "Spend it with the people who make you laugh. Close ties are among the strongest signals of a long, healthy life." },
  { n: "06", pillar: "No risky substances", dx: 0, y: 345, d: 92, img: "06-clarity", title: "Clarity is <em>the best gift.</em>", body: "Raise a glass of something lighter. Fewer toxins, more mornings that feel like this one." },
];
ORN.forEach((o) => { o.x = TREE.cx + o.dx; o.src = `/img/${o.img}.webp?v=3`; });
let LANG = pickLang();
let TX = dict(LANG);
const CANON = document.querySelector("link[rel=canonical]")?.href || location.origin + "/";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const body = document.body;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* --------------------------------------------------------------- state */
const S = { state: "intro", opened: new Set(), current: -1, drawP: 0, drawing: false, wave: -1, stacked: false, busy: false };
function setState(s) { S.state = s; body.dataset.state = s; }

/* --------------------------------------------------------------- build */
$("[data-logo]").innerHTML = logoSVG();
$("[data-mono]").innerHTML = monogramSVG(20);
const brandSVG = $("[data-logo] svg"), starSVG = $("[data-mono] svg");
// the star is the new logo: the C draws, then the dots close it into an O once the tree has grown
let starDrawn = false;
function drawStar() {
  if (starDrawn) return;
  starDrawn = true;
  if (reduced) showLogo(starSVG); else drawLogo(starSVG, { speed: 1.15 });
}
if (!reduced) { prepLogo(brandSVG); prepLogo(starSVG); }
hoverLogo($("[data-logo]"));
$$("[data-site]").forEach((a) => (a.href = SITE_URL));

const treeWrap = $(".tree-wrap");
const treeEl = $(".tree");

// Garland: double-helix ribbon wound into a cone, split into front/back runs.
const strandsG = $(".strands");
const segs = [];
(function buildGarland() {
  const { cx, apex, base, R, turns } = TREE;
  const NS = "http://www.w3.org/2000/svg";
  for (const phase of [0, Math.PI]) {
    for (const off of [0, 3.5]) {
      let pts = [], front = null, s0 = 0;
      const N = 900;
      const flush = (s1) => {
        if (pts.length < 2) return;
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join("L"));
        p.setAttribute("class", front ? "front" : "back");
        if (off) p.style.strokeOpacity = front ? ".5" : ".12";
        strandsG.appendChild(p);
        // real lengths in user units: Safari ignores pathLength for dashes when strokes are scaled
        const len = p.getTotalLength() + 2;
        p.style.strokeDasharray = `${len} ${len}`;
        p.style.strokeDashoffset = String(len);
        segs.push({ el: p, s0, s1, len });
      };
      for (let i = 0; i <= N; i++) {
        const s = i / N;
        const y = base - s * (base - apex) + off * (1 - s);
        const t = s * turns * 2 * Math.PI + phase;
        const x = cx + R * (1 - s) * Math.sin(t);
        const f = Math.cos(t) > 0;
        if (front === null) front = f;
        if (f !== front) { pts.push([x, y]); flush(s); pts = [[x, y]]; front = f; s0 = s; }
        else pts.push([x, y]);
      }
      flush(1);
    }
  }
  const rings = $(".rings");
  for (const [w, h, o] of [[720, 54, 0.1], [520, 38, 0.16], [320, 22, 0.24]]) {
    const e = document.createElementNS(NS, "ellipse");
    e.setAttribute("cx", cx); e.setAttribute("cy", base + 6); e.setAttribute("rx", w / 2); e.setAttribute("ry", h / 2);
    e.style.strokeOpacity = o;
    rings.appendChild(e);
  }
})();
function setDraw(p) {
  S.drawP = p;
  for (const g of segs) {
    const f = Math.min(1, Math.max(0, (p - g.s0) / (g.s1 - g.s0)));
    if (f === g.f) continue; // only touch segments that changed (saves style work every frame)
    g.f = f;
    g.el.style.strokeDashoffset = String(g.len * (1 - f));
  }
}

// Ornaments (HTML, so sway and hover stay on the compositor).
const ornBox = $(".ornaments");
ORN.forEach((o, i) => {
  const el = document.createElement("div");
  el.className = "orn";
  el.dataset.tone = ["bronze", "dusk", "slate", "plum", "pewter", "midnight"][i];
  el.style.cssText = `--x:${o.x};--y:${o.y};--d:${o.d};--sw:${5 + (i % 3) * 0.9}s;--sd:${-i * 1.3}s`;
  el.innerHTML = `
    <div class="orn-sway"><div class="orn-in" style="transition-delay:${0.15 + [4, 3, 5, 1, 2, 0][i] * 0.14}s">
      <span class="orn-thread"></span>
      <span class="orn-halo"></span>
      <button class="orn-btn" type="button" tabindex="-1">
        <span class="orn-orb"><img src="${o.src}" alt="" loading="lazy" decoding="async" /><span class="orn-num">${o.n}</span></span>
        <span class="orn-cap"></span>
      </button>
      <span class="orn-label">${o.pillar}</span>
    </div></div>`;
  ornBox.appendChild(el);
  o.el = el;
  o.btn = $(".orn-btn", el);
  o.btn.addEventListener("click", async () => {
    // the tree is visible before "Open your card": a tap on an ornament opens the card and that ornament
    if (S.state === "intro") { if (!treeWrap.classList.contains("grown")) return; await start(); }
    openTip(i);
  });
});

/* -------------------------------------------------------------- layout */
const L = { W: 0, H: 0, tx: 0, ty: 0, tw: 0, th: 0 };
function layout() {
  const W = innerWidth, H = innerHeight;
  L.W = W; L.H = H;
  const stacked = W / H < 1.05 || (W < 900 && H >= 521);
  S.stacked = stacked;
  body.classList.toggle("stacked", stacked);
  const ratio = 740 / 900;
  let tw, th, tx, ty;
  if (!stacked) {
    const copy = $(".copy").getBoundingClientRect();
    const minLeft = copy.right - 40; // the garland base starts ~70 units into the box
    const avail = W - minLeft - Math.min(24, W * 0.02);
    th = Math.min(H, (avail / ratio));
    tw = th * ratio;
    tx = Math.max(minLeft, Math.min(W * 0.646 - tw / 2, W - tw));
    ty = (H - th) / 2;
  } else {
    const header = $(".top").getBoundingClientRect().bottom;
    const copyTop = header + Math.max(18, H * 0.03);
    body.style.setProperty("--copy-top", copyTop + "px");
    const copyH = $(".copy").getBoundingClientRect().height;
    const top = copyTop + copyH - 4;
    const bottom = H - (H < 700 ? 104 : 118);
    th = Math.max(260, bottom - top) / 0.97;
    tw = th * ratio;
    if (tw > W * 1.04) { tw = W * 1.04; th = tw / ratio; }
    tx = (W - tw) / 2;
    ty = top - th * 0.07; // the top of the viewBox above the star is empty
    if (ty + th * 0.985 > bottom) ty = bottom - th * 0.985;
  }
  Object.assign(L, { tx, ty, tw, th });
  body.classList.toggle("small-tree", tw < 470);
  treeWrap.style.setProperty("--tx", tx + "px");
  treeWrap.style.setProperty("--ty", ty + "px");
  treeWrap.style.setProperty("--tw", tw + "px");
  treeWrap.style.setProperty("--th", th + "px");
  treeWrap.style.setProperty("--k", String(740 / tw)); // user units per CSS px, for stroke widths
  const tcx = tx + tw / 2;
  // tip: tree recedes to the right (desktop) or up (stacked)
  body.style.setProperty("--tip-dx", (stacked ? 0 : W * 0.9 - tcx) + "px");
  body.style.setProperty("--tip-dy", (-ty - th * 0.05) + "px");
  // finale: tree centred, beam rises from the gift
  const finDx = stacked ? 0 : W / 2 - tcx;
  const giftBottom = ty + ((828 + 74 - 30) / 900) * th;
  const finDy = stacked ? Math.max(0, H - 22 - giftBottom) : 0;
  body.style.setProperty("--fin-dx", finDx + "px");
  body.style.setProperty("--fin-dy", finDy + "px");
  L.finDy = finDy;
  const giftTop = ty + finDy + ((828 - 30) / 900) * th - (th * 20) / 900;
  const beamH = Math.max(200, giftTop - (stacked ? 60 : 40));
  body.style.setProperty("--beam-x", tcx + finDx + "px");
  body.style.setProperty("--beam-b", H - giftTop - (th * 18) / 900 + "px");
  body.style.setProperty("--beam-h", beamH + "px");
  body.style.setProperty("--beam-w", Math.min(W * 1.1, beamH * 1.35) + "px");
  // sheet height for stacked tips
  body.style.setProperty("--sheet-h", Math.min(H * 0.64, Math.max(420, H * 0.58)) + "px");
  sizeCanvases();
}

/* ------------------------------------------------------------- canvases */
const snowC = $(".snow"), lightC = $(".lights");
const snowX = snowC.getContext("2d"), lightX = lightC.getContext("2d");
// Performance: snow is soft glow sprites, so it renders at 1x (4x fewer pixels on retina, looks the same).
// Tree lights keep a little more resolution. The loop is capped at ~60 fps (120 Hz screens drew twice as often)
// and drops to ~30 fps on low-power devices.
const DPR = Math.min(devicePixelRatio || 1, 1.5);
const SNOW_DPR = 1;
const LOW = (navigator.hardwareConcurrency || 8) <= 4 || navigator.connection?.saveData;
const MIN_DT = LOW ? 1000 / 31 : 1000 / 61;
function sprite(color, size = 64) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const x = c.getContext("2d"); const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, `rgba(${color},1)`); g.addColorStop(0.18, `rgba(${color},.85)`); g.addColorStop(0.45, `rgba(${color},.18)`); g.addColorStop(1, `rgba(${color},0)`);
  x.fillStyle = g; x.fillRect(0, 0, size, size); return c;
}
const BRASS = sprite("214,190,160"), MIST = sprite("236,234,232"), WHITE = sprite("255,250,240");
let flakes = [], lights = [], sparks = [];
function sizeCanvases() {
  snowC.width = Math.round(L.W * SNOW_DPR); snowC.height = Math.round(L.H * SNOW_DPR);
  lightC.width = Math.round(L.tw * DPR); lightC.height = Math.round(L.th * DPR);
  const n = Math.round(Math.min(LOW ? 90 : 130, (L.W * L.H) / (S.stacked ? 6500 : 9500)));
  flakes = Array.from({ length: reduced ? Math.round(n / 3) : n }, () => newFlake(true));
}
function newFlake(anywhere) {
  return { x: Math.random() * L.W, y: anywhere ? Math.random() * L.H : -10, r: Math.random() < 0.85 ? 0.8 + Math.random() * 1.1 : 1.8 + Math.random() * 1.4,
    vy: 6 + Math.random() * 16, ph: Math.random() * 6.28, a: 0.18 + Math.random() * 0.5, brass: Math.random() < 0.12 };
}
// light positions along the front of the garland, avoiding the ornaments
(function buildLights() {
  const { cx, apex, base, R, turns } = TREE;
  for (let i = 0; i <= 70; i++) {
    const s = (i / 70) * 0.95;
    const t = s * turns * 2 * Math.PI;
    if (Math.cos(t) < 0.15) continue;
    const x = cx + R * (1 - s) * Math.sin(t), y = base - s * (base - apex);
    if (ORN.some((o) => Math.hypot(x - o.x, y - o.y) < o.d / 2 + 6)) continue;
    lights.push({ x, y, s, big: i % 3 === 0, ph: Math.random() * 6.28, sp: 0.8 + Math.random() * 1.6 });
  }
})();
const toTree = (x, y) => [((x - 560) / 740) * L.tw * DPR, ((y - 30) / 900) * L.th * DPR];

let last = performance.now(), running = true, T = 0;
function frame(now) {
  if (!running) return;
  if (now - last < MIN_DT) { requestAnimationFrame(frame); return; }
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  // snow
  snowX.clearRect(0, 0, snowC.width, snowC.height);
  for (const f of flakes) {
    f.y += f.vy * dt; f.x += Math.sin(T * 0.6 + f.ph) * 8 * dt;
    if (f.y > L.H + 10) Object.assign(f, newFlake(false));
    const s = f.r * 5 * SNOW_DPR;
    snowX.globalAlpha = f.a * (0.75 + 0.25 * Math.sin(T * 1.3 + f.ph));
    snowX.drawImage(f.brass ? BRASS : MIST, f.x * SNOW_DPR - s / 2, f.y * SNOW_DPR - s / 2, s, s);
  }
  // sparks (gift)
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.life -= dt; if (p.life <= 0) { sparks.splice(i, 1); continue; }
    p.vy -= 8 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.99;
    const k = Math.min(1, p.life / p.max * 1.6);
    const s = p.r * 6 * SNOW_DPR;
    snowX.globalAlpha = k * p.a;
    snowX.drawImage(p.brass ? BRASS : WHITE, p.x * SNOW_DPR - s / 2, p.y * SNOW_DPR - s / 2, s, s);
  }
  snowX.globalAlpha = 1;
  // tree lights + drawing head
  lightX.clearRect(0, 0, lightC.width, lightC.height);
  const scale = (L.tw / 740) * DPR;
  if (S.drawing) {
    const s = S.drawP, t = s * TREE.turns * 2 * Math.PI;
    const [hx, hy] = toTree(TREE.cx + TREE.R * (1 - s) * Math.sin(t), TREE.base - s * (TREE.base - TREE.apex));
    const z = 46 * scale; lightX.globalAlpha = 1;
    lightX.drawImage(WHITE, hx - z / 2, hy - z / 2, z, z);
    lightX.drawImage(BRASS, hx - z, hy - z, z * 2, z * 2);
  }
  const lit = S.state !== "intro" || S.drawP > 0;
  if (lit) {
    if (S.wave >= 0) { S.wave += dt * 0.55; if (S.wave > 1.4) S.wave = -1; }
    const full = S.opened.size === 6;
    for (const l of lights) {
      if (l.s > S.drawP + 0.001) continue;
      let a = 0.55 + 0.45 * Math.sin(T * l.sp + l.ph);
      if (full) a = 0.75 + 0.25 * a;
      let boost = 0;
      if (S.wave >= 0) boost = Math.exp(-((l.s - S.wave) ** 2) / 0.006);
      const [x, y] = toTree(l.x, l.y);
      const z = (l.big ? 22 : 14) * scale * (1 + boost * 0.9) * (full ? 1.15 : 1);
      lightX.globalAlpha = Math.min(1, a + boost);
      lightX.drawImage(BRASS, x - z / 2, y - z / 2, z, z);
    }
    lightX.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) running = false;
  else if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
});

/* ------------------------------------------------------------- the flow */
async function drawGarland(duration) {
  S.drawing = true;
  const from = S.drawP;
  const t0 = performance.now();
  return new Promise((res) => {
    const step = (now) => {
      const k = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - k, 2.2);
      setDraw(from + (1 - from) * e);
      if (k < 1 && S.drawing) requestAnimationFrame(step);
      else { S.drawing = false; setDraw(1); res(); }
    };
    requestAnimationFrame(step);
  });
}

let introDraw;
function intro() {
  setState("intro");
  setDraw(0);
  if (reduced) { setDraw(1); treeWrap.classList.add("grown"); drawStar(); return; }
  // light falls and the garland draws itself, base to star; then the star and ornaments appear
  introDraw = wait(700).then(() => drawGarland(5200)).then(() => { treeWrap.classList.add("grown"); drawStar(); ORN.forEach((o) => (o.btn.tabIndex = 0)); });
}

async function start() {
  sound.enable();
  sound.chime([0, 2, 4, 7], 0.12);
  if (S.drawing || S.drawP < 1) { S.drawing = false; await drawGarland(900); }
  setState("tree");
  treeWrap.classList.add("grown", "lit");
  ORN.forEach((o) => (o.btn.tabIndex = 0));
  const fresh = !starDrawn;
  drawStar();
  await wait(400);
  $(".topper").classList.add("pulse");
  if (!fresh && !reduced) closeAgain(starSVG);
  const first = ORN[0].btn;
  if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => first.focus({ preventScroll: true }), 1600);
}

const tip = $(".tip"), tipOrb = $(".tip-orb"), tipImg = $(".tip-orb img");
async function openTip(i) {
  if (S.busy || !["tree", "complete", "tip"].includes(S.state)) return;
  S.busy = true;
  const o = ORN[i];
  const from = $(".orn-orb", o.el).getBoundingClientRect();
  S.current = i;
  sound.bell(i);
  // fill the dialog
  $(".tip-pillar").innerHTML = `${o.n} — ${o.pillar}`;
  const [plain, em = ""] = o.title.replace("</em>", "").split("<em>");
  $(".tip-title").innerHTML = [
    ...plain.trim().split(/\s+/).filter(Boolean).map((w) => `<span class="w">${w}</span>`),
    ...em.trim().split(/\s+/).filter(Boolean).map((w) => `<span class="w"><em>${w}</em></span>`),
  ].join(" ");
  $$(".tip-title .w").forEach((w, k) => (w.style.transitionDelay = 0.42 + k * 0.07 + "s"));
  $(".tip-body").textContent = o.body;
  tipImg.src = o.src;
  const remaining = ORN.filter((_, k) => k !== i && !S.opened.has(k)).length;
  $("[data-next]").hidden = remaining === 0;
  tipOrb.style.opacity = 0;
  const wasTip = S.state === "tip";
  tip.hidden = false;
  if (!wasTip) setState("tip");
  o.el.classList.add("away");
  void tip.offsetWidth;
  tip.classList.add("on");
  const to = tipOrb.getBoundingClientRect();
  // FLIP: the ornament leaves the tree and grows into the reveal
  const fly = document.createElement("div");
  fly.className = "flyer";
  fly.innerHTML = `<img src="${o.src}" alt="" />`;
  Object.assign(fly.style, { width: to.width + "px", height: to.height + "px", left: to.left + "px", top: to.top + "px" });
  document.body.appendChild(fly);
  const dx = from.left - to.left, dy = from.top - to.top, k = from.width / to.width;
  const dur = reduced ? 0.01 : 1.05;
  const a1 = animate(fly, { transform: [`translate(${dx}px, ${dy}px) scale(${k})`, "translate(0px, 0px) scale(1)"] }, { duration: dur, ease: [0.65, 0, 0.2, 1] });
  animate($("img", fly), { opacity: [0, 1] }, { duration: dur * 0.75, delay: dur * 0.35, ease: [0.2, 0.7, 0.3, 1] });
  await a1;
  tipOrb.style.opacity = 1;
  fly.remove();
  S.opened.add(i);
  updateProgress();
  S.busy = false;
  const nb = $("[data-next]");
  (nb.hidden ? $(".tip-text [data-close]") : nb).focus({ preventScroll: true });
}

function updateProgress() {
  const n = S.opened.size;
  $$(".dots i").forEach((d, k) => d.classList.toggle("on", k < n));
  $(".count").textContent = fmt(TX.progress, { n });
  $(".progress").setAttribute("aria-label", fmt(TX.progressAria, { n }));
}

async function closeTip(nextIndex = -1) {
  if (S.busy || S.state !== "tip") return;
  S.busy = true;
  const i = S.current;
  tip.classList.remove("on");
  const o = ORN[i];
  o.el.classList.remove("away");
  o.el.classList.add("open", "pop");
  setTimeout(() => o.el.classList.remove("pop"), 1300);
  if (nextIndex >= 0) {
    await wait(reduced ? 50 : 520);
    tip.hidden = true;
    S.busy = false;
    setState("tree");
    await wait(reduced ? 0 : 350);
    return openTip(nextIndex);
  }
  await wait(reduced ? 50 : 600);
  tip.hidden = true;
  S.busy = false;
  if (S.opened.size === 6) return complete();
  setState("tree");
  o.btn.focus({ preventScroll: true });
}

async function complete() {
  setState("tree");
  await wait(500);
  S.wave = 0; // brightening wave from base to star
  sound.chime([0, 4, 7, 9, 12], 0.16);
  await wait(1300);
  const t = $(".topper"); t.classList.remove("pulse"); void t.offsetWidth; t.classList.add("pulse"); if (!reduced) closeAgain(starSVG, { stagger: 70 });
  setState("complete");
  $(".gift").tabIndex = 0;
  await wait(900);
  if (!matchMedia("(pointer: coarse)").matches) $(".copy [data-open-gift]").focus({ preventScroll: true });
}

async function openGift() {
  if (S.state !== "complete") return;
  setState("gift");
  sound.chime([0, 7, 12, 16, 19], 0.2);
  await wait(reduced ? 0 : 650);
  setState("finale");
  burst();
  $(".gift").tabIndex = -1;
  setTimeout(() => $(".finale [data-site]").focus({ preventScroll: true }), 2200);
}

function burst() {
  if (reduced) return;
  const finDx = parseFloat(getComputedStyle(body).getPropertyValue("--fin-dx")) || 0;
  const gx = L.tx + L.tw / 2 + finDx;
  const gy = L.ty + (L.finDy || 0) + ((820 - 30) / 900) * L.th;
  const n = S.stacked ? 70 : 110;
  for (let k = 0; k < n; k++) {
    const life = 1.8 + Math.random() * 2.8;
    sparks.push({ x: gx + (Math.random() - 0.5) * L.tw * 0.12, y: gy, vx: (Math.random() - 0.5) * 70, vy: -(40 + Math.random() * 190),
      r: 0.8 + Math.random() * 1.8, life, max: life, a: 0.6 + Math.random() * 0.4, brass: Math.random() < 0.65 });
  }
  // a gentle trickle while the beam settles
  let c = 0;
  const id = setInterval(() => {
    if (++c > 24 || S.state !== "finale") return clearInterval(id);
    for (let k = 0; k < 4; k++) { const life = 2 + Math.random() * 2.5; sparks.push({ x: gx + (Math.random() - 0.5) * 50, y: gy, vx: (Math.random() - 0.5) * 30, vy: -(30 + Math.random() * 90), r: 0.7 + Math.random() * 1.3, life, max: life, a: 0.7, brass: true }); }
  }, 160);
}

function replay() {
  S.opened.clear(); S.current = -1; S.wave = -1; sparks = [];
  ORN.forEach((o) => { o.el.classList.remove("open", "away", "pop"); o.btn.tabIndex = -1; });
  treeWrap.classList.remove("lit", "grown");
  starDrawn = false; if (!reduced) prepLogo(starSVG);
  $(".topper").classList.remove("pulse");
  $(".gift").tabIndex = -1;
  updateProgress();
  intro();
  setTimeout(() => $("[data-start]").focus({ preventScroll: true }), 900);
}

/* -------------------------------------------------------------- events */
$("[data-start]").addEventListener("click", start);
$$("[data-open-gift]").forEach((b) => b.addEventListener("click", openGift));
$$("[data-close]").forEach((b) => b.addEventListener("click", () => closeTip()));
$("[data-next]").addEventListener("click", () => {
  const order = [0, 1, 2, 3, 4, 5];
  const i = S.current;
  const next = order.map((k) => (i + 1 + k) % 6).find((k) => !S.opened.has(k));
  closeTip(next ?? -1);
});
$("[data-replay]").addEventListener("click", replay);
$("[data-sound]").addEventListener("click", () => sound.toggle());
sound.onchange = (on) => {
  const b = $("[data-sound]"); b.setAttribute("aria-pressed", String(on)); $(".sound-label", b).textContent = on ? TX.soundOn : TX.soundOff;
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (S.state === "tip") closeTip(); }
  if (e.key === "Tab" && S.state === "tip") { // keep focus inside the dialog
    const f = $$(".tip button:not([hidden])").filter((b) => b.offsetParent);
    if (!f.length) return;
    const first = f[0], lastB = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastB.focus(); }
    else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); first.focus(); }
  }
});
// swipe the sheet down to close on phones
(() => {
  let y0 = null;
  tip.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
  tip.addEventListener("touchend", (e) => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90 && S.stacked) closeTip(); y0 = null; }, { passive: true });
})();
initShare(shareData());
buildLangPicker();
$$("[data-share]").forEach((b) => b.addEventListener("click", share));

/* ----------------------------------------------------------- languages */
function shareData() {
  return { title: TX.shareTitle, text: TX.shareText, url: CANON + (LANG === "en" ? "" : `?lang=${LANG}`), copied: TX.copied, copyThis: TX.copyThis };
}
function applyLang(code, save = true) {
  LANG = code; TX = dict(code);
  if (save) saveLang(code);
  document.documentElement.lang = code;
  document.title = TX.docTitle;
  $$("[data-i18n]").forEach((el) => (el.textContent = TX[el.dataset.i18n]));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = TX[el.dataset.i18nHtml]));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", TX[el.dataset.i18nAria]));
  ORN.forEach((o, i) => {
    [o.pillar, o.title, o.body] = TX.orn[i];
    $(".orn-label", o.el).textContent = o.pillar;
    o.btn.setAttribute("aria-label", fmt(TX.ornAria, { n: o.n, p: o.pillar }));
  });
  updateProgress();
  const sb = $("[data-sound]");
  $(".sound-label", sb).textContent = sb.getAttribute("aria-pressed") === "true" ? TX.soundOn : TX.soundOff;
  setShareData(shareData());
  const btn = $(".lang-btn");
  if (btn) {
    const old = $(".flag", btn);
    if (old) old.outerHTML = flagSVG(code);
    else btn.insertAdjacentHTML("afterbegin", flagSVG(code));
    btn.setAttribute("aria-label", `${TX.lang}: ${LANGS.find((l) => l.code === code).name}`);
    $$(".lang-menu [role=option]").forEach((o) => o.setAttribute("aria-selected", String(o.dataset.code === code)));
  }
  layout();
}
function buildLangPicker() {
  const box = $("[data-lang]");
  box.innerHTML = `<button class="lang-btn" type="button" aria-haspopup="listbox" aria-expanded="false"><svg class="chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <ul class="lang-menu" role="listbox" hidden>${LANGS.map((l) => `<li role="option" tabindex="-1" data-code="${l.code}">${flagSVG(l.code)}<span>${l.name}</span></li>`).join("")}</ul>`;
  const btn = $(".lang-btn", box), menu = $(".lang-menu", box);
  const opts = $$("[role=option]", menu);
  const open = (v) => {
    menu.hidden = !v; btn.setAttribute("aria-expanded", String(v)); box.classList.toggle("open", v);
    if (v) (opts.find((o) => o.dataset.code === LANG) || opts[0]).focus({ preventScroll: true });
  };
  btn.addEventListener("click", (e) => { e.stopPropagation(); open(menu.hidden); });
  opts.forEach((o) => o.addEventListener("click", () => { applyLang(o.dataset.code); open(false); btn.focus({ preventScroll: true }); }));
  menu.addEventListener("keydown", (e) => {
    const i = opts.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); opts[(i + opts.length - 1) % opts.length].focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); document.activeElement.click(); }
    else if (e.key === "Escape") { open(false); btn.focus(); }
    else if (e.key === "Tab") open(false);
  });
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) open(false); });
  applyLang(LANG, false);
}

let rz;
addEventListener("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); });

/* ---------------------------------------------------------------- boot */
// warm the image cache for the reveals once the page is idle
const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
idle(() => ORN.forEach((o) => { const im = new Image(); im.decoding = "async"; im.src = o.src; }));

layout();
document.fonts?.ready.then(layout);
requestAnimationFrame(frame);
requestAnimationFrame(() => body.classList.add("ready"));
// transitions stay off until the first frames are painted, so nothing fades out on load (Safari)
requestAnimationFrame(() => requestAnimationFrame(() => {
  document.documentElement.classList.remove("preload");
  if (!reduced) setTimeout(() => drawLogo(brandSVG), 350);
}));
intro();
