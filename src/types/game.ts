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

export type CategoryId =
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
  | 'CAMPURAN';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
  accentHex: string;
  softBg: string;
  borderHex: string;
  iconName: string;
}

export interface WordEntry {
  word: string; // Uppercase A-Z and spaces
  category: Exclude<CategoryId, 'CAMPURAN'>;
  level: DifficultyLevel;
  hint: string;
  fact: string;
}

export interface PlayerColorTheme {
  id: string;
  name: string;
  bg: string;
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
  roundsPerPlayer: number;
  timeLimitSeconds: number; // 0 = Tanpa Batas
  wordSource: WordSourceMode;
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
