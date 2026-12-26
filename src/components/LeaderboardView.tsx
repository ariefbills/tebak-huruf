import { useMemo, useState } from 'react';
import { Trash2, Trophy, Play } from 'lucide-react';
import { formatSeconds, LEVEL_INFO } from '../constants/game';
import { DifficultyLevel, LeaderboardEntry } from '../types/game';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  onClearLeaderboard: () => void;
  onStartPlay: () => void;
}

type LevelFilter = 'all' | DifficultyLevel;

export function LeaderboardView({
  entries,
  onClearLeaderboard,
  onStartPlay,
}: LeaderboardViewProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = useMemo(() => {
    const base =
      levelFilter === 'all' ? entries : entries.filter((e) => e.level === levelFilter);
    return [...base].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.avgSolveSeconds - b.avgSolveSeconds;
    });
  }, [entries, levelFilter]);

  const handleConfirmClear = () => {
    onClearLeaderboard();
    setConfirmClear(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8]">Riwayat Kompetisi</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Papan Peringkat
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Skor tertinggi dan waktu tercepat tersimpan otomatis di perangkat ini.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
            {(['all', 1, 2, 3] as LevelFilter[]).map((lvl) => {
              const active = levelFilter === lvl;
              return (
                <button
                  key={String(lvl)}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                    active
                      ? 'bg-white text-[#1D4ED8] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'all' ? 'Semua' : `Level ${lvl}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Trophy className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
            Belum ada skor tercatat
          </h2>
          <p className="mt-1.5 max-w-md mx-auto text-sm text-slate-500">
            Selesaikan satu permainan untuk melihat namamu naik ke puncak papan peringkat!
          </p>
          <button
            type="button"
            onClick={onStartPlay}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 font-display text-sm font-bold text-white tile-raised-primary cursor-pointer hover:bg-[#1E40AF]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Mulai Bermain Sekarang</span>
          </button>
        </div>
      ) : (
        <>
          {/* Top 3 Highlight Strip */}
          {filtered.length >= 1 && (
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {filtered.slice(0, 3).map((item, idx) => (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-5 ${
                    idx === 0
                      ? 'border-amber-300 bg-amber-50/70'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-500">
                    Peringkat #{idx + 1} · {LEVEL_INFO[item.level].label}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 truncate">
                    {item.playerName}
                  </h2>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#1D4ED8] tabular-nums">
                    {item.score} poin
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {item.category} · {item.wordsSolved}/{item.totalTurns} kata ·{' '}
                    {item.avgSolveSeconds > 0 ? formatSeconds(item.avgSolveSeconds) : '—'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Full Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Pemain</th>
                    <th className="px-4 py-3">Kategori</th>
                    <th className="px-4 py-3">Level</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-right">Rata-rata Waktu</th>
                    <th className="px-4 py-3 text-right">Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {filtered.map((entry, idx) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-mono font-bold text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        {entry.playerName}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{entry.category}</td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {LEVEL_INFO[entry.level].label}
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3.5 text-right font-mono text-slate-600">
                        {entry.avgSolveSeconds > 0 ? formatSeconds(entry.avgSolveSeconds) : '—'}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-bold text-[#1D4ED8]">
                        {entry.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Safe Reset Control */}
          <div className="mt-5 flex justify-end">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-500 cursor-pointer hover:border-rose-200 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus Semua Peringkat</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2">
                <span className="text-xs font-semibold text-rose-700">Yakin hapus semua?</span>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white cursor-pointer hover:bg-rose-700"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
