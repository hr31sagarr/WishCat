/**
 * Synthesized Cat & Theme Audio FX using HTML5 Web Audio API.
 * 100% zero-asset, instant playback on low-end networks with zero audio file downloads.
 * Includes complete melodic synthesizers for Birthday Theme and Romantic Love Waltz!
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  public isMuted = false;
  private currentMelodyTimer: number | null = null;
  public currentTrack: "birthday" | "love" | null = null;
  private activeOscillators: OscillatorNode[] = [];
  public onTrackChange?: (track: "birthday" | "love" | null) => void;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // --- SHORT SFX ---

  public playMeow() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    const now = ctx.currentTime;

    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.45);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playPurr() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();

    const now = ctx.currentTime;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(65, now);

    lfo.frequency.setValueAtTime(25, now);
    lfoGain.gain.setValueAtTime(20, now);

    lfo.connect(osc.frequency);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.7);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);

    lfo.start(now);
    osc.start(now);

    lfo.stop(now + 0.95);
    osc.stop(now + 0.95);
  }

  public playCelebrationChime() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + idx * 0.1;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.55);
    });
  }

  public playBlowCandle() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Filtered noise simulating breath whoosh
    const bufferSize = ctx.sampleRate * 0.4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(800, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.4);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }

  public playPartyHorn() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.linearRampToValueAtTime(360, now + 0.1);
    osc.frequency.linearRampToValueAtTime(250, now + 0.35);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  // --- MELODIC THEME SONGS ---

  public stopMelody() {
    if (this.currentMelodyTimer) {
      window.clearTimeout(this.currentMelodyTimer);
      this.currentMelodyTimer = null;
    }
    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {}
    });
    this.activeOscillators = [];
    this.currentTrack = null;
    this.onTrackChange?.(null);
  }

  public toggleThemeSong(theme: "birthday" | "love") {
    if (this.currentTrack === theme) {
      this.stopMelody();
    } else {
      this.playThemeSong(theme);
    }
  }

  public playThemeSong(theme: "birthday" | "love") {
    this.stopMelody();
    if (this.isMuted) return;
    this.currentTrack = theme;
    this.onTrackChange?.(theme);

    if (theme === "birthday") {
      this.sequenceBirthdaySong();
    } else {
      this.sequenceLoveSong();
    }
  }

  private playTone(freq: number, startTime: number, duration: number, type: OscillatorType = "sine", vol = 0.12) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
    this.activeOscillators.push(osc);
  }

  /**
   * "Happy Birthday" Chiptune / Bell Sequencer
   */
  private sequenceBirthdaySong() {
    const ctx = this.getContext();
    if (!ctx) return;

    // Pitch mapping in Hz
    const N = {
      C4: 261.63,
      D4: 293.66,
      E4: 329.63,
      F4: 349.23,
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99,
    };

    // [note, duration in seconds, gap after]
    const notes: [number, number][] = [
      [N.G4, 0.25],
      [N.G4, 0.25],
      [N.A4, 0.5],
      [N.G4, 0.5],
      [N.C5, 0.5],
      [N.B4, 0.9],

      [N.G4, 0.25],
      [N.G4, 0.25],
      [N.A4, 0.5],
      [N.G4, 0.5],
      [N.D5, 0.5],
      [N.C5, 0.9],

      [N.G4, 0.25],
      [N.G4, 0.25],
      [N.G5, 0.5],
      [N.E5, 0.5],
      [N.C5, 0.5],
      [N.B4, 0.5],
      [N.A4, 0.8],

      [N.F5, 0.25],
      [N.F5, 0.25],
      [N.E5, 0.5],
      [N.C5, 0.5],
      [N.D5, 0.5],
      [N.C5, 1.2],
    ];

    let t = ctx.currentTime + 0.1;
    let totalTime = 0;

    notes.forEach(([freq, dur]) => {
      this.playTone(freq, t, dur * 0.9, "triangle", 0.14);
      // add sweet bell overtone
      this.playTone(freq * 2, t, dur * 0.4, "sine", 0.04);
      t += dur;
      totalTime += dur;
    });

    // Loop after song finishes
    this.currentMelodyTimer = window.setTimeout(() => {
      if (this.currentTrack === "birthday") {
        this.sequenceBirthdaySong();
      }
    }, totalTime * 1000 + 800);
  }

  /**
   * "Romantic Love Waltz" Sequencer (cozy music-box 3/4 time)
   */
  private sequenceLoveSong() {
    const ctx = this.getContext();
    if (!ctx) return;

    const N = {
      C4: 261.63,
      E4: 329.63,
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99,
      A5: 880.0,
    };

    const notes: [number, number][] = [
      // Measure 1
      [N.E5, 0.4],
      [N.G4, 0.3],
      [N.C5, 0.3],
      // Measure 2
      [N.D5, 0.4],
      [N.G4, 0.3],
      [N.B4, 0.3],
      // Measure 3
      [N.C5, 0.6],
      [N.E4, 0.3],
      [N.A4, 0.3],
      // Measure 4
      [N.G4, 0.8],
      // Measure 5
      [N.A4, 0.4],
      [N.C5, 0.3],
      [N.E5, 0.3],
      // Measure 6
      [N.G5, 0.4],
      [N.F5, 0.3],
      [N.E5, 0.3],
      // Measure 7
      [N.D5, 0.7],
      // Measure 8
      [N.C5, 1.2],
    ];

    let t = ctx.currentTime + 0.1;
    let totalTime = 0;

    notes.forEach(([freq, dur]) => {
      this.playTone(freq, t, dur * 0.95, "sine", 0.12);
      this.playTone(freq * 1.5, t, dur * 0.4, "sine", 0.03); // harmonic shimmer
      t += dur;
      totalTime += dur;
    });

    this.currentMelodyTimer = window.setTimeout(() => {
      if (this.currentTrack === "love") {
        this.sequenceLoveSong();
      }
    }, totalTime * 1000 + 1000);
  }
}

export const soundManager = new SoundManager();
