import {
  ArrowRight,
  Bot,
  Clock,
  Minus,
  Play,
  Plus,
  RefreshCw,
  Repeat,
  UserRoundCheck,
  Users,
  Wifi,
} from 'lucide-react';
import { CATEGORIES, getCategoryCounts } from '../data/words';
import {
  getTimerChallengeLabel,
  LEVEL_INFO,
  MAX_CUSTOM_TIMER,
  MAX_ROUNDS,
  MIN_CUSTOM_TIMER,
  MIN_ROUNDS,
  PLAYER_THEMES,
  ROUND_PRESETS,
  TIMER_OPTIONS,
} from '../constants/game';
import { CategoryId, DifficultyLevel, GameSettings, OnlineBankMeta, WordEntry } from '../types/game';
import { CategoryIcon } from './CategoryIcon';

interface SetupScreenProps {
  settings: GameSettings;
  onlineWords: WordEntry[];
  onlineMeta: OnlineBankMeta;
  isSyncingWords: boolean;
  syncNotice: string | null;
  onUpdateSettings: (next: Partial<GameSettings>) => void;
  onSyncCategoryNow: (category: CategoryId, level: DifficultyLevel) => void;
  onStartGame: () => void;
}

const HERO_ROW_1: Array<{ ch: string; cls: string; delay: string }> = [
  { ch: 'T', cls: 'bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white tile-raised-primary', delay: '0s' },
  { ch: 'E', cls: 'bg-gradient-to-br from-[#059669] to-[#34D399] text-white tile-raised-emerald', delay: '0.2s' },
  { ch: 'B', cls: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white tile-raised-amber', delay: '0.4s' },
  { ch: 'A', cls: 'bg-gradient-to-br from-[#EC4899] to-[#DB2777] text-white tile-raised-pink', delay: '0.6s' },
  { ch: 'K', cls: 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white tile-raised-violet', delay: '0.8s' },
];

const HERO_ROW_2: Array<{ ch: string; cls: string; delay: string }> = [
  { ch: 'H', cls: 'bg-white text-[#1D4ED8] border border-blue-200 tile-raised', delay: '0.3s' },
  { ch: 'U', cls: 'bg-white text-[#059669] border border-emerald-200 tile-raised', delay: '0.5s' },
  { ch: 'R', cls: 'bg-white text-[#EA580C] border border-orange-200 tile-raised', delay: '0.7s' },
  { ch: 'U', cls: 'bg-white text-[#DB2777] border border-pink-200 tile-raised', delay: '0.9s' },
  { ch: 'F', cls: 'bg-white text-[#7C3AED] border border-purple-200 tile-raised', delay: '1.1s' },
];

export function SetupScreen({
  settings,
  onlineWords,
  onlineMeta,
  isSyncingWords,
  syncNotice,
  onUpdateSettings,
  onSyncCategoryNow,
  onStartGame,
}: SetupScreenProps) {
  const handlePlayerCount = (count: 1 | 2 | 3 | 4) => {
    const nextSource = count === 1 ? 'system' : settings.wordSource;
    onUpdateSettings({ playerCount: count, wordSource: nextSource });
  };

  const handleNameChange = (index: number, value: string) => {
    const next = [...settings.playerNames];
    next[index] = value;
    onUpdateSettings({ playerNames: next });
  };

  const adjustRounds = (delta: number) => {
    const next = Math.min(MAX_ROUNDS, Math.max(MIN_ROUNDS, settings.roundsPerPlayer + delta));
    onUpdateSettings({ roundsPerPlayer: next });
  };

  const handleCustomTimerChange = (rawValue: number) => {
    const clamped = Math.min(MAX_CUSTOM_TIMER, Math.max(MIN_CUSTOM_TIMER, rawValue));
    onUpdateSettings({ timeLimitSeconds: clamped });
  };

  const selectedCounts = getCategoryCounts(settings.category, onlineWords);
  const selectedPoolLevelCount = selectedCounts.byLevel[settings.level];
  const targetGoal = 50;
  const poolProgressPct = Math.min(100, Math.round((selectedPoolLevelCount / targetGoal) * 100));

  const lastSyncLabel = onlineMeta.lastSyncedAt
    ? new Date(onlineMeta.lastSyncedAt).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Belum pernah disinkronkan';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Vibrant Hero Banner */}
      <section className="mb-8 flex flex-col gap-6 rounded-3xl border border-white/80 bg-white/85 p-6 shadow-[0_12px_40px_-20px_rgba(37,99,235,0.28)] backdrop-blur-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-bold tracking-wide text-[#7C3AED]">
            20+ kategori seru · 1–4 pemain · Database selalu segar dari internet
          </p>
          <h1
            className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Tebak huruf, buka kotaknya, dan jadi juara!
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Atur jumlah ronde dan batas waktu sesuai tantangan yang Anda suka, undi giliran
            pertama, dan mainkan ribuan variasi kata edukatif bersama keluarga.
          </p>
        </div>

        {/* Colorful Animated Tactile Letter Tile Showcase */}
        <div aria-hidden="true" className="hidden sm:flex flex-col items-end gap-3 shrink-0">
          <div className="flex gap-2">
            {HERO_ROW_1.map((tile, idx) => (
              <div
                key={`r1-${idx}`}
                style={{ animationDelay: tile.delay }}
                className={`flex h-13 w-13 items-center justify-center rounded-2xl font-display text-2xl font-extrabold animate-float-gentle ${tile.cls}`}
              >
                {tile.ch}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mr-5">
            {HERO_ROW_2.map((tile, idx) => (
              <div
                key={`r2-${idx}`}
                style={{ animationDelay: tile.delay }}
                className={`flex h-13 w-13 items-center justify-center rounded-2xl font-display text-2xl font-extrabold animate-float-gentle ${tile.cls}`}
              >
                {tile.ch}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Balanced 2-Column Setup Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Players, Level, Custom Rounds & Custom Timer */}
        <div className="space-y-6 lg:col-span-5">
          {/* Player Selector */}
          <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white">
                  <Users className="h-4 w-4" />
                </span>
                <h2 className="font-display text-lg font-bold text-slate-900">Pemain</h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {settings.playerCount === 1
                  ? 'Mode Solo'
                  : `Kompetisi ${settings.playerCount} orang`}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-slate-100 p-1">
              {([1, 2, 3, 4] as const).map((count) => {
                const active = settings.playerCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handlePlayerCount(count)}
                    className={`rounded-lg py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white shadow-sm'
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
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold text-white shadow-sm ${theme.gradient}`}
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
                      className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </label>
                );
              })}
            </div>

            {settings.playerCount >= 2 && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="mb-2.5 text-xs font-bold text-slate-600">Sumber Kata Rahasia</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ wordSource: 'system' })}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer transition-all ${
                      settings.wordSource === 'system'
                        ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Bot className="h-4 w-4 shrink-0" />
                    <span className="truncate">Sistem Acak</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ wordSource: 'opponent' })}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer transition-all ${
                      settings.wordSource === 'opponent'
                        ? 'border-[#DB2777] bg-pink-50 text-[#BE185D]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <UserRoundCheck className="h-4 w-4 shrink-0" />
                    <span className="truncate">Dari Lawan</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Level Kesulitan */}
          <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm sm:p-6">
            <h2 className="mb-3.5 font-display text-lg font-bold text-slate-900">
              Level Kesulitan
            </h2>

            <div className="space-y-2.5">
              {([1, 2, 3] as DifficultyLevel[]).map((lvl) => {
                const info = LEVEL_INFO[lvl];
                const active = settings.level === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => onUpdateSettings({ level: lvl })}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'border-[#2563EB] bg-gradient-to-r from-blue-50 via-indigo-50/70 to-pink-50/50 shadow-sm'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br font-display text-sm font-extrabold text-white ${info.badgeBg}`}
                      >
                        L{lvl}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <span>{info.label}</span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className={info.colorClass}>{info.wordLabel}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">{info.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Kustomisasi Ronde & Timer Menantang */}
          <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
              Ronde & Waktu Kustom
            </h2>

            {/* Custom Rounds */}
            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Repeat className="h-3.5 w-3.5 text-[#7C3AED]" />
                  Ronde per Pemain
                </span>
                <span className="font-mono text-xs font-bold text-[#7C3AED] tabular-nums">
                  {settings.roundsPerPlayer} ronde ({settings.roundsPerPlayer * settings.playerCount}{' '}
                  giliran total)
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {ROUND_PRESETS.map((r) => {
                  const active = settings.roundsPerPlayer === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onUpdateSettings({ roundsPerPlayer: r })}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold tabular-nums cursor-pointer transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => adjustRounds(-1)}
                  aria-label="Kurangi jumlah ronde"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer hover:bg-slate-100"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="range"
                  min={MIN_ROUNDS}
                  max={MAX_ROUNDS}
                  step={1}
                  value={settings.roundsPerPlayer}
                  onChange={(e) => onUpdateSettings({ roundsPerPlayer: Number(e.target.value) })}
                  aria-label="Atur jumlah ronde per pemain"
                  className="game-slider w-full"
                />
                <button
                  type="button"
                  onClick={() => adjustRounds(1)}
                  aria-label="Tambah jumlah ronde"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer hover:bg-slate-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Custom Timer */}
            <div className="border-t border-slate-100 pt-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-[#EA580C]" />
                  Waktu Berpikir
                </span>
                <span className="font-mono text-xs font-bold text-[#EA580C] tabular-nums">
                  {settings.timeLimitSeconds === 0
                    ? 'Tanpa Batas'
                    : `${settings.timeLimitSeconds} detik · ${getTimerChallengeLabel(settings.timeLimitSeconds)}`}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {TIMER_OPTIONS.map((opt) => {
                  const active = settings.timeLimitSeconds === opt.seconds;
                  return (
                    <button
                      key={opt.seconds}
                      type="button"
                      onClick={() => onUpdateSettings({ timeLimitSeconds: opt.seconds })}
                      className={`rounded-lg py-1.5 text-xs font-bold tabular-nums cursor-pointer transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={MIN_CUSTOM_TIMER}
                  max={MAX_CUSTOM_TIMER}
                  step={5}
                  value={settings.timeLimitSeconds === 0 ? 60 : settings.timeLimitSeconds}
                  onChange={(e) => handleCustomTimerChange(Number(e.target.value))}
                  aria-label="Atur detik waktu berpikir kustom"
                  className="game-slider w-full"
                />
                <input
                  type="number"
                  min={MIN_CUSTOM_TIMER}
                  max={MAX_CUSTOM_TIMER}
                  value={settings.timeLimitSeconds === 0 ? '' : settings.timeLimitSeconds}
                  placeholder="∞"
                  aria-label="Input detik kustom"
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v) && v >= 1) {
                      onUpdateSettings({
                        timeLimitSeconds: Math.min(MAX_CUSTOM_TIMER, Math.max(MIN_CUSTOM_TIMER, v)),
                      });
                    }
                  }}
                  className="w-16 shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-center font-mono text-xs font-bold text-slate-900 tabular-nums focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Geser atau ketik bebas 10–300 detik. Timer ≤20 detik memberi bonus kecepatan ×1,35!
              </p>
            </div>
          </section>
        </div>

        {/* Right Column: 21 Colorful Categories + Live Internet Word Bank Panel + Start CTA */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Colorful Category Grid */}
          <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Pilih Kategori ({CATEGORIES.length} Pilihan)
              </h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {selectedPoolLevelCount} kata aktif di Level {settings.level}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const active = settings.category === cat.id;
                const counts = getCategoryCounts(cat.id, onlineWords);
                const levelCount = counts.byLevel[settings.level];

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onUpdateSettings({ category: cat.id })}
                    style={{
                      background: active
                        ? `linear-gradient(135deg, ${cat.accentHex}, ${cat.accentEndHex})`
                        : cat.softBg,
                      borderColor: active ? cat.accentHex : cat.borderHex,
                    }}
                    className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left cursor-pointer transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active ? 'text-white shadow-md' : 'text-slate-900 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                        style={{
                          backgroundColor: active ? 'rgba(255,255,255,0.22)' : '#FFFFFF',
                          color: active ? '#FFFFFF' : cat.accentHex,
                        }}
                      >
                        <CategoryIcon iconName={cat.iconName} className="h-4 w-4" />
                      </span>
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums ${
                          active ? 'text-white/90' : 'text-slate-500'
                        }`}
                      >
                        {levelCount}
                      </span>
                    </div>
                    <span className="mt-2.5 font-display text-sm font-bold leading-tight truncate max-w-full">
                      {cat.label}
                    </span>
                    <span
                      className={`mt-0.5 text-[11px] truncate max-w-full ${
                        active ? 'text-white/85' : 'text-slate-500'
                      }`}
                    >
                      {counts.onlineByLevel[settings.level] > 0
                        ? `+${counts.onlineByLevel[settings.level]} online`
                        : cat.id === 'CAMPURAN'
                          ? 'Acak semua tema'
                          : `${LEVEL_INFO[settings.level].wordLabel}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Live Internet Word Bank Auto-Refresh Bar */}
          {settings.wordSource === 'system' && (
            <section className="rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                    <Wifi className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      Bank Kata Daring Otomatis · Target {targetGoal}+ kata/level
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                      <strong>{settings.category}</strong> Level {settings.level}:{' '}
                      <strong>{selectedPoolLevelCount}</strong> kata ({selectedCounts.onlineByLevel[settings.level]}{' '}
                      dari internet) · Pembaruan terakhir: {lastSyncLabel}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isSyncingWords}
                  onClick={() => onSyncCategoryNow(settings.category, settings.level)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#1D4ED8] border border-blue-200 cursor-pointer shrink-0 transition-all hover:bg-blue-50 disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncingWords ? 'animate-spin' : ''}`} />
                  <span>{isSyncingWords ? 'Mengambil Kata...' : 'Tambah dari Internet'}</span>
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/90">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] transition-all duration-300"
                    style={{ width: `${poolProgressPct}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] font-bold text-slate-600 tabular-nums">
                  {selectedPoolLevelCount}/{targetGoal}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoRefreshOnline}
                    onChange={(e) => onUpdateSettings({ autoRefreshOnline: e.target.checked })}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  <span>Perbarui otomatis dari internet saat stok kata kurang atau lama</span>
                </label>
                {syncNotice && (
                  <span className="text-xs font-bold text-[#059669]">{syncNotice}</span>
                )}
              </div>
            </section>
          )}

          {/* Primary Launch Bar */}
          <section className="flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/95 p-5 shadow-[0_12px_32px_-16px_rgba(37,99,235,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-xs font-bold text-slate-500">Siap Bermain</p>
              <p className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                {settings.playerCount} Pemain · {LEVEL_INFO[settings.level].label} ·{' '}
                {settings.category}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                {settings.roundsPerPlayer} ronde/pemain ·{' '}
                {settings.timeLimitSeconds === 0
                  ? 'Waktu bebas'
                  : `${settings.timeLimitSeconds} detik (${getTimerChallengeLabel(settings.timeLimitSeconds)})`}
                {settings.playerCount > 1 ? ' · Undian giliran pertama' : ''}
              </p>
            </div>

            <button
              type="button"
              onClick={onStartGame}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-8 py-4 font-display text-base font-extrabold text-white tile-raised-violet whitespace-nowrap shrink-0 cursor-pointer transition-all hover:brightness-105 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>{settings.playerCount > 1 ? 'Undi & Mulai' : 'Mulai Main'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
