import React from 'react';
import { PlusCircle, LogIn, Zap, Bell, Users, Trophy, RotateCcw } from 'lucide-react';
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
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden">
      <VibrantGeometricDiamond />

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 sm:py-12 text-center my-auto w-full">
        {/* Reconnect Session Banner if exists */}
        {savedSession && (
          <div className="mb-8 p-4 rounded-3xl bg-white dark:bg-[#1a261d] border-2 border-[#D4A72C] max-w-md mx-auto flex items-center justify-between gap-3 shadow-lg">
            <div className="text-left">
              <span className="text-[10px] font-black text-[#D4A72C] uppercase tracking-wider">
                Sesi Tersimpan
              </span>
              <p className="text-sm font-black text-[#17221A] dark:text-[#FFF8E7]">
                Room <span className="font-mono text-[#2E7D32] dark:text-emerald-400 font-black">{savedSession.roomCode}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onResumeSession}
                className="px-4 py-2 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow-md transition-colors cursor-pointer"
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

        {/* Hero Title & Identity */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2E7D32]/10 dark:bg-[#2E7D32]/20 border border-[#2E7D32]/30 text-[#2E7D32] dark:text-emerald-300 text-xs font-black uppercase tracking-widest mb-4">
          <Bell className="w-3.5 h-3.5 text-[#D4A72C]" />
          <span>Game Show Kuis Realtime</span>
        </div>

        <h1 className="text-4xl sm:text-7xl font-black text-[#17221A] dark:text-white tracking-tighter mb-2 uppercase">
          PAHEULA-HEULA
        </h1>

        <p className="text-xl sm:text-2xl font-black text-[#2E7D32] dark:text-[#D4A72C] italic mb-3">
          “Nu pangheulana, meunang kasempetan!”
        </p>

        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-xl mx-auto mb-8 font-medium">
          Siapa cepat menekan bel, dia mendapat giliran menjawab! Penilaian ditentukan adil melalui voting realtime seluruh pemain.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-10">
          <button
            onClick={onNavigateCreate}
            className="w-full sm:w-1/2 py-4 px-6 rounded-3xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#2E7D32]/25 transition-all duration-150 group cursor-pointer"
          >
            <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span>BUAT ROOM</span>
          </button>

          <button
            onClick={onNavigateJoin}
            className="w-full sm:w-1/2 py-4 px-6 rounded-3xl bg-[#D4A72C] hover:bg-amber-500 active:scale-95 text-stone-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#D4A72C]/25 transition-all duration-150 cursor-pointer"
          >
            <LogIn className="w-5 h-5" />
            <span>GABUNG ROOM</span>
          </button>
        </div>

        <SundaDivider />

        {/* 4 Feature Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto text-left mt-6">
          <div className="p-4 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#2E7D32] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-[#2E7D32] flex items-center justify-center font-bold mb-2">
              <Zap className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#17221A] dark:text-[#FFF8E7]">⚡ Realtime</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Sinkronisasi instan tanpa reload antar perangkat.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#D4A72C] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-amber-100 dark:bg-amber-950 text-[#D4A72C] flex items-center justify-center font-bold mb-2">
              <Bell className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#17221A] dark:text-[#FFF8E7]">🔔 Bel Adil</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Sistem buzzer first-press akurat dan adil.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#6EB4FF] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-blue-100 dark:bg-blue-950 text-[#6EB4FF] flex items-center justify-center font-bold mb-2">
              <Users className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#17221A] dark:text-[#FFF8E7]">🗳️ Voting Bersama</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Hasil dinilai demokratis oleh seluruh pemain.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#795548] shadow-sm">
            <div className="w-8 h-8 rounded-2xl bg-stone-200 dark:bg-stone-800 text-[#795548] flex items-center justify-center font-bold mb-2">
              <Trophy className="w-4 h-4" />
            </div>
            <h4 className="font-black text-xs sm:text-sm text-[#17221A] dark:text-[#FFF8E7]">🏆 Score Live</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Peringkat klasemen otomatis terhitung live.
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Bottom Silhouette */}
      <footer className="relative z-10 text-center py-4 text-xs text-stone-500">
        <SundaMountainSilhouette className="text-[#2E7D32]" />
        <p className="mt-2 font-bold text-stone-400">PAHEULA-HEULA • Nu pangheulana, meunang kasempetan!</p>
      </footer>
    </div>
  );
};

