import gsap from "gsap";

// The C is an incomplete O: the arc draws first (top tip, round the left, to the bottom tip),
// then the nine dots light up one by one from the bottom tip upwards, closing the circle,
// the full potential. The wordmark follows, letter by letter.
export function prepLogo(svg) {
  const arc = svg.querySelector(".logo-arc");
  const dots = [...svg.querySelectorAll(".logo-dots circle")];
  const word = [...svg.querySelectorAll(".logo-word path")];
  [arc, ...word].forEach((p) => {
    if (!p) return;
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  gsap.set(dots, { scale: 0, opacity: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });
  return { arc, dots, word };
}

export function drawLogo(svg, { speed = 1 } = {}) {
  const { arc, dots, word } = prepLogo(svg);
  const tl = gsap.timeline();
  tl.to(arc, { strokeDashoffset: 0, duration: 1.25 / speed, ease: "power2.inOut" })
    .to(dots, { scale: 1, opacity: 1, duration: 0.5 / speed, ease: "back.out(3)", stagger: 0.075 / speed }, `-=${0.12 / speed}`);
  if (word.length) tl.to(word, { strokeDashoffset: 0, duration: 0.9 / speed, ease: "power2.inOut", stagger: 0.06 / speed }, 0.55 / speed);
  return tl;
}

// Hover: the dots run round again, as if the circle is closing once more.
export function hoverLogo(el) {
  const dots = [...el.querySelectorAll(".logo-dots circle")];
  if (!dots.length) return;
  gsap.set(dots, { transformOrigin: "50% 50%", transformBox: "fill-box" });
  el.addEventListener("pointerenter", () => {
    gsap.killTweensOf(dots);
    gsap.fromTo(dots, { scale: 0.2, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(3)", stagger: 0.05, overwrite: true });
  });
}
