import { ArrowRight } from 'lucide-react';
import { CATEGORIES, CLEAN_WORD_BANK, getCategoryCounts } from '../data/words';
import { CategoryId, DifficultyLevel } from '../types/game';
import { CategoryIcon } from './CategoryIcon';

interface CategoriesViewProps {
  onPickCategory: (category: CategoryId, level: DifficultyLevel) => void;
}

export function CategoriesView({ onPickCategory }: CategoriesViewProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8]">Koleksi Kata Edukatif</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Kategori Permainan
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-600">
            Jelajahi {CLEAN_WORD_BANK.length} kata & frasa pilihan lengkap dengan petunjuk dan fakta menarik di setiap kategori.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const counts = getCategoryCounts(cat.id);
          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: cat.softBg, color: cat.accentHex }}
                  >
                    <CategoryIcon iconName={cat.iconName} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                    {counts.total} kata
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-slate-900">{cat.label}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{cat.description}</p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="mb-2.5 text-[11px] font-semibold text-slate-400">
                  Pilih level untuk langsung bermain
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {([1, 2, 3] as DifficultyLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onPickCategory(cat.id, lvl)}
                      className="inline-flex flex-col items-center rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-center cursor-pointer transition-all hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                    >
                      <span className="text-xs font-bold">L{lvl}</span>
                      <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                        {counts.byLevel[lvl]} kata
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onPickCategory(cat.id, 1)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white cursor-pointer transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Mainkan {cat.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
