import {
  PLAYER_COLORS,
  type AppSettings,
  type GameSession,
  type HistoryItem,
  type PlayerProfile,
} from '../types/game';

/**
 * Strictly scoped prefix for this app so it NEVER collides with or touches
 * other applications hosted under the same GitHub Pages origin (username.github.io).
 */
export const STORAGE_PREFIX = 'agg_goose_v2_';
export const CACHE_PREFIX = 'agg-goose-v2';

const KEYS = {
  SESSION: `${STORAGE_PREFIX}session`,
  PLAYERS: `${STORAGE_PREFIX}saved_players`,
  USED_QUESTIONS: `${STORAGE_PREFIX}used_questions`,
  HISTORY: `${STORAGE_PREFIX}history`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
} as const;

const DEFAULT_PLAYERS: PlayerProfile[] = [
  { id: 'p1', name: 'Гусь №1', color: PLAYER_COLORS[0] },
  { id: 'p2', name: 'Гусь №2', color: PLAYER_COLORS[1] },
  { id: 'p3', name: 'Гусь №3', color: PLAYER_COLORS[2] },
];

const DEFAULT_SETTINGS: AppSettings = {
  lang: 'ru',
  sound: true,
  haptics: true,
  keepAwake: true,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Storage write failed:', err);
  }
}

export function loadSettings(): AppSettings {
  const saved = safeRead<Partial<AppSettings>>(KEYS.SETTINGS, {});
  return { ...DEFAULT_SETTINGS, ...saved };
}

export function saveSettings(settings: AppSettings): void {
  safeWrite(KEYS.SETTINGS, settings);
}

export function loadSavedPlayers(): PlayerProfile[] {
  const saved = safeRead<PlayerProfile[]>(KEYS.PLAYERS, []);
  if (Array.isArray(saved) && saved.length >= 2) {
    return saved;
  }
  return DEFAULT_PLAYERS;
}

export function savePlayerProfiles(players: PlayerProfile[]): void {
  const clean = players.map(({ id, name, color }) => ({ id, name, color }));
  safeWrite(KEYS.PLAYERS, clean);
}

export function loadSession(): GameSession | null {
  const saved = safeRead<GameSession | null>(KEYS.SESSION, null);
  if (!saved || !Array.isArray(saved.players) || saved.players.length < 2) {
    return null;
  }
  return saved;
}

export function saveSession(session: GameSession | null): void {
  if (!session) {
    try {
      window.localStorage.removeItem(KEYS.SESSION);
    } catch {
      // ignore
    }
    return;
  }
  safeWrite(KEYS.SESSION, { ...session, updatedAt: Date.now() });
}

export function loadUsedQuestions(): string[] {
  const v2 = safeRead<string[]>(KEYS.USED_QUESTIONS, []);
  if (v2.length > 0) return v2;

  // One-time non-destructive read from legacy key if user upgraded from single-file HTML
  try {
    const legacy = window.localStorage.getItem('goose_read_questions');
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length > 0) {
        safeWrite(KEYS.USED_QUESTIONS, parsed);
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveUsedQuestions(keys: string[]): void {
  safeWrite(KEYS.USED_QUESTIONS, keys);
}

export function loadHistory(): HistoryItem[] {
  const v2 = safeRead<HistoryItem[]>(KEYS.HISTORY, []);
  if (v2.length > 0) return v2;

  // One-time non-destructive migration from legacy HTML version
  try {
    const legacy = window.localStorage.getItem('goose_read_questions_history');
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length > 0) {
        safeWrite(KEYS.HISTORY, parsed);
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveHistory(items: HistoryItem[]): void {
  safeWrite(KEYS.HISTORY, items);
}

export function resetUsedDeck(): void {
  safeWrite(KEYS.USED_QUESTIONS, []);
}

export function resetHistoryAndDeck(): void {
  safeWrite(KEYS.USED_QUESTIONS, []);
  safeWrite(KEYS.HISTORY, []);
}

/**
 * Safely reinstalls/refreshes ONLY this application's Service Worker and Caches
 * while guaranteeing:
 * 1. All `agg_goose_v2_*` saves (active game, player names, played questions, settings) are preserved.
 * 2. Other apps hosted on the same GitHub Pages domain (`username.github.io/other-repo/`) are NEVER touched.
 */
export async function reinstallAppPreservingSaves(): Promise<void> {
  // 1. Snapshot all keys belonging strictly to this app
  const backup: Record<string, string> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        const val = window.localStorage.getItem(k);
        if (val !== null) backup[k] = val;
      }
    }
  } catch {
    // ignore
  }

  // Determine exact directory scope of THIS app (e.g. https://user.github.io/alexander-goose/)
  const currentScopeUrl = new URL('./', window.location.href).href;
  const currentScopePath = new URL('./', window.location.href).pathname;

  // 2. Unregister ONLY Service Workers scoped to THIS exact app directory
  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map((reg) => {
          if (reg.scope === currentScopeUrl || reg.scope.startsWith(currentScopeUrl)) {
            return reg.unregister();
          }
          return Promise.resolve(false);
        })
      );
    } catch {
      // ignore
    }
  }

  // 3. Delete ONLY Cache Storage entries belonging to THIS app (matched by our unique CACHE_PREFIX or scope path)
  if ('caches' in window) {
    try {
      const cacheNames = await window.caches.keys();
      await Promise.all(
        cacheNames.map((name) => {
          const isOwnCache =
            name.startsWith(CACHE_PREFIX) ||
            name.includes(CACHE_PREFIX) ||
            (currentScopePath !== '/' && name.includes(currentScopePath));
          if (isOwnCache) {
            return window.caches.delete(name);
          }
          return Promise.resolve(false);
        })
      );
    } catch {
      // ignore
    }
  }

  // 4. Verify & re-persist our app's backup keys
  try {
    Object.entries(backup).forEach(([k, v]) => {
      window.localStorage.setItem(k, v);
    });
  } catch {
    // ignore
  }

  // 5. Reload cleanly with cache-bust query parameter stripped next load
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.set('reinstalled', String(Date.now()));
  window.location.replace(nextUrl.toString());
}
