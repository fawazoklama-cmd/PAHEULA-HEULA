import React, { useEffect } from 'react';
import { Bell, Lock } from 'lucide-react';
import { BuzzerStatus } from '../types';

interface BuzzerButtonProps {
  status: BuzzerStatus;
  winnerName: string | null;
  isMyTurn: boolean;
  onBuzz: () => void;
  disabled?: boolean;
}

export const BuzzerButton: React.FC<BuzzerButtonProps> = ({
  status,
  winnerName,
  isMyTurn,
  onBuzz,
  disabled = false,
}) => {
  const isActive = status === 'active' && !disabled;
  const isLocked = status === 'locked' || winnerName !== null;

  // Spacebar hotkey listener for desktop play
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && isActive) {
        // Prevent default spacebar scroll
        e.preventDefault();
        onBuzz();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, onBuzz]);

  return (
    <div className="flex flex-col items-center justify-center py-4 px-4 select-none">
      {/* Visual Ring Container */}
      <div className="relative flex items-center justify-center">
        {/* Animated Glow Rings when active */}
        {isActive && (
          <>
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#D4A228]/30 animate-ping duration-1000" />
            <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-[#0F3F28]/25 animate-pulse" />
          </>
        )}

        {/* Outer Bezel */}
        <div
          className={`w-52 h-52 sm:w-68 sm:h-68 rounded-full p-3 sm:p-4 transition-all duration-300 shadow-2xl flex items-center justify-center ${
            isActive
              ? 'bg-gradient-to-b from-[#F3CF62] via-[#D4A228] to-[#9E7417] shadow-[#D4A228]/50 scale-100 cursor-pointer'
              : isLocked
              ? 'bg-gradient-to-b from-stone-300 via-stone-400 to-stone-600 dark:from-stone-700 dark:to-stone-900 border-8 border-stone-300 dark:border-stone-700'
              : 'bg-stone-200 dark:bg-stone-800 border-8 border-stone-300 dark:border-stone-700 opacity-80 cursor-not-allowed'
          }`}
        >
          {/* Inner Button Surface */}
          <button
            type="button"
            onClick={onBuzz}
            disabled={!isActive}
            className={`w-full h-full rounded-full flex flex-col items-center justify-center transition-all duration-150 active:scale-95 focus:outline-none select-none cursor-pointer ${
              isActive
                ? 'bg-gradient-to-b from-[#0F3F28] via-[#165737] to-[#0A2E1D] text-[#FFF8E7] shadow-inner active:brightness-110 border-4 border-[#F3CF62]'
                : isLocked
                ? 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 cursor-not-allowed'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed'
            }`}
          >
            {isActive ? (
              <div className="flex flex-col items-center gap-1 sm:gap-2 transform translate-y-[-2px]">
                <Bell className="w-14 h-14 sm:w-18 sm:h-18 text-[#F3CF62] animate-bounce drop-shadow" />
                <span className="text-xl sm:text-2xl font-black tracking-wider uppercase drop-shadow-md text-[#FFF8E7]">
                  TEKAN BEL!
                </span>
                <span className="text-[10px] sm:text-xs font-black text-[#F3CF62] bg-black/40 px-3 py-0.5 rounded-full uppercase tracking-wider border border-[#F3CF62]/30">
                  Spasi di keyboard
                </span>
              </div>
            ) : isLocked ? (
              <div className="flex flex-col items-center gap-1.5 px-4 text-center">
                <Lock className="w-10 h-10 sm:w-12 sm:h-12 text-[#9E7417] dark:text-[#D4A228]" />
                <span className="text-sm sm:text-base font-black text-[#102217] dark:text-[#FFF8E7] uppercase tracking-wider">
                  BEL TERKUNCI
                </span>
                <span className="text-xs text-[#9E7417] dark:text-[#E5B83B] font-black line-clamp-1">
                  {isMyTurn ? '✨ Giliranmu menjawab!' : `${winnerName || 'Pemain'} menjawab...`}
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Bell className="w-10 h-10 sm:w-12 sm:h-12 text-stone-400" />
                <span className="text-sm sm:text-base font-black text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                  MENUNGGU BEL
                </span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Helper text below */}
      <div className="mt-4 text-center">
        {isActive && (
          <p className="text-xs sm:text-sm font-black text-[#0F3F28] dark:text-[#F3CF62] animate-pulse">
            ⚡ Cepat tekan bel untuk mendapatkan giliran menjawab!
          </p>
        )}
        {!isActive && !isLocked && (
          <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
            Tunggu admin memulai ronde atau timer countdown...
          </p>
        )}
      </div>
    </div>
  );
};


