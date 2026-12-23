import "./style.css";
import { logoSVG, monogramSVG } from "./logo.js";
import { prepLogo, drawLogo, showLogo, closeAgain, hoverLogo } from "./logo-motion.js";
import { LANGS, pickLang, saveLang, dict, fmt } from "./i18n.js";
import { initShare, setShareData, share } from "./share.js";
import { sound } from "./sound.js";

const SITE_URL = "https://cadieux-teaser-website-alpha.vercel.app";
const PHOTOS = ["/img/01-nutrition.webp", "/img/02-movement.webp", "/img/03-sleep.webp", "/img/04-stress.webp", "/img/05-connection.webp"];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const body = document.body;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const CANON = document.querySelector("link[rel=canonical]")?.href || location.origin + "/";
const params = new URLSearchParams(location.search);
let LANG = pickLang(), TX = dict(LANG);

/* ------------------------------------------------------------------ logo */
const brand = $("[data-logo]");
brand.innerHTML = logoSVG();
const brandSVG = $("svg", brand);
hoverLogo(brand);
brand.addEventListener("click", (e) => e.preventDefault());
if (!reduced) prepLogo(brandSVG);

// the star: the CADIEUX circle, and the completion arc that closes the C into an O
const star = $(".star");
const monoBox = $("[data-mono]", star);
monoBox.innerHTML = monogramSVG(14.47);
const monoSVG = $("svg", monoBox);
// from the bottom tip, through the open side, to the top tip (ring centre 178.46, 178.48, r 171.24)
const arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
arc.setAttribute("d", "M288.569 309.66A171.24 171.24 0 0 0 288.569 47.3075");
arc.setAttribute("class", "complete");
monoSVG.querySelector(".logo-mono").appendChild(arc);
prepLogo(monoSVG);
const arcLen = 171.24 * (100 / 180) * Math.PI;
arc.style.strokeDasharray = `${arcLen}`; arc.style.strokeDashoffset = `${arcLen}`;
function completeO(on) {
  arc.getAnimations().forEach((a) => a.cancel());
  if (!on) { arc.animate([{ strokeDashoffset: 0, opacity: 1 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 900, easing: "ease", fill: "forwards" }); return; }
  closeAgain(monoSVG, { stagger: 45 });
  arc.animate([{ strokeDashoffset: arcLen, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }],
    { duration: 900, delay: 380, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" });
  star.classList.add("whole");
}

/* ------------------------------------------------------------ the film */
let film = null;
const setState = (s) => (body.dataset.state = s);
const rt = $(".rt"), rtNum = $(".rt-num"), rtPillar = $(".rt-pillar"), rtLine = $(".rt-line");
const dots = $$(".progress i");
let shown = -1;

function showText(i) {
  shown = i;
  rtNum.textContent = String(i + 1).padStart(2, "0");
  rtPillar.textContent = TX.orn[i][0];
  rtLine.innerHTML = TX.orn[i][1];
  rt.classList.add("on");
}
function hideText() { rt.classList.remove("on"); shown = -1; }

function onReveal(i) {
  if (body.dataset.state === "intro") setState("film");
  body.classList.add("veiled");
  dots.forEach((d, k) => d.classList.toggle("now", k === i));
  sound.chime(i);
  if (fb) fb.show(i);
}
function onHold(i) { showText(i); }
function onLeave() { hideText(); body.classList.remove("veiled"); if (fb) fb.hide(); }
function onSettled(i) { dots[i].classList.add("on"); dots[i].classList.remove("now"); }
async function onDone() {
  setState("closing");
  await (film ? film.pulse(reduced ? 1.2 : 2.8) : wait(1200));
  completeO(true);
  sound.finale();
  await wait(700);
  setState("finale");
  $("[data-share]").tabIndex = 0; $("[data-replay]").tabIndex = 0;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function replay() {
  if (body.dataset.state !== "finale") return;
  completeO(false);
  star.classList.remove("whole");
  dots.forEach((d) => d.classList.remove("on", "now"));
  $("[data-share]").tabIndex = -1; $("[data-replay]").tabIndex = -1;
  setState("film");
  if (film) film.replay(); else fb.replay();
}
$("[data-replay]").addEventListener("click", replay);

/* ------------------------------------------- fallback without WebGL */
// The same story with plain HTML: the photo appears in a round window, one ornament at a time.
let fb = null;
function fallback() {
  body.classList.add("nogl");
  const orb = $(".fb-orb"), img = $("img", orb);
  let timer = [];
  const run = () => {
    let t = 4200;
    PHOTOS.forEach((_, i) => {
      timer.push(setTimeout(() => onReveal(i), t));
      timer.push(setTimeout(() => onHold(i), t + 900));
      timer.push(setTimeout(() => onLeave(i), t + 5000));
      timer.push(setTimeout(() => onSettled(i), t + 5600));
      t += 6200;
    });
    timer.push(setTimeout(onDone, t));
  };
  fb = {
    show(i) { img.src = PHOTOS[i]; orb.classList.add("on"); },
    hide() { orb.classList.remove("on"); },
    replay() { timer.forEach(clearTimeout); timer = []; run(); },
    start: run,
  };
}

/* ------------------------------------------------------------ layout */
function applyLayout(L) {
  body.classList.toggle("stacked", L.stacked);
  const s = L.star;
  star.style.setProperty("--x", `${s.x}px`); star.style.setProperty("--y", `${s.y}px`); star.style.setProperty("--s", `${Math.max(22, s.size)}px`);
  const r = document.documentElement.style;
  r.setProperty("--rt-top", `${L.target.y + L.target.d / 2 + 26}px`);
  r.setProperty("--orb-x", `${L.target.x}px`); r.setProperty("--orb-y", `${L.target.y}px`); r.setProperty("--orb-d", `${L.target.d}px`);
}
function fallbackLayout() {
  const w = innerWidth, h = innerHeight, stacked = w / h < 0.9 || w < 760;
  const d = stacked ? Math.min(w * 0.62, h * 0.33) : Math.min(h * 0.46, w * 0.3);
  const target = stacked ? { x: w / 2, y: h * 0.4, d } : { x: w * 0.665, y: h * 0.48, d };
  const sy = stacked ? h * 0.3 : h * 0.12;
  applyLayout({ w, h, stacked, target, star: { x: target.x, y: sy, size: 44 } });
}

/* ------------------------------------------------------------ sound */
const soundBtn = $("[data-sound]");
sound.onchange = (on) => {
  soundBtn.setAttribute("aria-pressed", String(on));
  $(".sound-label", soundBtn).textContent = on ? TX.soundOn : TX.soundOff;
};
soundBtn.addEventListener("click", () => sound.toggle());

/* ------------------------------------------------------------ languages */
function shareData() {
  return { title: TX.shareTitle, text: TX.shareText, url: CANON + (LANG === "en" ? "" : `?lang=${LANG}`), copied: TX.copied, copyThis: TX.copyThis };
}
function siteURL() { return LANG === "sr" || LANG === "ru" ? `${SITE_URL}/?lang=${LANG}` : SITE_URL; }
function applyLang(code, save = true) {
  LANG = code; TX = dict(code);
  if (save) saveLang(code);
  document.documentElement.lang = code;
  document.title = TX.docTitle;
  $$("[data-i18n]").forEach((el) => (el.textContent = TX[el.dataset.i18n]));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = TX[el.dataset.i18nHtml]));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", TX[el.dataset.i18nAria]));
  $$("[data-site]").forEach((a) => (a.href = siteURL()));
  if (shown >= 0) showText(shown);
  $(".sound-label", soundBtn).textContent = soundBtn.getAttribute("aria-pressed") === "true" ? TX.soundOn : TX.soundOff;
  setShareData(shareData());
  const btn = $(".lang-btn");
  if (btn) {
    $(".lang-code", btn).textContent = code.toUpperCase();
    btn.setAttribute("aria-label", `${TX.lang}: ${LANGS.find((l) => l.code === code).name}`);
    $$(".lang-menu [role=option]").forEach((o) => o.setAttribute("aria-selected", String(o.dataset.code === code)));
  }
}
function buildLangPicker() {
  const box = $("[data-lang]");
  box.innerHTML = `<button class="lang-btn" type="button" aria-haspopup="listbox" aria-expanded="false"><span class="lang-code">EN</span><svg class="chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <ul class="lang-menu" role="listbox" hidden>${LANGS.map((l) => `<li role="option" tabindex="-1" data-code="${l.code}" lang="${l.code}"><i></i><span>${l.name}</span></li>`).join("")}</ul>`;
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
initShare(shareData());
buildLangPicker();
$$("[data-share]").forEach((b) => b.addEventListener("click", share));

/* ---------------------------------------------------------------- boot */
async function boot() {
  let ok = false;
  try {
    const { Film, webglOK } = await import("./film.js");
    if (webglOK()) {
      film = new Film($(".gl"), { photos: PHOTOS, logoSvg: monogramSVG(14.47).replace('stroke="currentColor"', 'stroke="#E3E1E0"').replace('fill="currentColor"', 'fill="#E3E1E0"').replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" '), reduced });
      ok = true;
    }
  } catch (e) { console.warn("3D unavailable", e); }
  if (!ok) { fallback(); fallbackLayout(); addEventListener("resize", fallbackLayout); }
  else {
    film.on("layout", applyLayout); applyLayout(film.layout);
    film.on("reveal", onReveal); film.on("hold", onHold); film.on("leave", onLeave); film.on("settled", onSettled); film.on("done", onDone);
    film.on("drawn", () => { star.classList.add("on"); reduced ? showLogo(monoSVG) : drawLogo(monoSVG, { speed: 1.1 }); });
    await Promise.race([film.ready.catch(() => {}), wait(2500)]);
  }
  await document.fonts?.ready;
  body.classList.add("ready");
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("preload")));
  if (!reduced) setTimeout(() => drawLogo(brandSVG), 200);
  setTimeout(() => body.classList.add("open-in"), 450);
  // debug: ?state=finale jumps to the end (for the OG image and reviews)
  if (params.get("state") === "finale") {
    if (film) { film.drawT = 1; film.U.uDraw.value = 1.02; film.orns.forEach((o) => { o.pop = 1; o.openTo = 1; o.open = 1; }); film.next = 5; film.done = true; film.auto = false; film.warmTo = 1; film.emit("drawn"); }
    dots.forEach((d) => d.classList.add("on"));
    setTimeout(() => { completeO(true); setState("finale"); }, 1600);
    return;
  }
  if (!ok) { star.classList.add("on"); showLogo(monoSVG); fb.start(); return; }
  setTimeout(() => film.start(), reduced ? 200 : 700);
}
boot();
