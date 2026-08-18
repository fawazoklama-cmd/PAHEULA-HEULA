import React from 'react';
import { Volume2, VolumeX, Moon, Sun, Smartphone, Bell, HelpCircle } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-[#2E7D32] text-white shadow-lg transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand with PH Emblem */}
        <button
          onClick={onHomeClick}
          className="flex items-center gap-3.5 text-left group focus:outline-none cursor-pointer"
        >
          <div className="bg-white text-[#2E7D32] font-black text-2xl p-2 rounded-xl leading-none shadow-md group-hover:scale-105 transition-transform">
            PH
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-black tracking-tighter leading-none uppercase text-white">
              PAHEULA-HEULA
            </h1>
            <p className="text-[10px] sm:text-[11px] font-medium tracking-widest text-emerald-100/80 uppercase mt-0.5">
              Nu pangheulana, meunang kasempetan!
            </p>
          </div>
        </button>

        {/* Room Code & Status Badges */}
        <div className="flex items-center gap-3 sm:gap-6">
          {roomCode && (
            <>
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase text-white/70 font-bold tracking-wider">Kode Room</span>
                <span className="text-xl sm:text-2xl font-mono font-bold tracking-widest text-amber-300 drop-shadow-sm">
                  {roomCode}
                </span>
              </div>
              <div className="hidden sm:block h-10 w-px bg-white/20" />
            </>
          )}

          {/* Connection Status Pill */}
          {connectionState && (
            <div className="hidden sm:flex items-center gap-2 bg-black/25 px-3.5 py-1.5 rounded-full border border-white/10">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  connectionState === 'connected'
                    ? 'bg-green-400 animate-pulse'
                    : connectionState === 'connecting'
                    ? 'bg-amber-400 animate-ping'
                    : 'bg-rose-400'
                }`}
              />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-50">
                {connectionState === 'connected'
                  ? 'Realtime'
                  : connectionState === 'connecting'
                  ? 'Connecting...'
                  : 'Offline'}
              </span>
            </div>
          )}

          {/* Control Actions */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {onOpenRules && (
              <button
                onClick={onOpenRules}
                className="p-2 rounded-xl text-emerald-100 hover:text-white hover:bg-white/15 transition-colors"
                title="Panduan Bermain"
                aria-label="Aturan Main"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={onToggleSound}
              className={`p-2 rounded-xl transition-colors ${
                soundEnabled
                  ? 'text-amber-300 hover:bg-white/15'
                  : 'text-white/40 hover:text-white hover:bg-white/10'
              }`}
              title={soundEnabled ? 'Suara Aktif' : 'Suara Mati'}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            <button
              onClick={onToggleVibration}
              className={`p-2 rounded-xl transition-colors hidden md:block ${
                vibrationEnabled
                  ? 'text-amber-300 hover:bg-white/15'
                  : 'text-white/40 hover:text-white hover:bg-white/10'
              }`}
              title={vibrationEnabled ? 'Getar Aktif' : 'Getar Mati'}
              aria-label="Toggle Vibration"
            >
              <Smartphone className="w-5 h-5" />
            </button>

            <button
              onClick={onToggleDark}
              className="p-2 rounded-xl text-amber-300 hover:bg-white/15 transition-colors"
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

