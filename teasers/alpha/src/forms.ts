// Waitlist forms. The email is POSTed to our own /api/subscribe function, which adds it to the
// Brevo waitlist with the language, source and consent version (no double opt-in for now).
// Nothing is written to cookies or localStorage.
import gsap from 'gsap';
import { t, LANG } from './i18n';

const ENDPOINT = (import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined) || '/api/subscribe';
export const CONSENT_VERSION = 'teaser-2026-12-21-draft';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DONE = `<div class="done-wrap">
  <svg class="done-check" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21"/><path d="M15 22.5l4.6 4.6L29.5 17"/></svg>
  <p class="done-title">${t('signup.thanks', 'Thank you. You’re in the first circle.')}</p>
  <p class="done-sub">${t('signup.touch', 'We’ll be in touch soon.')}</p>
</div>`;

function showDone(form: HTMLFormElement, animate: boolean) {
  const done = form.querySelector<HTMLElement>('.signup-done')!;
  if (form.classList.contains('is-done')) return;
  form.classList.add('is-done');
  done.innerHTML = DONE;
  const circle = done.querySelector('circle')!;
  const tick = done.querySelector('path')!;
  const lc = circle.getTotalLength();
  const lt = tick.getTotalLength();
  gsap.set(done, { opacity: 1 });
  if (!animate) return;
  gsap.set(circle, { strokeDasharray: lc, strokeDashoffset: lc, rotate: -90, transformOrigin: '50% 50%' });
  gsap.set(tick, { strokeDasharray: lt, strokeDashoffset: lt });
  gsap.timeline({ delay: 0.25 })
    .to(circle, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
    .to(tick, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }, '-=0.35')
    .from(done.querySelector('.done-title'), { opacity: 0, y: 18, filter: 'blur(6px)', duration: 1.1, ease: 'expo.out' }, '-=0.5')
    .from(done.querySelector('.done-sub'), { opacity: 0, y: 10, duration: 1, ease: 'expo.out' }, '-=0.8');
}

export function initForms(reduced: boolean) {
  const forms = [...document.querySelectorAll<HTMLFormElement>('[data-signup]')];

  forms.forEach((form) => {
    const input = form.querySelector<HTMLInputElement>('input[type="email"]')!;
    const btn = form.querySelector<HTMLButtonElement>('button')!;
    const note = form.querySelector<HTMLElement>('.signup-note')!;
    const noteText = note.textContent;
    input.addEventListener('input', () => { form.classList.remove('is-invalid'); note.textContent = noteText; });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!EMAIL.test(email)) {
        form.classList.remove('is-invalid');
        void form.offsetWidth;
        form.classList.add('is-invalid');
        note.textContent = t('signup.error', 'Please enter a valid email address.');
        input.focus();
        return;
      }
      btn.classList.add('is-busy');
      btn.disabled = true;
      try {
        const company = form.querySelector<HTMLInputElement>('input[name="company"]')?.value ?? '';
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, company, lang: LANG, source: form.classList.contains('signup-join') ? 'teaser-alpha-footer' : 'teaser-alpha-hero', consent: { version: CONSENT_VERSION, at: new Date().toISOString(), page: location.pathname } }) });
        if (res.status === 400) {
          form.classList.add('is-invalid');
          note.textContent = t('signup.error', 'Please enter a valid email address.');
          return;
        }
        if (!res.ok) throw new Error(String(res.status));
        forms.forEach((f) => showDone(f, !reduced));
      } catch {
        note.textContent = t('signup.failed', 'Something went wrong. Please try again in a moment.');
      } finally {
        btn.classList.remove('is-busy');
        btn.disabled = false;
      }
    });
  });
}
