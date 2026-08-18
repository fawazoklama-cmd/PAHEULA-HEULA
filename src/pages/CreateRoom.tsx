import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Sliders, Shield } from 'lucide-react';
import { VibrantGeometricDiamond } from '../components/SundaOrnaments';
import { RoomSettings } from '../types';

interface CreateRoomProps {
  onBack: () => void;
  onCreateSuccess: (roomId: string, roomCode: string, playerId: string, playerName: string, room: any) => void;
}

export const CreateRoom: React.FC<CreateRoomProps> = ({ onBack, onCreateSuccess }) => {
  const [adminName, setAdminName] = useState('');
  const [scoreCorrect, setScoreCorrect] = useState(10);
  const [scoreWrong, setScoreWrong] = useState(5);
  const [wrongScoreEnabled, setWrongScoreEnabled] = useState(true);
  const [votingDuration, setVotingDuration] = useState(10);
  const [maxPlayers, setMaxPlayers] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminName.trim() || adminName.trim().length < 2) {
      setErrorMsg('Nama wajib diisi minimal 2 karakter.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const settings: RoomSettings = {
        scoreCorrect: Number(scoreCorrect),
        scoreWrong: Number(scoreWrong),
        wrongScoreEnabled,
        votingDuration: Number(votingDuration),
        maxPlayers: Number(maxPlayers),
      };

      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminName: adminName.trim(),
          settings,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal membuat room.');
      }

      onCreateSuccess(data.roomId, data.code, data.playerId, adminName.trim(), data.room);
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center p-4 bg-[#FBF8EE] dark:bg-[#0C1811] transition-colors duration-200">
      <VibrantGeometricDiamond />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-[#152B1F] rounded-3xl shadow-2xl border-2 border-[#D4A228]/40 border-b-4 border-b-[#0F3F28] p-6 sm:p-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-[#0F3F28] dark:hover:text-[#E5B83B] mb-4 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0F3F28]/10 text-[#0F3F28] dark:text-[#E5B83B] flex items-center justify-center mx-auto mb-2 font-black">
            <Sparkles className="w-6 h-6 text-[#D4A228]" />
          </div>
          <h2 className="text-2xl font-black text-[#102217] dark:text-[#FFF8E7] uppercase tracking-tight">
            Buat Arena Baru
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 font-medium">
            Anda akan otomatis menjadi Admin Room kuis ini.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Admin Name */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#102217] dark:text-stone-300 mb-1.5">
              Nama Anda (Admin)
            </label>
            <input
              type="text"
              required
              maxLength={20}
              placeholder="Contoh: Fawwaaz"
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#102217] dark:text-[#FFF8E7] font-bold focus:border-[#0F3F28] focus:outline-none"
            />
          </div>

          {/* Scores Customization */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-black uppercase text-[#102217] dark:text-stone-300 mb-1">
                Score Benar (+)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={scoreCorrect}
                onChange={(e) => setScoreCorrect(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#102217] dark:text-[#FFF8E7] font-black font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase text-[#102217] dark:text-stone-300 mb-1">
                Score Salah (-)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                disabled={!wrongScoreEnabled}
                value={scoreWrong}
                onChange={(e) => setScoreWrong(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#102217] dark:text-[#FFF8E7] font-black font-mono disabled:opacity-50"
              />
            </div>
          </div>

          {/* Score Salah ON/OFF Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
            <span className="text-xs font-bold text-[#102217] dark:text-stone-300">
              Pengurangan Poin Salah
            </span>
            <button
              type="button"
              onClick={() => setWrongScoreEnabled(!wrongScoreEnabled)}
              className={`px-4 py-1 rounded-full text-xs font-black uppercase transition-colors cursor-pointer ${
                wrongScoreEnabled
                  ? 'bg-[#0F3F28] text-white'
                  : 'bg-stone-300 dark:bg-stone-700 text-stone-600 dark:text-stone-300'
              }`}
            >
              {wrongScoreEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Voting Duration */}
          <div>
            <label className="block text-[11px] font-black uppercase text-[#102217] dark:text-stone-300 mb-1">
              Durasi Voting
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 15, 20].map((sec) => (
                <button
                  type="button"
                  key={sec}
                  onClick={() => setVotingDuration(sec)}
                  className={`py-2 rounded-2xl text-xs font-black font-mono border-2 transition-colors cursor-pointer ${
                    votingDuration === sec
                      ? 'bg-[#0F3F28] text-white border-[#0F3F28]'
                      : 'bg-stone-50 dark:bg-stone-800 text-[#102217] dark:text-stone-300 border-stone-200 dark:border-stone-700'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          {/* Max Players */}
          <div>
            <label className="block text-[11px] font-black uppercase text-[#102217] dark:text-stone-300 mb-1">
              Maksimal Pemain
            </label>
            <div className="grid grid-cols-6 gap-1.5">
              {[5, 10, 15, 20, 30, 50].map((count) => (
                <button
                  type="button"
                  key={count}
                  onClick={() => setMaxPlayers(count)}
                  className={`py-1.5 rounded-xl text-xs font-black font-mono border-2 transition-colors cursor-pointer ${
                    maxPlayers === count
                      ? 'bg-[#D4A228] text-stone-950 border-[#D4A228]'
                      : 'bg-stone-50 dark:bg-stone-800 text-[#102217] dark:text-stone-300 border-stone-200 dark:border-stone-700'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-4 rounded-2xl bg-[#0F3F28] hover:bg-[#165737] active:scale-95 text-[#FFF8E7] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#0F3F28]/30 border-2 border-[#D4A228] transition-all duration-150 disabled:opacity-50 cursor-pointer"
          >
            <Shield className="w-4 h-4 text-[#D4A228]" />
            <span>{isLoading ? 'Membuat Arena...' : 'BUAT ARENA SEKARANG'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

