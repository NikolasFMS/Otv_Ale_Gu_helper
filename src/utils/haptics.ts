class HapticsEngine {
  private enabled = true;

  setEnabled(value: boolean) {
    this.enabled = value;
  }

  private vibrate(pattern: number | number[]) {
    if (!this.enabled || typeof navigator === 'undefined' || !('vibrate' in navigator)) {
      return;
    }
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported environments
    }
  }

  tap() {
    this.vibrate(12);
  }

  bid() {
    this.vibrate([16, 25, 18]);
  }

  holdTick() {
    this.vibrate(8);
  }

  reveal() {
    this.vibrate([25, 35, 55]);
  }

  penalty() {
    this.vibrate([60, 40, 90]);
  }

  victory() {
    this.vibrate([25, 30, 25, 30, 65]);
  }
}

export const haptics = new HapticsEngine();
