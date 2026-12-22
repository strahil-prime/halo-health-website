import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { logoSVG, markSVG, prepareReveal, playReveal, loopPotential, bindHover } from './cadieux-mark';
import { blastCompletion } from './intro-blast';
import { buildHelixBand } from './helix-band';
import { initTeam } from './team-ui';
import { initForms } from './forms';
import { applyI18n } from './i18n';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];

applyI18n();
const root = document.documentElement;
root.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'expo.out';

/* ---------- Static bits ---------- */
const logos = $$('[data-logo]').map((el) => {
  const svg = logoSVG({ label: 'CADIEUX' });
  el.append(svg);
  bindHover(el, svg);
  return svg;
});
$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
const introMark = markSVG({ label: 'CADIEUX' });
$('[data-intro-mark]').append(introMark);
prepareReveal(introMark);
const marks = $$('[data-draw-mark]').map((el) => {
  const svg = markSVG({ label: 'CADIEUX' });
  svg.setAttribute('aria-hidden', 'true');
  el.append(svg);
  prepareReveal(svg);
  bindHover(el, svg);
  return { el, svg };
});
const headerLogo = logos[0]!;
const footMarkEl = document.querySelector<HTMLElement>('[data-foot-mark]');
const footMark = footMarkEl ? { el: footMarkEl, svg: logoSVG({ label: 'CADIEUX' }) } : null;
if (footMark) { footMark.svg.setAttribute('aria-hidden', 'true'); footMark.el.append(footMark.svg); if (!reduced) prepareReveal(footMark.svg); }
if (!reduced) prepareReveal(headerLogo);

/* ---------- Split words ---------- */
function splitWords(el: HTMLElement, cls: 'mask' | 'scrub') {
  const words = (el.textContent || '').trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent!.trim());
  el.innerHTML = words
    .map((w) => (cls === 'mask' ? `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>` : `<span class="sw-word" aria-hidden="true">${w}</span>`))
    .join(' ');
}
$$('[data-split], [data-hero-split]').forEach((el) => splitWords(el, 'mask'));
$$('[data-scrub-words]').forEach((el) => splitWords(el, 'scrub'));

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
let wakeScroll = () => {};
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
  // Lenis only needs frames while the page moves. Let it sleep when idle so an
  // untouched page stops asking for a new frame 60 times a second.
  const raf = (t: number) => lenis!.raf(t * 1000);
  let awake = false;
  let idle = 0;
  const sleep = () => {
    if (lenis!.isScrolling) { idle = window.setTimeout(sleep, 400); return; }
    awake = false;
    gsap.ticker.remove(raf);
  };
  const wake = () => {
    if (!awake) { awake = true; gsap.ticker.add(raf); }
    clearTimeout(idle);
    idle = window.setTimeout(sleep, 1600);
  };
  for (const ev of ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown', 'scroll']) addEventListener(ev, wake, { passive: true, capture: true });
  wake();
  wakeScroll = wake;
}
export const scrollLock = (on: boolean) => {
  wakeScroll();
  if (lenis) (on ? lenis.stop() : lenis.start());
  document.body.style.overflow = on ? 'hidden' : '';
};
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    const target = id === '#top' ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    wakeScroll();
    if (lenis) lenis.scrollTo(target as HTMLElement | number, { duration: 1.8, offset: id === '#join' ? -40 : 0 });
    else if (typeof target === 'number') scrollTo({ top: 0 }); else (target as HTMLElement).scrollIntoView();
    if (id === '#join') setTimeout(() => $<HTMLInputElement>('#email-join').focus({ preventScroll: true }), 1700);
  }),
);

/* ---------- Header + progress ---------- */
const header = $('.site-header');
const bar = $('.progress span');
let lastY = 0;
const onScroll = () => {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  header.classList.toggle('is-scrolled', y > innerHeight * 0.85);
  const goingDown = y > lastY + 2;
  const goingUp = y < lastY - 2;
  if (goingDown && y > 240) header.classList.add('is-hidden');
  else if (goingUp || y < 240) header.classList.remove('is-hidden');
  lastY = y;
};
addEventListener('scroll', onScroll, { passive: true });

/* ---------- Helix + team + forms ---------- */
const helixHost = $('[data-helix-band]');
const helix = buildHelixBand(helixHost, reduced, finePointer);
initTeam(scrollLock, reduced);
initForms(reduced);
// Only the visible signup pill keeps its chrome light turning.
const offscreen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)));
$$('[data-signup], .hero').forEach((f) => offscreen.observe(f));

/* ---------- Intro ---------- */
function intro(): Promise<void> {
  const el = $('.intro');
  if (reduced) { el.remove(); root.classList.remove('is-loading'); return Promise.resolve(); }
  const seen = sessionStorage.getItem('cx-intro') === '1';
  sessionStorage.setItem('cx-intro', '1');
  const count = $('[data-intro-count]');
  const heroImg = $<HTMLImageElement>('.hero-media img');
  return new Promise((resolve) => {
    gsap.set(el, { clipPath: 'inset(0 0 0% 0)' });
    const n = { v: 0 };
    const speed = seen ? 2.2 : 1;
    const minDur = seen ? 1.3 : 2.9;
    gsap.to(n, { v: 100, duration: minDur, ease: 'power2.inOut', onUpdate: () => (count.textContent = String(Math.round(n.v)).padStart(2, '0')) });
    const ready = Promise.all([
      playReveal(introMark, { speed, delay: 0.1 }),
      // The completion moment: blue light closes the C into an O and blasts out.
      new Promise<void>((r) => setTimeout(() => blastCompletion(el, introMark, { speed }).then(r), (0.1 + 1.42 / speed) * 1000)),
      document.fonts.ready.catch(() => undefined),
      heroImg.complete ? Promise.resolve() : new Promise((r) => { heroImg.addEventListener('load', r, { once: true }); heroImg.addEventListener('error', r, { once: true }); }),
      new Promise((r) => setTimeout(r, minDur * 1000)),
    ]);
    // If anything is still loading after the reveal, the dots keep breathing.
    let stopLoop = () => {};
    const loopTimer = setTimeout(() => (stopLoop = loopPotential(introMark)), (minDur + 0.2) * 1000);
    ready.then(() => {
      clearTimeout(loopTimer);
      stopLoop();
      gsap.timeline({ onComplete: () => el.remove() })
        .to('.intro-count', { opacity: 0, duration: 0.4 }, 0)
        .to('.intro-mark', { scale: 0.9, opacity: 0, duration: 0.7, ease: 'power3.in' }, 0)
        .add(() => { root.classList.remove('is-loading'); resolve(); }, 0.4)
        .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, 0.3);
    });
  });
}

/* ---------- Hero ---------- */
const heroMedia = $('[data-hero-media]');
const heroContent = $('[data-hero-content]');
if (!reduced) {
  gsap.set(heroMedia, { scale: 1.22 });
  gsap.set('[data-hero-split] .wi', { yPercent: 115 });
  gsap.set('[data-hero-in]', { opacity: 0, y: 24 });
  gsap.set(header, { opacity: 0, y: -16 });
  gsap.set('.scroll-cue', { opacity: 0 });
}
function heroIn() {
  if (reduced) return;
  const tl = gsap.timeline();
  tl.to(heroMedia, { scale: 1, duration: 2.8, ease: 'expo.out' }, 0)
    .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 1.2, ease: EASE }, 0.25)
    .to('.hero-title .display .wi', { yPercent: 0, duration: 1.5, ease: EASE, stagger: 0.07, clearProps: 'transform' }, 0.35)
    .to('.hero-title .accent .wi', { yPercent: 0, duration: 1.6, ease: EASE, stagger: 0.09, clearProps: 'transform' }, 0.6)
    .to('.hero-sub, .hero-content .signup', { opacity: 1, y: 0, duration: 1.3, ease: EASE, stagger: 0.12 }, 0.95)
    .to(header, { opacity: 1, y: 0, duration: 1.2, ease: EASE, clearProps: 'transform,opacity' }, 0.9)
    .add(() => void playReveal(headerLogo, { speed: 1.4 }), 0.8)
    .to('.scroll-cue', { opacity: 1, duration: 1.2 }, 1.4);

  // Scroll parallax: image drifts slower than the page, copy lifts and fades.
  gsap.to(heroMedia, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(heroContent, { y: -120, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '85% top', scrub: true } });
  gsap.to('.scroll-cue', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '20% top', scrub: true } });
}

/* ---------- Scroll reveals ---------- */
function reveals() {
  if (reduced) {
    $$('[data-reveal], [data-clip], .pillars li').forEach((el) => el.removeAttribute('style'));
    helix.reveal(true);
    return;
  }
  // Word masks
  $$('[data-split]').forEach((el) => {
    const words = $$('.wi', el);
    gsap.set(words, { yPercent: 115, rotate: 3 });
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.5, ease: EASE, stagger: 0.055, clearProps: 'transform' }),
    });
  });
  // Fade-ups in batches
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.3, ease: EASE, stagger: 0.1, overwrite: true, onComplete: () => els.forEach((e) => ((e as HTMLElement).style.transform = 'none')) }),
  });
  // Rules draw across
  $$('[data-rule]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  // Image curtains
  $$('[data-clip]').forEach((el) => {
    const i = el.closest('.prog') ? $$('.prog').indexOf(el.closest('.prog') as HTMLElement) % 4 : 0;
    const img = $('img', el);
    gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', delay: i * 0.12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    if (img && !el.closest('.prog')) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2.4, ease: EASE, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  // Longevity photo parallax inside its frame
  gsap.fromTo('.lon-img img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.lon-img', start: 'top bottom', end: 'bottom top', scrub: true } });
  // Pillars
  gsap.to('.pillars li', { opacity: 1, duration: 1, ease: EASE, stagger: 0.09, scrollTrigger: { trigger: '.pillars', start: 'top 92%', once: true } });
  gsap.from('.pillars li', { y: 18, duration: 1.2, ease: EASE, stagger: 0.09, scrollTrigger: { trigger: '.pillars', start: 'top 92%', once: true } });
  // Words light up as you read
  $$('[data-scrub-words]').forEach((el) => {
    const words = $$('.sw-word', el);
    ScrollTrigger.create({
      trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true,
      onUpdate: (st) => {
        const lit = st.progress * words.length;
        words.forEach((w, k) => {
          // Write only when a word's light actually changes.
          const v = (0.16 + 0.84 * Math.min(1, Math.max(0, lit - k))).toFixed(2);
          if (w.dataset.o !== v) { w.dataset.o = v; w.style.opacity = v; }
        });
      },
    });
  });
  // Monograms draw themselves
  marks.forEach(({ el, svg }) => {
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => void playReveal(svg, { speed: el.hasAttribute('data-mark-big') ? 0.85 : 1 }) });
  });
  // Seven count
  const c = $('[data-count-to]');
  const o = { v: 0 };
  gsap.to(o, { v: 7, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 90%', once: true }, onUpdate: () => (c.textContent = String(Math.round(o.v)).padStart(2, '0')) });
  // Helix
  ScrollTrigger.create({ trigger: helixHost, start: 'top bottom', end: 'bottom top', onUpdate: (st) => helix.scroll(st.progress), onToggle: (st) => helix.live(st.isActive) });
  ScrollTrigger.create({ trigger: helixHost, start: 'top 80%', once: true, onEnter: () => helix.reveal() });
  // Healthspan columns rise one after another
  gsap.fromTo('[data-col]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, ease: EASE, stagger: 0.14, clearProps: 'transform', scrollTrigger: { trigger: '.span-cols', start: 'top 85%', once: true } });
  // Invitation photo drifts and settles as it scrolls through
  gsap.fromTo('.join-media img', { yPercent: -10, scale: 1.12 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: '.join', start: 'top bottom', end: 'bottom top', scrub: true } });
  // The big footer wordmark draws itself
  if (footMark) ScrollTrigger.create({ trigger: footMark.el, start: 'top 95%', once: true, onEnter: () => void playReveal(footMark.svg, { speed: 0.8 }) });
  // Staggered programme columns (desktop): even columns drift against the scroll
  ScrollTrigger.matchMedia({
    '(min-width: 1025px)': () => {
      $$('.prog').forEach((p, k) => {
        const col = k % 4;
        const amt = [0, 60, 20, 80][col]!;
        if (!amt) return;
        gsap.fromTo(p, { y: amt }, { y: -amt * 0.4, ease: 'none', scrollTrigger: { trigger: '.progs', start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    },
  });
}

/* ---------- Micro-interactions (fine pointers) ---------- */
function pointerFx() {
  if (!finePointer || reduced) return;
  root.classList.add('has-cursor');
  const cur = $('.cursor');
  const ring = $('.cursor-ring');
  const dot = $('.cursor-dot');
  const label = $('.cursor-label');
  const rxq = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3' });
  const ryq = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3' });
  const dxq = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
  const dyq = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    rxq(e.clientX); ryq(e.clientY); dxq(e.clientX); dyq(e.clientY);
    const t = e.target as HTMLElement;
    const lab = t.closest('.tcard.is-open') ? null : t.closest<HTMLElement>('[data-cursor]');
    const link = t.closest('a, button, input, [data-magnetic]');
    cur.classList.toggle('is-label', !!lab && !t.closest('button'));
    cur.classList.toggle('is-link', !!link && !lab);
    if (lab) label.textContent = lab.dataset.cursor || '';
    cur.classList.toggle('on-light', !!t.closest('.section-mist'));
    cur.classList.toggle('is-hidden', !!t.closest('input'));
  }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));

  // Magnetic pills and links
  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.22);
      y((e.clientY - (r.top + r.height / 2)) * 0.32);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });

  // Programme cards: soft 3D tilt and a light that follows the pointer
  $$('[data-tilt]').forEach((card) => {
    const media = $('.prog-img', card);
    gsap.set(media, { transformPerspective: 900 });
    const rx = gsap.quickTo(media, 'rotationX', { duration: 0.9, ease: 'power3' });
    const ry = gsap.quickTo(media, 'rotationY', { duration: 0.9, ease: 'power3' });
    card.addEventListener('pointermove', (e) => {
      const r = media.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      media.style.setProperty('--mx', `${px * 100}%`);
      media.style.setProperty('--my', `${py * 100}%`);
      ry((px - 0.5) * 7);
      rx(-(py - 0.5) * 7);
    });
    card.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Boot ---------- */
async function boot() {
  await document.fonts.ready.catch(() => undefined);
  reveals();
  pointerFx();
  await intro();
  heroIn();
  ScrollTrigger.refresh();
  onScroll();
}
boot();

// Re-measure once every image has arrived (layout heights can shift).
addEventListener('load', () => ScrollTrigger.refresh());
