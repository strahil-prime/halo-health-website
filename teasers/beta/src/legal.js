import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/kumbh-sans/index.css";
import "./style.css";
import { logoSVG } from "./logo.js";

document.querySelectorAll("[data-logo]").forEach((el) => (el.innerHTML = logoSVG()));

// Gentle entrance, nothing more on a page people come to read.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".legal__wrap > *").forEach((el, i) => {
    el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 60 + i * 50, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });
  });
}
