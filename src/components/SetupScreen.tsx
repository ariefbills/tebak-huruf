import { ArrowRight, Clock, Play, Users, UserRoundCheck, Bot } from 'lucide-react';
import { CATEGORIES, getCategoryCounts } from '../data/words';
import { LEVEL_INFO, PLAYER_THEMES, TIMER_OPTIONS } from '../constants/game';
import { CategoryId, DifficultyLevel, GameSettings } from '../types/game';
import { CategoryIcon } from './CategoryIcon';

interface SetupScreenProps {
  settings: GameSettings;
  onUpdateSettings: (next: Partial<GameSettings>) => void;
  onStartGame: () => void;
}

const TITLE_TILES = ['T', 'E', 'B', 'A', 'K'];
const WORD_TILES = ['H', 'U', 'R', 'U', 'F'];

export function SetupScreen({ settings, onUpdateSettings, onStartGame }: SetupScreenProps) {
  const handlePlayerCount = (count: 1 | 2 | 3 | 4) => {
    const nextSource = count === 1 ? 'system' : settings.wordSource;
    onUpdateSettings({ playerCount: count, wordSource: nextSource });
  };

  const handleNameChange = (index: number, value: string) => {
    const next = [...settings.playerNames];
    next[index] = value;
    onUpdateSettings({ playerNames: next });
  };

  const handleLevelChange = (level: DifficultyLevel) => {
    onUpdateSettings({ level });
  };

  const handleCategoryChange = (category: CategoryId) => {
    onUpdateSettings({ category });
  };

  const selectedPoolCount = getCategoryCounts(settings.category).byLevel[settings.level];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner with Tactile Letter Tiles */}
      <section className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-semibold tracking-wide text-[#1D4ED8]">
            Edukasi interaktif · 1–4 pemain · Semua umur
          </p>
          <h1
            className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Susun huruf, tebak kata, dan rebut skor tertinggi.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Pilih kategori favorit, tentukan waktu berpikir, lalu mulai dengan undian giliran
            untuk mengetahui siapa penebak pertama di putaran ini.
          </p>
        </div>

        {/* Tactile Decorative Brand Tile Stack (pure functional typography motif) */}
        <div aria-hidden="true" className="hidden sm:flex flex-col items-end gap-2.5 shrink-0">
          <div className="flex gap-2">
            {TITLE_TILES.map((letter, idx) => (
              <div
                key={`t-${idx}`}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white font-display text-2xl font-extrabold text-slate-900 tile-raised"
              >
                {letter}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mr-4">
            {WORD_TILES.map((letter, idx) => (
              <div
                key={`w-${idx}`}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D4ED8] font-display text-2xl font-extrabold text-white tile-raised-primary"
              >
                {letter}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Setup Grid — Balanced 2-Column Desktop Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Players, Mode, Level, Timer */}
        <div className="space-y-6 lg:col-span-5">
          {/* Player Count & Names */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#1D4ED8]" />
                <h2 className="font-display text-lg font-bold text-slate-900">Pemain</h2>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {settings.playerCount === 1 ? 'Mode Solo' : `Kompetisi ${settings.playerCount} orang`}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 rounded-xl bg-slate-100 p-1">
              {([1, 2, 3, 4] as const).map((count) => {
                const active = settings.playerCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handlePlayerCount(count)}
                    className={`rounded-lg py-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      active
                        ? 'bg-white text-[#1D4ED8] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {count} Pemain
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {Array.from({ length: settings.playerCount }).map((_, idx) => {
                const theme = PLAYER_THEMES[idx];
                return (
                  <label key={idx} className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold text-white ${theme.bg}`}
                    >
                      P{idx + 1}
                    </span>
                    <input
                      type="text"
                      maxLength={16}
                      value={settings.playerNames[idx] ?? `Pemain ${idx + 1}`}
                      onChange={(e) => handleNameChange(idx, e.target.value)}
                      placeholder={`Pemain ${idx + 1}`}
                      aria-label={`Nama Pemain ${idx + 1}`}
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </label>
                );
              })}
            </div>

            {/* Word Source Mode (System vs Opponent custom secret word) */}
            {settings.playerCount >= 2 && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="mb-2.5 text-xs font-semibold text-slate-600">
                  Sumber Kata Rahasia
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ wordSource: 'system' })}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer transition-all ${
                      settings.wordSource === 'system'
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Bot className="h-4 w-4 shrink-0" />
                    <span className="truncate">Sistem Acak</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ wordSource: 'opponent' })}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer transition-all ${
                      settings.wordSource === 'opponent'
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <UserRoundCheck className="h-4 w-4 shrink-0" />
                    <span className="truncate">Dari Lawan</span>
                  </button>
                </div>
                {settings.wordSource === 'opponent' && (
                  <p className="mt-2 text-xs text-slate-500">
                    Pemain lain akan mengetik kata rahasia secara bergantian sebelum giliran menebak.
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Level Kesulitan & Putaran */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
              Level & Pengaturan
            </h2>

            <div className="space-y-2">
              {([1, 2, 3] as DifficultyLevel[]).map((lvl) => {
                const info = LEVEL_INFO[lvl];
                const active = settings.level === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleLevelChange(lvl)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <span>{info.label}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className={active ? 'text-[#1D4ED8]' : 'text-slate-600'}>
                          {info.wordLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{info.description}</p>
                    </div>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        active
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-slate-300 text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Timer & Rounds */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  Waktu Berpikir per Giliran
                </span>
                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {settings.timeLimitSeconds === 0
                    ? 'Tanpa Batas'
                    : `${settings.timeLimitSeconds} detik`}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {TIMER_OPTIONS.map((opt) => {
                  const active = settings.timeLimitSeconds === opt.seconds;
                  return (
                    <button
                      key={opt.seconds}
                      type="button"
                      onClick={() => onUpdateSettings({ timeLimitSeconds: opt.seconds })}
                      className={`rounded-lg border py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-all tabular-nums ${
                        active
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-600">
                  Ronde per Pemain
                </span>
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {[1, 2, 3].map((r) => {
                    const active = settings.roundsPerPlayer === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onUpdateSettings({ roundsPerPlayer: r })}
                        className={`rounded-md px-3 py-1 text-xs font-bold whitespace-nowrap cursor-pointer tabular-nums transition-all ${
                          active
                            ? 'bg-white text-[#1D4ED8] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {r} Ronde
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Category Selector Grid + Primary Start CTA */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Pilih Kategori Kata
              </h2>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                {settings.wordSource === 'system'
                  ? `${selectedPoolCount} kata tersedia di Level ${settings.level}`
                  : 'Kategori awal untuk lawan main'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const active = settings.category === cat.id;
                const count = getCategoryCounts(cat.id).byLevel[settings.level];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`group flex flex-col items-start rounded-xl border p-3.5 text-left cursor-pointer transition-all active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform group-hover:scale-105"
                        style={{
                          backgroundColor: active ? '#1D4ED8' : cat.softBg,
                          color: active ? '#FFFFFF' : cat.accentHex,
                        }}
                      >
                        <CategoryIcon iconName={cat.iconName} className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                        {count}
                      </span>
                    </div>
                    <span
                      className={`mt-2.5 font-display text-sm font-bold ${
                        active ? 'text-[#1D4ED8]' : 'text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                      {cat.id === 'CAMPURAN' ? 'Acak semua tema' : `${LEVEL_INFO[settings.level].wordLabel} edukatif`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Primary Launch Bar */}
          <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-xs font-semibold text-slate-500">Ringkasan Permainan</p>
              <p className="mt-0.5 font-display text-base font-bold text-slate-900">
                {settings.playerCount} Pemain · {LEVEL_INFO[settings.level].label} ({LEVEL_INFO[settings.level].wordLabel}) · {settings.category}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                {settings.playerCount * settings.roundsPerPlayer} giliran total ·{' '}
                {settings.timeLimitSeconds === 0
                  ? 'Waktu tanpa batas'
                  : `Timer ${settings.timeLimitSeconds} detik`}
                {settings.playerCount > 1 ? ' · Dimulai dengan undian' : ''}
              </p>
            </div>

            <button
              type="button"
              onClick={onStartGame}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3.5 font-display text-base font-bold text-white tile-raised-primary whitespace-nowrap shrink-0 cursor-pointer transition-all hover:bg-[#1E40AF] active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{settings.playerCount > 1 ? 'Undi & Mulai' : 'Mulai Main'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
