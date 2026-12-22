import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/instrument-serif/400-italic.css';
import './style.css';
import { gsap } from 'gsap';
import { GIFTS, SITE_URL, LOGO_SVG, SYMBOL_SVG } from './content';
import { ARC_LEN, CLOSE_LEN } from './logo';
import { treeMarkup, makeHelix, openOrnamentMarkup } from './tree';
import { share } from './share';
import { sound } from './sound';
import { t, onLang, applyDoc } from './i18n';
import { langMarkup, initLang } from './lang';
import { loadRuSerif } from './fonts-ru';
import { startSnow } from './snow';
import { ICONS } from './icons';

const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'expo.out';
const pad = (n: number) => String(n).padStart(2, '0');
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const SHARE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 8.5L12 4l4.5 4.5M5 13v6h14v-6"/></svg>';

type IntroKey = 'start' | 'done';
let introState: IntroKey = 'start';

document.querySelector('#app')!.innerHTML = `
<header class="top">
  <a class="brand" href="${SITE_URL}" target="_blank" rel="noopener" aria-label="${t.brand}">${LOGO_SVG}</a>
  <p class="season"><span class="season-t">${t.season}</span> <span>·</span> 2026 — 2027</p>
  <button class="sound-mini" type="button" aria-pressed="false" aria-label="${t.soundOff}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="sm-on" d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="sm-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>
  ${langMarkup()}
  <button class="pill pill-ghost share-btn" type="button" data-share><span>${t.share}</span>${SHARE_ICON}</button>
</header>

<main class="stage">
  <section class="intro" aria-live="polite">
    <p class="eyebrow"><span class="dot"></span><span class="eyebrow-t">${t.intro.start.eyebrow}</span></p>
    <h1 class="title"><span class="l1">${t.intro.start.l1}</span><em class="l2">${t.intro.start.l2}</em></h1>
    <p class="body">${t.intro.start.body}</p>
    <div class="meta">
      <div class="progress" aria-label="${t.progress(0)}"><span class="count">00 / 06</span><span class="dots">${GIFTS.map(() => '<i></i>').join('')}</span></div>
      <button class="hint" type="button"><span class="hint-line"></span><span class="hint-t">${t.hintStart}</span></button>
    </div>
  </section>
  <div class="tree-wrap">${treeMarkup()}</div>
</main>

<footer class="foot">
  <a href="${SITE_URL}" target="_blank" rel="noopener" class="foot-url">cadieux.com</a>
  <p class="foot-sig">${t.sig}</p>
  <button class="sound" type="button" aria-pressed="false"><i class="sound-t">${t.sound}</i> <span>·</span> <b>${t.off}</b></button>
</footer>

<div class="open" role="dialog" aria-modal="true" aria-labelledby="open-tip" aria-hidden="true">
  <button class="icon-btn open-x" type="button" aria-label="${t.back}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
  <div class="open-art">${openOrnamentMarkup()}</div>
  <div class="open-copy">
    <p class="eyebrow brass"><span class="o-num">01 / 06</span><span class="sep">·</span><span class="o-pillar">Nutrition</span></p>
    <h2 class="tip" id="open-tip"></h2>
    <span class="rule"></span>
    <p class="tip-body"></p>
    <div class="open-actions">
      <button class="pill pill-light o-next" type="button"><span>${t.next}</span><i>${ARROW}</i></button>
      <button class="link o-back" type="button">${t.back}</button>
    </div>
  </div>
</div>

<div class="flash" aria-hidden="true"></div>

<section class="final" aria-hidden="true" aria-labelledby="final-h">
  <picture class="final-bg">
    <source media="(max-width: 760px)" srcset="/lake-960.webp" />
    <img src="/lake-1600.webp" alt="" decoding="async" />
  </picture>
  <div class="final-shade"></div>
  <div class="final-glow"></div>
  <div class="final-inner">
    ${SYMBOL_SVG('final-mono', true)}
    <p class="eyebrow brass final-eyebrow">${t.finalEyebrow}</p>
    <h2 class="final-h" id="final-h"><span class="f1">${t.finalL1}</span><em class="f2">${t.finalL2}</em></h2>
    <p class="final-body">${t.finalBody}</p>
    <div class="final-actions">
      <a class="pill pill-light" href="${SITE_URL}" target="_blank" rel="noopener"><span class="explore-t">${t.explore}</span><i>${ARROW}</i></a>
      <button class="pill pill-ghost" type="button" data-share><span class="share-card-t">${t.shareCard}</span><i>${SHARE_ICON}</i></button>
    </div>
  </div>
  <div class="final-foot">
    <p class="wish"><b class="wish-t">${t.wish}</b> <span>${t.team}</span></p>
    <button class="link replay" type="button">${t.replay}</button>
  </div>
</section>`;

// ------------------------------------------------------------------ refs
const svg = $<SVGSVGElement>('.tree');
const orns = $$<SVGGElement>('.orn', svg);
const gift = $<SVGGElement>('.gift', svg);
const open = $('.open');
const final = $('.final');
const flash = $('.flash');
const intro = $('.intro');
const hint = $<HTMLButtonElement>('.hint');
const opened = new Set<number>();
let current = -1;
let busy = false;
let complete = false;
let loopPaused = false;
let keyboardUser = false;
window.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') keyboardUser = true; });
window.addEventListener('pointerdown', () => { keyboardUser = false; });
const focusIfKeyboard = (el: Element | null | undefined) => { if (keyboardUser) (el as HTMLElement | null)?.focus?.({ preventScroll: true }); };

// ------------------------------------------------------------------ labels (sized to text)
function sizeLabels() {
  for (const o of orns) {
    const t = $<SVGTextElement>('text', o);
    const r = $<SVGRectElement>('.orn-label-bg', o);
    const w = t.getComputedTextLength() + parseFloat(getComputedStyle(t).fontSize) * 1.6;
    const h = parseFloat(getComputedStyle(t).fontSize) * 2;
    r.setAttribute('width', w.toFixed(1)); r.setAttribute('x', (-w / 2).toFixed(1));
    r.setAttribute('height', h.toFixed(1)); r.setAttribute('y', (-h / 2).toFixed(1)); r.setAttribute('rx', (h / 2).toFixed(1));
  }
}
document.fonts.ready.then(sizeLabels);
window.matchMedia('(max-width: 760px)').addEventListener('change', sizeLabels);
window.matchMedia('(orientation: landscape)').addEventListener('change', sizeLabels);

// ------------------------------------------------------------------ ambient: helix, sway, snow
const helix = makeHelix(svg);
let phase = 0;
helix(0);
// Slow ambient motion (helix turn, ornament sway, topper pulse, gift bob) is drawn together at
// ~30 fps from one loop: the tree SVG then repaints 30 times a second instead of 60+, and not at
// all while an ornament or the final screen covers it. Tap and reveal animations stay at full rate.
const ambient = gsap.timeline({ paused: true });
let ambientT = 0;
let lastOpenDraw = 0;
let last = performance.now();
let acc = 0;
const tick = (now: number) => {
  const dt = Math.min(64, now - last); last = now;
  if (!loopPaused && !RM && !document.hidden) {
    acc += dt;
    ambientT += dt / 1000;
    phase += (dt / 1000) * (Math.PI * 2 / 44);
    if (acc >= 32) { acc = 0; helix(phase); ambient.time(ambientT); }
  }
  if (open.classList.contains('is-open') && !RM && !document.hidden) {
    openIdleT += dt / 1000;
    if (now - lastOpenDraw >= 32) { lastOpenDraw = now; openIdle.time(openIdleT); }
  }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
/** Add a looping idle tween to the 30 fps ambient clock. */
const addAmbient = (tw: gsap.core.Tween) => { ambient.add(tw, ambient.time()); };
/** Idle loops inside the open ornament (sparks, icon float): same 30 fps clock, only while it is open. */
const openIdle = gsap.timeline({ paused: true });
let openIdleT = 0;
const addOpenIdle = (tw: gsap.core.Tween) => { openIdle.add(tw, openIdle.time()); return tw; };
const snow = startSnow($<HTMLElement>("#snow"), RM);

if (!RM) {
  orns.forEach((o, i) => {
    ambient.fromTo($('.sway', o), { rotation: -1.8 }, { rotation: 1.8, duration: 2.6 + (i % 3) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0%' }, 4 - i * 0.7);
  });
  ambient.fromTo('.topper-pulse', { opacity: 0.61, scale: 1 }, { opacity: 1, scale: 1.08, transformOrigin: '50% 50%', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
  ambientT = 4.2; ambient.time(ambientT);
}

// ------------------------------------------------------------------ logo: the C that becomes an O
/** Draw the C (from the top-right, round the left) and light its dots one by one. */
function drawC(root: Element | string, dur = 1.6) {
  const el = typeof root === 'string' ? $(root) : root;
  const arc = $('.lg-arc', el), dots = $$('.lg-dot', el);
  return gsap.timeline()
    .fromTo(arc, { strokeDasharray: ARC_LEN, strokeDashoffset: ARC_LEN }, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, 0)
    .fromTo(dots, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.07, ease: 'back.out(3)' }, dur * 0.8);
}
/** Close the C into a full O: the dotted side fills in, the dots melt into the line. */
function closeO(root: Element | string, dur = 1.4) {
  const el = typeof root === 'string' ? $(root) : root;
  const close = $('.lg-close', el), dots = $$('.lg-dot', el);
  return gsap.timeline()
    .fromTo(close, { strokeDashoffset: CLOSE_LEN }, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, 0)
    .to(dots, { opacity: 0, duration: 0.3, stagger: dur / 11 }, 0.1);
}
function setO(root: Element | string, closed: boolean) {
  const el = typeof root === 'string' ? $(root) : root;
  gsap.set($('.lg-arc', el), { strokeDasharray: ARC_LEN, strokeDashoffset: 0 });
  gsap.set($('.lg-close', el), { strokeDashoffset: closed ? 0 : CLOSE_LEN });
  gsap.set($$('.lg-dot', el), { opacity: closed ? 0 : 1, scale: 1 });
}

// ------------------------------------------------------------------ entrance
function entrance() {
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.from('.top', { opacity: 0, y: -10, duration: 1.2 })
    .from('.intro > *', { opacity: 0, y: 22, duration: 1.4, stagger: 0.09 }, 0.15)
    .from('.helix', { opacity: 0, duration: 2.2, ease: 'power2.out' }, 0.2)
    .from('.topper-glow', { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 1.6 }, 0.5)
    .add(drawC('.topper'), 0.5)
    .from(orns.map((o) => $('.sway', o)), { opacity: 0, y: -24, duration: 1.3, stagger: { each: 0.1, from: 'end' } }, 0.6)
    .from('.orn-label', { opacity: 0, duration: 1 }, 1.2)
    .from('.gift', { opacity: 0, duration: 1.2 }, 1.4)
    .from('.foot', { opacity: 0, duration: 1.2 }, 1.2);
  if (RM) tl.progress(1);
}

// ------------------------------------------------------------------ progress + intro text
function updateProgress() {
  const n = opened.size;
  $('.count').textContent = `${pad(n)} / 06`;
  $('.progress').setAttribute('aria-label', t.progress(n));
  $$('.dots i').forEach((d, i) => d.classList.toggle('on', i < n));
  if (!complete) $('.hint-t').textContent = n === 0 ? (window.matchMedia('(max-width: 760px)').matches ? t.hintStartShort : t.hintStart) : t.more(6 - n);
  else $('.hint-t').textContent = window.matchMedia('(max-width: 420px)').matches ? t.hintGiftShort : t.hintGift;
}

function setIntro(k: IntroKey) {
  introState = k;
  const c = t.intro[k];
  $('.eyebrow-t', intro).textContent = c.eyebrow;
  $('.l1', intro).textContent = c.l1;
  $('.l2', intro).textContent = c.l2;
  $('.body', intro).textContent = c.body;
}

function swapIntro(k: IntroKey) {
  const els = ['.eyebrow', '.title', '.body'].map((s) => $(s, intro));
  return gsap.timeline()
    .to(els, { opacity: 0, y: -10, duration: 0.45, stagger: 0.05, ease: 'power2.in' })
    .add(() => setIntro(k))
    .fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: EASE });
}

function setLit(i: number, lit: boolean, animate = true) {
  const o = orns[i];
  o.classList.toggle('is-lit', lit);
  const glow = $('.orn-glow', o);
  const sph = $('.orn-sphere', o);
  sph.setAttribute('fill', lit ? 'url(#g-orn-lit)' : `url(#g-orn-${i})`);
  o.setAttribute('aria-label', t.orn(i + 1, GIFTS[i].pillar, lit));
  if (animate) gsap.fromTo(glow, { opacity: lit ? 1 : 0.4, scale: lit ? 1.4 : 1 }, { opacity: lit ? 0.85 : 0, scale: 1, transformOrigin: '50% 50%', duration: 1.4, ease: EASE });
  else gsap.set(glow, { opacity: lit ? 0.85 : 0 });
}

// ------------------------------------------------------------------ open ornament
const art = $('.open-art');
const up = $('.o-upper', art), low = $('.o-lower', art), light = $('.o-light', art), seam = $('.o-seam', art);
const rimLit = $('.o-rim-lit', art), rays = $('.o-rays', art), core = $('.o-core', art);
const iconWrap = $('.o-iconwrap', art), iconG = $('.o-icon', art);
const sparks = $$<SVGCircleElement>('.o-sparks circle', art);
let sparkTweens: gsap.core.Tween[] = [];
let revealTl: gsap.core.Timeline | null = null;

function resetArt() {
  gsap.killTweensOf([up, low, light, seam, rimLit, rays, core, iconWrap]);
  gsap.set(iconWrap, { opacity: 0, y: 40, scale: 0.6, transformOrigin: '50% 50%' });
  sparkTweens.forEach((t) => t.kill()); sparkTweens = [];
  gsap.set(up, { y: 0, rotation: 0, transformOrigin: '50% 100%' });
  gsap.set(low, { y: 0, rotation: 0, transformOrigin: '50% 0%' });
  gsap.set(light, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' });
  gsap.set(seam, { scaleX: 0, opacity: 1, transformOrigin: '0% 50%' });
  gsap.set(rimLit, { opacity: 0 });
  gsap.set(sparks, { opacity: 0 });
}

function setCopy(i: number) {
  const g = GIFTS[i];
  $('.o-num', open).textContent = `${pad(i + 1)} / 06`;
  $('.o-pillar', open).textContent = g.pillar;
  $('.tip', open).innerHTML = g.tip.map((l, k) => `<span class="tl tl${k}">${l.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ')}</span>`).join('');
  $('.tip-body', open).textContent = g.body;
  const left = GIFTS.findIndex((_, k) => !opened.has(k) && k !== i);
  $('.o-next span', open).textContent = left === -1 && opened.size >= 5 ? t.seeTree : t.next;
}

function revealSequence(i: number) {
  resetArt();
  setCopy(i);
  iconG.innerHTML = ICONS[i];
  $$('.o-shell', art).forEach((sh) => sh.setAttribute('fill', `url(#g-orn-${i})`));
  const copyEls = [$('.eyebrow', open), $('.rule', open), $('.tip-body', open), $('.open-actions', open)];
  const words = $$('.tip .w', open);
  gsap.set([...copyEls, ...words], { opacity: 0 });
  revealTl?.kill();
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  revealTl = tl;
  tl.to(seam, { scaleX: 1, duration: 0.42, ease: 'power2.inOut' }, 0.15)
    .add(() => sound.bell(i), 0.3)
    .to(up, { y: -112, rotation: -7, duration: 1.3 }, 0.55)
    .to(low, { y: 68, rotation: 4, duration: 1.3 }, 0.55)
    .to(seam, { opacity: 0, duration: 0.4 }, 0.6)
    .to(rimLit, { opacity: 1, duration: 0.6 }, 0.6)
    .to(light, { opacity: 1, scale: 1, duration: 1.4 }, 0.55)
    .fromTo(rays, { scale: 0.6, transformOrigin: '50% 50%' }, { scale: 1, duration: 2 }, 0.55)
    .add(() => { if (!RM) startSparks(); }, 0.7)
    .to(iconWrap, { opacity: 1, y: 0, scale: 1, duration: 1.5 }, 0.85)
    .add(() => { if (!RM) addOpenIdle(gsap.to(iconWrap, { y: -6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })); }, 2.4)
    .to(copyEls[0], { opacity: 1, y: 0, duration: 1 }, 0.9)
    .fromTo(words, { opacity: 0, y: 16, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, stagger: 0.09 }, 1.0)
    .fromTo(copyEls[1], { scaleX: 0, opacity: 1, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.9 }, 1.4)
    .fromTo(copyEls.slice(2), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 1.5);
  if (RM) tl.progress(1);
  return tl;
}

function startSparks() {
  sparks.forEach((s, k) => {
    const x = (Math.random() - 0.5) * 220;
    const tw = addOpenIdle(gsap.fromTo(s, { x, y: 10, opacity: 0 }, {
      keyframes: { opacity: [0, 0.95, 0], ease: 'none' },
      x: x + (Math.random() - 0.5) * 60, y: -(80 + Math.random() * 170),
      duration: 2.4 + Math.random() * 2, ease: 'sine.out', repeat: -1, delay: k * 0.12,
    }));
    s.setAttribute('fill', k % 3 ? '#BAA084' : '#F6EBDA');
    sparkTweens.push(tw);
  });
}

function closeHalves() {
  sparkTweens.forEach((t) => t.kill()); sparkTweens = [];
  // stop the reveal (icon rise + float) before closing, so nothing brings the icon back
  revealTl?.kill(); revealTl = null;
  gsap.killTweensOf(iconWrap);
  return gsap.timeline({ defaults: { duration: 0.5, ease: 'power3.inOut' } })
    .to([$('.open-copy', open)], { opacity: 0, y: 8, duration: 0.35 }, 0)
    .to(sparks, { opacity: 0, duration: 0.3 }, 0)
    .to(iconWrap, { opacity: 0, y: 24, scale: 0.7, duration: 0.3, ease: 'power2.in' }, 0)
    .set(iconWrap, { opacity: 0 }, 0.3)
    .to(up, { y: 0, rotation: 0 }, 0.05)
    .to(low, { y: 0, rotation: 0 }, 0.05)
    .to(light, { opacity: 0, scale: 0.5 }, 0.05)
    .to(rimLit, { opacity: 0, duration: 0.3 }, 0.1);
}

function openGift(i: number) {
  if (busy) return;
  sound.autostart();
  busy = true;
  current = i;
  const wasOpened = opened.has(i);
  opened.add(i);
  loopPaused = true;
  const o = orns[i];
  gsap.timeline()
    .to($('.sway', o), { scale: 1.12, transformOrigin: '50% 60%', duration: 0.22, ease: 'power2.out' })
    .to($('.sway', o), { scale: 1, duration: 0.5, ease: 'power3.out' });
  if (!wasOpened) setLit(i, true, false);
  updateProgress();
  open.classList.add('is-open');
  open.setAttribute('aria-hidden', 'false');
  document.documentElement.classList.add('no-scroll');
  gsap.set($('.open-copy', open), { opacity: 1, y: 0 });
  resetArt();
  gsap.fromTo(open, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out', delay: 0.12 });
  gsap.fromTo(art, { scale: 0.86, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 1.1, ease: EASE, delay: 0.12 });
  revealSequence(i).add(() => { busy = false; }, 1.6).delay(0.25);
  setTimeout(() => focusIfKeyboard($('.o-next', open)), 700);
}

function nextGift() {
  if (busy) return;
  let n = -1;
  for (let k = 1; k <= 6; k++) { const c = (current + k) % 6; if (!opened.has(c)) { n = c; break; } }
  if (n === -1) { closeOpen(); return; }
  busy = true;
  current = n;
  opened.add(n);
  setLit(n, true, false);
  updateProgress();
  closeHalves().add(() => {
    gsap.set($('.open-copy', open), { opacity: 1, y: 0 });
    gsap.fromTo(art, { rotation: 0 }, { rotation: 0 });
    revealSequence(n).add(() => { busy = false; }, 1.6);
  });
}

function closeOpen() {
  if (!open.classList.contains('is-open')) return;
  busy = true;
  closeHalves()
    .to(open, { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 0.25)
    .add(() => {
      open.classList.remove('is-open');
      open.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('no-scroll');
      loopPaused = false;
      busy = false;
      const o = orns[current];
      setLit(current, true, true);
      focusIfKeyboard(o);
      if (opened.size === 6 && !complete) celebrate();
    });
}

// ------------------------------------------------------------------ all six → gift
function celebrate(instant = false) {
  complete = true;
  ($('.final-bg img') as HTMLImageElement).decode?.().catch(() => {});
  const order = [0, 1, 2, 3, 4, 5];
  sound.chime([0, 4, 7, 9, 12], 0.16);
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  order.forEach((i, k) => {
    tl.add(() => setLit(i, true, true), 0.3 + k * 0.22);
  });
  tl.to('.topper-glow', { opacity: 1, scale: 1.25, transformOrigin: '50% 50%', duration: 1.6 }, 1.5)
    .add(closeO('.topper'), 1.4)
    .add(swapIntro('done'), 0.4)
    .add(() => {
      $('.hint-t').textContent = window.matchMedia('(max-width: 420px)').matches ? t.hintGiftShort : t.hintGift;
      hint.classList.add('is-ready');
      gift.classList.add('is-ready');
      gift.setAttribute('tabindex', '0');
      gift.setAttribute('aria-disabled', 'false');
      gift.setAttribute('aria-label', t.giftReady);
      gsap.to('.gift-glow', { opacity: 1, duration: 1.4 });
      if (!RM) {
        addAmbient(gsap.fromTo('.gift-pulse', { scale: 0.55, opacity: 0.7, transformOrigin: '50% 50%' }, { scale: 1.35, opacity: 0, duration: 2.4, ease: 'sine.out', repeat: -1, stagger: 1.2 }));
        addAmbient(gsap.to('.gift-box, .gift-lid', { y: -3, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      }
    }, 1.6);
  if (instant || RM) tl.progress(1);
}

function openFinal(instant = false) {
  if (busy || !complete) return;
  busy = true;
  sound.autostart();
  const r = gift.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height * 0.55;
  flash.style.setProperty('--x', `${cx}px`);
  flash.style.setProperty('--y', `${cy}px`);
  sound.chime([0, 7, 12, 16, 19], 0.2);
  gsap.killTweensOf('.gift-box, .gift-lid');
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.to('.gift-bow', { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.in' }, 0)
    .to('.gift-ribbon', { scaleY: 0, transformOrigin: '50% 0%', duration: 0.5, ease: 'power2.in' }, 0.15)
    .to('.gift-lid', { y: -80, x: -14, rotation: -16, transformOrigin: '50% 100%', duration: 1.1 }, 0.45)
    .to('.gift-glow', { scale: 1.6, transformOrigin: '50% 70%', duration: 1.2 }, 0.45)
    .fromTo(flash, { opacity: 0, '--r': 0 }, { opacity: 1, '--r': Math.hypot(innerWidth, innerHeight) * 1.25, duration: 1.4, ease: 'power2.in' }, 0.6)
    .add(() => {
      final.classList.add('is-open');
      final.setAttribute('aria-hidden', 'false');
      loopPaused = true;
      snow.setLayer('final');
    }, 1.95)
    .from('.final-bg img', { scale: 1.12, duration: 3, ease: 'power2.out' }, 1.95)
    .to(flash, { opacity: 0, duration: 1.4, ease: 'power2.out' }, 2.0)
    .add(() => setO('.final-mono', false), 0)
    .from('.final-inner > *:not(.final-mono)', { opacity: 0, y: 24, duration: 1.4, stagger: 0.12 }, 2.3)
    .add(drawC('.final-mono', 1.3), 2.1)
    .add(closeO('.final-mono', 1.1), 3.5)
    .from('.final-foot > *', { opacity: 0, duration: 1.2, stagger: 0.1 }, 2.9)
    .add(() => { busy = false; focusIfKeyboard($('.final .pill')); }, 2.6);
  if (instant || RM) tl.progress(1);
}

function replay() {
  gsap.timeline()
    .to(final, { opacity: 0, duration: 0.8, ease: 'power2.inOut' })
    .add(() => {
      final.classList.remove('is-open'); final.setAttribute('aria-hidden', 'true');
      gsap.set(final, { clearProps: 'opacity' });
      snow.setLayer('main');
      opened.clear(); complete = false; current = -1; busy = false; loopPaused = false;
      orns.forEach((_, i) => setLit(i, false, false));
      gsap.killTweensOf('.gift-pulse');
      gsap.set('.gift-pulse', { opacity: 0 });
      gsap.set('.gift-glow', { opacity: 0, scale: 1 });
      gsap.set('.gift-bow, .gift-ribbon, .gift-lid, .gift-box', { clearProps: 'all' });
      gift.classList.remove('is-ready'); gift.setAttribute('tabindex', '-1'); gift.setAttribute('aria-disabled', 'true');
      hint.classList.remove('is-ready');
      gsap.to('.topper-glow', { scale: 1, opacity: 0.9, duration: 1 });
      gsap.set($('.topper .lg-close'), { strokeDashoffset: CLOSE_LEN });
      drawC('.topper', 1.2);
      updateProgress();
      swapIntro('start');
    });
}

// ------------------------------------------------------------------ events
orns.forEach((o, i) => {
  o.addEventListener('click', () => openGift(i));
  o.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(i); } });
});
const nudge = () => {
  const target = orns.find((_, i) => !opened.has(i));
  if (target) gsap.fromTo($('.sway', target), { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, transformOrigin: '50% 60%', ease: 'power2.out' });
};
gift.addEventListener('click', () => (complete ? openFinal() : nudge()));
gift.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && complete) { e.preventDefault(); openFinal(); } });
hint.addEventListener('click', () => (complete ? openFinal() : (opened.size < 6 ? openGift(GIFTS.findIndex((_, i) => !opened.has(i))) : null)));
$('.o-next', open).addEventListener('click', nextGift);
$('.o-back', open).addEventListener('click', closeOpen);
$('.open-x', open).addEventListener('click', closeOpen);
open.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOpen(); });
$('.replay').addEventListener('click', replay);
$$('[data-share]').forEach((b) => b.addEventListener('click', () => share()));
const soundBtn = $('.sound');
const soundMini = $('.sound-mini');
soundBtn.addEventListener('click', () => sound.toggle());
soundMini.addEventListener('click', () => sound.toggle());
sound.onchange = (on) => {
  soundBtn.setAttribute('aria-pressed', String(on));
  $('b', soundBtn).textContent = on ? t.on : t.off;
  soundMini.setAttribute('aria-pressed', String(on));
  soundMini.setAttribute('aria-label', on ? t.soundOn : t.soundOff);
};

// ------------------------------------------------------------------ language
initLang($('.lang'));
let ogMode = false;
function applyLanguage() {
  $('.brand').setAttribute('aria-label', t.brand);
  $('.season-t').textContent = t.season;
  $('.share-btn span').textContent = t.share;
  if (ogMode) setOgIntro(); else setIntro(introState);
  updateProgress();
  orns.forEach((o, i) => { $('text', o).textContent = GIFTS[i].pillar; setLit(i, o.classList.contains('is-lit'), false); });
  sizeLabels();
  svg.setAttribute('aria-label', t.tree);
  gift.setAttribute('aria-label', complete ? t.giftReady : t.giftLocked);
  $('.foot-sig').textContent = t.sig;
  $('.sound-t', soundBtn).textContent = t.sound;
  sound.onchange?.(sound.on);
  $('.open-x', open).setAttribute('aria-label', t.back);
  $('.o-back', open).textContent = t.back;
  if (current >= 0) setCopy(current);
  $('.final-eyebrow').textContent = t.finalEyebrow;
  $('.final-h .f1').textContent = t.finalL1;
  $('.final-h .f2').textContent = t.finalL2;
  $('.final-body').textContent = t.finalBody;
  $('.explore-t').textContent = t.explore;
  $('.share-card-t').textContent = t.shareCard;
  $('.wish-t').textContent = t.wish;
  $('.wish span').textContent = t.team;
  $('.replay').textContent = t.replay;
}
onLang((l) => { if (l === 'ru' || l === 'bg') loadRuSerif()?.then(sizeLabels); applyLanguage(); });
applyDoc();
if (['ru', 'bg'].includes(document.documentElement.dataset.lang || '')) loadRuSerif();

function setOgIntro() {
  $('.eyebrow-t', intro).textContent = t.ogEyebrow;
  $('.l1', intro).textContent = t.intro.start.l1; $('.l2', intro).textContent = t.intro.start.l2;
  $('.body', intro).textContent = t.ogBody;
}

// ------------------------------------------------------------------ boot
updateProgress();
const q = new URLSearchParams(location.search).get('state');
if (q === 'lit' || q === 'final' || q === 'og') {
  GIFTS.forEach((_, i) => { opened.add(i); setLit(i, true, false); });
  updateProgress();
  celebrate(true);
  if (q === 'final') openFinal(true);
  if (q === 'og') {
    document.documentElement.classList.add('og');
    ogMode = true;
    setOgIntro();
    gsap.set('.progress', { autoAlpha: 0 });
  }
} else {
  entrance();
}
