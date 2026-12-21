// Team: desktop accordion (hovered card opens with the bio, its neighbours fold into named
// strips), and on touch or narrow screens a bottom sheet with previous / next.
import { t, LANG } from './i18n';
import gsap from 'gsap';
import { TEAM, type Member } from './team';

const quote = (x: string) => (LANG === 'ru' ? `«${x}»` : LANG === 'sr' ? `„${x}“` : `“${x}”`);
const PLACEHOLDER = 'team-portrait-placeholder';
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const nn = (i: number) => String(i + 1).padStart(2, '0');
const MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10"/></svg>';

function card(m: Member, i: number) {
  const src = `/img/${m.photo || PLACEHOLDER}.webp`;
  return `<div class="tcard" data-i="${i}" tabindex="0" role="button" aria-expanded="false" aria-label="${esc(t('team.storyOf', '{name}, {role}. Read story').replace('{name}', m.name).replace('{role}', m.role))}" data-cursor="${esc(t('team.readShort', 'Read'))}">
  <div class="tcard-media">
    <img src="${src}" alt="${m.photo ? esc(t('team.portraitOf', 'Portrait of {name}').replace('{name}', m.name)) : ''}" loading="lazy" width="900" height="1125" />
    ${m.photo ? '' : `<span class="tcard-soon">${esc(t('team.soon', 'Portrait coming soon'))}</span>`}
    <span class="read" aria-hidden="true"><span>${esc(t('team.read', 'Read story'))}</span><span class="plus"></span></span>
    <div class="tcard-strip" aria-hidden="true"><span class="sn">${nn(i)}</span><span class="sv">${esc(m.name.replace(', MSc', ''))}</span></div>
    <div class="tcard-bio">
      <p class="bn">${nn(i)} — ${nn(TEAM.length - 1)}</p>
      <h3>${esc(m.name)}</h3>
      <p class="br">${esc(m.role)}</p>
      <blockquote>${quote(esc(m.belief))}</blockquote>
      <span class="rule-b"></span>
      <div class="bio-text" data-lenis-prevent>${m.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    <button class="icon-btn tcard-close" type="button" aria-label="${esc(t('team.closeOf', 'Close {name}').replace('{name}', m.name))}" tabindex="-1">${MINUS}</button>
  </div>
  <div class="tcard-meta"><p class="tcard-name">${esc(m.name)}</p><p class="tcard-role">${esc(m.role)}</p></div>
</div>`;
}

export function initTeam(scrollLock: (on: boolean) => void, reduced: boolean) {
  const host = document.querySelector<HTMLElement>('[data-team]')!;
  const rows: string[] = [];
  for (let r = 0; r < TEAM.length; r += 4) rows.push(`<div class="trow">${TEAM.slice(r, r + 4).map((m, k) => card(m, r + k)).join('')}</div>`);
  host.innerHTML = rows.join('');
  const cards = [...host.querySelectorAll<HTMLElement>('.tcard')];
  const sheetMode = matchMedia('(max-width: 1024px), (hover: none)');

  // Entrance: cards rise in a gentle wave, portraits develop from dark
  if (!reduced) {
    host.querySelectorAll<HTMLElement>('.trow').forEach((row) => {
      const cs = row.querySelectorAll('.tcard');
      gsap.from(cs, { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: row, start: 'top 88%', once: true } });
      gsap.from(row.querySelectorAll('.tcard-media img'), { scale: 1.15, filter: 'brightness(0.35)', duration: 1.6, ease: 'expo.out', stagger: 0.1, clearProps: 'all', scrollTrigger: { trigger: row, start: 'top 88%', once: true } });
    });
  }

  /* ---- Desktop accordion ---- */
  let openTimer = 0;
  let closeTimer = 0;
  const open = (c: HTMLElement) => {
    const row = c.parentElement!;
    if (c.classList.contains('is-open')) return;
    // close any other row
    host.querySelectorAll<HTMLElement>('.trow.has-open').forEach((r) => r !== row && closeRow(r));
    row.querySelectorAll('.tcard').forEach((x) => { x.classList.remove('is-open'); x.setAttribute('aria-expanded', 'false'); });
    row.classList.add('has-open');
    document.querySelector('.cursor')?.classList.remove('is-label');
    c.classList.add('is-open');
    c.setAttribute('aria-expanded', 'true');
    const bio = c.querySelector<HTMLElement>('.tcard-bio')!;
    bio.querySelector<HTMLElement>('.bio-text')!.scrollTop = 0;
    gsap.killTweensOf(bio.children);
    gsap.set(bio, { opacity: 1 });
    gsap.fromTo(bio.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: reduced ? 0 : 0.9, ease: 'expo.out', stagger: 0.05, delay: reduced ? 0 : 0.3 });
  };
  const closeRow = (row: HTMLElement) => {
    row.classList.remove('has-open');
    row.querySelectorAll<HTMLElement>('.tcard').forEach((x) => {
      x.classList.remove('is-open');
      x.setAttribute('aria-expanded', 'false');
      const bio = x.querySelector<HTMLElement>('.tcard-bio')!;
      gsap.killTweensOf(bio.children);
      gsap.to(bio, { opacity: 0, duration: 0.2 });
    });
  };

  cards.forEach((c) => {
    const row = c.parentElement!;
    c.addEventListener('pointerenter', (e) => {
      if (sheetMode.matches || e.pointerType !== 'mouse') return;
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      openTimer = window.setTimeout(() => open(c), row.classList.contains('has-open') ? 220 : 140);
    });
    c.addEventListener('pointerleave', () => clearTimeout(openTimer));
    c.addEventListener('click', (e) => {
      if (sheetMode.matches) { openSheet(Number(c.dataset.i)); return; }
      if ((e.target as HTMLElement).closest('.tcard-close')) { closeRow(row); c.blur(); return; }
      if (!c.classList.contains('is-open')) open(c);
    });
    c.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (sheetMode.matches) openSheet(Number(c.dataset.i));
      else if (c.classList.contains('is-open')) closeRow(row);
      else open(c);
    });
  });
  host.querySelectorAll<HTMLElement>('.trow').forEach((row) => {
    row.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(openTimer);
      closeTimer = window.setTimeout(() => closeRow(row), 380);
    });
    row.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') host.querySelectorAll<HTMLElement>('.trow.has-open').forEach(closeRow); });
  sheetMode.addEventListener('change', () => host.querySelectorAll<HTMLElement>('.trow.has-open').forEach(closeRow));

  /* ---- Bottom sheet ---- */
  const sheet = document.querySelector<HTMLElement>('[data-sheet]')!;
  const panel = sheet.querySelector<HTMLElement>('.sheet-panel')!;
  const scrim = sheet.querySelector<HTMLElement>('.sheet-scrim')!;
  const body = sheet.querySelector<HTMLElement>('[data-sheet-body]')!;
  let current = 0;
  let lastFocus: HTMLElement | null = null;

  const fill = (i: number) => {
    const m = TEAM[i]!;
    const prev = TEAM[(i - 1 + TEAM.length) % TEAM.length]!;
    const next = TEAM[(i + 1) % TEAM.length]!;
    const short = (s: string) => s.replace(', MSc', '');
    body.innerHTML = `<div class="sb-head"><img src="/img/${m.photo || PLACEHOLDER}.webp" alt="" /><div><p class="bn">${nn(i)} — ${nn(TEAM.length - 1)}</p><h3 id="sheet-name">${esc(m.name)}</h3><p class="br">${esc(m.role)}</p></div></div>
<blockquote>${quote(esc(m.belief))}</blockquote><span class="rule-b"></span>
<div class="bio-text">${m.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
<nav class="sb-nav" aria-label="${esc(t('team.members', 'Team members'))}"><button type="button" data-step="-1">← ${esc(short(prev.name))}</button><button type="button" data-step="1">${esc(short(next.name).split(' ')[0]!)} →</button></nav>`;
    body.scrollTop = 0;
  };
  const step = (d: number) => {
    current = (current + d + TEAM.length) % TEAM.length;
    gsap.to(body, { opacity: 0, x: -d * 24, duration: 0.22, ease: 'power2.in', onComplete: () => { fill(current); gsap.fromTo(body, { opacity: 0, x: d * 24 }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }); } });
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-step]');
    if (b) step(Number(b.dataset.step));
  });

  function openSheet(i: number) {
    current = i;
    fill(i);
    lastFocus = document.activeElement as HTMLElement;
    sheet.hidden = false;
    scrollLock(true);
    gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.5 });
    gsap.fromTo(panel, { yPercent: 100 }, { yPercent: 0, y: 0, duration: reduced ? 0 : 0.8, ease: 'expo.out' });
    sheet.querySelector<HTMLElement>('.sheet-x')!.focus({ preventScroll: true });
  }
  function closeSheet() {
    gsap.to(scrim, { opacity: 0, duration: 0.4 });
    gsap.to(panel, { yPercent: 100, y: 0, duration: reduced ? 0 : 0.5, ease: 'power3.in', onComplete: () => { sheet.hidden = true; scrollLock(false); lastFocus?.focus({ preventScroll: true }); } });
  }
  sheet.querySelectorAll('[data-sheet-close]').forEach((b) => b.addEventListener('click', closeSheet));
  document.addEventListener('keydown', (e) => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  // Drag down to dismiss (from the handle, or anywhere while the text is scrolled to the top)
  let startY = 0;
  let dy = 0;
  let dragging = false;
  panel.addEventListener('touchstart', (e) => {
    const onHandle = (e.target as HTMLElement).closest('.sheet-grab');
    if (!onHandle && body.scrollTop > 0) return;
    dragging = true; startY = e.touches[0]!.clientY; dy = 0;
  }, { passive: true });
  panel.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    dy = Math.max(0, e.touches[0]!.clientY - startY);
    if (dy > 0) gsap.set(panel, { y: dy });
  }, { passive: true });
  panel.addEventListener('touchend', () => {
    if (!dragging) return;
    dragging = false;
    if (dy > 110) closeSheet();
    else gsap.to(panel, { y: 0, duration: 0.5, ease: 'expo.out' });
  });
  // Horizontal swipe between people
  let sx = 0;
  let sy = 0;
  body.addEventListener('touchstart', (e) => { sx = e.touches[0]!.clientX; sy = e.touches[0]!.clientY; }, { passive: true });
  body.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0]!;
    const ddx = t.clientX - sx;
    if (Math.abs(ddx) > 70 && Math.abs(ddx) > Math.abs(t.clientY - sy) * 1.6) step(ddx < 0 ? 1 : -1);
  });
}
