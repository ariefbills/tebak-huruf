import { GameSettings, PlayerColorTheme, TurnScoreBreakdown, DifficultyLevel } from '../types/game';

export const PLAYER_THEMES: PlayerColorTheme[] = [
  {
    id: 'cobalt',
    name: 'Biru Kobalt',
    bg: 'bg-[#1D4ED8]',
    text: 'text-[#1D4ED8]',
    border: 'border-[#1D4ED8]',
    softBg: 'bg-[#EFF6FF]',
    hex: '#1D4ED8',
    ring: 'ring-[#1D4ED8]/30',
  },
  {
    id: 'emerald',
    name: 'Hijau Zamrud',
    bg: 'bg-[#059669]',
    text: 'text-[#059669]',
    border: 'border-[#059669]',
    softBg: 'bg-[#ECFDF5]',
    hex: '#059669',
    ring: 'ring-[#059669]/30',
  },
  {
    id: 'amber',
    name: 'Kuning Amber',
    bg: 'bg-[#D97706]',
    text: 'text-[#B45309]',
    border: 'border-[#D97706]',
    softBg: 'bg-[#FFFBEB]',
    hex: '#D97706',
    ring: 'ring-[#D97706]/30',
  },
  {
    id: 'violet',
    name: 'Ungu Plum',
    bg: 'bg-[#7C3AED]',
    text: 'text-[#6D28D9]',
    border: 'border-[#7C3AED]',
    softBg: 'bg-[#F5F3FF]',
    hex: '#7C3AED',
    ring: 'ring-[#7C3AED]/30',
  },
];

export const DEFAULT_PLAYER_NAMES = ['Pemain 1', 'Pemain 2', 'Pemain 3', 'Pemain 4'];

export const DEFAULT_SETTINGS: GameSettings = {
  playerCount: 2,
  playerNames: [...DEFAULT_PLAYER_NAMES],
  level: 1,
  category: 'NEGARA',
  roundsPerPlayer: 2,
  timeLimitSeconds: 60,
  wordSource: 'system',
};

export const TIMER_OPTIONS: Array<{ label: string; seconds: number; note: string }> = [
  { label: '30 dtk', seconds: 30, note: 'Kilat' },
  { label: '45 dtk', seconds: 45, note: 'Cepat' },
  { label: '60 dtk', seconds: 60, note: 'Ideal' },
  { label: '90 dtk', seconds: 90, note: 'Santai' },
  { label: '120 dtk', seconds: 120, note: 'Lega' },
  { label: 'Bebas', seconds: 0, note: 'Tanpa batas' },
];

export const LEVEL_INFO: Record<
  DifficultyLevel,
  { label: string; wordLabel: string; description: string }
> = {
  1: {
    label: 'Level 1',
    wordLabel: '1 Kata',
    description: 'Satu kata jelas — pas untuk pemanasan dan semua umur.',
  },
  2: {
    label: 'Level 2',
    wordLabel: '2 Kata',
    description: 'Frasa dua kata yang menantang wawasan dan kosakata.',
  },
  3: {
    label: 'Level 3',
    wordLabel: '3 Kata',
    description: 'Tantangan tiga kata seru untuk adu cepat paling sengit.',
  },
};

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function countLetters(phrase: string): number {
  return phrase.replace(/[^A-Z]/gi, '').length;
}

export function normalizeWordInput(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function calculateTurnScore(params: {
  solved: boolean;
  level: DifficultyLevel;
  lettersFound: number;
  elapsedSeconds: number;
  timeLimitSeconds: number;
  livesRemaining: number;
  usedHint: boolean;
}): TurnScoreBreakdown {
  const { solved, level, lettersFound, elapsedSeconds, timeLimitSeconds, livesRemaining, usedHint } =
    params;

  const letterPoints = lettersFound * 20;
  const solveBonus = solved ? level * 100 : 0;

  let speedBonus = 0;
  if (solved) {
    if (timeLimitSeconds > 0) {
      const remainingRatio = Math.max(0, (timeLimitSeconds - elapsedSeconds) / timeLimitSeconds);
      speedBonus = Math.round(remainingRatio * 300);
    } else {
      // No time limit: faster still earns higher speed bonus
      speedBonus = Math.max(0, Math.round(240 - elapsedSeconds * 2.5));
    }
  }

  const lifeBonus = solved ? livesRemaining * 25 : 0;
  const hintPenalty = usedHint ? Math.min(50, letterPoints + solveBonus) : 0;
  const total = Math.max(0, letterPoints + solveBonus + speedBonus + lifeBonus - hintPenalty);

  return {
    letterPoints,
    solveBonus,
    speedBonus,
    lifeBonus,
    hintPenalty,
    total,
  };
}

export function formatSeconds(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  if (mins > 0) {
    return `${mins}:${String(rem).padStart(2, '0')}`;
  }
  return `${rem}d`;
}
