import { LeaderboardEntry } from '../types/game';

const LEADERBOARD_KEY = 'tebak_huruf_leaderboard_v1';
const MUTE_KEY = 'tebak_huruf_muted_v1';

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
      .slice(0, 50);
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
