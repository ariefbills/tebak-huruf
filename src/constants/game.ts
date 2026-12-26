import { GameSettings, PlayerColorTheme, TurnScoreBreakdown, DifficultyLevel } from '../types/game';

export const PLAYER_THEMES: PlayerColorTheme[] = [
  {
    id: 'cobalt',
    name: 'Biru Kobalt',
    bg: 'bg-[#2563EB]',
    gradient: 'bg-gradient-to-br from-[#2563EB] to-[#06B6D4]',
    text: 'text-[#1D4ED8]',
    border: 'border-[#2563EB]',
    softBg: 'bg-[#EFF6FF]',
    hex: '#2563EB',
    ring: 'ring-[#2563EB]/30',
  },
  {
    id: 'emerald',
    name: 'Hijau Zamrud',
    bg: 'bg-[#059669]',
    gradient: 'bg-gradient-to-br from-[#059669] to-[#14B8A6]',
    text: 'text-[#059669]',
    border: 'border-[#059669]',
    softBg: 'bg-[#ECFDF5]',
    hex: '#059669',
    ring: 'ring-[#059669]/30',
  },
  {
    id: 'amber',
    name: 'Jingga Mentari',
    bg: 'bg-[#EA580C]',
    gradient: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C]',
    text: 'text-[#C2410C]',
    border: 'border-[#EA580C]',
    softBg: 'bg-[#FFF7ED]',
    hex: '#EA580C',
    ring: 'ring-[#EA580C]/30',
  },
  {
    id: 'berry',
    name: 'Ungu Berry',
    bg: 'bg-[#9333EA]',
    gradient: 'bg-gradient-to-br from-[#9333EA] to-[#EC4899]',
    text: 'text-[#7E22CE]',
    border: 'border-[#9333EA]',
    softBg: 'bg-[#FAF5FF]',
    hex: '#9333EA',
    ring: 'ring-[#9333EA]/30',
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
  autoRefreshOnline: true,
};

export const ROUND_PRESETS = [1, 2, 3, 5, 10];
export const MIN_ROUNDS = 1;
export const MAX_ROUNDS = 20;

export const TIMER_OPTIONS: Array<{ label: string; seconds: number; note: string }> = [
  { label: '15d', seconds: 15, note: 'Ekstrem' },
  { label: '20d', seconds: 20, note: 'Kilat' },
  { label: '30d', seconds: 30, note: 'Cepat' },
  { label: '45d', seconds: 45, note: 'Seru' },
  { label: '60d', seconds: 60, note: 'Ideal' },
  { label: '90d', seconds: 90, note: 'Santai' },
  { label: '120d', seconds: 120, note: 'Lega' },
  { label: 'Bebas', seconds: 0, note: 'Tanpa batas' },
];
export const MIN_CUSTOM_TIMER = 10;
export const MAX_CUSTOM_TIMER = 300;

export function getTimerChallengeLabel(seconds: number): string {
  if (seconds === 0) return 'Tanpa Batas';
  if (seconds <= 15) return 'Ekstrem';
  if (seconds <= 25) return 'Kilat';
  if (seconds <= 40) return 'Cepat';
  if (seconds <= 65) return 'Ideal';
  if (seconds <= 105) return 'Santai';
  return 'Lega';
}

export const LEVEL_INFO: Record<
  DifficultyLevel,
  { label: string; wordLabel: string; description: string; colorClass: string; badgeBg: string }
> = {
  1: {
    label: 'Level 1',
    wordLabel: '1 Kata',
    description: 'Satu kata jelas — seru untuk pemanasan dan semua umur.',
    colorClass: 'text-[#059669]',
    badgeBg: 'from-[#10B981] to-[#059669]',
  },
  2: {
    label: 'Level 2',
    wordLabel: '2 Kata',
    description: 'Frasa dua kata yang menantang wawasan dan kosakata.',
    colorClass: 'text-[#2563EB]',
    badgeBg: 'from-[#3B82F6] to-[#1D4ED8]',
  },
  3: {
    label: 'Level 3',
    wordLabel: '3 Kata',
    description: 'Tantangan tiga kata paling seru untuk adu cepat.',
    colorClass: 'text-[#9333EA]',
    badgeBg: 'from-[#A855F7] to-[#EC4899]',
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
      // Shorter challenging timers earn a small extra thrill multiplier
      const challengeBonus = timeLimitSeconds <= 20 ? 1.35 : timeLimitSeconds <= 35 ? 1.15 : 1;
      speedBonus = Math.round(remainingRatio * 300 * challengeBonus);
    } else {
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
