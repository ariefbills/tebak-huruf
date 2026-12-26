import { ArrowRight, ExternalLink, RefreshCw, Wifi } from 'lucide-react';
import { CATEGORIES, getCategoryCounts, getCombinedWordBank } from '../data/words';
import { CategoryId, DifficultyLevel, OnlineBankMeta, WordEntry } from '../types/game';
import { CategoryIcon } from './CategoryIcon';

interface CategoriesViewProps {
  onlineWords: WordEntry[];
  onlineMeta: OnlineBankMeta;
  syncingKey: string | null;
  syncNotice: string | null;
  onSyncCategory: (category: CategoryId, level: DifficultyLevel) => void;
  onPickCategory: (category: CategoryId, level: DifficultyLevel) => void;
}

const TARGET_PER_LEVEL = 50;

export function CategoriesView({
  onlineWords,
  onlineMeta,
  syncingKey,
  syncNotice,
  onSyncCategory,
  onPickCategory,
}: CategoriesViewProps) {
  const totalWords = getCombinedWordBank(onlineWords).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Summary */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold text-[#7C3AED]">Koleksi Kata Edukatif & Daring</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {CATEGORIES.length - 1} Kategori + Campuran
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 tabular-nums">
            Total <strong>{totalWords}</strong> kata & frasa aktif ({onlineMeta.totalOnlineAdded}{' '}
            diperbarui dari internet). Tekan tombol tambah di tiap level untuk mengisi hingga{' '}
            <strong>{TARGET_PER_LEVEL}+ kata per level</strong> dan merotasi kosakata baru!
          </p>
          {syncNotice && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
              <Wifi className="h-3.5 w-3.5" />
              {syncNotice}
            </p>
          )}
        </div>
      </div>

      {/* Grounded Source Citations if available */}
      {onlineMeta.sources && onlineMeta.sources.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-indigo-100 bg-white/80 px-4 py-3 text-xs text-slate-600">
          <span className="font-bold text-slate-800">Sumber pembaruan terakhir:</span>
          {onlineMeta.sources.map((src, i) => (
            <a
              key={`${src.url}-${i}`}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>{src.title || 'Referensi Web'}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>
      )}

      {/* Colorful Category Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const counts = getCategoryCounts(cat.id, onlineWords);
          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/90 bg-white/95 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${cat.accentHex}, ${cat.accentEndHex})`,
                }}
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${cat.accentHex}, ${cat.accentEndHex})`,
                      }}
                    >
                      <CategoryIcon iconName={cat.iconName} className="h-5 w-5" />
                    </span>
                    <div className="text-right tabular-nums">
                      <p className="font-mono text-sm font-bold text-slate-900">
                        {counts.total} kata
                      </p>
                      {counts.onlineCount > 0 && (
                        <p className="text-[11px] font-semibold text-[#059669]">
                          +{counts.onlineCount} online
                        </p>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-extrabold text-slate-900">
                    {cat.label}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                </div>

                {/* Per-Level Stock & Sync */}
                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {([1, 2, 3] as DifficultyLevel[]).map((lvl) => {
                    const count = counts.byLevel[lvl];
                    const pct = Math.min(100, Math.round((count / TARGET_PER_LEVEL) * 100));
                    const isBusy = syncingKey === `${cat.id}__${lvl}`;
                    return (
                      <div key={lvl} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onPickCategory(cat.id, lvl)}
                          className="w-10 shrink-0 rounded-lg bg-slate-100 py-1 text-center text-xs font-bold text-slate-700 cursor-pointer hover:bg-[#1D4ED8] hover:text-white transition-colors"
                        >
                          L{lvl}
                        </button>
                        <div className="flex-1">
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${pct}%`,
                                background: `linear-gradient(90deg, ${cat.accentHex}, ${cat.accentEndHex})`,
                              }}
                            />
                          </div>
                        </div>
                        <span className="w-11 text-right font-mono text-[11px] font-bold text-slate-600 tabular-nums">
                          {count}/{TARGET_PER_LEVEL}
                        </span>
                        <button
                          type="button"
                          disabled={syncingKey !== null}
                          onClick={() => onSyncCategory(cat.id, lvl)}
                          title={`Ambil kata baru internet untuk ${cat.label} Level ${lvl}`}
                          aria-label={`Ambil kata baru ${cat.label} Level ${lvl}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 cursor-pointer hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 ${isBusy ? 'animate-spin text-[#2563EB]' : ''}`} />
                        </button>
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => onPickCategory(cat.id, 1)}
                    style={{
                      background: `linear-gradient(135deg, ${cat.accentHex}, ${cat.accentEndHex})`,
                    }}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white cursor-pointer transition-all hover:brightness-105"
                  >
                    <span>Mainkan {cat.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
