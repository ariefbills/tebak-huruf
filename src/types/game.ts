export type NavTab = 'play' | 'categories' | 'leaderboard' | 'rules';

export type GamePhase =
  | 'SETUP'
  | 'LOTTERY'
  | 'CUSTOM_INPUT'
  | 'TURN_INTRO'
  | 'PLAYING'
  | 'ROUND_SUMMARY'
  | 'GAME_OVER';

export type DifficultyLevel = 1 | 2 | 3;

export type WordSourceMode = 'system' | 'opponent';

export type BaseCategoryId =
  | 'NEGARA'
  | 'BUNGA'
  | 'TUMBUHAN'
  | 'HEWAN'
  | 'TOKOH'
  | 'KOTA'
  | 'ACARA TV'
  | 'FILM'
  | 'OLAHRAGA'
  | 'MAKANAN'
  | 'PROFESI'
  | 'BUAH'
  | 'SAYURAN'
  | 'MINUMAN'
  | 'ALAT MUSIK'
  | 'KENDARAAN'
  | 'TEMPAT WISATA'
  | 'SAINS'
  | 'ANTARIKSA'
  | 'BUDAYA';

export type CategoryId = BaseCategoryId | 'CAMPURAN';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
  accentHex: string;
  accentEndHex: string;
  softBg: string;
  borderHex: string;
  iconName: string;
}

export interface WordEntry {
  word: string; // Uppercase A-Z and spaces
  category: BaseCategoryId;
  level: DifficultyLevel;
  hint: string;
  fact: string;
  source?: 'builtin' | 'online';
  addedAt?: string;
}

export interface OnlineBankMeta {
  lastSyncedAt: string | null;
  totalOnlineAdded: number;
  lastCategorySynced?: CategoryId;
  sources?: Array<{ url: string; title?: string }>;
}

export interface PlayerColorTheme {
  id: string;
  name: string;
  bg: string;
  gradient: string;
  text: string;
  border: string;
  softBg: string;
  hex: string;
  ring: string;
}

export interface Player {
  id: string;
  name: string;
  originalIndex: number; // 0..3
  score: number;
  wins: number;
  turnsPlayed: number;
  totalSolveSeconds: number;
  bestTurnScore: number;
  correctLetters: number;
  wrongLetters: number;
  streak: number;
  theme: PlayerColorTheme;
}

export interface GameSettings {
  playerCount: 1 | 2 | 3 | 4;
  playerNames: string[];
  level: DifficultyLevel;
  category: CategoryId;
  roundsPerPlayer: number; // custom 1..20
  timeLimitSeconds: number; // 0 = Tanpa Batas, or custom 10..300
  wordSource: WordSourceMode;
  autoRefreshOnline: boolean;
}

export interface TurnScoreBreakdown {
  letterPoints: number;
  solveBonus: number;
  speedBonus: number;
  lifeBonus: number;
  hintPenalty: number;
  total: number;
}

export interface TurnResult {
  player: Player;
  wordEntry: WordEntry;
  outcome: 'solved' | 'out_of_lives' | 'timeout';
  elapsedSeconds: number;
  timeLimitSeconds: number;
  livesRemaining: number;
  maxLives: number;
  usedHint: boolean;
  lettersFound: number;
  lettersTotal: number;
  wrongCount: number;
  breakdown: TurnScoreBreakdown;
  roundNumber: number;
  isLastTurnOfGame: boolean;
  setterName?: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  level: DifficultyLevel;
  category: CategoryId;
  playerCount: number;
  avgSolveSeconds: number;
  wordsSolved: number;
  totalTurns: number;
  playedAt: string; // ISO date
}
