// The C is an incomplete O. Same choreography as the teaser sites (teasers/beta/src/logo-motion.js):
// the arc draws from the top tip round the left to the bottom tip, then the nine dots light up
// one by one from the bottom tip upwards and close the circle, the full potential.
// The wordmark follows letter by letter. Web Animations API, no extra library.
const IN_OUT = "cubic-bezier(.45,0,.55,1)"; // ~ power2.inOut
const BACK = "cubic-bezier(.3,2.1,.55,1)"; // ~ back.out(3)

function parts(svg) {
  return {
    arc: svg.querySelector(".logo-arc"),
    dots: [...svg.querySelectorAll(".logo-dots circle")],
    word: [...svg.querySelectorAll(".logo-word path")],
  };
}

function dash(p) {
  const len = p.getTotalLength();
  p.style.strokeDasharray = `${len}`;
  p.style.strokeDashoffset = `${len}`;
  return len;
}

// hide everything until drawLogo runs
export function prepLogo(svg) {
  const { arc, dots, word } = parts(svg);
  [arc, ...word].forEach((p) => p && dash(p));
  dots.forEach((d) => { d.style.transformBox = "fill-box"; d.style.transformOrigin = "50% 50%"; d.style.opacity = "0"; d.style.transform = "scale(0)"; });
}

const draw = (p, dur, delay) => {
  const len = p.getTotalLength();
  return p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur, delay, easing: IN_OUT, fill: "both" });
};

export function drawLogo(svg, { speed = 1 } = {}) {
  const { arc, dots, word } = parts(svg);
  prepLogo(svg);
  const anims = [];
  const arcMs = 1250 / speed;
  if (arc) anims.push(draw(arc, arcMs, 0));
  const d0 = arcMs - 120 / speed;
  dots.forEach((d, i) => anims.push(d.animate(
    [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1)" }],
    { duration: 500 / speed, delay: d0 + i * 75 / speed, easing: BACK, fill: "both" })));
  word.forEach((p, i) => anims.push(draw(p, 900 / speed, 550 / speed + i * 60 / speed)));
  return Promise.all(anims.map((a) => a.finished)).catch(() => {}).then(() => settle(svg));
}

// drop inline styles and finished animations so the logo is plain again
function settle(svg) {
  const { arc, dots, word } = parts(svg);
  [arc, ...word, ...dots].forEach((n) => { if (!n) return; n.getAnimations().forEach((a) => a.cancel()); n.style.strokeDasharray = n.style.strokeDashoffset = n.style.opacity = n.style.transform = ""; });
}

// show at once (reduced motion)
export const showLogo = settle;

// the dots run round again, as if the circle is closing once more
export function closeAgain(svg, { stagger = 50 } = {}) {
  const { dots } = parts(svg);
  return Promise.all(dots.map((d, i) => {
    d.style.transformBox = "fill-box"; d.style.transformOrigin = "50% 50%";
    return d.animate([{ opacity: 0.2, transform: "scale(.2)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: 500, delay: i * stagger, easing: BACK, fill: "backwards" }).finished;
  })).catch(() => {});
}

export function hoverLogo(el) {
  const svg = el.querySelector("svg");
  if (svg) el.addEventListener("pointerenter", () => closeAgain(svg));
}
