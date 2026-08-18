import React, { useState } from 'react';
import { X, Sliders, Check } from 'lucide-react';
import { RoomSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: RoomSettings;
  onSave: (newSettings: Partial<RoomSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentSettings,
  onSave,
}) => {
  const [scoreCorrect, setScoreCorrect] = useState(currentSettings.scoreCorrect);
  const [scoreWrong, setScoreWrong] = useState(currentSettings.scoreWrong);
  const [wrongScoreEnabled, setWrongScoreEnabled] = useState(currentSettings.wrongScoreEnabled);
  const [votingDuration, setVotingDuration] = useState(currentSettings.votingDuration);
  const [maxPlayers, setMaxPlayers] = useState(currentSettings.maxPlayers);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      scoreCorrect: Number(scoreCorrect),
      scoreWrong: Number(scoreWrong),
      wrongScoreEnabled,
      votingDuration: Number(votingDuration),
      maxPlayers: Number(maxPlayers),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#1a261d] rounded-3xl shadow-2xl border-2 border-[#2E7D32]/30 border-b-4 border-b-[#2E7D32] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-[#FFF8E7] dark:bg-stone-850">
          <div className="flex items-center gap-2 text-[#17221A] dark:text-[#FFF8E7] font-black text-sm uppercase tracking-wider">
            <Sliders className="w-5 h-5 text-[#2E7D32] dark:text-emerald-400" />
            <span>Pengaturan Arena</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Score Benar */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300 mb-1">
              Score Jawaban Benar (+)
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={scoreCorrect}
              onChange={(e) => setScoreCorrect(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#17221A] dark:text-[#FFF8E7] font-bold focus:border-[#2E7D32] focus:outline-none"
            />
          </div>

          {/* Score Salah ON/OFF & Value */}
          <div className="p-3.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300">
                Pengurangan Score Salah
              </span>
              <button
                type="button"
                onClick={() => setWrongScoreEnabled(!wrongScoreEnabled)}
                className={`px-3.5 py-1 rounded-full text-xs font-black uppercase transition-colors cursor-pointer ${
                  wrongScoreEnabled
                    ? 'bg-[#2E7D32] text-white'
                    : 'bg-stone-300 dark:bg-stone-700 text-stone-600 dark:text-stone-300'
                }`}
              >
                {wrongScoreEnabled ? 'AKTIF' : 'NONAKTIF'}
              </button>
            </div>

            {wrongScoreEnabled && (
              <div>
                <label className="block text-[11px] font-bold text-stone-500 mb-1">
                  Poin dikurangi jika jawaban salah (-)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={scoreWrong}
                  onChange={(e) => setScoreWrong(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-[#17221A] dark:text-[#FFF8E7] font-bold"
                />
              </div>
            )}
          </div>

          {/* Durasi Voting */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300 mb-1.5">
              Durasi Voting Jawaban
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 15, 20].map((sec) => (
                <button
                  type="button"
                  key={sec}
                  onClick={() => setVotingDuration(sec)}
                  className={`py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                    votingDuration === sec
                      ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                      : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-[#2E7D32]'
                  }`}
                >
                  {sec} detik
                </button>
              ))}
            </div>
          </div>

          {/* Maksimal Pemain */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300 mb-1.5">
              Kapasitas Maksimal Pemain
            </label>
            <div className="grid grid-cols-6 gap-1.5">
              {[5, 10, 15, 20, 30, 50].map((count) => (
                <button
                  type="button"
                  key={count}
                  onClick={() => setMaxPlayers(count)}
                  className={`py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                    maxPlayers === count
                      ? 'bg-[#D4A72C] text-stone-950 border-[#D4A72C]'
                      : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-[#D4A72C]'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border-2 border-stone-300 dark:border-stone-700 text-[#17221A] dark:text-stone-300 font-bold text-xs uppercase hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

