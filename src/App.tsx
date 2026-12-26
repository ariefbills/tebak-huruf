import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_PLAYER_NAMES,
  DEFAULT_SETTINGS,
  PLAYER_THEMES,
} from './constants/game';
import { pickRandomWord } from './data/words';
import {
  CategoryId,
  DifficultyLevel,
  GamePhase,
  GameSettings,
  LeaderboardEntry,
  NavTab,
  Player,
  TurnResult,
  WordEntry,
} from './types/game';
import { soundEngine } from './utils/sound';
import {
  clearLeaderboard,
  loadLeaderboard,
  loadMutedPref,
  saveLeaderboardEntries,
  saveMutedPref,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { SetupScreen } from './components/SetupScreen';
import { LotteryOverlay } from './components/LotteryOverlay';
import { SecretWordModal } from './components/SecretWordModal';
import { TurnTransition } from './components/TurnTransition';
import { GameBoard } from './components/GameBoard';
import { RoundSummary } from './components/RoundSummary';
import { GameOverScreen } from './components/GameOverScreen';
import { CategoriesView } from './components/CategoriesView';
import { LeaderboardView } from './components/LeaderboardView';
import { RulesView } from './components/RulesView';

function createInitialPlayers(settings: GameSettings): Player[] {
  return Array.from({ length: settings.playerCount }).map((_, idx) => {
    const rawName = (settings.playerNames[idx] ?? '').trim();
    return {
      id: `player-${idx + 1}`,
      name: rawName || DEFAULT_PLAYER_NAMES[idx],
      originalIndex: idx,
      score: 0,
      wins: 0,
      turnsPlayed: 0,
      totalSolveSeconds: 0,
      bestTurnScore: 0,
      correctLetters: 0,
      wrongLetters: 0,
      streak: 0,
      theme: PLAYER_THEMES[idx],
    };
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('play');
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [phase, setPhase] = useState<GamePhase>('SETUP');

  const [players, setPlayers] = useState<Player[]>([]);
  const [currentTurnIndex, setCurrentTurnIndex] = useState<number>(0);
  const [currentWord, setCurrentWord] = useState<WordEntry | null>(null);
  const [lastSetterName, setLastSetterName] = useState<string | undefined>(undefined);
  const [lastTurnResult, setLastTurnResult] = useState<TurnResult | null>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const muted = loadMutedPref();
    soundEngine.setMuted(muted);
    return muted;
  });

  const usedWordsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    soundEngine.setMuted(isMuted);
    saveMutedPref(isMuted);
  }, [isMuted]);

  const totalTurns = players.length * settings.roundsPerPlayer;
  const activePlayerIdx = players.length > 0 ? currentTurnIndex % players.length : 0;
  const activePlayer = players[activePlayerIdx];
  const currentRound = players.length > 0 ? Math.floor(currentTurnIndex / players.length) + 1 : 1;

  // For opponent word mode, the previous player chooses the secret word for the current player
  const setterPlayerIdx =
    players.length > 1 ? (activePlayerIdx + players.length - 1) % players.length : 0;
  const setterPlayer = players[setterPlayerIdx];

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.unlock();
        soundEngine.playClick();
      }
      return next;
    });
  };

  const handleSelectTab = (tab: NavTab) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setActiveTab(tab);
    if (tab === 'play' && phase === 'SETUP') {
      // keep setup visible
    }
  };

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const prepareTurn = useCallback(
    (orderedPlayers: Player[], turnIdx: number, currentSettings: GameSettings) => {
      const pIdx = turnIdx % orderedPlayers.length;
      if (currentSettings.wordSource === 'opponent' && orderedPlayers.length >= 2) {
        setCurrentTurnIndex(turnIdx);
        setPhase('CUSTOM_INPUT');
        return;
      }

      const nextWord = pickRandomWord(
        currentSettings.category,
        currentSettings.level,
        usedWordsRef.current
      );
      usedWordsRef.current.add(nextWord.word);
      setCurrentTurnIndex(turnIdx);
      setCurrentWord(nextWord);
      setLastSetterName(undefined);
      setPhase('TURN_INTRO');
      void pIdx;
    },
    []
  );

  const handleStartGame = () => {
    soundEngine.unlock();
    soundEngine.playClick();
    usedWordsRef.current = new Set();
    const initialPlayers = createInitialPlayers(settings);
    setPlayers(initialPlayers);
    setLastTurnResult(null);
    setActiveTab('play');

    if (initialPlayers.length > 1) {
      setPhase('LOTTERY');
    } else {
      prepareTurn(initialPlayers, 0, settings);
    }
  };

  const handleOrderConfirmed = (orderedPlayers: Player[]) => {
    setPlayers(orderedPlayers);
    prepareTurn(orderedPlayers, 0, settings);
  };

  const handleCustomWordSubmitted = (entry: WordEntry) => {
    setCurrentWord(entry);
    setLastSetterName(setterPlayer?.name);
    setPhase('TURN_INTRO');
  };

  const handleSkipCustomToSystem = () => {
    const nextWord = pickRandomWord(settings.category, settings.level, usedWordsRef.current);
    usedWordsRef.current.add(nextWord.word);
    setCurrentWord(nextWord);
    setLastSetterName(undefined);
    setPhase('TURN_INTRO');
  };

  const handleTurnIntroComplete = useCallback(() => {
    setPhase('PLAYING');
  }, []);

  const handleFinishTurn = useCallback(
    (result: TurnResult, liveCorrect: number, liveWrong: number) => {
      setPlayers((prev) => {
        const updated = prev.map((p) => {
          if (p.id !== result.player.id) return p;
          const isWin = result.outcome === 'solved';
          return {
            ...p,
            score: p.score + result.breakdown.total,
            wins: p.wins + (isWin ? 1 : 0),
            turnsPlayed: p.turnsPlayed + 1,
            totalSolveSeconds: p.totalSolveSeconds + (isWin ? result.elapsedSeconds : 0),
            bestTurnScore: Math.max(p.bestTurnScore, result.breakdown.total),
            correctLetters: p.correctLetters + liveCorrect,
            wrongLetters: p.wrongLetters + liveWrong,
            streak: isWin ? p.streak + 1 : 0,
          };
        });
        return updated;
      });
      setLastTurnResult(result);
      setPhase('ROUND_SUMMARY');
    },
    []
  );

  const handleContinueAfterSummary = () => {
    soundEngine.playClick();
    const nextTurnIdx = currentTurnIndex + 1;
    if (nextTurnIdx >= totalTurns) {
      // Save all players' final scores to persistent leaderboard
      const timestamp = new Date().toISOString();
      const newEntries: LeaderboardEntry[] = players.map((p) => ({
        id: `${Date.now()}-${p.id}-${Math.random().toString(36).slice(2, 6)}`,
        playerName: p.name,
        score: p.score,
        level: settings.level,
        category: settings.category,
        playerCount: players.length,
        avgSolveSeconds: p.wins > 0 ? p.totalSolveSeconds / p.wins : 0,
        wordsSolved: p.wins,
        totalTurns: p.turnsPlayed,
        playedAt: timestamp,
      }));
      const saved = saveLeaderboardEntries(newEntries);
      setLeaderboard(saved);
      setPhase('GAME_OVER');
      return;
    }

    prepareTurn(players, nextTurnIdx, settings);
  };

  const handleBackToSetup = () => {
    soundEngine.playClick();
    setPhase('SETUP');
    setActiveTab('play');
  };

  const handlePickCategoryQuick = (category: CategoryId, level: DifficultyLevel) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setSettings((prev) => ({ ...prev, category, level }));
    setPhase('SETUP');
    setActiveTab('play');
  };

  const handleClearLeaderboard = () => {
    clearLeaderboard();
    setLeaderboard([]);
  };

  const inActiveGame =
    activeTab === 'play' &&
    (phase === 'LOTTERY' ||
      phase === 'CUSTOM_INPUT' ||
      phase === 'TURN_INTRO' ||
      phase === 'PLAYING' ||
      phase === 'ROUND_SUMMARY');

  const nextPlayerName =
    players.length > 0 && currentTurnIndex + 1 < totalTurns
      ? players[(currentTurnIndex + 1) % players.length]?.name
      : undefined;

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        inGame={inActiveGame}
      />

      <main className="flex-1">
        {activeTab === 'categories' && (
          <CategoriesView onPickCategory={handlePickCategoryQuick} />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            entries={leaderboard}
            onClearLeaderboard={handleClearLeaderboard}
            onStartPlay={() => {
              setActiveTab('play');
              setPhase('SETUP');
            }}
          />
        )}

        {activeTab === 'rules' && (
          <RulesView
            onStartPlay={() => {
              setActiveTab('play');
              setPhase('SETUP');
            }}
          />
        )}

        {activeTab === 'play' && (
          <>
            {phase === 'SETUP' && (
              <SetupScreen
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onStartGame={handleStartGame}
              />
            )}

            {phase === 'LOTTERY' && (
              <LotteryOverlay
                players={players}
                onOrderConfirmed={handleOrderConfirmed}
                onCancel={handleBackToSetup}
              />
            )}

            {phase === 'CUSTOM_INPUT' && activePlayer && setterPlayer && (
              <SecretWordModal
                setter={setterPlayer}
                guesser={activePlayer}
                defaultCategory={settings.category}
                level={settings.level}
                onSubmit={handleCustomWordSubmitted}
                onSkipToSystem={handleSkipCustomToSystem}
              />
            )}

            {phase === 'TURN_INTRO' && activePlayer && currentWord && (
              <TurnTransition
                player={activePlayer}
                roundNumber={currentRound}
                totalRounds={settings.roundsPerPlayer}
                category={currentWord.category}
                level={currentWord.level}
                setterName={lastSetterName}
                onComplete={handleTurnIntroComplete}
              />
            )}

            {phase === 'PLAYING' && activePlayer && currentWord && (
              <GameBoard
                players={players}
                activePlayerIndex={activePlayerIdx}
                roundNumber={currentRound}
                totalRounds={settings.roundsPerPlayer}
                wordEntry={currentWord}
                timeLimitSeconds={settings.timeLimitSeconds}
                isLastTurnOfGame={currentTurnIndex + 1 >= totalTurns}
                setterName={lastSetterName}
                onFinishTurn={handleFinishTurn}
                onExitToSetup={handleBackToSetup}
              />
            )}

            {phase === 'ROUND_SUMMARY' && lastTurnResult && (
              <RoundSummary
                result={lastTurnResult}
                nextPlayerName={nextPlayerName}
                onContinue={handleContinueAfterSummary}
              />
            )}

            {phase === 'GAME_OVER' && (
              <GameOverScreen
                players={players}
                level={settings.level}
                category={settings.category}
                onPlayAgain={handleStartGame}
                onBackToSetup={handleBackToSetup}
                onViewLeaderboard={() => setActiveTab('leaderboard')}
              />
            )}
          </>
        )}
      </main>

      {/* Quiet minimal footer */}
      {!inActiveGame && (
        <footer className="border-t border-slate-200/70 py-5 text-center text-xs text-slate-400">
          TEBAK HURUF · Permainan edukasi interaktif untuk semua umur
        </footer>
      )}
    </div>
  );
}
