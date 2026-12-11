"use client";

class RomanticAudioSynth {
  private ctx: AudioContext | null = null;
  private bgmTimer: number | null = null;
  private bgmGain: GainNode | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume = 0.04,
    type: OscillatorType = "sine",
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.bgmGain ?? ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public startBgm() {
    const ctx = this.ensureContext();
    if (!ctx || this.bgmTimer !== null) return;

    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = 0.85;
      this.bgmGain.connect(ctx.destination);
    }

    // Gentle romantic music-box progression (Fmaj7 - Em7 - Dm7 - Cmaj7)
    const melody = [
      523.25, 659.25, 783.99, 987.77, // C5 E5 G5 B5
      659.25, 783.99, 880.0, 783.99,  // E5 G5 A5 G5
      440.0, 523.25, 659.25, 783.99,  // A4 C5 E5 G5
      587.33, 659.25, 523.25, 392.0,  // D5 E5 C5 G4
    ];

    const playNextNote = () => {
      const note = melody[this.step % melody.length];
      this.playTone(note, 1.35, 0.025, "sine", 0);
      if (this.step % 4 === 0) {
        // Warm soft bass pad
        this.playTone(note / 4, 2.2, 0.018, "triangle", 0);
      }
      this.step += 1;
    };

    playNextNote();
    this.bgmTimer = window.setInterval(playNextNote, 680);
  }

  public stopBgm() {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public playTuneLockChime() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.9, 0.045, "sine", idx * 0.09);
    });
  }

  public playBloomSparkle() {
    const notes = [659.25, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.65, 0.035, "sine", idx * 0.07);
    });
  }

  public playClawGrab() {
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.55, 0.04, "triangle", idx * 0.06);
    });
  }

  public playRadioStaticTick(closeness: number) {
    // closeness 0..1: closer to target = purer warm tone, far = softer click
    const freq = 220 + closeness * 440;
    this.playTone(freq, 0.08, 0.012, closeness > 0.8 ? "sine" : "triangle", 0);
  }
}

export const audioSynth = new RomanticAudioSynth();
