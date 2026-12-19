// Share: native share sheet where available (phones, tablets, Safari, Edge),
// otherwise a small panel with copy-link and the common networks.
let DATA = { title: "", text: "", url: "" };
const $ = (s, r = document) => r.querySelector(s);

function links(d) {
  const u = encodeURIComponent(d.url), t = encodeURIComponent(d.text), tt = encodeURIComponent(d.title);
  return {
    whatsapp: `https://wa.me/?text=${t}%20${u}`,
    viber: `viber://forward?text=${t}%20${u}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
    email: `mailto:?subject=${tt}&body=${t}%0A%0A${u}`,
  };
}
// Update the shared title/text/url (and toast strings) when the language changes.
export function setShareData(data) {
  DATA = { ...DATA, ...data };
  const l = links(DATA);
  $(".share-pop").querySelectorAll("[data-net]").forEach((a) => (a.href = l[a.dataset.net]));
}

export function initShare(data) {
  const pop = $(".share-pop");
  setShareData(data);
  pop.querySelectorAll("[data-net]").forEach((a) => a.addEventListener("click", () => setTimeout(closePop, 300)));
  // Viber links only work where the app is installed (mostly phones)
  if (!matchMedia("(pointer: coarse)").matches) pop.querySelector('[data-net="viber"]').hidden = true;
  pop.querySelector("[data-copy]").addEventListener("click", async () => {
    const ok = await copy(DATA.url);
    toast(ok ? DATA.copied || "Link copied" : (DATA.copyThis || "Copy this link:") + " " + DATA.url);
    if (ok) closePop();
  });
  pop.querySelectorAll("[data-share-close]").forEach((b) => b.addEventListener("click", closePop));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !pop.hidden) closePop(); });
}

let lastFocus = null;
export async function share(e) {
  lastFocus = e?.currentTarget || document.activeElement;
  const data = { title: DATA.title, text: DATA.text, url: DATA.url };
  if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
    try { await navigator.share(data); return; }
    catch (err) { if (err && err.name === "AbortError") return; /* fall through to the panel */ }
  }
  openPop();
}

function openPop() {
  const pop = $(".share-pop");
  pop.hidden = false;
  pop.querySelector("[data-copy]").focus({ preventScroll: true });
}
function closePop() {
  const pop = $(".share-pop");
  if (pop.hidden) return;
  pop.hidden = true;
  lastFocus?.focus?.({ preventScroll: true });
}

async function copy(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy"); ta.remove(); return ok;
  } catch { return false; }
}

let tid;
export function toast(msg) {
  const t = $(".toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(tid); tid = setTimeout(() => t.classList.remove("on"), 2400);
}
