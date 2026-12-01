import type { SoundVibe } from "@/types/card";

/**
 * Lightweight Web Audio synthesizer for tactile envelope, seal, pigeon, and celebration chimes.
 * Runs exclusively on user interactions with zero external audio asset dependencies.
 */

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || isMuted) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(muted: boolean): void {
  isMuted = muted;
}

export function getSoundMuted(): boolean {
  return isMuted;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = "sine",
  peakGain = 0.08
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSealCrack(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 190, 0, 0.08, "triangle", 0.12);
  playTone(ctx, 523.25, 0.04, 0.25, "sine", 0.07);
  playTone(ctx, 783.99, 0.1, 0.35, "sine", 0.06);
}

export function playEnvelopeOpen(vibe: SoundVibe = "chimes"): void {
  if (vibe === "silent") return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (vibe === "musicbox") {
    const lullaby = [783.99, 987.77, 1174.66, 1567.98, 1318.51];
    lullaby.forEach((n, idx) => {
      playTone(ctx, n, idx * 0.11, 0.52, "triangle", 0.045);
    });
    return;
  }

  if (vibe === "party") {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    fanfare.forEach((n, idx) => {
      playTone(ctx, n, idx * 0.06, 0.35, "sine", 0.075);
    });
    return;
  }

  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(ctx, n, idx * 0.075, 0.42, "sine", 0.065);
  });
}

export function playPigeonChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 587.33, 0, 0.22, "sine", 0.055);
  playTone(ctx, 880, 0.11, 0.36, "sine", 0.055);
}

export function playCandleBlow(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 440, 0, 0.18, "triangle", 0.05);
  playTone(ctx, 659.25, 0.09, 0.32, "sine", 0.06);
}

export function playCelebrationChord(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
  chord.forEach((n, idx) => {
    playTone(ctx, n, idx * 0.05, 0.65, "sine", 0.05);
  });
}

/**
 * Plays a gentle, cozy purr-like warm trill + soft bell sparkle when WishCat is petted.
 */
export function playCatPurr(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Soft cozy purr hum pulses
  [0, 0.14, 0.28].forEach((offset) => {
    playTone(ctx, 132, offset, 0.12, "triangle", 0.035);
    playTone(ctx, 198, offset + 0.02, 0.1, "sine", 0.02);
  });
  // Sweet happy mew-chime
  playTone(ctx, 783.99, 0.08, 0.24, "sine", 0.045);
  playTone(ctx, 1046.5, 0.18, 0.34, "sine", 0.04);
}

/**
 * Plays a tender rising arpeggio chime as a virtual hug completes.
 */
export function playHugWarmth(step = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const scale = [392.0, 493.88, 587.33, 783.99, 987.77];
  const freq = scale[Math.min(step, scale.length - 1)];
  playTone(ctx, freq, 0, 0.42, "sine", 0.05);
  playTone(ctx, freq * 1.5, 0.05, 0.36, "triangle", 0.025);
}
