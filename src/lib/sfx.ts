/** Small feedback sounds made with Web Audio — no audio files needed. */
let ctx: AudioContext | null = null;

function tone(freqs: number[], dur: number, type: OscillatorType = 'sine') {
  try {
    ctx ??= new AudioContext();
    const audio = ctx;
    freqs.forEach((f, i) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = type;
      o.frequency.value = f;
      const t = audio.currentTime + i * dur;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    });
  } catch {
    /* audio unavailable */
  }
}

export const sfx = {
  right: () => tone([523, 659, 784], 0.11),
  wrong: () => tone([220, 180], 0.14, 'triangle'),
  win: () => tone([523, 659, 784, 1047, 784, 1047], 0.12),
  tap: () => tone([660], 0.05),
};
