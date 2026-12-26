import { useEffect, useMemo } from 'react';
import { Award, RotateCcw, SlidersHorizontal, Trophy } from 'lucide-react';
import { formatSeconds, LEVEL_INFO } from '../constants/game';
import { CategoryId, DifficultyLevel, Player } from '../types/game';
import { soundEngine } from '../utils/sound';

interface GameOverScreenProps {
  players: Player[];
  level: DifficultyLevel;
  category: CategoryId;
  onPlayAgain: () => void;
  onBackToSetup: () => void;
  onViewLeaderboard: () => void;
}

const CONFETTI_COLORS = ['#2563EB', '#059669', '#F59E0B', '#9333EA', '#EC4899', '#06B6D4'];

export function GameOverScreen({
  players,
  level,
  category,
  onPlayAgain,
  onBackToSetup,
  onViewLeaderboard,
}: GameOverScreenProps) {
  useEffect(() => {
    soundEngine.playChampionFanfare();
  }, []);

  const ranked = useMemo(() => {
    return [...players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const avgA = a.wins > 0 ? a.totalSolveSeconds / a.wins : 9999;
      const avgB = b.wins > 0 ? b.totalSolveSeconds / b.wins : 9999;
      return avgA - avgB;
    });
  }, [players]);

  const champion = ranked[0];

  const confettiPieces = useMemo(() => {
    return Array.from({ length: 34 }).map((_, i) => ({
      id: i,
      left: `${(i * 3.1 + (i % 4) * 1.8) % 98}%`,
      delay: `${(i * 0.14) % 2.4}s`,
      duration: `${2.8 + (i % 5) * 0.4}s`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    }));
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {confettiPieces.map((piece) => (
          <span
            key={piece.id}
            className="absolute -top-4 h-3.5 w-2.5 rounded-sm animate-confetti"
            style={{
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-xl animate-pop-in">
          <div
            aria-hidden="true"
            className="h-2.5 w-full bg-gradient-to-r from-[#F59E0B] via-[#EC4899] to-[#2563EB]"
          />

          <div className="p-6 sm:p-10">
            <div className="text-center">
              <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-3xl bg-gradient-to-br from-[#FBBF24] to-[#EA580C] text-white tile-raised-amber">
                <Trophy className="h-10 w-10" />
              </div>
              <p className="mt-4 text-xs font-bold text-slate-500">
                Permainan Selesai · {LEVEL_INFO[level].label} ({LEVEL_INFO[level].wordLabel}) ·{' '}
                {category}
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {players.length === 1
                  ? `Kerja Hebat, ${champion.name}!`
                  : `Juara: ${champion.name}`}
              </h1>
              <p className="mt-2 font-mono text-3xl font-extrabold brand-gradient-text tabular-nums">
                {champion.score} poin
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Skor telah otomatis disimpan ke papan peringkat.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Peringkat</th>
                    <th className="px-4 py-3">Pemain</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-right">Kata Benar</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-right">Rata-rata Waktu</th>
                    <th className="px-4 py-3 text-right">Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {ranked.map((player, idx) => {
                    const avg = player.wins > 0 ? player.totalSolveSeconds / player.wins : null;
                    return (
                      <tr key={player.id} className={idx === 0 ? 'bg-amber-50/60' : 'bg-white'}>
                        <td className="px-4 py-3.5 font-display font-extrabold text-slate-900">
                          #{idx + 1}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold text-white ${player.theme.gradient}`}
                            >
                              P{player.originalIndex + 1}
                            </span>
                            <span className="font-bold text-slate-900">{player.name}</span>
                          </div>
                        </td>
                        <td className="hidden sm:table-cell px-4 py-3.5 text-right font-mono text-slate-600">
                          {player.wins}/{player.turnsPlayed}
                        </td>
                        <td className="hidden sm:table-cell px-4 py-3.5 text-right font-mono text-slate-600">
                          {avg !== null ? formatSeconds(avg) : '—'}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-extrabold text-[#1D4ED8]">
                          {player.score}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-7 py-3.5 font-display text-sm font-extrabold text-white tile-raised-violet cursor-pointer hover:brightness-105 active:translate-y-0.5"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Main Lagi</span>
              </button>
              <button
                type="button"
                onClick={onBackToSetup}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-50"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Ubah Pengaturan</span>
              </button>
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-50"
              >
                <Award className="h-4 w-4 text-amber-600" />
                <span>Lihat Peringkat</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
