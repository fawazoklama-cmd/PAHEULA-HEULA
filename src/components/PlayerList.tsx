import React from 'react';
import { Shield, UserX, Users } from 'lucide-react';
import { Player } from '../types';

interface PlayerListProps {
  players: Record<string, Player>;
  adminId: string;
  currentPlayerId?: string | null;
  isAdmin: boolean;
  onKickPlayer?: (targetPlayerId: string) => void;
}

const AVATAR_COLORS = [
  'bg-[#6EB4FF] text-white',
  'bg-[#D4A72C] text-stone-950',
  'bg-[#2E7D32] text-white',
  'bg-[#795548] text-white',
  'bg-indigo-500 text-white',
  'bg-rose-500 text-white',
  'bg-teal-500 text-white',
];

export const PlayerList: React.FC<PlayerListProps> = ({
  players,
  adminId,
  currentPlayerId,
  isAdmin,
  onKickPlayer,
}) => {
  const playerList = (Object.values(players || {}) as Player[]);

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#6EB4FF] p-5 shadow-sm">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 text-[#17221A] dark:text-[#FFF8E7] font-black text-base uppercase tracking-wider">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6EB4FF]" />
          <span>Pemain</span>
        </div>
        <span className="text-xs font-bold text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-full">
          {playerList.filter((p) => p.isOnline).length}/{playerList.length} Online
        </span>
      </div>

      <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
        {playerList.map((p, idx) => {
          const isPlayerAdmin = p.id === adminId || p.isAdmin;
          const isMe = p.id === currentPlayerId;
          const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];

          return (
            <div
              key={p.id}
              className="flex items-center justify-between p-2.5 rounded-2xl bg-stone-50/90 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800/60 hover:bg-stone-100/80 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Initial Avatar */}
                <div className={`relative flex-shrink-0 w-8 h-8 rounded-xl ${avatarColor} font-black text-xs flex items-center justify-center shadow-sm`}>
                  {p.name.charAt(0).toUpperCase()}
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-stone-900 ${
                      p.isOnline ? 'bg-green-500' : 'bg-stone-400'
                    }`}
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-bold text-[#17221A] dark:text-stone-100 truncate max-w-[120px]">
                      {p.name}
                    </span>
                    {isMe && (
                      <span className="text-[9px] font-black px-1.5 py-0.2 uppercase rounded bg-[#2E7D32] text-white">
                        Kamu
                      </span>
                    )}
                  </div>
                  {isPlayerAdmin && (
                    <div className="flex items-center gap-0.5 text-[10px] font-black text-[#D4A72C]">
                      <Shield className="w-2.5 h-2.5" />
                      <span>ADMIN</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Admin Kick Action */}
              {isAdmin && !isPlayerAdmin && onKickPlayer && (
                <button
                  onClick={() => onKickPlayer(p.id)}
                  className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                  title={`Keluarkan ${p.name}`}
                >
                  <UserX className="w-4 h-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

