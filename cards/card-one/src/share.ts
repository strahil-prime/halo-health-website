import { t, onLang } from './i18n';
import { SHARE } from './content';

const isTouch = () => window.matchMedia('(pointer: coarse)').matches;
const isMobileUA = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

async function copy(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch { return false; }
}

const ICONS: Record<string, string> = {
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  whatsapp: '<path d="M4 20l1.2-3.8A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2 2.5 4.3 5 5l1.2-1.2 1.8.8-.5 1.6c-3.6.4-8-4-7.6-7.6L10.5 7l.8 1.8z"/>',
  viber: '<path d="M6 5.5C8.5 3.5 15.5 3.5 18 5.5c2 1.6 2 8.6 0 10.4-1.2 1.1-3.6 1.6-6 1.5L9 20v-3c-1.3-.3-2.3-.8-3-1.5-2-1.8-2-8.8 0-10.5z"/><path d="M10 8.5c.2 1.8 1.6 3.3 3.5 3.8l.8-.8 1.2.6-.4 1.1c-2.6.2-5.6-2.8-5.3-5.3l1.1-.4.6 1.2z"/>',
  telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l8-6"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M8 10v6M8 7.5v.01M12 16v-6M12 12.5c0-1.5 1-2.5 2.3-2.5S16 11 16 12.5V16"/>',
  facebook: '<path d="M14 8h2V4.5h-2.5A3.5 3.5 0 0 0 10 8v2.5H8V14h2v6h3.5v-6H16l.5-3.5h-3V8.5c0-.3.2-.5.5-.5z"/>',
  x: '<path d="M4 4l16 16M20 4L4 20"/>',
  email: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  more: '<path d="M12 4v11M7.5 8.5L12 4l4.5 4.5M5 13v6h14v-6"/>',
};
const icon = (k: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;

let panel: HTMLElement | null = null;
// rebuild the panel in the new language next time it opens
onLang(() => { if (panel && !panel.classList.contains('is-open')) { panel.remove(); panel = null; } });
let lastFocus: HTMLElement | null = null;

function targets() {
  const u = encodeURIComponent(SHARE.url);
  const tx = encodeURIComponent(SHARE.text);
  const tu = encodeURIComponent(`${SHARE.text} ${SHARE.url}`);
  const list = [
    { k: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/?text=${tu}` },
    ...(isMobileUA() ? [{ k: 'viber', label: 'Viber', href: `viber://forward?text=${tu}` }] : []),
    { k: 'telegram', label: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${tx}` },
    { k: 'linkedin', label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { k: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { k: 'x', label: 'X', href: `https://x.com/intent/post?text=${tx}&url=${u}` },
    { k: 'email', label: t.email, href: `mailto:?subject=${encodeURIComponent(SHARE.title)}&body=${tu}` },
  ];
  return list;
}

function buildPanel() {
  const el = document.createElement('div');
  el.className = 'share';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-labelledby', 'share-title');
  el.innerHTML = `
  <div class="share-backdrop" data-close></div>
  <div class="share-sheet">
    <button class="icon-btn share-x" data-close aria-label="${t.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
    <p class="eyebrow"><span class="dot"></span>${t.shareCard}</p>
    <h2 id="share-title" class="share-h">${t.panelH} <em>${t.panelEm}</em></h2>
    <div class="share-link">
      <span class="share-url">${SHARE.url.replace('https://', '')}</span>
      <button class="pill pill-light share-copy" type="button"><span>${t.copyLink}</span></button>
    </div>
    <ul class="share-grid">
      ${targets().map((x) => `<li><a href="${x.href}" target="_blank" rel="noopener noreferrer" class="share-item">${icon(x.k)}<span>${x.label}</span></a></li>`).join('')}
      ${typeof navigator.share === 'function' ? `<li><button type="button" class="share-item share-native">${icon('more')}<span>${t.moreApps}</span></button></li>` : ''}
    </ul>
    <p class="share-status" role="status" aria-live="polite"></p>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-close]')) closePanel();
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
    if (e.key === 'Tab') { // simple focus trap
      const f = [...el.querySelectorAll<HTMLElement>('button, a')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const status = el.querySelector('.share-status') as HTMLElement;
  const copyBtn = el.querySelector('.share-copy') as HTMLButtonElement;
  copyBtn.addEventListener('click', async () => {
    const ok = await copy(SHARE.url);
    copyBtn.querySelector('span')!.textContent = ok ? t.copied : t.copyFailed;
    status.textContent = ok ? t.copiedStatus : t.failStatus;
    copyBtn.classList.toggle('is-done', ok);
    setTimeout(() => { copyBtn.querySelector('span')!.textContent = t.copyLink; copyBtn.classList.remove('is-done'); }, 2200);
  });
  el.querySelector('.share-native')?.addEventListener('click', () => nativeShare());
  return el;
}

async function nativeShare(): Promise<'done' | 'cancel' | 'fail'> {
  try {
    await navigator.share({ title: SHARE.title, text: SHARE.text, url: SHARE.url });
    return 'done';
  } catch (e) {
    return (e as DOMException)?.name === 'AbortError' ? 'cancel' : 'fail';
  }
}

export function openPanel() {
  lastFocus = document.activeElement as HTMLElement;
  panel = panel || buildPanel();
  panel.classList.add('is-open');
  document.documentElement.classList.add('no-scroll');
  requestAnimationFrame(() => (panel!.querySelector('.share-copy') as HTMLElement).focus());
}

export function closePanel() {
  if (!panel) return;
  panel.classList.remove('is-open');
  document.documentElement.classList.remove('no-scroll');
  lastFocus?.focus?.();
}

/** Phones and tablets: native share sheet first (best UX, every installed app). Desktop: our panel. */
export async function share() {
  const data = { title: SHARE.title, text: SHARE.text, url: SHARE.url };
  const canNative = typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare(data));
  if (canNative && (isTouch() || isMobileUA())) {
    const r = await nativeShare();
    if (r !== 'fail') return;
  }
  openPanel();
}
