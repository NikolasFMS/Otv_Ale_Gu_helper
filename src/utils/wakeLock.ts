interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener: (type: 'release', listener: () => void) => void;
}

class WakeLockManager {
  private sentinel: WakeLockSentinelLike | null = null;
  private desired = false;
  private visibilityListenerBound = false;

  isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  }

  async setEnabled(enabled: boolean): Promise<boolean> {
    this.desired = enabled;
    this.ensureVisibilityListener();

    if (!enabled) {
      await this.release();
      return false;
    }

    return this.acquire();
  }

  private ensureVisibilityListener() {
    if (this.visibilityListenerBound || typeof document === 'undefined') return;
    this.visibilityListenerBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.desired) {
        void this.acquire();
      }
    });
  }

  private async acquire(): Promise<boolean> {
    if (!this.isSupported()) return false;
    if (this.sentinel && !this.sentinel.released) return true;

    try {
      const nav = navigator as unknown as {
        wakeLock: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      this.sentinel = await nav.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => {
        this.sentinel = null;
      });
      return true;
    } catch {
      return false;
    }
  }

  async release(): Promise<void> {
    if (!this.sentinel) return;
    try {
      await this.sentinel.release();
    } catch {
      // ignore
    }
    this.sentinel = null;
  }
}

export const wakeLockManager = new WakeLockManager();
