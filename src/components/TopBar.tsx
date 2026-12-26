import { Volume2, VolumeX } from 'lucide-react';
import { NavTab } from '../types/game';

interface TopBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  inGame: boolean;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'play', label: 'Main' },
  { id: 'categories', label: 'Kategori' },
  { id: 'leaderboard', label: 'Peringkat' },
  { id: 'rules', label: 'Aturan' },
];

export function TopBar({ activeTab, onSelectTab, isMuted, onToggleMute, inGame }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/75 backdrop-blur-lg shadow-[0_2px_16px_-8px_rgba(37,99,235,0.16)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single vibrant wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('play')}
          className="font-display text-xl font-extrabold tracking-tight brand-gradient-text whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md px-1"
        >
          TEBAK HURUF
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden sm:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded ${
                  isActive ? 'text-[#1D4ED8]' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[3px] rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary audio toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Aktifkan suara' : 'Matikan suara'}
            aria-pressed={!isMuted}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              isMuted
                ? 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                : 'border-indigo-200 bg-gradient-to-r from-[#EFF6FF] to-[#FAF5FF] text-[#1D4ED8] hover:border-indigo-300'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-4 w-4 text-slate-500" />
                <span>Suara Mati</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#7C3AED]" />
                <span>Suara Aktif</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      {!inGame && (
        <nav
          aria-label="Navigasi seluler"
          className="flex sm:hidden items-center justify-around border-t border-slate-200/70 px-2 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
