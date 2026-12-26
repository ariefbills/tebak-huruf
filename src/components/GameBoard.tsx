import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Heart,
  Lightbulb,
  LogOut,
  RotateCcw,
  Wifi,
} from 'lucide-react';
import {
  ALPHABET,
  calculateTurnScore,
  countLetters,
  formatSeconds,
  getTimerChallengeLabel,
  LEVEL_INFO,
} from '../constants/game';
import { CATEGORY_MAP } from '../data/words';
import { Player, TurnResult, WordEntry } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CategoryIcon } from './CategoryIcon';

interface GameBoardProps {
  players: Player[];
  activePlayerIndex: number;
  roundNumber: number;
  totalRounds: number;
  wordEntry: WordEntry;
  timeLimitSeconds: number;
  isLastTurnOfGame: boolean;
  setterName?: string;
  onFinishTurn: (result: TurnResult, liveCorrectCount: number, liveWrongCount: number) => void;
  onExitToSetup: () => void;
}

export function GameBoard({
  players,
  activePlayerIndex,
  roundNumber,
  totalRounds,
  wordEntry,
  timeLimitSeconds,
  isLastTurnOfGame,
  setterName,
  onFinishTurn,
  onExitToSetup,
}: GameBoardProps) {
  const activePlayer = players[activePlayerIndex];
  const targetWord = wordEntry.word;
  const words = useMemo(() => targetWord.split(' '), [targetWord]);
  const totalLetters = useMemo(() => countLetters(targetWord), [targetWord]);
  const maxLives = totalLetters;

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [vanishingLetters, setVanishingLetters] = useState<string[]>([]);
  const [removedLetters, setRemovedLetters] = useState<string[]>([]);
  const [lives, setLives] = useState<number>(maxLives);
  const [usedHint, setUsedHint] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [feedback, setFeedback] = useState<{
    letter: string;
    type: 'correct' | 'wrong';
    count?: number;
    seq: number;
  } | null>(null);
  const [liveScoreGain, setLiveScoreGain] = useState<number>(0);
  const [heartPulse, setHeartPulse] = useState<boolean>(false);
  const [turnClosed, setTurnClosed] = useState<boolean>(false);

  const startedAtRef = useRef<number>(Date.now());
  const finishedRef = useRef<boolean>(false);
  const lastWarnSecRef = useRef<number>(-1);
  const correctTotalRef = useRef<number>(0);
  const wrongTotalRef = useRef<number>(0);

  useEffect(() => {
    setGuessedLetters([]);
    setVanishingLetters([]);
    setRemovedLetters([]);
    setLives(countLetters(wordEntry.word));
    setUsedHint(false);
    setElapsedSeconds(0);
    setCombo(0);
    setFeedback(null);
    setLiveScoreGain(0);
    setHeartPulse(false);
    setTurnClosed(false);
    startedAtRef.current = Date.now();
    finishedRef.current = false;
    lastWarnSecRef.current = -1;
    correctTotalRef.current = 0;
    wrongTotalRef.current = 0;
  }, [wordEntry, activePlayerIndex, roundNumber]);

  const lettersFound = useMemo(() => {
    const guessedSet = new Set(guessedLetters);
    let count = 0;
    for (const ch of targetWord) {
      if (ch !== ' ' && guessedSet.has(ch)) {
        count += 1;
      }
    }
    return count;
  }, [guessedLetters, targetWord]);

  const finishTurn = useCallback(
    (
      outcome: 'solved' | 'out_of_lives' | 'timeout',
      finalFound: number,
      finalLives: number,
      finalUsedHint: boolean,
      finalWrong: number
    ) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setTurnClosed(true);

      const exactElapsed = Math.max(0.5, (Date.now() - startedAtRef.current) / 1000);
      const cappedElapsed =
        timeLimitSeconds > 0 ? Math.min(timeLimitSeconds, exactElapsed) : exactElapsed;

      const breakdown = calculateTurnScore({
        solved: outcome === 'solved',
        level: wordEntry.level,
        lettersFound: finalFound,
        elapsedSeconds: cappedElapsed,
        timeLimitSeconds,
        livesRemaining: finalLives,
        usedHint: finalUsedHint,
      });

      if (outcome === 'solved') {
        soundEngine.playWordSolved();
      } else {
        soundEngine.playRoundFail();
      }

      const result: TurnResult = {
        player: activePlayer,
        wordEntry,
        outcome,
        elapsedSeconds: cappedElapsed,
        timeLimitSeconds,
        livesRemaining: finalLives,
        maxLives,
        usedHint: finalUsedHint,
        lettersFound: finalFound,
        lettersTotal: totalLetters,
        wrongCount: finalWrong,
        breakdown,
        roundNumber,
        isLastTurnOfGame,
        setterName,
      };

      window.setTimeout(() => {
        onFinishTurn(result, finalFound, finalWrong);
      }, outcome === 'solved' ? 750 : 650);
    },
    [
      activePlayer,
      isLastTurnOfGame,
      maxLives,
      onFinishTurn,
      roundNumber,
      setterName,
      timeLimitSeconds,
      totalLetters,
      wordEntry,
    ]
  );

  useEffect(() => {
    if (turnClosed) return;
    const interval = window.setInterval(() => {
      if (finishedRef.current) return;
      const elapsed = (Date.now() - startedAtRef.current) / 1000;
      setElapsedSeconds(elapsed);

      if (timeLimitSeconds > 0) {
        const remaining = Math.ceil(timeLimitSeconds - elapsed);
        if (remaining <= 5 && remaining > 0 && remaining !== lastWarnSecRef.current) {
          lastWarnSecRef.current = remaining;
          soundEngine.playTimerTick(remaining <= 3);
        }
        if (elapsed >= timeLimitSeconds) {
          setElapsedSeconds(timeLimitSeconds);
          finishTurn('timeout', correctTotalRef.current, lives, usedHint, wrongTotalRef.current);
        }
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [finishTurn, lives, timeLimitSeconds, turnClosed, usedHint]);

  const handleGuess = useCallback(
    (letter: string) => {
      if (finishedRef.current || turnClosed) return;
      const upper = letter.toUpperCase();
      if (!ALPHABET.includes(upper)) return;
      if (
        guessedLetters.includes(upper) ||
        vanishingLetters.includes(upper) ||
        removedLetters.includes(upper)
      ) {
        return;
      }

      soundEngine.unlock();
      let matches = 0;
      for (const ch of targetWord) {
        if (ch === upper) matches += 1;
      }

      if (matches > 0) {
        const nextGuessed = [...guessedLetters, upper];
        const nextFound = lettersFound + matches;
        const nextCombo = combo + 1;

        setGuessedLetters(nextGuessed);
        setCombo(nextCombo);
        setLiveScoreGain((prev) => prev + matches * 20);
        correctTotalRef.current = nextFound;
        setFeedback({ letter: upper, type: 'correct', count: matches, seq: Date.now() });
        soundEngine.playCorrect(nextCombo);

        if (nextFound >= totalLetters) {
          finishTurn('solved', nextFound, lives, usedHint, wrongTotalRef.current);
        }
      } else {
        const nextLives = Math.max(0, lives - 1);
        const nextWrong = wrongTotalRef.current + 1;
        wrongTotalRef.current = nextWrong;

        setVanishingLetters((prev) => [...prev, upper]);
        setLives(nextLives);
        setCombo(0);
        setHeartPulse(true);
        setFeedback({ letter: upper, type: 'wrong', seq: Date.now() });
        soundEngine.playWrong();

        window.setTimeout(() => setHeartPulse(false), 360);
        window.setTimeout(() => {
          setRemovedLetters((prev) => (prev.includes(upper) ? prev : [...prev, upper]));
        }, 250);

        if (nextLives <= 0) {
          finishTurn('out_of_lives', lettersFound, 0, usedHint, nextWrong);
        }
      }
    },
    [
      combo,
      finishTurn,
      guessedLetters,
      lettersFound,
      lives,
      removedLetters,
      targetWord,
      totalLetters,
      turnClosed,
      usedHint,
      vanishingLetters,
    ]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const key = e.key.toUpperCase();
      if (key.length === 1 && key >= 'A' && key <= 'Z') {
        e.preventDefault();
        handleGuess(key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGuess]);

  const handleRevealHint = () => {
    if (usedHint || turnClosed) return;
    soundEngine.playHint();
    setUsedHint(true);
    setLiveScoreGain((prev) => prev - 50);
  };

  const remainingSeconds =
    timeLimitSeconds > 0 ? Math.max(0, timeLimitSeconds - elapsedSeconds) : elapsedSeconds;
  const timerPercent =
    timeLimitSeconds > 0
      ? Math.max(0, Math.min(100, (remainingSeconds / timeLimitSeconds) * 100))
      : 100;
  const isTimerUrgent = timeLimitSeconds > 0 && remainingSeconds <= 10;
  const isTimerCritical = timeLimitSeconds > 0 && remainingSeconds <= 5;

  const catMeta = CATEGORY_MAP[wordEntry.category];

  const scoreboardSorted = useMemo(() => {
    return players
      .map((p, idx) => ({
        player: p,
        isActive: idx === activePlayerIndex,
        displayScore: p.score + (idx === activePlayerIndex ? Math.max(0, liveScoreGain) : 0),
      }))
      .sort((a, b) => b.displayScore - a.displayScore);
  }, [players, activePlayerIndex, liveScoreGain]);

  const longestWordLen = Math.max(...words.map((w) => w.length));
  const tileSizeClass =
    longestWordLen >= 11
      ? 'h-9 w-8 text-lg sm:h-11 sm:w-10 sm:text-xl'
      : longestWordLen >= 8
        ? 'h-10 w-9 text-xl sm:h-12 sm:w-11 sm:text-2xl'
        : 'h-12 w-10 text-2xl sm:h-14 sm:w-12 sm:text-3xl';

  return (
    <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
      {/* Vibrant Real-Time Scoreboard Strip */}
      <section
        aria-label="Papan skor langsung"
        className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm"
      >
        <div className="flex flex-1 flex-wrap items-center gap-2 sm:gap-3">
          {scoreboardSorted.map(({ player, isActive, displayScore }, rankIdx) => (
            <div
              key={player.id}
              className={`flex items-center gap-2.5 rounded-xl border-2 px-3 py-1.5 transition-all ${
                isActive
                  ? `${player.theme.border} ${player.theme.softBg} shadow-sm scale-[1.02]`
                  : 'border-slate-200/80 bg-slate-50/70'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold text-white shadow-sm ${player.theme.gradient}`}
              >
                {rankIdx + 1}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate max-w-[100px] text-xs font-extrabold text-slate-900">
                  {player.name}
                  {isActive && <span className="sr-only"> (sedang bermain)</span>}
                </p>
                <p className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                  {displayScore} poin
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onExitToSetup}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-50 hover:text-slate-900 shrink-0"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar</span>
        </button>
      </section>

      {/* Main Colorful Game Arena */}
      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_18px_50px_-24px_rgba(37,99,235,0.28)]">
        {/* Top Color Accent Strip matching category */}
        <div
          aria-hidden="true"
          className="h-2 w-full"
          style={{
            background: `linear-gradient(90deg, ${catMeta.accentHex}, ${catMeta.accentEndHex}, #F59E0B)`,
          }}
        />

        <div className="p-5 sm:p-8">
          {/* Top HUD */}
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3.5">
              <div
                className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white shadow-md ${activePlayer.theme.gradient}`}
              >
                P{activePlayer.originalIndex + 1}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 tabular-nums">
                  <span className="font-bold text-slate-700">Giliran {activePlayer.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Ronde {roundNumber}/{totalRounds}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{LEVEL_INFO[wordEntry.level].label}</span>
                  {wordEntry.source === 'online' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#059669]">
                        <Wifi className="h-3 w-3" />
                        Daring
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-0.5 flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
                    style={{
                      background: `linear-gradient(135deg, ${catMeta.accentHex}, ${catMeta.accentEndHex})`,
                    }}
                  >
                    <CategoryIcon iconName={catMeta.iconName} className="h-4 w-4" />
                  </span>
                  <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                    {catMeta.label}
                  </h1>
                  <span className="text-xs font-semibold text-slate-400">
                    · {LEVEL_INFO[wordEntry.level].wordLabel} ({totalLetters} huruf)
                  </span>
                </div>
              </div>
            </div>

            {/* Right HUD: Lives + Timer */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex flex-col items-start md:items-end">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                  <span>Nyawa Tersisa</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      lives <= 2 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {lives}/{maxLives}
                  </span>
                </div>
                <div
                  className={`mt-1.5 flex items-center gap-0.5 ${heartPulse ? 'animate-key-shake' : ''}`}
                >
                  {maxLives <= 12 ? (
                    Array.from({ length: maxLives }).map((_, i) => {
                      const alive = i < lives;
                      return (
                        <Heart
                          key={i}
                          className={`h-4 w-4 transition-all duration-200 ${
                            alive
                              ? 'fill-rose-500 text-rose-500'
                              : 'fill-slate-200 text-slate-200 scale-75'
                          }`}
                        />
                      );
                    })
                  ) : (
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
                      <div className="h-2.5 w-28 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-200"
                          style={{ width: `${(lives / maxLives) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`min-w-[132px] rounded-2xl border px-3.5 py-2 transition-colors ${
                  isTimerCritical
                    ? 'border-rose-300 bg-rose-50'
                    : isTimerUrgent
                      ? 'border-amber-300 bg-amber-50'
                      : 'border-indigo-200/80 bg-indigo-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Clock
                    className={`h-4 w-4 ${
                      isTimerCritical
                        ? 'text-rose-600'
                        : isTimerUrgent
                          ? 'text-amber-600'
                          : 'text-[#2563EB]'
                    }`}
                  />
                  <span
                    className={`font-mono text-lg font-bold tabular-nums leading-none ${
                      isTimerCritical
                        ? 'text-rose-600'
                        : isTimerUrgent
                          ? 'text-amber-700'
                          : 'text-slate-900'
                    }`}
                  >
                    {formatSeconds(remainingSeconds)}
                  </span>
                </div>
                {timeLimitSeconds > 0 ? (
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className={`h-full rounded-full transition-all duration-100 ${
                        isTimerCritical
                          ? 'bg-gradient-to-r from-rose-500 to-red-600'
                          : isTimerUrgent
                            ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                            : 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED]'
                      }`}
                      style={{ width: `${timerPercent}%` }}
                    />
                  </div>
                ) : (
                  <p className="mt-1 text-right text-[10px] font-bold text-slate-500">
                    {getTimerChallengeLabel(timeLimitSeconds)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Colorful Secret Word Tile Board */}
          <section
            aria-label="Kotak kata rahasia"
            className="flex min-h-[180px] flex-col items-center justify-center py-8 sm:py-10"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-10">
              {words.map((word, wIdx) => (
                <div key={`word-${wIdx}`} className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  {word.split('').map((char, cIdx) => {
                    const revealed = guessedLetters.includes(char) || turnClosed;
                    const missedReveal = turnClosed && !guessedLetters.includes(char);
                    return (
                      <div
                        key={`tile-${wIdx}-${cIdx}`}
                        aria-label={revealed ? char : 'Huruf tersembunyi'}
                        style={
                          revealed && !missedReveal
                            ? {
                                background: `linear-gradient(135deg, ${catMeta.accentHex}, ${catMeta.accentEndHex})`,
                                borderColor: catMeta.accentHex,
                                boxShadow: `0 4px 0 ${catMeta.accentHex}CC, 0 8px 18px -6px ${catMeta.accentHex}66`,
                              }
                            : undefined
                        }
                        className={`flex items-center justify-center rounded-xl border-2 font-display font-extrabold transition-colors select-none ${tileSizeClass} ${
                          missedReveal
                            ? 'border-rose-300 bg-rose-50 text-rose-700 animate-tile-flip'
                            : revealed
                              ? 'text-white animate-tile-flip'
                              : 'border-indigo-200 bg-gradient-to-b from-slate-50 to-indigo-50/60 text-transparent tile-slot-empty'
                        }`}
                      >
                        {revealed ? char : ''}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Live Feedback */}
            <div className="mt-6 flex min-h-[28px] items-center justify-center text-sm font-semibold">
              {feedback ? (
                feedback.type === 'correct' ? (
                  <span
                    key={feedback.seq}
                    className="inline-flex items-center gap-1.5 text-emerald-700 animate-pop-in"
                  >
                    <Check className="h-4 w-4" />
                    <span>
                      Hebat! Huruf <strong>{feedback.letter}</strong> terbuka ({feedback.count} kotak)
                      · +{(feedback.count ?? 1) * 20} poin
                      {combo >= 2 ? ` · Beruntun ×${combo}` : ''}
                    </span>
                  </span>
                ) : (
                  <span
                    key={feedback.seq}
                    className="inline-flex items-center gap-1.5 text-rose-600 animate-key-shake"
                  >
                    <span>
                      Huruf <strong>{feedback.letter}</strong> tidak ada — dihapus dari pilihan & nyawa
                      berkurang 1.
                    </span>
                  </span>
                )
              ) : (
                <span className="text-slate-400">
                  Ketuk huruf di bawah atau tekan tombol A–Z pada keyboard Anda.
                </span>
              )}
            </div>
          </section>

          {/* Educational Clue Panel */}
          <div className="mb-6 flex flex-col items-center justify-center">
            {!usedHint ? (
              <button
                type="button"
                onClick={handleRevealHint}
                disabled={turnClosed}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 px-5 py-2.5 text-xs font-bold text-amber-800 cursor-pointer transition-all hover:border-amber-300 hover:shadow-sm disabled:opacity-50"
              >
                <Lightbulb className="h-4 w-4 text-amber-500" />
                <span>Buka Petunjuk Edukatif (-50 poin)</span>
              </button>
            ) : (
              <div className="max-w-xl rounded-2xl border-2 border-amber-200 bg-amber-50 px-5 py-3 text-center text-sm font-medium text-amber-950 animate-pop-in">
                <strong className="font-bold">Petunjuk:</strong> {wordEntry.hint}
              </div>
            )}
          </div>

          {/* Interactive Disappearing Letter Grid (A-Z) */}
          <section aria-label="Pilihan huruf" className="mx-auto max-w-3xl">
            <div className="grid grid-cols-7 gap-2 sm:grid-cols-9 sm:gap-2.5">
              {ALPHABET.map((letter) => {
                const isCorrect = guessedLetters.includes(letter);
                const isVanishing =
                  vanishingLetters.includes(letter) && !removedLetters.includes(letter);
                const isRemoved = removedLetters.includes(letter);

                if (isRemoved) {
                  return (
                    <div
                      key={letter}
                      aria-hidden="true"
                      className="flex h-12 items-center justify-center rounded-xl border border-dashed border-slate-200/80 bg-slate-50/40"
                    />
                  );
                }

                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={isCorrect || isVanishing || turnClosed}
                    onClick={() => handleGuess(letter)}
                    aria-label={`Tebak huruf ${letter}`}
                    className={`flex h-12 items-center justify-center rounded-xl font-display text-lg font-extrabold transition-all select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isCorrect
                        ? 'border border-emerald-500 bg-gradient-to-br from-emerald-500 to-teal-500 text-white cursor-default opacity-95'
                        : isVanishing
                          ? 'border border-rose-500 bg-rose-500 text-white animate-key-vanish pointer-events-none'
                          : 'border border-slate-200 bg-white text-slate-900 tile-raised cursor-pointer hover:border-[#7C3AED] hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 hover:text-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
              <span className="tabular-nums">
                Terbuka: <strong>{lettersFound}</strong> / {totalLetters} huruf
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <RotateCcw className="h-3 w-3" />
                Huruf tersisa: <strong>{26 - removedLetters.length - guessedLetters.length}</strong>
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
