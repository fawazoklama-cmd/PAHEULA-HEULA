import React from 'react';
import { Play, Pause, RotateCcw, SkipForward, Square, Sliders, Shield, Award } from 'lucide-react';
import { GameStatus } from '../types';

interface AdminPanelProps {
  status: GameStatus;
  currentRound: number;
  onStartGame?: () => void;
  onNextRound: () => void;
  onResetBuzzer: () => void;
  onPauseGame: () => void;
  onResumeGame: () => void;
  onEndGame: () => void;
  onResetScores: () => void;
  onOpenSettings: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  status,
  currentRound,
  onStartGame,
  onNextRound,
  onResetBuzzer,
  onPauseGame,
  onResumeGame,
  onEndGame,
  onResetScores,
  onOpenSettings,
}) => {
  const isPaused = status === 'paused';
  const isLobby = status === 'lobby';

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#1a261d] border-2 border-[#2E7D32]/20 p-5 shadow-lg">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 text-[#17221A] dark:text-[#FFF8E7] font-black text-sm uppercase tracking-wider">
          <Shield className="w-5 h-5 text-[#D4A72C]" />
          <span>KONTROL TEKNIS ADMIN</span>
        </div>
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-[#17221A] dark:text-stone-200 hover:bg-[#FFF8E7] dark:hover:bg-stone-700 transition-colors cursor-pointer"
        >
          <Sliders className="w-3.5 h-3.5 text-[#D4A72C]" />
          <span>Pengaturan Room</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {isLobby && onStartGame && (
          <button
            onClick={onStartGame}
            className="py-2.5 px-3 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md col-span-2 sm:col-span-1 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Mulai Game</span>
          </button>
        )}

        {!isLobby && (
          <button
            onClick={onNextRound}
            className="py-2.5 px-3 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
            <span>Ronde Berikutnya</span>
          </button>
        )}

        <button
          onClick={onResetBuzzer}
          className="py-2.5 px-3 rounded-2xl bg-[#D4A72C] hover:bg-amber-600 text-stone-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Bel</span>
        </button>

        {isPaused ? (
          <button
            onClick={onResumeGame}
            className="py-2.5 px-3 rounded-2xl bg-[#6EB4FF] hover:bg-blue-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Lanjutkan</span>
          </button>
        ) : (
          <button
            onClick={onPauseGame}
            disabled={isLobby}
            className="py-2.5 px-3 rounded-2xl bg-[#795548] hover:bg-stone-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50 cursor-pointer"
          >
            <Pause className="w-4 h-4" />
            <span>Jeda Game</span>
          </button>
        )}

        <button
          onClick={() => {
            if (window.confirm('Yakin ingin mereset semua score pemain ke 0?')) {
              onResetScores();
            }
          }}
          className="py-2.5 px-3 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-700 dark:text-stone-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Award className="w-4 h-4" />
          <span>Reset Score</span>
        </button>

        <button
          onClick={() => {
            if (window.confirm('Yakin ingin mengakhiri permainan sekarang?')) {
              onEndGame();
            }
          }}
          className="py-2.5 px-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
        >
          <Square className="w-4 h-4" />
          <span>Akhiri Game</span>
        </button>
      </div>
    </div>
  );
};

