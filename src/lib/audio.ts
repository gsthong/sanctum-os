// Procedural Web Audio API synthesizer — zero external assets, muted by default.

let ctx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }
  return ctx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.035,
  freqEnd?: number
) {
  const audio = ensureContext();
  if (!audio) return;

  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export const soundEngine = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.045, 'triangle', 0.025, 320);
  },
  keyTick(enabled: boolean) {
    if (!enabled) return;
    playTone(760, 0.025, 'square', 0.012, 480);
  },
  windowOpen(enabled: boolean) {
    if (!enabled) return;
    playTone(320, 0.09, 'sine', 0.03, 640);
  },
  windowClose(enabled: boolean) {
    if (!enabled) return;
    playTone(480, 0.08, 'sine', 0.025, 210);
  },
  portalChime(enabled: boolean) {
    if (!enabled) return;
    playTone(220, 0.55, 'sine', 0.035, 220);
    setTimeout(() => playTone(330, 0.5, 'triangle', 0.022, 330), 70);
    setTimeout(() => playTone(440, 0.65, 'sine', 0.02, 440), 140);
  },
  toast(enabled: boolean) {
    if (!enabled) return;
    playTone(620, 0.07, 'triangle', 0.02, 820);
  },
};
