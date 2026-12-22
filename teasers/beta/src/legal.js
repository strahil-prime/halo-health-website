import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/kumbh-sans/index.css";
// Cyrillic fallbacks for Russian (Instrument Serif and Kumbh Sans have no Cyrillic); unicode-range keeps them off EN/SR pages.
import "@fontsource/cormorant-garamond/cyrillic-400.css";
import "@fontsource/cormorant-garamond/cyrillic-400-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./style.css";
import { logoSVG, playReveal, bindHover } from "./cadieux-mark.ts";
import { applyDOM, t, LANG, ready } from "./i18n.js";

await ready;
applyDOM();
// The legal text itself stays English until the reviewed translation exists.
const note = document.querySelector("[data-legal-note]");
if (note && LANG !== "en") { note.textContent = t("legal.note"); note.hidden = false; }

document.querySelectorAll("[data-logo]").forEach((el) => {
  const svg = logoSVG({ className: "logo" });
  svg.setAttribute("aria-hidden", "true");
  svg.removeAttribute("role");
  el.replaceChildren(svg);
  playReveal(svg, { speed: 1.4 });
  bindHover(el, svg);
});

// Gentle entrance, nothing more on a page people come to read.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".legal__wrap > *").forEach((el, i) => {
    el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 60 + i * 50, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });
  });
}
