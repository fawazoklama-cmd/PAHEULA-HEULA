import React, { useState } from 'react';
import { ArrowLeft, LogIn, KeyRound, User } from 'lucide-react';
import { VibrantGeometricDiamond } from '../components/SundaOrnaments';

interface JoinRoomProps {
  onBack: () => void;
  initialCode?: string;
  onJoinSuccess: (roomId: string, roomCode: string, playerId: string, playerName: string) => void;
}

export const JoinRoom: React.FC<JoinRoomProps> = ({ onBack, initialCode = '', onJoinSuccess }) => {
  const [playerName, setPlayerName] = useState('');
  const [roomCode, setRoomCode] = useState(initialCode.toUpperCase());
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = playerName.trim();
    const cleanCode = roomCode.trim().toUpperCase();

    if (!cleanName || cleanName.length < 2) {
      setErrorMsg('Nama wajib diisi minimal 2 karakter.');
      return;
    }

    if (!cleanCode || cleanCode.length !== 6) {
      setErrorMsg('Kode room harus terdiri dari 6 karakter.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      // Validate room existence and capacity
      const res = await fetch(`/api/rooms/${cleanCode}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Room tidak ditemukan.');
      }

      if (data.status === 'ended') {
        throw new Error('Permainan di room ini sudah berakhir.');
      }

      if (data.playerCount >= data.maxPlayers) {
        throw new Error('Room sudah penuh.');
      }

      // Generate a new temporary playerId for this player
      const playerId = 'p_' + Math.random().toString(36).substring(2, 9);
      onJoinSuccess(data.roomId, data.code, playerId, cleanName);
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal bergabung ke room.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
      <VibrantGeometricDiamond />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-[#1a261d] rounded-3xl shadow-2xl border-2 border-[#D4A72C]/25 border-b-4 border-b-[#D4A72C] p-6 sm:p-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-[#2E7D32] dark:hover:text-emerald-300 mb-4 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A72C]/10 text-[#D4A72C] flex items-center justify-center mx-auto mb-2 font-black">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-[#17221A] dark:text-[#FFF8E7] uppercase tracking-tight">
            Gabung Room
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 font-medium">
            Masukkan kode 6 digit untuk bergabung ke arena kuis.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Player Name */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300 mb-1.5">
              Nama Anda
            </label>
            <div className="relative">
              <input
                type="text"
                required
                maxLength={20}
                placeholder="Contoh: Andi"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#17221A] dark:text-[#FFF8E7] font-bold focus:border-[#D4A72C] focus:outline-none"
              />
              <User className="w-5 h-5 text-stone-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Room Code */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300 mb-1.5">
              Room Code
            </label>
            <div className="relative">
              <input
                type="text"
                required
                maxLength={6}
                placeholder="PAH123"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-[#17221A] dark:text-[#FFF8E7] font-mono font-black tracking-widest text-lg uppercase focus:border-[#D4A72C] focus:outline-none text-center"
              />
              <KeyRound className="w-5 h-5 text-[#D4A72C] absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-4 rounded-2xl bg-[#D4A72C] hover:bg-amber-500 active:scale-95 text-stone-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#D4A72C]/25 transition-all duration-150 disabled:opacity-50 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>{isLoading ? 'Menghubungkan...' : 'GABUNG SEKARANG'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

