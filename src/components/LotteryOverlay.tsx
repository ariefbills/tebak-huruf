import { useEffect, useRef, useState } from 'react';
import { Dices, ArrowRight, RotateCcw } from 'lucide-react';
import { Player } from '../types/game';
import { soundEngine } from '../utils/sound';

interface LotteryOverlayProps {
  players: Player[];
  onOrderConfirmed: (orderedPlayers: Player[]) => void;
  onCancel: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function LotteryOverlay({ players, onOrderConfirmed, onCancel }: LotteryOverlayProps) {
  const [status, setStatus] = useState<'ready' | 'spinning' | 'done'>('ready');
  const [highlightIndex, setHighlightIndex] = useState<number>(0);
  const [orderedPlayers, setOrderedPlayers] = useState<Player[]>(players);
  const timerRef = useRef<number | null>(null);

  const clearSpinTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSpinTimer();
  }, []);

  const startLottery = () => {
    clearSpinTimer();
    soundEngine.unlock();
    setStatus('spinning');

    const finalOrder = shuffleArray(players);
    const winnerId = finalOrder[0].id;
    const winnerOriginalPos = players.findIndex((p) => p.id === winnerId);

    const totalSteps = 16 + Math.floor(Math.random() * 5);
    let step = 0;

    const runStep = () => {
      step += 1;
      const ratio = step / totalSteps;

      if (step < totalSteps) {
        const nextIdx = (step + Math.floor(Math.random() * players.length)) % players.length;
        setHighlightIndex((prev) => (prev === nextIdx ? (nextIdx + 1) % players.length : nextIdx));
        soundEngine.playLotteryTick(ratio);
        const delay = 65 + Math.pow(ratio, 2.2) * 260;
        timerRef.current = window.setTimeout(runStep, delay);
      } else {
        setHighlightIndex(winnerOriginalPos);
        setOrderedPlayers(finalOrder);
        setStatus('done');
        soundEngine.playLotteryWinner();
      }
    };

    runStep();
  };

  const winner = orderedPlayers[0];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm animate-pop-in">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-[#1D4ED8]">
            Undian Giliran Pertama
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {status === 'ready' && 'Siapa yang menebak pertama?'}
            {status === 'spinning' && 'Mengacak urutan pemain...'}
            {status === 'done' && `${winner.name} mulai duluan!`}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {status === 'ready' && 'Tekan tombol undian untuk menentukan urutan giliran secara adil.'}
            {status === 'spinning' && 'Perhatikan sorotan warna yang sedang berputar cepat.'}
            {status === 'done' && 'Urutan giliran sudah siap. Selamat bertanding secara sportif!'}
          </p>
        </div>

        {/* Player Cards Grid */}
        <div
          className={`mt-8 grid gap-4 ${
            players.length === 2
              ? 'grid-cols-2'
              : players.length === 3
                ? 'grid-cols-1 sm:grid-cols-3'
                : 'grid-cols-2 sm:grid-cols-4'
          }`}
        >
          {players.map((player, idx) => {
            const isHighlighted = status !== 'ready' && highlightIndex === idx;
            const isWinner = status === 'done' && winner.id === player.id;
            const assignedOrder = status === 'done' ? orderedPlayers.findIndex((p) => p.id === player.id) + 1 : null;

            return (
              <div
                key={player.id}
                className={`relative flex flex-col items-center rounded-2xl border-2 p-5 text-center transition-all duration-150 ${
                  isWinner
                    ? `${player.theme.border} ${player.theme.softBg} scale-105 shadow-md animate-spotlight`
                    : isHighlighted
                      ? `${player.theme.border} bg-slate-50 scale-[1.03] shadow-sm`
                      : status === 'done'
                        ? 'border-slate-200 bg-slate-50/70 opacity-85'
                        : 'border-slate-200 bg-white'
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-extrabold text-white ${player.theme.bg}`}
                >
                  P{player.originalIndex + 1}
                </div>
                <p className="mt-3 font-display text-base font-bold text-slate-900 truncate max-w-full">
                  {player.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  {assignedOrder ? `Giliran #${assignedOrder}` : 'Siap diundi'}
                </p>
              </div>
            );
          })}
        </div>

        {/* Turn Order Summary Strip after done */}
        {status === 'done' && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2.5 text-center text-xs font-semibold text-slate-500">
              Urutan Bermain Putaran Ini
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {orderedPlayers.map((p, idx) => (
                <div key={p.id} className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white ${p.theme.bg}`}
                  >
                    {idx + 1}
                  </span>
                  <span>{p.name}</span>
                  {idx < orderedPlayers.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {status === 'ready' && (
            <>
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-50"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={startLottery}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3.5 font-display text-base font-bold text-white tile-raised-primary cursor-pointer hover:bg-[#1E40AF] active:translate-y-0.5"
              >
                <Dices className="h-5 w-5" />
                <span>Mulai Undian</span>
              </button>
            </>
          )}

          {status === 'spinning' && (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-xl bg-slate-200 px-7 py-3.5 font-display text-base font-bold text-slate-500 cursor-not-allowed"
            >
              <Dices className="h-5 w-5 animate-spin" />
              <span>Sedang Mengundi...</span>
            </button>
          )}

          {status === 'done' && (
            <>
              <button
                type="button"
                onClick={startLottery}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Undi Ulang</span>
              </button>
              <button
                type="button"
                onClick={() => onOrderConfirmed(orderedPlayers)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-7 py-3.5 font-display text-base font-bold text-white tile-raised-emerald cursor-pointer hover:bg-[#047857] active:translate-y-0.5"
              >
                <span>Lanjut ke Permainan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
