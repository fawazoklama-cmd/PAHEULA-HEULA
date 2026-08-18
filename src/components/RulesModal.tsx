import React from 'react';
import { X, Bell, Users, CheckCircle2, Trophy, Shield, HelpCircle } from 'lucide-react';
import { SundaDivider } from './SundaOrnaments';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white dark:bg-[#1a261d] rounded-3xl shadow-2xl border-2 border-[#D4A72C]/30 border-b-4 border-b-[#D4A72C] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-[#FFF8E7] dark:bg-stone-850">
          <div className="flex items-center gap-2 text-[#17221A] dark:text-[#FFF8E7] font-black text-sm uppercase tracking-wider">
            <HelpCircle className="w-5 h-5 text-[#2E7D32] dark:text-emerald-400" />
            <span>Panduan Kuis PAHEULA-HEULA</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-stone-800 dark:text-stone-200 text-xs sm:text-sm">
          <div className="text-center">
            <h4 className="font-black text-base sm:text-lg text-[#2E7D32] dark:text-emerald-400">
              “Nu pangheulana, meunang kasempetan!”
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
              Siapa cepat, dia mendapat giliran!
            </p>
          </div>

          <SundaDivider />

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800 border-2 border-[#D4A72C]/20">
              <div className="w-7 h-7 rounded-xl bg-[#D4A72C] text-stone-950 font-black flex items-center justify-center text-xs shrink-0">
                1
              </div>
              <div>
                <strong className="block text-[#17221A] dark:text-stone-100 mb-0.5 font-black uppercase text-xs">
                  Buat atau Gabung Room
                </strong>
                <span className="text-xs text-stone-600 dark:text-stone-300">
                  Masukkan nama Anda, buat room baru atau masukkan 6 digit Room Code untuk berkumpul bersama rekan Anda.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800 border-2 border-[#2E7D32]/20">
              <div className="w-7 h-7 rounded-xl bg-[#2E7D32] text-white font-black flex items-center justify-center text-xs shrink-0">
                2
              </div>
              <div>
                <strong className="block text-[#17221A] dark:text-stone-100 mb-0.5 font-black uppercase text-xs">
                  Pukul Bel Secepat Mungkin
                </strong>
                <span className="text-xs text-stone-600 dark:text-stone-300">
                  Saat bel aktif, pemain pertama yang menekan tombol bel emas/hijau akan mengunci arena dan berhak menjawab.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800 border-2 border-[#6EB4FF]/30">
              <div className="w-7 h-7 rounded-xl bg-[#6EB4FF] text-stone-950 font-black flex items-center justify-center text-xs shrink-0">
                3
              </div>
              <div>
                <strong className="block text-[#17221A] dark:text-stone-100 mb-0.5 font-black uppercase text-xs">
                  Voting Mayoritas Realtime
                </strong>
                <span className="text-xs text-stone-600 dark:text-stone-300">
                  Semua pemain lain menilai secara demokratis apakah jawaban 🟢 BENAR atau 🔴 SALAH. Penjawab tidak dapat menilai dirinya sendiri.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800 border-2 border-[#795548]/30">
              <div className="w-7 h-7 rounded-xl bg-[#795548] text-white font-black flex items-center justify-center text-xs shrink-0">
                4
              </div>
              <div>
                <strong className="block text-[#17221A] dark:text-stone-100 mb-0.5 font-black uppercase text-xs">
                  Kalkulasi Score Otomatis
                </strong>
                <span className="text-xs text-stone-600 dark:text-stone-300">
                  Suara terbanyak menentukan perolehan poin atau pengurangan poin secara instan.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 dark:border-stone-800 bg-[#FFF8E7] dark:bg-stone-850 text-center">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            Mengerti & Siap Bermain
          </button>
        </div>
      </div>
    </div>
  );
};

