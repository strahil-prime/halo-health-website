// Tiny Web Audio bell, the same voice as card two: a pentatonic bell from D5 with a soft
// feedback-delay room. No audio files. The context is created on the first user gesture
// (iOS needs one), so sound starts with the first ornament the visitor opens.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const ROOT = 587.33; // D5
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let on = false;
let chosen = false; // the visitor used the toggle, so we never switch it on for them

function init() {
  if (ctx) return true;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.5;
  const delay = ctx.createDelay(); delay.delayTime.value = 0.23;
  const fb = ctx.createGain(); fb.gain.value = 0.28;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
  master.connect(ctx.destination); master.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(ctx.destination);
  return true;
}

function tone(freq: number, when: number, gain = 0.12, dur = 2.6) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + when;
  for (const [mult, g] of [[1, 1], [2.76, 0.28], [5.4, 0.08]] as const) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * mult;
    const v = ctx.createGain(); v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(gain * g, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult ** 0.35);
    o.connect(v); v.connect(master); o.start(t); o.stop(t + dur + 0.1);
  }
}
const note = (step: number) => ROOT * Math.pow(2, step / 12);

export const sound = {
  onchange: null as null | ((on: boolean) => void),
  get on() { return on; },
  enable() { if (init()) { ctx?.resume?.(); on = true; this.onchange?.(on); } },
  /** First gesture of the visit: switch sound on unless the visitor already chose. */
  autostart() { if (!chosen && !on) this.enable(); },
  toggle() { chosen = true; if (!on) { this.enable(); this.chime([0, 4, 7], 0.12); } else { on = false; this.onchange?.(on); } },
  bell(i: number) { if (!on || !ctx) return; const s = SCALE[(i * 2) % SCALE.length]; tone(note(s), 0, 0.12); tone(note(s - 12), 0.02, 0.05, 3); },
  chime(steps: number[], gap = 0.14) { if (!on || !ctx) return; steps.forEach((s, k) => tone(note(s), k * gap, 0.09)); },
};
