import { ArrowRight, BookOpen, CheckCircle2, Clock, Heart, Trophy, XCircle } from 'lucide-react';
import { formatSeconds, LEVEL_INFO } from '../constants/game';
import { CATEGORY_MAP } from '../data/words';
import { TurnResult } from '../types/game';

interface RoundSummaryProps {
  result: TurnResult;
  nextPlayerName?: string;
  onContinue: () => void;
}

export function RoundSummary({ result, nextPlayerName, onContinue }: RoundSummaryProps) {
  const isSolved = result.outcome === 'solved';
  const catMeta = CATEGORY_MAP[result.wordEntry.category];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm animate-pop-in">
        {/* Outcome Heading */}
        <div className="text-center">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
              isSolved ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
            }`}
          >
            {isSolved ? (
              <CheckCircle2 className="h-9 w-9" />
            ) : (
              <XCircle className="h-9 w-9" />
            )}
          </div>

          <p className="mt-4 text-xs font-semibold text-slate-500">
            {result.player.name} · Ronde {result.roundNumber} · {catMeta.label} ({LEVEL_INFO[result.wordEntry.level].wordLabel})
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900">
            {isSolved && 'Tebakan Tepat!'}
            {result.outcome === 'out_of_lives' && 'Nyawa Habis'}
            {result.outcome === 'timeout' && 'Waktu Habis'}
          </h1>

          {/* Revealed Answer */}
          <div className="mt-5 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3">
            {result.wordEntry.word.split(' ').map((word, wIdx) => (
              <span
                key={`ans-${wIdx}`}
                className="font-display text-2xl font-extrabold tracking-wider text-slate-900 sm:text-3xl"
              >
                {word}
                {wIdx < result.wordEntry.word.split(' ').length - 1 ? '\u00A0\u00A0' : ''}
              </span>
            ))}
          </div>
        </div>

        {/* Educational Fun Fact */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
          <div>
            <p className="text-xs font-bold text-slate-900">Tahukah Kamu?</p>
            <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{result.wordEntry.fact}</p>
          </div>
        </div>

        {/* Score Breakdown Table */}
        <div className="mt-6 rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="text-xs font-bold text-slate-700">Rincian Poin Giliran</span>
            <span className="inline-flex items-center gap-3 text-xs font-medium text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {formatSeconds(result.elapsedSeconds)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 text-rose-500" />
                {result.livesRemaining}/{result.maxLives}
              </span>
            </span>
          </div>

          <dl className="space-y-2 text-sm tabular-nums">
            <div className="flex justify-between text-slate-600">
              <dt>Huruf benar terbuka ({result.lettersFound} × 20)</dt>
              <dd className="font-mono font-semibold text-slate-900">+{result.breakdown.letterPoints}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Bonus menuntaskan kata</dt>
              <dd className="font-mono font-semibold text-slate-900">+{result.breakdown.solveBonus}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Bonus kecepatan waktu</dt>
              <dd className="font-mono font-semibold text-emerald-700">+{result.breakdown.speedBonus}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Bonus sisa nyawa ({result.livesRemaining} × 25)</dt>
              <dd className="font-mono font-semibold text-slate-900">+{result.breakdown.lifeBonus}</dd>
            </div>
            {result.breakdown.hintPenalty > 0 && (
              <div className="flex justify-between text-rose-600">
                <dt>Potongan memakai petunjuk</dt>
                <dd className="font-mono font-semibold">-{result.breakdown.hintPenalty}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-100 pt-2.5 text-base font-bold text-slate-900">
              <dt>Total Poin Giliran Ini</dt>
              <dd className="font-mono text-[#1D4ED8]">+{result.breakdown.total}</dd>
            </div>
          </dl>
        </div>

        {/* Next Turn CTA */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3.5 font-display text-base font-bold text-white tile-raised-primary cursor-pointer hover:bg-[#1E40AF] active:translate-y-0.5 sm:w-auto"
          >
            {result.isLastTurnOfGame ? (
              <>
                <Trophy className="h-4 w-4" />
                <span>Lihat Podium & Skor Akhir</span>
              </>
            ) : (
              <>
                <span>Lanjut ke {nextPlayerName ?? 'Giliran Berikutnya'}</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
