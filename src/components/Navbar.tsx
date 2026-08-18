import React from 'react';
import { Volume2, VolumeX, Moon, Sun, Smartphone, HelpCircle } from 'lucide-react';
import { ConnectionState } from '../hooks/useGameSocket';

interface NavbarProps {
  connectionState?: ConnectionState;
  soundEnabled: boolean;
  onToggleSound: () => void;
  vibrationEnabled: boolean;
  onToggleVibration: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenRules?: () => void;
  onHomeClick?: () => void;
  roomCode?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  connectionState,
  soundEnabled,
  onToggleSound,
  vibrationEnabled,
  onToggleVibration,
  isDark,
  onToggleDark,
  onOpenRules,
  onHomeClick,
  roomCode,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0F3F28] text-white shadow-xl border-b-2 border-[#D4A228]/50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand with authentic Paheula-Heula Emblem Logo */}
        <button
          onClick={onHomeClick}
          className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
        >
          <div className="relative w-12 h-12 rounded-2xl bg-[#0B2A1B] border-2 border-[#D4A228] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden">
            <img
              src="/logo.png"
              alt="PAHEULA-HEULA Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-xl"
              onError={(e) => {
                // Fallback if image fails
                (e.currentTarget as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg sm:text-2xl font-black tracking-tighter leading-none uppercase text-[#FFF8E7] drop-shadow-sm flex items-center gap-1.5">
              <span>PAHEULA-HEULA</span>
            </h1>
            <p className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#D4A228] uppercase mt-0.5">
              Nu pangheulana, meunang kasempetan!
            </p>
          </div>
        </button>

        {/* Room Code & Status Badges */}
        <div className="flex items-center gap-3 sm:gap-6">
          {roomCode && (
            <>
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase text-[#D4A228] font-black tracking-wider">Kode Arena</span>
                <span className="text-xl sm:text-2xl font-mono font-black tracking-widest text-[#FFF8E7] drop-shadow-sm">
                  {roomCode}
                </span>
              </div>
              <div className="hidden sm:block h-10 w-px bg-[#D4A228]/30" />
            </>
          )}

          {/* Connection Status Pill */}
          {connectionState && (
            <div className="hidden sm:flex items-center gap-2 bg-[#082015] px-3.5 py-1.5 rounded-full border border-[#D4A228]/40 shadow-inner">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  connectionState === 'connected'
                    ? 'bg-emerald-400 animate-pulse'
                    : connectionState === 'connecting'
                    ? 'bg-amber-400 animate-ping'
                    : 'bg-rose-400'
                }`}
              />
              <span className="text-xs font-black uppercase tracking-wider text-[#FFF8E7]">
                {connectionState === 'connected'
                  ? 'Realtime'
                  : connectionState === 'connecting'
                  ? 'Menghubungkan...'
                  : 'Offline'}
              </span>
            </div>
          )}

          {/* Control Actions */}
          <div className="flex items-center gap-1 sm:gap-1.5 bg-[#0A2E1D] p-1 rounded-2xl border border-[#D4A228]/30">
            {onOpenRules && (
              <button
                onClick={onOpenRules}
                className="p-2 rounded-xl text-[#FFF8E7]/90 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                title="Panduan Bermain"
                aria-label="Aturan Main"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={onToggleSound}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                soundEnabled
                  ? 'text-[#D4A228] hover:bg-white/15'
                  : 'text-white/40 hover:text-white hover:bg-white/10'
              }`}
              title={soundEnabled ? 'Suara Aktif' : 'Suara Mati'}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            <button
              onClick={onToggleVibration}
              className={`p-2 rounded-xl transition-colors hidden md:block cursor-pointer ${
                vibrationEnabled
                  ? 'text-[#D4A228] hover:bg-white/15'
                  : 'text-white/40 hover:text-white hover:bg-white/10'
              }`}
              title={vibrationEnabled ? 'Getar Aktif' : 'Getar Mati'}
              aria-label="Toggle Vibration"
            >
              <Smartphone className="w-5 h-5" />
            </button>

            <button
              onClick={onToggleDark}
              className="p-2 rounded-xl text-[#D4A228] hover:bg-white/15 transition-colors cursor-pointer"
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};


