"use client";
// A small Web Audio "bansuri" so the toggle works before a licensed track is added.
// Raag Bhupali notes (Sa Re Ga Pa Dha) around D4. Swap for a Pixabay / paid track later.

const SA = 293.66;
const R = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3, "S'": 2, "D,": 5 / 6, "P,": 3 / 4 };
type Note = [keyof typeof R | "-", number];
const phrase: Note[] = [
  ["S", 1], ["R", 0.5], ["G", 1.5], ["P", 1], ["G", 0.5], ["R", 0.5], ["S", 2], ["-", 0.5],
  ["G", 0.5], ["P", 0.5], ["D", 1.5], ["S'", 1], ["D", 0.5], ["P", 1], ["G", 1.5], ["-", 0.5],
  ["P", 0.5], ["G", 0.5], ["R", 1], ["S", 0.5], ["D,", 1], ["S", 2.5], ["-", 1],
];

export function createBansuri() {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const beat = 0.62;

  const play = (freq: number, t: number, dur: number) => {
    if (!ctx || !master) return;
    const o = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    const vib = ctx.createOscillator();
    const vg = ctx.createGain();
    o.type = "sine";
    o2.type = "triangle";
    o.frequency.value = freq;
    o2.frequency.value = freq * 2;
    vib.frequency.value = 5.2;
    vg.gain.value = freq * 0.006;
    vib.connect(vg);
    vg.connect(o.frequency);
    vg.connect(o2.frequency);
    const g2 = ctx.createGain();
    g2.gain.value = 0.12;
    o.connect(g);
    o2.connect(g2).connect(g);
    g.connect(master);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.09);
    g.gain.setValueAtTime(0.42, t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.25);
    [o, o2, vib].forEach((n) => { n.start(t); n.stop(t + dur + 0.3); });
    // breath noise
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const n = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    n.buffer = buf;
    f.type = "bandpass";
    f.frequency.value = freq * 3;
    ng.gain.value = 0.06;
    n.connect(f).connect(ng).connect(master);
    n.start(t);
  };

  const loop = () => {
    if (!ctx) return;
    let t = ctx.currentTime + 0.1;
    for (const [n, b] of phrase) {
      const dur = b * beat;
      if (n !== "-") play(SA * R[n], t, dur);
      t += dur;
    }
    const total = phrase.reduce((s, [, b]) => s + b * beat, 0);
    timer = setTimeout(loop, (total + 1.2) * 1000);
  };

  return {
    async start() {
      if (ctx) return;
      ctx = new AudioContext();
      await ctx.resume();
      master = ctx.createGain();
      master.gain.value = 0.18;
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.32;
      const fb = ctx.createGain();
      fb.gain.value = 0.28;
      master.connect(ctx.destination);
      master.connect(delay);
      delay.connect(fb).connect(delay);
      delay.connect(ctx.destination);
      loop();
    },
    stop() {
      if (timer) clearTimeout(timer);
      timer = null;
      if (ctx && master) {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
        const c = ctx;
        setTimeout(() => c.close().catch(() => {}), 600);
      }
      ctx = null;
      master = null;
    },
  };
}
