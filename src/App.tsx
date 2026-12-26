import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_PLAYER_NAMES,
  DEFAULT_SETTINGS,
  PLAYER_THEMES,
} from './constants/game';
import {
  fetchFreshWordsFromInternet,
  getCategoryCounts,
  getWordsForPool,
  pickRandomWord,
} from './data/words';
import {
  CategoryId,
  DifficultyLevel,
  GamePhase,
  GameSettings,
  LeaderboardEntry,
  NavTab,
  OnlineBankMeta,
  Player,
  TurnResult,
  WordEntry,
} from './types/game';
import { soundEngine } from './utils/sound';
import {
  clearLeaderboard,
  loadLeaderboard,
  loadMutedPref,
  loadOnlineBankMeta,
  loadOnlineWords,
  mergeOnlineWords,
  recordUsedWord,
  saveLeaderboardEntries,
  saveMutedPref,
  saveOnlineBankMeta,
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

const TARGET_WORDS_PER_LEVEL = 50;
const AUTO_SYNC_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 jam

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

  const [onlineWords, setOnlineWords] = useState<WordEntry[]>(() => loadOnlineWords());
  const [onlineMeta, setOnlineMeta] = useState<OnlineBankMeta>(() => loadOnlineBankMeta());
  const [syncingKey, setSyncingKey] = useState<string | null>(null);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const muted = loadMutedPref();
    soundEngine.setMuted(muted);
    return muted;
  });

  const usedWordsRef = useRef<Set<string>>(new Set());
  const autoSyncTriedRef = useRef<Set<string>>(new Set());
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    soundEngine.setMuted(isMuted);
    saveMutedPref(isMuted);
  }, [isMuted]);

  const showSyncNotice = useCallback((msg: string) => {
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    setSyncNotice(msg);
    noticeTimerRef.current = window.setTimeout(() => {
      setSyncNotice(null);
    }, 5500);
  }, []);

  const syncWordsFromInternet = useCallback(
    async (category: CategoryId, level: DifficultyLevel, silent = false) => {
      const key = `${category}__${level}`;
      if (syncingKey) return;

      setSyncingKey(key);
      try {
        const existingPool = getWordsForPool(category, level, onlineWords).map((w) => w.word);
        const result = await fetchFreshWordsFromInternet({
          category,
          level,
          count: 25,
          excludeWords: existingPool,
        });

        if (result.words.length > 0) {
          const merged = mergeOnlineWords(result.words);
          setOnlineWords(merged);

          const nextMeta: OnlineBankMeta = {
            lastSyncedAt: result.fetchedAt,
            totalOnlineAdded: merged.length,
            lastCategorySynced: category,
            sources: result.sources.length > 0 ? result.sources : onlineMeta.sources,
          };
          saveOnlineBankMeta(nextMeta);
          setOnlineMeta(nextMeta);

          if (!silent) {
            showSyncNotice(`+${result.words.length} kata baru ditambahkan ke ${category} L${level}!`);
          } else {
            showSyncNotice(`Bank kata diperbarui otomatis (+${result.words.length} kata baru).`);
          }
        } else if (!silent) {
          showSyncNotice('Belum ada kata baru tambahan saat ini. Coba beberapa saat lagi.');
        }
      } catch (err) {
        if (!silent) {
          const msg = err instanceof Error ? err.message : 'Gagal menghubungi server internet.';
          showSyncNotice(`Pembaruan gagal: ${msg}`);
        }
      } finally {
        setSyncingKey(null);
      }
    },
    [onlineMeta.sources, onlineWords, showSyncNotice, syncingKey]
  );

  // Automatic background refresh when category+level is under 50 words or stale (>24h)
  useEffect(() => {
    if (!settings.autoRefreshOnline || settings.wordSource !== 'system' || phase !== 'SETUP') {
      return;
    }
    const key = `${settings.category}__${settings.level}`;
    if (autoSyncTriedRef.current.has(key)) return;

    const counts = getCategoryCounts(settings.category, onlineWords);
    const poolSize = counts.byLevel[settings.level];
    const lastTs = onlineMeta.lastSyncedAt ? new Date(onlineMeta.lastSyncedAt).getTime() : 0;
    const isStale = Date.now() - lastTs > AUTO_SYNC_MAX_AGE_MS;

    if (poolSize < TARGET_WORDS_PER_LEVEL || isStale) {
      autoSyncTriedRef.current.add(key);
      void syncWordsFromInternet(settings.category, settings.level, true);
    }
  }, [
    onlineMeta.lastSyncedAt,
    onlineWords,
    phase,
    settings.autoRefreshOnline,
    settings.category,
    settings.level,
    settings.wordSource,
    syncWordsFromInternet,
  ]);

  const totalTurns = players.length * settings.roundsPerPlayer;
  const activePlayerIdx = players.length > 0 ? currentTurnIndex % players.length : 0;
  const activePlayer = players[activePlayerIdx];
  const currentRound = players.length > 0 ? Math.floor(currentTurnIndex / players.length) + 1 : 1;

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
  };

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const prepareTurn = useCallback(
    (
      orderedPlayers: Player[],
      turnIdx: number,
      currentSettings: GameSettings,
      currentOnlineWords: WordEntry[]
    ) => {
      if (currentSettings.wordSource === 'opponent' && orderedPlayers.length >= 2) {
        setCurrentTurnIndex(turnIdx);
        setPhase('CUSTOM_INPUT');
        return;
      }

      const nextWord = pickRandomWord(
        currentSettings.category,
        currentSettings.level,
        usedWordsRef.current,
        currentOnlineWords
      );
      usedWordsRef.current.add(nextWord.word);
      recordUsedWord(nextWord.word);

      setCurrentTurnIndex(turnIdx);
      setCurrentWord(nextWord);
      setLastSetterName(undefined);
      setPhase('TURN_INTRO');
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
      prepareTurn(initialPlayers, 0, settings, onlineWords);
    }
  };

  const handleOrderConfirmed = (orderedPlayers: Player[]) => {
    setPlayers(orderedPlayers);
    prepareTurn(orderedPlayers, 0, settings, onlineWords);
  };

  const handleCustomWordSubmitted = (entry: WordEntry) => {
    setCurrentWord(entry);
    setLastSetterName(setterPlayer?.name);
    setPhase('TURN_INTRO');
  };

  const handleSkipCustomToSystem = () => {
    const nextWord = pickRandomWord(
      settings.category,
      settings.level,
      usedWordsRef.current,
      onlineWords
    );
    usedWordsRef.current.add(nextWord.word);
    recordUsedWord(nextWord.word);
    setCurrentWord(nextWord);
    setLastSetterName(undefined);
    setPhase('TURN_INTRO');
  };

  const handleTurnIntroComplete = useCallback(() => {
    setPhase('PLAYING');
  }, []);

  const handleFinishTurn = useCallback(
    (result: TurnResult, liveCorrect: number, liveWrong: number) => {
      setPlayers((prev) =>
        prev.map((p) => {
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
        })
      );
      setLastTurnResult(result);
      setPhase('ROUND_SUMMARY');
    },
    []
  );

  const handleContinueAfterSummary = () => {
    soundEngine.playClick();
    const nextTurnIdx = currentTurnIndex + 1;
    if (nextTurnIdx >= totalTurns) {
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

    prepareTurn(players, nextTurnIdx, settings, onlineWords);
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
          <CategoriesView
            onlineWords={onlineWords}
            onlineMeta={onlineMeta}
            syncingKey={syncingKey}
            syncNotice={syncNotice}
            onSyncCategory={(cat, lvl) => void syncWordsFromInternet(cat, lvl, false)}
            onPickCategory={handlePickCategoryQuick}
          />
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
                onlineWords={onlineWords}
                onlineMeta={onlineMeta}
                isSyncingWords={syncingKey !== null}
                syncNotice={syncNotice}
                onUpdateSettings={handleUpdateSettings}
                onSyncCategoryNow={(cat, lvl) => void syncWordsFromInternet(cat, lvl, false)}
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

      {!inActiveGame && (
        <footer className="border-t border-white/70 py-5 text-center text-xs font-medium text-slate-500">
          TEBAK HURUF · 20 Kategori Edukatif · Bank Kata Daring Otomatis untuk Semua Umur
        </footer>
      )}
    </div>
  );
}
