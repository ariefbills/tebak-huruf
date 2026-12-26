import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryId, DifficultyLevel, Player } from '../types/game';
import { LEVEL_INFO } from '../constants/game';
import { CATEGORY_MAP } from '../data/words';
import { CategoryIcon } from './CategoryIcon';
import { soundEngine } from '../utils/sound';

interface TurnTransitionProps {
  player: Player;
  roundNumber: number;
  totalRounds: number;
  category: Exclude<CategoryId, 'CAMPURAN'>;
  level: DifficultyLevel;
  setterName?: string;
  onComplete: () => void;
}

export function TurnTransition({
  player,
  roundNumber,
  totalRounds,
  category,
  level,
  setterName,
  onComplete,
}: TurnTransitionProps) {
  useEffect(() => {
    soundEngine.playTurnSwitch();
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2050);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  const catMeta = CATEGORY_MAP[category];

  return (
    <div
      onClick={onComplete}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onComplete();
      }}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-slate-900/55 backdrop-blur-sm px-4"
    >
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white text-center shadow-2xl animate-curtain">
        <div
          aria-hidden="true"
          className="h-2.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${player.theme.hex}, ${catMeta.accentHex}, ${catMeta.accentEndHex})`,
          }}
        />
        <div className="p-8">
          <p className="text-xs font-bold tracking-wide text-slate-500 tabular-nums">
            Ronde {roundNumber} dari {totalRounds} · {LEVEL_INFO[level].label} ({LEVEL_INFO[level].wordLabel})
          </p>

          <div
            className={`mx-auto mt-5 flex h-22 w-22 items-center justify-center rounded-3xl font-display text-3xl font-extrabold text-white shadow-lg ${player.theme.gradient}`}
          >
            P{player.originalIndex + 1}
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
            Giliran Bermain
          </p>
          <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-slate-900">
            {player.name}
          </h2>

          <div
            className="mt-5 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold text-white shadow-sm"
            style={{
              background: `linear-gradient(135deg, ${catMeta.accentHex}, ${catMeta.accentEndHex})`,
            }}
          >
            <CategoryIcon iconName={catMeta.iconName} className="h-4 w-4" />
            <span>Kategori: {catMeta.label}</span>
          </div>

          {setterName && (
            <p className="mt-3 text-xs font-medium text-slate-500">
              Kata rahasia dipilih oleh {setterName}
            </p>
          )}

          <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-bold text-[#2563EB]">
            <span>Ketuk layar untuk mulai sekarang</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
