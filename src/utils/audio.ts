class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(value: boolean) {
    this.enabled = value;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  tap() {
    this.tone(520, 0.06, 'triangle', 0.055);
  }

  bid() {
    this.tone(440, 0.07, 'sine', 0.07, 0);
    this.tone(660, 0.1, 'triangle', 0.07, 0.05);
  }

  tick(urgent = false) {
    this.tone(urgent ? 880 : 620, urgent ? 0.07 : 0.04, 'sine', urgent ? 0.08 : 0.035);
  }

  holdStep(progress: number) {
    const freq = 260 + Math.round(progress * 440);
    this.tone(freq, 0.055, 'sine', 0.045);
  }

  challenge() {
    this.tone(392, 0.1, 'triangle', 0.09, 0);
    this.tone(523.25, 0.12, 'triangle', 0.09, 0.09);
    this.tone(659.25, 0.2, 'triangle', 0.1, 0.18);
  }

  reveal() {
    this.tone(523.25, 0.1, 'triangle', 0.09, 0);
    this.tone(659.25, 0.12, 'triangle', 0.09, 0.08);
    this.tone(783.99, 0.14, 'triangle', 0.1, 0.16);
    this.tone(1046.5, 0.28, 'sine', 0.11, 0.24);
  }

  penalty() {
    this.tone(240, 0.16, 'sawtooth', 0.06, 0);
    this.tone(185, 0.24, 'sawtooth', 0.06, 0.13);
  }

  victory() {
    this.tone(523.25, 0.11, 'triangle', 0.09, 0);
    this.tone(659.25, 0.11, 'triangle', 0.09, 0.1);
    this.tone(783.99, 0.11, 'triangle', 0.09, 0.2);
    this.tone(1046.5, 0.35, 'triangle', 0.11, 0.3);
  }
}

export const soundEngine = new SoundEngine();
