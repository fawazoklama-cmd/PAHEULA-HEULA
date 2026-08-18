import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, RotateCcw, Home, Check, X, Zap, Users } from 'lucide-react';
import { Room, Player } from '../types';
import { VibrantGeometricDiamond, SundaDivider } from '../components/SundaOrnaments';

interface GameResultProps {
  room: Room;
  currentPlayerId: string;
  isAdmin: boolean;
  onPlayAgain: () => void;
  onBackToHome: () => void;
}

export const GameResult: React.FC<GameResultProps> = ({
  room,
  currentPlayerId,
  isAdmin,
  onPlayAgain,
  onBackToHome,
}) => {
  const playerList = (Object.values(room.players || {}) as Player[]);
  const sortedPlayers = [...playerList].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return b.buzzerWins - a.buzzerWins;
  });

  const winner = sortedPlayers[0] || null;

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2E7D32', '#D4A72C', '#6EB4FF', '#FFF8E7', '#795548'],
      });
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-5rem)] p-4 sm:p-8 flex flex-col justify-between">
      <VibrantGeometricDiamond />

      <div className="relative z-10 max-w-4xl mx-auto w-full text-center my-auto">
        {/* Title */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4A72C]/15 text-[#D4A72C] font-black text-xs uppercase tracking-wider mb-4 border border-[#D4A72C]/40">
          <Trophy className="w-4 h-4 text-[#D4A72C]" />
          <span>PERMAINAN SELESAI</span>
        </div>

        <h1 className="text-3xl sm:text-6xl font-black text-[#17221A] dark:text-[#FFF8E7] uppercase tracking-tight mb-2">
          Juara Kuis PAHEULA-HEULA
        </h1>

        {/* 1st Place Highlight */}
        {winner && (
          <div className="my-6 p-6 sm:p-8 rounded-3xl bg-[#2E7D32] text-white shadow-2xl max-w-md mx-auto border-4 border-[#D4A72C]">
            <div className="text-4xl sm:text-5xl mb-2">🏆</div>
            <span className="text-xs font-black uppercase tracking-widest text-[#D4A72C]">
              JUARA 1 TERBAIK
            </span>
            <h2 className="text-3xl sm:text-4xl font-black truncate my-1">
              {winner.name}
            </h2>
            <div className="text-2xl sm:text-3xl font-black font-mono mt-1 text-[#D4A72C]">
              {winner.score} POIN
            </div>
            {winner.id === currentPlayerId && (
              <span className="inline-block mt-3 px-4 py-1.5 bg-[#D4A72C] text-stone-950 text-xs font-black uppercase rounded-full tracking-wider">
                🎉 Selamat, Anda Pemenangnya!
              </span>
            )}
          </div>
        )}

        <SundaDivider title="Klasemen & Statistik Akhir" />

        {/* Full Stats Table */}
        <div className="rounded-3xl bg-white dark:bg-[#1a261d] border-2 border-[#2E7D32]/20 border-b-4 border-b-[#2E7D32] overflow-hidden shadow-xl mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#FFF8E7] dark:bg-stone-800 text-[#17221A] dark:text-stone-300 uppercase text-[11px] font-black tracking-wider border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="py-3.5 px-4">Peringkat</th>
                  <th className="py-3.5 px-4">Pemain</th>
                  <th className="py-3.5 px-4 text-center">Score</th>
                  <th className="py-3.5 px-4 text-center">Benar</th>
                  <th className="py-3.5 px-4 text-center">Salah</th>
                  <th className="py-3.5 px-4 text-center">Menang Bel</th>
                  <th className="py-3.5 px-4 text-center">Total Vote</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-800 dark:text-stone-200">
                {sortedPlayers.map((p, idx) => {
                  const isMe = p.id === currentPlayerId;

                  return (
                    <tr
                      key={p.id}
                      className={isMe ? 'bg-[#FFF8E7]/70 dark:bg-emerald-950/40 font-bold' : ''}
                    >
                      <td className="py-3.5 px-4 font-black">
                        {idx === 0 ? '🥇 1' : idx === 1 ? '🥈 2' : idx === 2 ? '🥉 3' : `${idx + 1}`}
                      </td>
                      <td className="py-3.5 px-4 font-bold flex items-center gap-1.5">
                        <span>{p.name}</span>
                        {isMe && (
                          <span className="text-[10px] font-black px-2 py-0.5 bg-[#2E7D32] text-white rounded-full uppercase">
                            Kamu
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-black text-[#2E7D32] dark:text-emerald-400">
                        {p.score}
                      </td>
                      <td className="py-3.5 px-4 text-center text-green-600 dark:text-green-400 font-bold font-mono">
                        {p.correctCount}
                      </td>
                      <td className="py-3.5 px-4 text-center text-rose-600 font-bold font-mono">
                        {p.wrongCount}
                      </td>
                      <td className="py-3.5 px-4 text-center text-[#D4A72C] font-bold font-mono">
                        {p.buzzerWins}
                      </td>
                      <td className="py-3.5 px-4 text-center text-stone-500 font-mono">
                        {p.totalVotes}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          {isAdmin && (
            <button
              onClick={onPlayAgain}
              className="w-full sm:w-1/2 py-3.5 px-6 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#2E7D32]/25 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Main Ronde Baru</span>
            </button>
          )}

          <button
            onClick={onBackToHome}
            className="w-full sm:w-1/2 py-3.5 px-6 rounded-2xl bg-[#D4A72C] hover:bg-amber-500 active:scale-95 text-stone-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
};
