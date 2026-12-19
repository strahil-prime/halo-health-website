// Circular-flag language dropdown, matching the CADIEUX site's switcher (Figma "Flag" 141:324).
import { LANGS, LANG_META, lang, setLang, t, onLang, type Lang } from './i18n';

const FLAG_BODY: Record<Lang, string> = {
  en: `<rect width="24" height="24" fill="#1F3A75"/><rect x="-3.627" y="24.657" width="40" height="4.2" transform="rotate(-45 -3.627 24.657)" fill="#fff"/><rect x="-0.657" y="-3.627" width="40" height="4.2" transform="rotate(45 -0.657 -3.627)" fill="#fff"/><rect x="-2.637" y="25.647" width="40" height="1.4" transform="rotate(-45 -2.637 25.647)" fill="#C8102E"/><rect x="-1.647" y="-2.637" width="40" height="1.4" transform="rotate(45 -1.647 -2.637)" fill="#C8102E"/><rect y="8.5" width="24" height="7" fill="#fff"/><rect x="8.5" width="7" height="24" fill="#fff"/><rect y="9.9" width="24" height="4.2" fill="#C8102E"/><rect x="9.9" width="4.2" height="24" fill="#C8102E"/>`,
  sr: `<rect width="24" height="8" fill="#C6363C"/><rect y="8" width="24" height="8" fill="#0C4076"/><rect y="16" width="24" height="8" fill="#fff"/><ellipse cx="8.5" cy="12" rx="2.5" ry="3" fill="#C6363C" stroke="#E8C26B" stroke-width="0.6"/>`,
  ru: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#0039A6"/><rect y="16" width="24" height="8" fill="#D52B1E"/>`,
  bg: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#00966E"/><rect y="16" width="24" height="8" fill="#D62612"/>`,
};
let uid = 0;
export function flag(l: Lang, cls = 'flag') {
  const id = `fl-${l}-${uid++}`;
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><clipPath id="${id}"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#${id})">${FLAG_BODY[l]}<circle cx="12" cy="12" r="11.5" fill="none" stroke="#fff" stroke-opacity=".22"/></g></svg>`;
}
const CHEV = '<svg class="lang-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
const CHECK = '<svg class="lang-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

export function langMarkup() {
  return `<div class="lang">
  <button class="lang-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="lang-menu"></button>
  <div class="lang-menu" id="lang-menu" role="menu" hidden>
    ${LANGS.map((l) => `<button type="button" role="menuitemradio" class="lang-item" data-lang="${l}" lang="${LANG_META[l].html}">${flag(l, 'flag flag-lg')}<span>${LANG_META[l].native}</span>${CHECK}</button>`).join('')}
  </div>
</div>`;
}

export function initLang(root: HTMLElement) {
  const btn = root.querySelector<HTMLButtonElement>('.lang-btn')!;
  const menu = root.querySelector<HTMLElement>('.lang-menu')!;
  const items = [...menu.querySelectorAll<HTMLButtonElement>('.lang-item')];
  const paint = () => {
    btn.innerHTML = `${flag(lang)}<span class="lang-code">${LANG_META[lang].code}</span>${CHEV}`;
    btn.setAttribute('aria-label', `${t.language}: ${LANG_META[lang].native}`);
    items.forEach((it) => it.setAttribute('aria-checked', String(it.dataset.lang === lang)));
  };
  const close = (focusBtn = false) => {
    if (menu.hidden) return;
    root.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    if (focusBtn) btn.focus();
  };
  const openMenu = () => {
    menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => root.classList.add('is-open'));
    (items.find((i) => i.dataset.lang === lang) || items[0]).focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => (menu.hidden ? openMenu() : close()));
  items.forEach((it) => it.addEventListener('click', () => { close(true); setLang(it.dataset.lang as Lang); }));
  menu.addEventListener('keydown', (e) => {
    const k = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(k + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); }
    if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
    if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    if (e.key === 'Tab') close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) close(true); });
  document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target as Node)) close(); });
  onLang(paint);
  paint();
}
