// Waitlist forms. If VITE_WAITLIST_ENDPOINT is set at build time, the email is POSTed there as
// JSON { email, source }. Otherwise nothing leaves the browser (alpha preview) and we only
// remember locally that this visitor joined, so the page greets them as "in the first circle".
import gsap from 'gsap';

const ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined;
const KEY = 'cx-first-circle';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DONE = `<div class="done-wrap">
  <svg class="done-check" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21"/><path d="M15 22.5l4.6 4.6L29.5 17"/></svg>
  <p class="done-title">Thank you. You’re in the first circle.</p>
  <p class="done-sub">We’ll be in touch soon.</p>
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
  if (localStorage.getItem(KEY)) forms.forEach((f) => showDone(f, false));

  forms.forEach((form) => {
    const input = form.querySelector<HTMLInputElement>('input')!;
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
        note.textContent = 'Please check your email address.';
        input.focus();
        return;
      }
      btn.classList.add('is-busy');
      btn.disabled = true;
      try {
        if (ENDPOINT) {
          const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, source: form.classList.contains('signup-join') ? 'teaser-alpha-footer' : 'teaser-alpha-hero' }) });
          if (!res.ok) throw new Error(String(res.status));
        } else {
          await new Promise((r) => setTimeout(r, 650));
        }
        localStorage.setItem(KEY, '1');
        forms.forEach((f) => showDone(f, !reduced));
      } catch {
        note.textContent = 'Something went wrong. Please try again in a moment.';
      } finally {
        btn.classList.remove('is-busy');
        btn.disabled = false;
      }
    });
  });

  // Privacy note
  const note = document.querySelector<HTMLElement>('[data-note]')!;
  const panel = note.querySelector<HTMLElement>('.note-panel')!;
  const openBtn = document.querySelector<HTMLElement>('[data-privacy]')!;
  const close = () => gsap.to(note, { opacity: 0, duration: 0.3, onComplete: () => { note.hidden = true; openBtn.focus({ preventScroll: true }); } });
  openBtn.addEventListener('click', () => {
    note.hidden = false;
    gsap.fromTo(note, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo(panel, { y: 30, scale: 0.98 }, { y: 0, scale: 1, duration: 0.8, ease: 'expo.out' });
    note.querySelector<HTMLElement>('.icon-btn')!.focus({ preventScroll: true });
  });
  note.querySelectorAll('[data-note-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !note.hidden) close(); });
}
