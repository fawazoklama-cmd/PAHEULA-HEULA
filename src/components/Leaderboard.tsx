import React from 'react';
import { Trophy, Zap, Check, X } from 'lucide-react';
import { Player } from '../types';

interface LeaderboardProps {
  players: Record<string, Player>;
  currentPlayerId?: string | null;
  compact?: boolean;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  players,
  currentPlayerId,
  compact = false,
}) => {
  const playerList = (Object.values(players || {}) as Player[]);
  const sortedPlayers = [...playerList].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return b.buzzerWins - a.buzzerWins;
  });

  const getRankNumber = (index: number) => {
    if (index === 0) return <span className="text-xl font-black text-[#D4A72C]">1</span>;
    if (index === 1) return <span className="text-xl font-black text-stone-400">2</span>;
    if (index === 2) return <span className="text-xl font-black text-[#795548]">3</span>;
    return (
      <span className="text-base font-bold text-stone-500">
        {index + 1}
      </span>
    );
  };

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#D4A72C] p-5 shadow-sm">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 text-[#17221A] dark:text-[#FFF8E7] font-black text-base uppercase tracking-wider">
          <Trophy className="w-5 h-5 text-[#D4A72C]" />
          <span>🏆 Peringkat</span>
        </div>
        <span className="text-xs font-bold text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-full">
          {sortedPlayers.length} Pemain
        </span>
      </div>

      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {sortedPlayers.map((p, idx) => {
          const isMe = p.id === currentPlayerId;
          const isFirst = idx === 0;

          return (
            <div
              key={p.id}
              className={`flex items-center justify-between p-3 rounded-2xl transition-all duration-150 ${
                isFirst
                  ? 'bg-[#FFF8E7] dark:bg-stone-800/90 border-l-4 border-[#D4A72C] shadow-sm'
                  : isMe
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-l-4 border-[#2E7D32]'
                  : 'bg-stone-50/90 dark:bg-stone-800/40 hover:bg-stone-100/90'
              }`}
            >
              {/* Rank & Name */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex-shrink-0 flex items-center justify-center w-7">
                  {getRankNumber(idx)}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-[#17221A] dark:text-stone-100 truncate">
                      {p.name}
                    </span>
                    {isMe && (
                      <span className="px-1.5 py-0.5 text-[9px] font-black uppercase bg-[#2E7D32] text-white rounded">
                        Kamu
                      </span>
                    )}
                    {p.isAdmin && (
                      <span className="px-1.5 py-0.5 text-[9px] font-black uppercase bg-[#D4A72C] text-stone-950 rounded">
                        Admin
                      </span>
                    )}
                  </div>

                  {!compact && (
                    <div className="flex items-center gap-2 text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 font-medium">
                      <span className="flex items-center gap-0.5 text-[#2E7D32] dark:text-emerald-400">
                        <Check className="w-3 h-3" /> {p.correctCount}
                      </span>
                      <span className="flex items-center gap-0.5 text-rose-600 dark:text-rose-400">
                        <X className="w-3 h-3" /> {p.wrongCount}
                      </span>
                      <span className="flex items-center gap-0.5 text-[#D4A72C]">
                        <Zap className="w-3 h-3" /> {p.buzzerWins}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Score Value */}
              <div className="flex-shrink-0 text-right pl-2">
                <div className="text-lg font-black text-[#2E7D32] dark:text-emerald-400 font-mono leading-none">
                  {p.score}
                </div>
                <div className="text-[9px] text-stone-400 dark:text-stone-500 uppercase font-bold tracking-wider mt-0.5">
                  poin
                </div>
              </div>
            </div>
          );
        })}

        {sortedPlayers.length === 0 && (
          <p className="text-center text-xs text-stone-400 py-4">Belum ada pemain bergabung.</p>
        )}
      </div>
    </div>
  );
};

