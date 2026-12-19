// Tiny Web Audio bell: no audio files to download.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; // major pentatonic steps
const ROOT = 587.33; // D5
let ctx = null, master = null, on = false;

function init() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.5;
  // soft room: a short feedback delay
  const delay = ctx.createDelay(); delay.delayTime.value = 0.23;
  const fb = ctx.createGain(); fb.gain.value = 0.28;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400;
  master.connect(ctx.destination); master.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(ctx.destination);
  return true;
}
function tone(freq, when, gain = 0.12, dur = 2.6) {
  const t = ctx.currentTime + when;
  for (const [mult, g] of [[1, 1], [2.76, 0.28], [5.4, 0.08]]) {
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq * mult;
    const v = ctx.createGain(); v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(gain * g, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult ** 0.35);
    o.connect(v); v.connect(master); o.start(t); o.stop(t + dur + 0.1);
  }
}
const note = (step) => ROOT * Math.pow(2, step / 12);

export const sound = {
  onchange: null,
  get on() { return on; },
  enable() { if (init()) { ctx.resume?.(); on = true; this.onchange?.(on); } },
  toggle() { if (!on) this.enable(); else { on = false; this.onchange?.(on); } },
  bell(i) { if (!on || !ctx) return; tone(note(SCALE[(i * 2) % SCALE.length]), 0, 0.12); tone(note(SCALE[(i * 2) % SCALE.length] - 12), 0.02, 0.05, 3); },
  chime(steps, gap = 0.14) { if (!on || !ctx) return; steps.forEach((s, k) => tone(note(s), k * gap, 0.09)); },
};
