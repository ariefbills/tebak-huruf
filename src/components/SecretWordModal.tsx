import { useState } from 'react';
import { Eye, EyeOff, Lock, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/words';
import { countLetters, LEVEL_INFO, normalizeWordInput } from '../constants/game';
import { BaseCategoryId, CategoryId, DifficultyLevel, Player, WordEntry } from '../types/game';

interface SecretWordModalProps {
  setter: Player;
  guesser: Player;
  defaultCategory: CategoryId;
  level: DifficultyLevel;
  onSubmit: (entry: WordEntry) => void;
  onSkipToSystem: () => void;
}

const VALID_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'CAMPURAN') as Array<
  (typeof CATEGORIES)[number] & { id: BaseCategoryId }
>;

export function SecretWordModal({
  setter,
  guesser,
  defaultCategory,
  level,
  onSubmit,
  onSkipToSystem,
}: SecretWordModalProps) {
  const initialCat = (defaultCategory === 'CAMPURAN' ? 'NEGARA' : defaultCategory) as BaseCategoryId;
  const [wordRaw, setWordRaw] = useState('');
  const [category, setCategory] = useState<BaseCategoryId>(initialCat);
  const [hint, setHint] = useState('');
  const [showWord, setShowWord] = useState(false);
  const [error, setError] = useState('');

  const cleaned = normalizeWordInput(wordRaw);
  const wordCount = cleaned ? cleaned.split(' ').length : 0;
  const letterCount = countLetters(cleaned);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleaned || letterCount < 2) {
      setError('Masukkan minimal 2 huruf untuk kata rahasia.');
      return;
    }
    if (wordCount > 4) {
      setError('Maksimal 4 kata agar kotak huruf muat rapi di layar.');
      return;
    }
    if (letterCount > 28) {
      setError('Maksimal 28 huruf agar permainan tetap nyaman dimainkan.');
      return;
    }

    onSubmit({
      word: cleaned,
      category,
      level: Math.min(3, Math.max(1, wordCount)) as DifficultyLevel,
      hint: hint.trim() || `Kata rahasia pilihan ${setter.name} pada kategori ${category}.`,
      fact: `Kata ini diberikan oleh ${setter.name} sebagai tantangan untuk ${guesser.name}.`,
    });
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-xl items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm animate-pop-in"
      >
        <div className="mb-6 flex items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${setter.theme.bg}`}
          >
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Mode Tantangan Lawan · Jangan dilihat {guesser.name}
            </p>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              {setter.name}, buat kata rahasia
            </h1>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="secret-category"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Kategori Kata
            </label>
            <select
              id="secret-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'CAMPURAN'>)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            >
              {VALID_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="secret-word" className="text-xs font-semibold text-slate-700">
                Kata / Frasa Rahasia ({LEVEL_INFO[level].wordLabel} disarankan)
              </label>
              <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                {letterCount} huruf · {wordCount} kata
              </span>
            </div>
            <div className="relative">
              <input
                id="secret-word"
                type={showWord ? 'text' : 'password'}
                value={wordRaw}
                onChange={(e) => {
                  setWordRaw(e.target.value);
                  setError('');
                }}
                placeholder="Contoh: RENDANG atau NASI GORENG"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 pr-11 font-display text-base font-bold uppercase tracking-wide text-slate-900 placeholder:normal-case placeholder:font-normal placeholder:tracking-normal focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
              <button
                type="button"
                onClick={() => setShowWord((s) => !s)}
                aria-label={showWord ? 'Sembunyikan kata' : 'Tampilkan kata'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
              >
                {showWord ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Hanya huruf A–Z dan spasi. Nyawa {guesser.name} otomatis sama dengan jumlah huruf.
            </p>
          </div>

          <div>
            <label htmlFor="secret-hint" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Petunjuk Singkat (Opsional)
            </label>
            <input
              id="secret-hint"
              type="text"
              maxLength={90}
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              placeholder="Contoh: Makanan lezat khas Sumatra Barat"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onSkipToSystem}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 cursor-pointer hover:bg-slate-50"
          >
            Pakai Kata Sistem
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 font-display text-sm font-bold text-white tile-raised-primary cursor-pointer hover:bg-[#1E40AF] active:translate-y-0.5"
          >
            <span>Simpan & Serahkan ke {guesser.name}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
