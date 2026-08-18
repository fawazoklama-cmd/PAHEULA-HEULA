import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock, Users, ShieldAlert } from 'lucide-react';
import { VoteChoice } from '../types';

interface VotingPanelProps {
  winnerName: string | null;
  isAnsweringPlayer: boolean;
  hasVoted: boolean;
  myVote: VoteChoice | null;
  votingEndsAt: number | null;
  correctVotesCount: number;
  wrongVotesCount: number;
  totalEligibleVoters: number;
  onCastVote: (choice: VoteChoice) => void;
}

export const VotingPanel: React.FC<VotingPanelProps> = ({
  winnerName,
  isAnsweringPlayer,
  hasVoted,
  myVote,
  votingEndsAt,
  correctVotesCount,
  wrongVotesCount,
  totalEligibleVoters,
  onCastVote,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    if (!votingEndsAt) return;

    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((votingEndsAt - Date.now()) / 1000));
      setTimeLeft(remaining);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 200);
    return () => clearInterval(interval);
  }, [votingEndsAt]);

  const totalVoted = correctVotesCount + wrongVotesCount;
  const correctPercent = totalVoted > 0 ? Math.round((correctVotesCount / totalVoted) * 100) : 50;
  const wrongPercent = totalVoted > 0 ? Math.round((wrongVotesCount / totalVoted) * 100) : 50;

  return (
    <div className="w-full max-w-xl mx-auto p-6 rounded-3xl bg-white dark:bg-[#1a261d] border-2 border-[#2E7D32]/20 shadow-2xl">
      {/* Header & Circular Timer */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 text-[#2E7D32] dark:text-emerald-400">
          <Users className="w-5 h-5" />
          <span className="font-black text-sm uppercase tracking-wider">VOTING REALTIME</span>
        </div>
        
        {/* Circular Gold Timer Badge */}
        <div className="w-12 h-12 rounded-full border-3 border-[#D4A72C] flex items-center justify-center font-black text-lg text-[#D4A72C] bg-[#FFF8E7] dark:bg-stone-800 shadow-sm animate-pulse">
          {timeLeft}s
        </div>
      </div>

      {/* Subject Prompt */}
      <div className="my-5 text-center">
        <p className="text-xs uppercase tracking-widest text-[#795548] dark:text-amber-400/80 font-bold mb-1">
          PENILAIAN JAWABAN
        </p>
        <h3 className="text-xl sm:text-2xl font-black text-[#17221A] dark:text-white">
          Apakah jawaban <span className="text-[#2E7D32] dark:text-emerald-400 font-black underline decoration-[#D4A72C] decoration-4">{winnerName || 'Pemain'}</span> benar?
        </h3>
      </div>

      {/* Answering Player Notice */}
      {isAnsweringPlayer ? (
        <div className="p-4 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800/80 border-2 border-[#D4A72C] flex items-center gap-3 text-stone-900 dark:text-stone-100 my-4 shadow-sm">
          <ShieldAlert className="w-6 h-6 flex-shrink-0 text-[#D4A72C]" />
          <div className="text-xs sm:text-sm font-medium">
            <strong>Kamu sedang menjawab!</strong> Kamu tidak dapat memberikan voting untuk jawabanmu sendiri. Dengarkan keputusan bersama dari teman-temanmu.
          </div>
        </div>
      ) : (
        /* Action Buttons */
        <div className="grid grid-cols-2 gap-3 sm:gap-4 my-5">
          <button
            type="button"
            onClick={() => onCastVote('correct')}
            disabled={hasVoted}
            className={`py-4 px-4 rounded-2xl font-black flex flex-col items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
              hasVoted && myVote === 'correct'
                ? 'bg-green-600 text-white ring-4 ring-green-300 dark:ring-green-800 scale-102 shadow-lg'
                : hasVoted
                ? 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed opacity-50'
                : 'bg-white dark:bg-stone-800 border-2 border-green-500 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 shadow-md active:scale-95'
            }`}
          >
            <span className="text-3xl">🟢</span>
            <span className="text-base sm:text-lg uppercase tracking-wider font-black">BENAR</span>
          </button>

          <button
            type="button"
            onClick={() => onCastVote('wrong')}
            disabled={hasVoted}
            className={`py-4 px-4 rounded-2xl font-black flex flex-col items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
              hasVoted && myVote === 'wrong'
                ? 'bg-red-600 text-white ring-4 ring-red-300 dark:ring-red-800 scale-102 shadow-lg'
                : hasVoted
                ? 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed opacity-50'
                : 'bg-white dark:bg-stone-800 border-2 border-red-500 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 shadow-md active:scale-95'
            }`}
          >
            <span className="text-3xl">🔴</span>
            <span className="text-base sm:text-lg uppercase tracking-wider font-black">SALAH</span>
          </button>
        </div>
      )}

      {/* Has Voted Status */}
      {!isAnsweringPlayer && hasVoted && (
        <p className="text-center text-xs font-bold text-[#2E7D32] dark:text-emerald-400 my-2">
          ✓ Pilihanmu tercatat ({myVote === 'correct' ? 'BENAR' : 'SALAH'}). Menunggu hasil akhir...
        </p>
      )}

      {/* Live Vote Progress Bar */}
      <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800">
        <div className="flex justify-between text-xs font-black mb-2">
          <span className="text-green-700 dark:text-green-400 flex items-center gap-1">
            🟢 Benar: {correctVotesCount} suara
          </span>
          <span className="text-stone-500 dark:text-stone-400">
            {totalVoted} / {Math.max(totalVoted, totalEligibleVoters)} memilih
          </span>
          <span className="text-red-700 dark:text-red-400 flex items-center gap-1">
            🔴 Salah: {wrongVotesCount} suara
          </span>
        </div>

        <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-stone-200 dark:bg-stone-800">
          <div
            className="h-full bg-green-500 transition-all duration-300"
            style={{ width: `${totalVoted === 0 ? 50 : correctPercent}%` }}
          />
          <div
            className="h-full bg-red-500 transition-all duration-300"
            style={{ width: `${totalVoted === 0 ? 50 : wrongPercent}%` }}
          />
        </div>
        <p className="text-[11px] text-center text-stone-500 dark:text-stone-400 mt-2 font-medium">
          Hasil voting ditentukan otomatis berdasarkan suara mayoritas pemain.
        </p>
      </div>
    </div>
  );
};

