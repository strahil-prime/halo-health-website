import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/kumbh-sans/index.css";
// Cyrillic fallbacks for Russian (Instrument Serif and Kumbh Sans have no Cyrillic); unicode-range keeps them off EN/SR pages.
import "@fontsource/cormorant-garamond/cyrillic-400.css";
import "@fontsource/cormorant-garamond/cyrillic-400-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./style.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { logoSVG, markSVG, prepareReveal, playReveal, bindHover } from "./cadieux-mark.ts";
import { blastCompletion } from "./intro-blast.ts";
import { applyDOM, t, has, Q, LANG, ready as i18nReady } from "./i18n.js";
import * as I18N from "./i18n.js";
import { TEAM } from "./team.js";
import { REASONS } from "./content.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const isTouchLayout = () => matchMedia("(hover: none), (max-width: 900px)").matches;
const ease = "expo.out";

/* --------------------------------------------------------------- language */
// Swap copy before anything splits or measures text (SR / RU tables load first).
await i18nReady;
applyDOM();
// Team and reasons come from data; localise them by slug / key.
const SLUGS = I18N.SHARED.team_order;
const TEAM_L = TEAM.map((p, i) => {
  const k = `member.${SLUGS[i]}`;
  if (LANG === "en" || !has(`${k}.name`)) return p;
  return { ...p, name: t(`${k}.name`), role: t(`${k}.role`), quote: t(`${k}.quote`), bio: p.bio.map((b, j) => (has(`${k}.bio.${j + 1}`) ? t(`${k}.bio.${j + 1}`) : b)) };
});
const REASONS_L = REASONS.map((r) => (LANG === "en" ? r : { ...r, name: t(`reason.${r.img}.name`).replace("&", "&amp;"), line: t(`reason.${r.img}.line`) }));

/* ------------------------------------------------------------------ logos */
// Shared CADIEUX "Potential" mark (same module as the alpha teaser and the platform).
// The intro shows the bare symbol; everywhere else the horizontal lockup.
$$("[data-logo]").forEach((el) => {
  const svg = el.dataset.logo === "intro" ? markSVG({ className: "logo" }) : logoSVG({ className: "logo" });
  svg.setAttribute("aria-hidden", "true");
  svg.removeAttribute("role");
  el.replaceChildren(svg);
});
const logoIn = (sel) => $(sel + " svg");

/* --------------------------------------------------------------- reasons */
const reasonsEl = $("[data-reasons]");
reasonsEl.innerHTML =
  REASONS_L.map(
    (r, i) => `
  <li class="reason" data-reason>
    <div class="reason__ph-wrap">
      <div class="reason__ph"><img src="/img/r-${r.img}.webp" alt="" loading="lazy" width="112" height="112" /></div>
      <svg class="reason__ring" viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="60" transform="rotate(-90 64 64)" /></svg>
    </div>
    <span class="num reason__num">${String(i + 1).padStart(2, "0")}</span>
    <i class="rule"></i>
    <h4 class="reason__name">${r.name}</h4>
    <p class="reason__line">${r.line}</p>
  </li>`,
  ).join("") +
  `<li class="reason reason--rest" data-reason>
    <div class="reason__orbit" aria-hidden="true">
      <svg viewBox="0 0 112 112"><circle class="orbit-ring" cx="56" cy="56" r="55.5" /><g class="orbit-spin"><circle class="orbit-dot" cx="108.5" cy="40" r="3.5" /></g></svg>
    </div>
    <i class="rule"></i>
    <h4 class="reason__name">${t("rest.title")}</h4>
    <p class="eyebrow">${t("rest.note")}</p>
  </li>`;

/* ------------------------------------------------------------------ team */
const teamEl = $("[data-team]");
const portrait = (p) => `/img/team-${p.photo || "portrait-placeholder"}-640.webp`;
const plusSVG = `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M0 7h14" /><path class="v" d="M7 0v14" /></svg>`;
teamEl.innerHTML = TEAM_L.map(
  (p, i) => `
  <button class="member" type="button" data-member="${i}" aria-haspopup="dialog" aria-label="${p.name}, ${p.role}. ${t("team.read")}">
    <div class="member__arch" data-arch>
      <img src="${portrait(p)}" alt="" loading="lazy" width="640" height="800" />
      ${p.photo ? "" : `<span class="member__soon">${t("team.soon")}</span>`}
    </div>
    <div class="member__plus-wrap"><span class="member__plus">${plusSVG}</span></div>
    <div class="member__meta">
      <span class="member__name">${p.name}</span>
      <span class="member__role">${p.role}</span>
      <span class="member__read">${t("team.read")}</span>
    </div>
  </button>`,
).join("");

const bioHTML = (p, i, { arch = false } = {}) => `
  ${arch ? `<div class="member__arch" data-stagger><img src="${portrait(p)}" alt="${t("team.portraitOf", { name: p.name })}" width="640" height="800" />${p.photo ? "" : `<span class="member__soon">${t("team.soon")}</span>`}</div>` : ""}
  <span class="bio__count" data-stagger>${String(i + 1).padStart(2, "0")} / ${String(TEAM_L.length).padStart(2, "0")}</span>
  <h3 class="bio__name" id="${arch ? "sheet-name" : `panel-name`}" data-stagger>${p.name}</h3>
  <span class="bio__role" data-stagger>${p.role}</span>
  ${p.quote ? `<p class="bio__quote" data-stagger>${Q[0]}${p.quote}${Q[1]}</p>` : ""}
  <i class="bio__rule" data-stagger></i>
  <div class="bio__text" data-stagger>${p.bio.map((t) => `<p>${t}</p>`).join("")}</div>`;

/* -------------------------------------- pause looping effects off screen */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)), { rootMargin: "120px 0px" });
  $$("[data-live]").forEach((el) => io.observe(el));
}

/* --------------------------------------------------------- smooth scroll */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) }) : $(target)?.scrollIntoView({ behavior: "smooth" }));
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const h = a.getAttribute("href");
    if (h.length < 2 || a.hasAttribute("data-soon")) return;
    e.preventDefault();
    scrollTo(h === "#top" ? 0 : h);
  }),
);

/* ----------------------------------------------------------------- toast */
const toast = $(".toast");
let toastT;
const say = (msg) => {
  toast.textContent = msg;
  toast.classList.add("is-on");
  clearTimeout(toastT);
  toastT = setTimeout(() => toast.classList.remove("is-on"), 2600);
};
$$("[data-soon]").forEach((a) => a.addEventListener("click", (e) => (e.preventDefault(), say(t("foot.soon")))));

/* ---------------------------------------------------------------- intro */
$$(".nav__brand, .foot__brand").forEach((a) => bindHover(a, a.querySelector("svg")));
const heroLines = $$("[data-hero-line]");
heroLines.forEach((l) => (l.innerHTML = `<span>${l.innerHTML}</span>`));

function introTimeline() {
  const seen = root.classList.contains("intro-seen");
  const tl = gsap.timeline({ defaults: { ease } });
  const heroImg = $(".hero__img");

  if (reduce) {
    root.classList.remove("is-loading");
    return tl;
  }
  gsap.set(heroImg, { scale: 1.28, filter: "brightness(0.4)" });
  gsap.set(heroLines.map((l) => l.firstElementChild), { yPercent: 110, rotate: 2.5 });
  gsap.set("[data-hero-in]", { opacity: 0, y: 24 });
  gsap.set(".nav", { opacity: 0, y: -16 });

  const navLogo = logoIn(".nav__brand");
  prepareReveal(navLogo);
  if (!seen) {
    // the C draws, the dots reach round, the O closes for a moment: then the curtain lifts
    const introMark = logoIn(".intro__mark");
    prepareReveal(introMark);
    tl.to(".intro__line span", { scaleX: 1, duration: 3.5, ease: "power2.inOut" }, 0)
      .add(() => playReveal(introMark), 0.1)
      // the completion moment: soft Dusk navy light closes the C into an O (same as alpha)
      .add(() => blastCompletion($(".intro"), introMark), 0.1 + 1.42)
      .to(".intro__mark", { opacity: 0, scale: 0.96, duration: 0.5, ease: "power2.in" }, 3.75)
      .to(".intro__line", { opacity: 0, duration: 0.4 }, 3.75)
      .to(".intro", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "expo.inOut" }, 4.12)
      .add(() => root.classList.remove("is-loading"), 4.55);
  } else {
    tl.add(() => root.classList.remove("is-loading"), 0);
  }
  const t0 = seen ? 0 : 4.22;
  // drop the filter once it is back to 1: a filter on the big parallax image costs every scroll frame
  tl.to(heroImg, { scale: 1.06, filter: "brightness(1)", duration: 3.2, ease: "expo.out", onComplete: () => gsap.set(heroImg, { clearProps: "filter" }) }, t0)
    .to(".nav", { opacity: 1, y: 0, duration: 1.2 }, t0 + 0.6)
    .add(() => playReveal(navLogo, { speed: 1.4 }), t0 + 0.6)
    .to($(".hero__eyebrow"), { opacity: 1, y: 0, duration: 1.2 }, t0 + 0.55)
    .to(heroLines.map((l) => l.firstElementChild), { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.11 }, t0 + 0.6)
    .to($$("[data-hero-in]").filter((e) => !e.classList.contains("hero__eyebrow")), { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, t0 + 1.05);
  return tl;
}

/* ---------------------------------------------------- scroll choreography */
function setupScroll() {
  if (reduce) return;

  // hero parallax: image drifts slower, content lifts and fades
  gsap.to(".hero__media", { yPercent: 22, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__content, .hero__foot", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "35% top", end: "bottom top", scrub: true } });

  // section labels: the rule draws, the word rises
  $$("[data-label]").forEach((el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" } });
    tl.from(el.querySelector(".rule"), { scaleX: 0, duration: 1.6, ease: "expo.inOut" }).from(el.querySelector("span"), { y: 14, opacity: 0, duration: 1, ease }, 0.2);
  });

  // lines of display type rise out of a mask
  $$("[data-lines]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "sl",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 108,
          rotate: 1.5,
          duration: 1.4,
          stagger: 0.09,
          ease,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }),
    });
  });

  // words light up as you read (02 Intro)
  $$("[data-scrub-words]").forEach((el) => {
    const split = SplitText.create(el, { type: "words", wordsClass: "w" });
    gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
  });

  $$("[data-fade]").forEach((el) => gsap.from(el, { y: 26, opacity: 0, duration: 1.3, ease, scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
  $$("[data-draw]").forEach((el) => gsap.from(el, { scaleX: 0, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));

  // photo: unveils from below, then keeps drifting
  $$("[data-reveal-photo]").forEach((el) => {
    const img = el.querySelector("img");
    gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } })
      .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" })
      .from(img, { scale: 1.35, duration: 2.4, ease }, 0);
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // three columns
  const cols = $$("[data-col]");
  gsap.timeline({ scrollTrigger: { trigger: ".cols", start: "top 85%", once: true } })
    .from(cols.map((c) => c.querySelector(".rule")), { scaleX: 0, duration: 1.4, stagger: 0.14, ease: "expo.inOut" })
    .from(cols.map((c) => [...c.children].slice(1)), { y: 30, opacity: 0, duration: 1.2, stagger: 0.06, ease }, 0.35);

  // light sheet slides up over the dark page with softened corners
  gsap.fromTo(
    ".reasons__sheet",
    { borderRadius: "48px 48px 0 0", scale: 0.94 },
    { borderRadius: "0px 0px 0 0", scale: 1, ease: "none", scrollTrigger: { trigger: ".reasons", start: "top bottom", end: "top 25%", scrub: true } },
  );
  const reasons = $$("[data-reason]");
  ScrollTrigger.batch(reasons, {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.timeline()
        .from(batch.map((r) => r.querySelector(".reason__ph, .reason__orbit")), { scale: 0.5, rotate: -25, opacity: 0, duration: 1.4, stagger: 0.1, ease })
        .from(batch.map((r) => r.querySelector(".rule")), { scaleX: 0, duration: 1.2, stagger: 0.1, ease: "expo.inOut" }, 0.1)
        .from(batch.map((r) => [r.querySelector(".reason__name"), r.querySelector(".reason__line, .eyebrow"), r.querySelector(".reason__num")]), { y: 22, opacity: 0, duration: 1.1, stagger: 0.05, ease }, 0.3),
  });

  // team arches rise; portraits settle inside them
  ScrollTrigger.batch($$("[data-member]"), {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.timeline()
        .fromTo(batch.map((m) => m.querySelector("[data-arch]")), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)", duration: 1.6, stagger: 0.12, ease: "expo.inOut" })
        .from(batch.map((m) => m.querySelector("[data-arch] img")), { scale: 1.3, duration: 2.2, stagger: 0.12, ease }, 0)
        .from(batch.map((m) => m.querySelector(".member__plus")), { scale: 0, rotate: -90, duration: 1, stagger: 0.12, ease: "back.out(1.8)" }, 0.9)
        .from(batch.map((m) => m.querySelector(".member__meta")), { y: 24, opacity: 0, duration: 1.1, stagger: 0.12, ease }, 0.7),
  });

  // invitation: deep parallax, the pool slowly comes forward
  gsap.fromTo(".invite__media img", { yPercent: -10, scale: 1.12 }, { yPercent: 8, scale: 1, ease: "none", scrollTrigger: { trigger: ".invite", start: "top bottom", end: "bottom top", scrub: true } });

  // footer logo draws itself
  [logoIn(".foot__brand"), logoIn(".foot__mark")].forEach((svg, i) => {
    prepareReveal(svg);
    ScrollTrigger.create({ trigger: i ? ".foot__mark" : ".foot", start: "top 90%", once: true, onEnter: () => playReveal(svg) });
  });

  // nav: hide on the way down, return on the way up; swap in the CTA after the hero
  const nav = $("[data-nav]");
  const sheetEl = $(".reasons__sheet");
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle("is-scrolled", y > 40);
      const r = sheetEl.getBoundingClientRect();
      nav.classList.toggle("on-light", r.top <= 48 && r.bottom >= 48);
      nav.classList.toggle("is-hidden", self.direction === 1 && y > window.innerHeight * 0.6 && !sheetOpen);
    },
  });
  ScrollTrigger.create({
    trigger: ".hero",
    start: "bottom 30%",
    endTrigger: ".invite",
    end: "top 60%",
    onToggle: (self) => nav.classList.toggle("show-cta", self.isActive && !root.classList.contains("signed")),
  });
}

/* ------------------------------------------------------- hero pointer drift */
function heroPointer() {
  if (reduce || !finePointer) return;
  const img = $(".hero__img");
  const glow = $(".hero__glow");
  const text = $(".hero__content");
  const xi = gsap.quickTo(img, "x", { duration: 1.6, ease: "power3" });
  const yi = gsap.quickTo(img, "y", { duration: 1.6, ease: "power3" });
  const xg = gsap.quickTo(glow, "x", { duration: 2.4, ease: "power3" });
  const yg = gsap.quickTo(glow, "y", { duration: 2.4, ease: "power3" });
  const xt = gsap.quickTo(text, "x", { duration: 1.8, ease: "power3" });
  $(".hero").addEventListener("pointermove", (e) => {
    const nx = e.clientX / innerWidth - 0.5;
    const ny = e.clientY / innerHeight - 0.5;
    xi(nx * -26);
    yi(ny * -16);
    xg(nx * 60);
    yg(ny * 40);
    xt(nx * 8);
  });
}

/* ----------------------------------------------------------------- helix */
function helix() {
  const fig = $("[data-helix]");
  const front = $(".helix__front", fig);
  const back = $(".helix__back", fig);
  const rungs = $(".helix__rungs", fig);
  const dot = $(".helix__dot", fig);
  const halo = $(".helix__halo", fig);
  const W = 1482, C = 234, A = 185.25, P = 415, STEP = 29.64;
  let phase = 0, mouseX = -9999, swell = 0, progress = 0.55, active = false;

  const amp = (x) => A * (1 + 0.1 * swell * Math.exp(-(((x - mouseX) / 170) ** 2)));
  const yA = (x) => C - amp(x) * Math.sin((2 * Math.PI * x) / P + phase);

  function draw() {
    let a = "", b = "", r = "";
    for (let x = 0; x <= W; x += 6) {
      const s = Math.sin((2 * Math.PI * x) / P + phase);
      const m = amp(x);
      a += `${x ? "L" : "M"}${x} ${(C - m * s).toFixed(1)}`;
      b += `${x ? "L" : "M"}${x} ${(C + m * s).toFixed(1)}`;
    }
    for (let x = STEP; x < W; x += STEP) {
      const s = Math.sin((2 * Math.PI * x) / P + phase) * amp(x);
      r += `M${x.toFixed(1)} ${(C - s).toFixed(1)}V${(C + s).toFixed(1)}`;
    }
    front.setAttribute("d", a);
    back.setAttribute("d", b);
    rungs.setAttribute("d", r);
    const dx = 120 + progress * (W - 240);
    const dy = yA(dx);
    dot.setAttribute("cx", dx); dot.setAttribute("cy", dy);
    halo.setAttribute("cx", dx); halo.setAttribute("cy", dy);
  }

  if (reduce) {
    phase = 1.15;
    draw();
    return;
  }
  draw();
  const tick = (t, dt) => {
    if (!active) return;
    phase -= dt * 0.00032;
    swell += ((mouseX > -999 ? 1 : 0) - swell) * 0.06;
    draw();
  };
  gsap.ticker.add(tick);
  ScrollTrigger.create({ trigger: fig, start: "top bottom", end: "bottom top", onToggle: (s) => (active = s.isActive), onUpdate: (s) => { progress = 0.15 + s.progress * 0.7; phase = -s.progress * 4.2 + (phase % 0.0001); } });
  gsap.fromTo(".helix__wipe", { attr: { x: -1482 } }, { attr: { x: 0 }, duration: 2.6, ease: "power3.inOut", scrollTrigger: { trigger: fig, start: "top 80%", once: true } });
  gsap.from([dot, halo], { opacity: 0, duration: 1, delay: 1.6, scrollTrigger: { trigger: fig, start: "top 80%", once: true } });
  if (finePointer) {
    const svg = $(".helix__svg", fig);
    svg.addEventListener("pointermove", (e) => {
      const r = svg.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * W;
    });
    svg.addEventListener("pointerleave", () => (mouseX = -9999));
  }
}

/* --------------------------------------------------------- team: desktop */
let sheetOpen = false;
function teamPanel() {
  const grid = teamEl;
  const panel = document.createElement("div");
  panel.className = "panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "panel-name");
  panel.innerHTML = `<div class="panel__pointer"></div><div class="panel__scroll" data-lenis-prevent></div>`;
  grid.appendChild(panel);
  const scroller = $(".panel__scroll", panel);
  const members = $$("[data-member]", grid);
  let current = -1, closeT = 0, openT = 0;

  function place(i) {
    const card = members[i];
    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const col = i % cols;
    const gap = parseFloat(getComputedStyle(grid).columnGap);
    const cw = card.offsetWidth;
    const span = cols >= 4 ? 2 : 1;
    const left = col >= cols / 2;
    const width = span * cw + (span - 1) * gap;
    const x = left ? card.offsetLeft - gap - width : card.offsetLeft + cw + gap;
    panel.style.width = `${width}px`;
    panel.style.left = `${x}px`;
    panel.style.top = `${card.offsetTop}px`;
    panel.classList.toggle("on-left", left);
    panel.classList.toggle("on-right", !left);
    return left;
  }

  function open(i) {
    if (isTouchLayout()) return;
    clearTimeout(closeT);
    if (i === current) return;
    const first = current === -1;
    current = i;
    members.forEach((m, k) => m.classList.toggle("is-active", k === i));
    grid.classList.add("has-focus");
    scroller.innerHTML = bioHTML(TEAM_L[i], i);
    scroller.scrollTop = 0;
    const left = place(i);
    gsap.killTweensOf(panel);
    gsap.set(panel, { visibility: "visible" });
    if (reduce) return gsap.set(panel, { opacity: 1 });
    gsap.fromTo(panel, { opacity: first ? 0 : 0.6, x: left ? 24 : -24, clipPath: left ? "inset(0% 0% 0% 100% round 24px)" : "inset(0% 100% 0% 0% round 24px)" }, { opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 0.9, ease: "expo.out" });
    gsap.from($$("[data-stagger]", panel), { y: 18, opacity: 0, duration: 0.9, stagger: 0.05, ease, delay: 0.08 });
  }
  function close() {
    if (current === -1) return;
    current = -1;
    members.forEach((m) => m.classList.remove("is-active"));
    grid.classList.remove("has-focus");
    gsap.to(panel, { opacity: 0, x: panel.classList.contains("on-left") ? 16 : -16, duration: 0.45, ease: "power2.in", onComplete: () => current === -1 && gsap.set(panel, { visibility: "hidden" }) });
  }
  const scheduleClose = () => { clearTimeout(openT); clearTimeout(closeT); closeT = setTimeout(close, 220); };

  members.forEach((m, i) => {
    m.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(closeT); clearTimeout(openT);
      openT = setTimeout(() => open(i), current === -1 ? 90 : 0);
    });
    m.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && scheduleClose());
    m.addEventListener("click", () => (isTouchLayout() ? openSheet(i) : current === i ? close() : open(i)));
    m.addEventListener("focus", () => !isTouchLayout() && m.matches(":focus-visible") && open(i));
  });
  panel.addEventListener("pointerenter", () => clearTimeout(closeT));
  panel.addEventListener("pointerleave", scheduleClose);
  grid.addEventListener("focusout", (e) => !grid.contains(e.relatedTarget) && close());
  addEventListener("keydown", (e) => e.key === "Escape" && close());
  addEventListener("resize", () => current > -1 && place(current));
}

/* --------------------------------------------------- team: full-screen bio */
const sheet = $("[data-sheet]");
const sheetBody = $("[data-sheet-body]");
let sheetIdx = 0, lastFocus = null;
function renderSheet(i, dir = 0) {
  sheetIdx = (i + TEAM.length) % TEAM.length;
  const prev = TEAM_L[(sheetIdx - 1 + TEAM.length) % TEAM.length];
  const next = TEAM_L[(sheetIdx + 1) % TEAM.length];
  const first = (n) => n.name.replace(/^(Dr\.?|Д-р)\s*/, "").split(" ")[0];
  const swap = () => {
    sheetBody.innerHTML = bioHTML(TEAM_L[sheetIdx], sheetIdx, { arch: true });
    $(".sheet__scroll").scrollTop = 0;
    $("[data-sheet-prev] b").textContent = first(prev);
    $("[data-sheet-next] b").textContent = first(next);
    $(".sheet__count").textContent = `${String(sheetIdx + 1).padStart(2, "0")} / ${String(TEAM.length).padStart(2, "0")}`;
    if (!reduce) gsap.from($$("[data-stagger]", sheetBody), { x: dir * 40, y: dir ? 0 : 24, opacity: 0, duration: 0.9, stagger: 0.05, ease });
  };
  if (dir && !reduce) gsap.to(sheetBody, { x: -dir * 40, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => { gsap.set(sheetBody, { x: 0, opacity: 1 }); swap(); } });
  else swap();
}
function openSheet(i) {
  lastFocus = document.activeElement;
  sheetOpen = true;
  sheet.hidden = false;
  renderSheet(i);
  lenis?.stop();
  document.body.style.overflow = "hidden";
  history.pushState({ sheet: true }, "", "#team");
  if (reduce) gsap.set(sheet, { clipPath: "inset(0% 0 0 0)" });
  else gsap.fromTo(sheet, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" });
  setTimeout(() => $("[data-sheet-close]").focus({ preventScroll: true }), 50);
}
function closeSheet(fromPop = false) {
  if (!sheetOpen) return;
  sheetOpen = false;
  const done = () => { sheet.hidden = true; lenis?.start(); document.body.style.overflow = ""; lastFocus?.focus({ preventScroll: true }); };
  if (reduce) done();
  else gsap.to(sheet, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut", onComplete: done });
  if (!fromPop && history.state?.sheet) history.back();
}
$("[data-sheet-close]").addEventListener("click", () => closeSheet());
$("[data-sheet-prev]").addEventListener("click", () => renderSheet(sheetIdx - 1, -1));
$("[data-sheet-next]").addEventListener("click", () => renderSheet(sheetIdx + 1, 1));
addEventListener("popstate", () => closeSheet(true));
addEventListener("keydown", (e) => {
  if (!sheetOpen) return;
  if (e.key === "Escape") closeSheet();
  if (e.key === "ArrowRight") renderSheet(sheetIdx + 1, 1);
  if (e.key === "ArrowLeft") renderSheet(sheetIdx - 1, -1);
});
let tx = 0, ty = 0;
sheet.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
sheet.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - tx;
  const dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) renderSheet(sheetIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});

/* ---------------------------------------------------------------- signup */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function markSigned() {
  root.classList.add("signed");
  $("[data-nav]").classList.remove("show-cta");
  $$("[data-signup]").forEach((f) => f.classList.add("is-done"));
  $$(".signup__note, .invite__note, .signup__consent").forEach((n) => gsap.to(n, { opacity: 0.0001, duration: 0.4 }));
}
$$("[data-signup]").forEach((form) => {
  const input = form.querySelector("input");
  const err = form.parentElement.querySelector(".signup__error");
  input.addEventListener("input", () => { form.classList.remove("is-invalid"); err.textContent = ""; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.classList.contains("is-busy") || form.classList.contains("is-done")) return;
    if (!EMAIL.test(input.value.trim())) {
      form.classList.remove("is-invalid");
      void form.offsetWidth;
      form.classList.add("is-invalid");
      err.textContent = t("signup.error");
      input.focus();
      return;
    }
    form.classList.add("is-busy");
    // Teaser only: nothing is sent or stored yet (see README). A mailing service plugs in here.
    setTimeout(() => { form.classList.remove("is-busy"); input.value = ""; markSigned(); }, 1100);
  });
});

/* ------------------------------------------------------ cursor & magnets */
function cursor() {
  if (!finePointer || reduce) return;
  const c = $(".cursor");
  const xs = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
  const ys = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", (e) => { xs(e.clientX); ys(e.clientY); });
  document.addEventListener("pointerover", (e) => {
    const t = e.target;
    c.classList.toggle("is-read", !!t.closest("[data-member] [data-arch]") && !t.closest(".member.is-active"));
    c.classList.toggle("is-link", !!t.closest("a, button, input") && !t.closest("[data-member] [data-arch]"));
    c.classList.toggle("is-hidden", !!t.closest(".panel, .sheet"));
  });
  document.addEventListener("pointerleave", () => c.classList.add("is-hidden"));
  document.addEventListener("pointerenter", () => c.classList.remove("is-hidden"));

  $$(".pill, .member__plus, .scroll-cue").forEach((el) => {
    const xq = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const yq = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xq((e.clientX - r.left - r.width / 2) * 0.22);
      yq((e.clientY - r.top - r.height / 2) * 0.3);
    });
    el.addEventListener("pointerleave", () => { xq(0); yq(0); });
  });
}

/* ------------------------------------------------------------------- go */
const start = () => {
  teamPanel();
  helix();
  heroPointer();
  cursor();
  setupScroll();
  introTimeline();
  addEventListener("load", () => ScrollTrigger.refresh());
};
document.fonts?.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(start) : start();
