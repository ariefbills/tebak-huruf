import { LeaderboardEntry, OnlineBankMeta, WordEntry } from '../types/game';

const LEADERBOARD_KEY = 'tebak_huruf_leaderboard_v1';
const MUTE_KEY = 'tebak_huruf_muted_v1';
const ONLINE_WORDS_KEY = 'tebak_huruf_online_words_v2';
const ONLINE_META_KEY = 'tebak_huruf_online_meta_v2';
const USED_HISTORY_KEY = 'tebak_huruf_used_history_v2';
const MAX_ONLINE_PER_BUCKET = 90; // Rotate oldest online words when exceeding limit
const MAX_USED_HISTORY = 400;

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as LeaderboardEntry[];
  } catch {
    return [];
  }
}

export function saveLeaderboardEntries(newEntries: LeaderboardEntry[]): LeaderboardEntry[] {
  try {
    const existing = loadLeaderboard();
    const combined = [...existing, ...newEntries]
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.avgSolveSeconds - b.avgSolveSeconds;
      })
      .slice(0, 60);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(combined));
    return combined;
  } catch {
    return newEntries;
  }
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // ignore storage errors
  }
}

export function loadMutedPref(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveMutedPref(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

// Persistent Online Word Bank (merges fresh internet entries & rotates oldest)
export function loadOnlineWords(): WordEntry[] {
  try {
    const raw = localStorage.getItem(ONLINE_WORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WordEntry[]) : [];
  } catch {
    return [];
  }
}

export function mergeOnlineWords(incoming: WordEntry[]): WordEntry[] {
  try {
    const existing = loadOnlineWords();
    const byKey = new Map<string, WordEntry>();

    for (const w of existing) {
      byKey.set(w.word, w);
    }

    const now = new Date().toISOString();
    for (const w of incoming) {
      byKey.set(w.word, {
        ...w,
        source: 'online',
        addedAt: w.addedAt ?? now,
      });
    }

    // Group per (category, level) and keep the newest MAX_ONLINE_PER_BUCKET entries
    const buckets = new Map<string, WordEntry[]>();
    for (const w of byKey.values()) {
      const bKey = `${w.category}__${w.level}`;
      const list = buckets.get(bKey) ?? [];
      list.push(w);
      buckets.set(bKey, list);
    }

    const rotated: WordEntry[] = [];
    for (const list of buckets.values()) {
      list.sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? ''));
      rotated.push(...list.slice(0, MAX_ONLINE_PER_BUCKET));
    }

    localStorage.setItem(ONLINE_WORDS_KEY, JSON.stringify(rotated));
    return rotated;
  } catch {
    return incoming;
  }
}

export function clearOnlineWords(): void {
  try {
    localStorage.removeItem(ONLINE_WORDS_KEY);
    localStorage.removeItem(ONLINE_META_KEY);
  } catch {
    // ignore
  }
}

export function loadOnlineBankMeta(): OnlineBankMeta {
  try {
    const raw = localStorage.getItem(ONLINE_META_KEY);
    if (!raw) return { lastSyncedAt: null, totalOnlineAdded: 0 };
    return JSON.parse(raw) as OnlineBankMeta;
  } catch {
    return { lastSyncedAt: null, totalOnlineAdded: 0 };
  }
}

export function saveOnlineBankMeta(meta: OnlineBankMeta): void {
  try {
    localStorage.setItem(ONLINE_META_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

// Persistent anti-repeat word history across sessions
export function loadUsedHistory(): string[] {
  try {
    const raw = localStorage.getItem(USED_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export function recordUsedWord(word: string): void {
  try {
    const existing = loadUsedHistory().filter((w) => w !== word);
    existing.push(word);
    const trimmed = existing.slice(-MAX_USED_HISTORY);
    localStorage.setItem(USED_HISTORY_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore
  }
}

export function resetUsedHistory(): void {
  try {
    localStorage.removeItem(USED_HISTORY_KEY);
  } catch {
    // ignore
  }
}
