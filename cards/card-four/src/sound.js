// Calm sound, made in the browser (no audio files). Off by default.
// A slow, low ambient pad that breathes, a soft glass chime as each ornament opens,
// and one warm chord when the star closes. Everything sits under a gentle low-pass.
let ctx = null, master = null, padBus = null, chimeBus = null, on = false, padNodes = [];

function init() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1800; lp.Q.value = 0.3;
  master.connect(lp); lp.connect(ctx.destination);
  // soft room for the chimes
  chimeBus = ctx.createGain(); chimeBus.gain.value = 1;
  const d1 = ctx.createDelay(1); d1.delayTime.value = 0.37;
  const fb = ctx.createGain(); fb.gain.value = 0.32;
  const dlp = ctx.createBiquadFilter(); dlp.type = "lowpass"; dlp.frequency.value = 1400;
  chimeBus.connect(master); chimeBus.connect(d1); d1.connect(dlp); dlp.connect(fb); fb.connect(d1); dlp.connect(master);
  padBus = ctx.createGain(); padBus.gain.value = 0; padBus.connect(master);
  return true;
}

// D major add9, low and wide: D2, A2, E3, F#3, A3
const PAD = [73.42, 110.0, 164.81, 185.0, 220.0];
function startPad() {
  if (padNodes.length) return;
  const t = ctx.currentTime;
  const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 520; f.Q.value = 0.6; f.connect(padBus);
  // the filter breathes very slowly
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
  const lfoG = ctx.createGain(); lfoG.gain.value = 180; lfo.connect(lfoG); lfoG.connect(f.frequency); lfo.start(t);
  padNodes.push(lfo, f);
  PAD.forEach((hz, i) => {
    for (const det of [-4, 4]) {
      const o = ctx.createOscillator(); o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = hz; o.detune.value = det;
      const g = ctx.createGain(); g.gain.value = (i === 0 ? 0.11 : 0.05) / 2;
      o.connect(g); g.connect(f); o.start(t + i * 0.4);
      padNodes.push(o);
    }
  });
}
function fade(node, to, sec) {
  const t = ctx.currentTime;
  node.gain.cancelScheduledValues(t);
  node.gain.setValueAtTime(node.gain.value, t);
  node.gain.linearRampToValueAtTime(to, t + sec);
}

function bell(freq, when = 0, gain = 0.05, dur = 4.5) {
  const t = ctx.currentTime + when;
  for (const [mult, g] of [[1, 1], [2.0, 0.18], [3.01, 0.05]]) {
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq * mult;
    const v = ctx.createGain(); v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(gain * g, t + 0.06); // soft attack, no click
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult ** 0.4);
    o.connect(v); v.connect(chimeBus); o.start(t); o.stop(t + dur + 0.2);
  }
}
// D major pentatonic, rising with each ornament
const NOTES = [587.33, 659.25, 739.99, 880.0, 987.77];

export const sound = {
  onchange: null,
  get on() { return on; },
  enable() {
    if (!init()) return;
    ctx.resume?.(); on = true; startPad();
    fade(master, 0.9, 0.6); fade(padBus, 1, 5);
    this.onchange?.(on);
  },
  toggle() {
    if (!on) return this.enable();
    on = false; fade(master, 0, 1.2); this.onchange?.(on);
  },
  chime(i) { if (on) { bell(NOTES[i % NOTES.length], 0, 0.045); bell(NOTES[i % NOTES.length] / 2, 0.08, 0.02, 5); } },
  finale() { if (on) [293.66, 369.99, 440, 587.33].forEach((hz, k) => bell(hz, k * 0.22, 0.035, 6)); },
};
