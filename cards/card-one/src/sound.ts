// A tiny synthesised glass chime. No audio files, created only after the user turns sound on.
let ctx: AudioContext | null = null;
export let soundOn = false;

export function toggleSound() {
  soundOn = !soundOn;
  if (soundOn && !ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (soundOn) { ctx?.resume(); chime(0.6, 0); }
  return soundOn;
}

export function chime(gain = 1, step = 0) {
  if (!soundOn || !ctx) return;
  const base = [880, 987.77, 1174.66, 1318.51, 1479.98, 1760][step % 6];
  const t = ctx.currentTime + 0.01;
  const out = ctx.createGain();
  out.gain.value = 0.0001;
  out.connect(ctx.destination);
  out.gain.exponentialRampToValueAtTime(0.16 * gain, t + 0.01);
  out.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
  for (const [mult, amp] of [[1, 1], [2.76, 0.35], [5.4, 0.12]] as const) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = base * mult;
    g.gain.value = amp;
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 2.5);
  }
}
