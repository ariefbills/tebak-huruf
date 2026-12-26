// Synthesized Web Audio API sound effects engine — zero external assets required

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.getContext();
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    startOffset = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.018, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Light UI button click
  public playClick(): void {
    this.playTone(620, 0.055, 'triangle', 0.08, 0, 500);
  }

  // Lottery spin tick (gets higher near the end)
  public playLotteryTick(stepRatio = 0): void {
    const freq = 420 + stepRatio * 280;
    this.playTone(freq, 0.05, 'triangle', 0.09, 0, freq * 0.88);
  }

  // Lottery winner announcement fanfare
  public playLotteryWinner(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.42 : 0.15, 'triangle', 0.13, i * 0.095);
    });
  }

  // Turn transition swoosh + friendly chime
  public playTurnSwitch(): void {
    this.playTone(280, 0.22, 'sine', 0.07, 0, 620);
    this.playTone(587.33, 0.16, 'triangle', 0.11, 0.14);
    this.playTone(880, 0.28, 'triangle', 0.12, 0.24);
  }

  // Correct letter guess — pitch rises gently with consecutive hits
  public playCorrect(combo = 1): void {
    const semitoneBoost = Math.min(combo - 1, 7);
    const ratio = Math.pow(2, semitoneBoost / 12);
    const base = 523.25 * ratio;
    this.playTone(base, 0.14, 'triangle', 0.14, 0);
    this.playTone(base * 1.25, 0.22, 'sine', 0.12, 0.07);
  }

  // Wrong letter guess — soft low thud/buzz
  public playWrong(): void {
    this.playTone(215, 0.16, 'sawtooth', 0.07, 0, 155);
    this.playTone(170, 0.22, 'triangle', 0.1, 0.06, 120);
  }

  // Timer urgent tick (<= 5s)
  public playTimerTick(urgent = false): void {
    this.playTone(urgent ? 940 : 760, 0.06, 'sine', urgent ? 0.11 : 0.07, 0, urgent ? 700 : 620);
  }

  // Hint revealed chime
  public playHint(): void {
    this.playTone(698.46, 0.14, 'sine', 0.09, 0);
    this.playTone(932.33, 0.24, 'sine', 0.09, 0.08);
  }

  // Word completely solved!
  public playWordSolved(): void {
    const melody = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    melody.forEach((freq, i) => {
      this.playTone(freq, i === melody.length - 1 ? 0.48 : 0.14, 'triangle', 0.13, i * 0.085);
    });
  }

  // Failed word (out of lives / timeout)
  public playRoundFail(): void {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((freq, i) => {
      this.playTone(freq, i === notes.length - 1 ? 0.42 : 0.18, 'triangle', 0.11, i * 0.12);
    });
  }

  // Match champion fanfare
  public playChampionFanfare(): void {
    const seq: Array<{ f: number; t: number; d: number }> = [
      { f: 523.25, t: 0, d: 0.12 },
      { f: 523.25, t: 0.14, d: 0.12 },
      { f: 523.25, t: 0.28, d: 0.12 },
      { f: 659.25, t: 0.42, d: 0.28 },
      { f: 587.33, t: 0.72, d: 0.16 },
      { f: 783.99, t: 0.90, d: 0.55 },
      { f: 1046.5, t: 0.90, d: 0.60 },
    ];
    seq.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.12, n.t));
  }
}

export const soundEngine = new SoundEngine();
