// Privacy notice and imprint pages: same header, footer, smooth scroll and reveals as the teaser.
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { logoSVG, playReveal, bindHover } from './cadieux-mark';
import { applyI18n, LANG, t } from './i18n';

applyI18n();
if (LANG !== 'en') {
  // The legal text itself stays English until the lawyer has signed it off.
  const note = document.createElement('p');
  note.className = 'legal-lang-note';
  note.lang = LANG === 'sr' ? 'sr-Latn' : LANG;
  note.textContent = t('enOnly', '');
  document.querySelector('.legal-draft')?.after(note);
  document.querySelector('.legal-grid')?.setAttribute('lang', 'en');
}

gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];

$$('[data-logo]').forEach((el, i) => {
  const svg = logoSVG({ label: 'CADIEUX' });
  el.append(svg);
  bindHover(el, svg);
  if (i === 0) void playReveal(svg, { speed: 1.3, delay: 0.1 });
});
$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
$$('[data-split]').forEach((el) => {
  const t = el.textContent!.trim();
  el.setAttribute('aria-label', t);
  el.innerHTML = t.split(/\s+/).map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
});

let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const target = document.querySelector<HTMLElement>(a.getAttribute('href')!);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -110, duration: 1.4 });
    else target.scrollIntoView();
    history.replaceState(null, '', a.getAttribute('href'));
  }),
);

const bar = document.querySelector<HTMLElement>('.progress span')!;
const header = document.querySelector<HTMLElement>('.site-header')!;
const toc = $$('.legal-toc a');
const secs = $$('.legal-body section');
let lastY = 0;
addEventListener(
  'scroll',
  () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (y > lastY + 2 && y > 200) header.classList.add('is-hidden');
    else if (y < lastY - 2 || y < 200) header.classList.remove('is-hidden');
    lastY = y;
    let cur = 0;
    secs.forEach((s, i) => {
      if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i;
    });
    toc.forEach((a, i) => a.classList.toggle('is-active', i === cur));
  },
  { passive: true },
);

if (reduced) {
  $$('[data-reveal]').forEach((el) => el.removeAttribute('style'));
} else {
  gsap.from('.legal-head .wi', { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.07, delay: 0.1 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });
  gsap.from('.legal-toc li', { opacity: 0, x: -12, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.4 });
}
