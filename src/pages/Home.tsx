import React from 'react';
import { PlusCircle, LogIn, Zap, Bell, Users, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { VibrantGeometricDiamond, SundaMountainSilhouette, SundaDivider } from '../components/SundaOrnaments';
import { SavedSession } from '../utils/storage';

interface HomeProps {
  onNavigateCreate: () => void;
  onNavigateJoin: () => void;
  savedSession: SavedSession | null;
  onResumeSession: () => void;
  onClearSession: () => void;
}

export const Home: React.FC<HomeProps> = ({
  onNavigateCreate,
  onNavigateJoin,
  savedSession,
  onResumeSession,
  onClearSession,
}) => {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden bg-[#FBF8EE] dark:bg-[#0C1811] transition-colors duration-200">
      <VibrantGeometricDiamond />

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 sm:py-12 text-center my-auto w-full">
        {/* Reconnect Session Banner if exists */}
        {savedSession && (
          <div className="mb-8 p-4 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-[#D4A228] max-w-md mx-auto flex items-center justify-between gap-3 shadow-xl">
            <div className="text-left">
              <span className="text-[10px] font-black text-[#D4A228] uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Sesi Aktif Ditemukan
              </span>
              <p className="text-sm font-black text-[#102217] dark:text-[#FFF8E7]">
                Arena <span className="font-mono text-[#0F3F28] dark:text-emerald-400 font-black tracking-wider text-base">{savedSession.roomCode}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onResumeSession}
                className="px-4 py-2 rounded-2xl bg-[#0F3F28] hover:bg-[#165737] text-[#FFF8E7] text-xs font-black uppercase tracking-wider shadow-md transition-colors cursor-pointer border border-[#D4A228]/40"
              >
                Masuk
              </button>
              <button
                onClick={onClearSession}
                className="p-2 rounded-2xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                title="Hapus Sesi"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Prominent Logo Emblem Display */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative group">
            {/* Ambient Gold & Forest Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4A228]/30 via-[#0F3F28]/20 to-[#D4A228]/40 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full p-1.5 bg-gradient-to-b from-[#E5B83B] via-[#0F3F28] to-[#082015] shadow-2xl transition-transform duration-300 group-hover:scale-105">
              <img
                src="/logo.png"
                alt="PAHEULA-HEULA Emblem Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full shadow-inner"
              />
            </div>
          </div>
        </div>

        {/* Hero Tagline & Description */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F3F28]/10 dark:bg-[#0F3F28]/40 border border-[#D4A228]/40 text-[#0F3F28] dark:text-[#E5B83B] text-xs font-black uppercase tracking-widest mb-3">
          <Bell className="w-3.5 h-3.5 text-[#D4A228]" />
          <span>Game Show Kuis Buzzer Realtime</span>
        </div>

        <h1 className="text-3xl sm:text-6xl font-black text-[#102217] dark:text-[#FFF8E7] tracking-tighter mb-2 uppercase drop-shadow-sm">
          PAHEULA-HEULA
        </h1>

        <p className="text-lg sm:text-2xl font-black text-[#0F3F28] dark:text-[#D4A228] italic mb-3">
          “Nu pangheulana, meunang kasempetan!”
        </p>

        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-lg mx-auto mb-8 font-medium leading-relaxed">
          Siapa cepat menekan bel, dia mendapat giliran menjawab! Penilaian ditentukan adil melalui voting realtime seluruh pemain.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-10">
          <button
            onClick={onNavigateCreate}
            className="w-full sm:w-1/2 py-4 px-6 rounded-3xl bg-[#0F3F28] hover:bg-[#165737] active:scale-95 text-[#FFF8E7] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#0F3F28]/30 border-2 border-[#D4A228] transition-all duration-150 group cursor-pointer"
          >
            <PlusCircle className="w-5 h-5 text-[#D4A228] group-hover:rotate-90 transition-transform" />
            <span>BUAT ROOM</span>
          </button>

          <button
            onClick={onNavigateJoin}
            className="w-full sm:w-1/2 py-4 px-6 rounded-3xl bg-[#D4A228] hover:bg-[#E5B83B] active:scale-95 text-[#0C1811] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#D4A228]/30 border-2 border-[#0F3F28]/30 transition-all duration-150 cursor-pointer"
          >
            <LogIn className="w-5 h-5 text-[#0C1811]" />
            <span>GABUNG ROOM</span>
          </button>
        </div>

        <SundaDivider />

        {/* 4 Feature Highlights matching Emblem theme */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto text-left mt-6">
          <div className="p-4 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-stone-200 dark:border-stone-800 border-b-4 border-b-[#0F3F28] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-[#0F3F28] dark:text-emerald-300 flex items-center justify-center font-bold mb-2">
              <Zap className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#102217] dark:text-[#FFF8E7]">⚡ Realtime</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Sinkronisasi instan tanpa reload antar perangkat.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-stone-200 dark:border-stone-800 border-b-4 border-b-[#D4A228] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-amber-100 dark:bg-amber-950 text-[#D4A228] flex items-center justify-center font-bold mb-2">
              <Bell className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#102217] dark:text-[#FFF8E7]">🔔 Bel Adil</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Sistem buzzer first-press akurat dan adil.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-stone-200 dark:border-stone-800 border-b-4 border-b-[#6EB4FF] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-blue-100 dark:bg-blue-950 text-[#6EB4FF] flex items-center justify-center font-bold mb-2">
              <Users className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#102217] dark:text-[#FFF8E7]">🗳️ Voting Bersama</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Hasil dinilai demokratis oleh seluruh pemain.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-stone-200 dark:border-stone-800 border-b-4 border-b-[#795548] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-stone-200 dark:bg-stone-800 text-[#795548] flex items-center justify-center font-bold mb-2">
              <Trophy className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#102217] dark:text-[#FFF8E7]">🏆 Score Live</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Peringkat klasemen otomatis terhitung live.
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Bottom Silhouette */}
      <footer className="relative z-10 text-center py-4 text-xs text-stone-500">
        <SundaMountainSilhouette className="text-[#0F3F28]" />
        <p className="mt-2 font-bold text-stone-400">PAHEULA-HEULA • Nu pangheulana, meunang kasempetan!</p>
      </footer>
    </div>
  );
};


