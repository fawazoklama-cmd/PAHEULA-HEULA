import React from 'react';
import { Sparkles, CheckCircle2, XCircle, Scale, Pause, Play } from 'lucide-react';
import { GameStatus } from '../types';

interface WinnerOverlayProps {
  status: GameStatus;
  winnerName: string | null;
  isMyTurn: boolean;
  voteResult: 'correct' | 'wrong' | 'draw' | null;
  scoreDelta: number;
  correctVotes: number;
  wrongVotes: number;
  isAdmin: boolean;
  onStartVoting?: () => void;
}

export const WinnerOverlay: React.FC<WinnerOverlayProps> = ({
  status,
  winnerName,
  isMyTurn,
  voteResult,
  scoreDelta,
  correctVotes,
  wrongVotes,
  isAdmin,
  onStartVoting,
}) => {
  if (status === 'paused') {
    return (
      <div className="w-full p-4 rounded-3xl bg-amber-500/20 border-2 border-amber-500 text-center my-4 animate-pulse">
        <div className="flex items-center justify-center gap-2 text-amber-800 dark:text-amber-200 font-black text-lg">
          <Pause className="w-6 h-6" />
          <span>GAME DIJEDA</span>
        </div>
        <p className="text-xs text-amber-700 dark:text-amber-300 mt-1 font-medium">
          Menunggu admin melanjutkan permainan...
        </p>
      </div>
    );
  }

  if (status === 'answering' && winnerName) {
    return (
      <div className="w-full max-w-xl mx-auto my-4 space-y-3">
        {/* Top Floating Pill */}
        <div className="flex justify-center">
          <div className="bg-[#2E7D32] text-white px-8 py-2.5 rounded-full font-black text-sm sm:text-base shadow-lg uppercase tracking-wider flex items-center gap-2 border-2 border-white/20 animate-bounce">
            <Sparkles className="w-5 h-5 text-[#D4A72C]" />
            <span>{isMyTurn ? 'KAMU TERCEPAT!' : `${winnerName} TERCEPAT!`}</span>
          </div>
        </div>

        {/* Bottom Answering Card */}
        <div className="bg-[#17221A] rounded-3xl p-5 sm:p-6 text-white shadow-2xl border-t-4 border-[#2E7D32] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#2E7D32] text-[#FFF8E7] font-black text-xl flex items-center justify-center shadow-md flex-shrink-0">
              {winnerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="font-black text-lg text-white leading-tight">
                {isMyTurn ? 'Giliranmu Menjawab!' : `${winnerName} Sedang Menjawab`}
              </h4>
              <p className="text-xs text-stone-300 font-medium mt-0.5">
                {isMyTurn
                  ? 'Berikan jawabanmu secara lisan, lalu pemain lain akan voting.'
                  : 'Dengarkan jawaban lisan dan bersiaplah untuk memberikan voting.'}
              </p>
            </div>
          </div>

          {/* Start voting trigger (Automatic or Admin) */}
          {isAdmin && onStartVoting && (
            <button
              onClick={onStartVoting}
              className="px-5 py-2.5 rounded-2xl bg-[#D4A72C] hover:bg-amber-400 text-stone-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              <span>Mulai Voting</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (status === 'vote_result' && voteResult) {
    return (
      <div
        className={`w-full max-w-xl mx-auto p-6 rounded-3xl text-center shadow-2xl my-4 border-b-4 ${
          voteResult === 'correct'
            ? 'bg-[#2E7D32] text-white border-b-[#D4A72C]'
            : voteResult === 'wrong'
            ? 'bg-rose-700 text-white border-b-stone-900'
            : 'bg-[#795548] text-white border-b-[#D4A72C]'
        }`}
      >
        <div className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-black mb-2 uppercase">
          {voteResult === 'correct' && <CheckCircle2 className="w-7 h-7 text-[#D4A72C]" />}
          {voteResult === 'wrong' && <XCircle className="w-7 h-7 text-white" />}
          {voteResult === 'draw' && <Scale className="w-7 h-7 text-[#D4A72C]" />}

          <span>
            {voteResult === 'correct'
              ? 'JAWABAN DINILAI BENAR!'
              : voteResult === 'wrong'
              ? 'JAWABAN DINILAI SALAH!'
              : 'HASIL VOTING IMBANG!'}
          </span>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs font-bold my-2 bg-black/25 py-2 px-5 rounded-full max-w-xs mx-auto">
          <span>🟢 Benar: {correctVotes}</span>
          <span>•</span>
          <span>🔴 Salah: {wrongVotes}</span>
        </div>

        <div className="mt-3 text-lg sm:text-xl font-black font-mono">
          {scoreDelta > 0 && <span className="text-green-300">+{scoreDelta} POIN untuk {winnerName}</span>}
          {scoreDelta < 0 && <span className="text-rose-200">{scoreDelta} POIN untuk {winnerName}</span>}
          {scoreDelta === 0 && <span className="text-stone-200">Score {winnerName || 'pemain'} tidak berubah</span>}
        </div>
      </div>
    );
  }

  return null;
};

