import React, { useState } from 'react';
import { Copy, Check, Share2, Play, Sliders, Users, Crown, Shield, LogOut } from 'lucide-react';
import { Room, Player } from '../types';
import { PlayerList } from '../components/PlayerList';
import { VibrantGeometricDiamond } from '../components/SundaOrnaments';
import { copyToClipboard } from '../utils/clipboard';

interface LobbyProps {
  room: Room;
  currentPlayerId: string;
  isAdmin: boolean;
  onStartGame: () => void;
  onOpenSettings: () => void;
  onKickPlayer: (targetPlayerId: string) => void;
  onLeaveRoom: () => void;
  onAddToast: (text: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

export const Lobby: React.FC<LobbyProps> = ({
  room,
  currentPlayerId,
  isAdmin,
  onStartGame,
  onOpenSettings,
  onKickPlayer,
  onLeaveRoom,
  onAddToast,
}) => {
  const [copied, setCopied] = useState(false);
  const playerList = Object.values(room.players);
  const currentCount = playerList.length;
  const maxPlayers = room.settings.maxPlayers;

  const handleCopyCode = async () => {
    const success = await copyToClipboard(room.code);
    if (success) {
      setCopied(true);
      onAddToast(`Kode arena ${room.code} berhasil disalin!`, 'success');
      setTimeout(() => setCopied(false), 2500);
    } else {
      onAddToast(`Kode arena: ${room.code}`, 'info');
    }
  };

  const handleShareLink = async () => {
    const url = `${window.location.origin}?room=${room.code}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Main Kuis PAHEULA-HEULA',
          text: `Ayo gabung arena kuis PAHEULA-HEULA bersama saya! Kode: ${room.code}`,
          url,
        });
      } catch (err: unknown) {
        // User aborted share sheet or unsupported, copy fallback
        if ((err as Error)?.name !== 'AbortError') {
          const success = await copyToClipboard(url);
          if (success) {
            onAddToast('Tautan arena berhasil disalin!', 'success');
          }
        }
      }
    } else {
      const success = await copyToClipboard(url);
      if (success) {
        onAddToast('Tautan arena berhasil disalin!', 'success');
      }
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] p-4 sm:p-6 flex flex-col justify-between">
      <VibrantGeometricDiamond />

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        {/* Room Code Showcase Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152B1F] border-2 border-[#D4A228]/40 border-b-4 border-b-[#0F3F28] shadow-xl text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#D4A228]/15 text-[#D4A228] text-xs font-black uppercase tracking-wider mb-3">
            <Crown className="w-4 h-4 text-[#D4A228]" />
            <span>Lobby Arena</span>
          </div>

          <h1 className="text-xs uppercase font-black tracking-widest text-stone-500 dark:text-stone-400 mb-1">
            Kode Arena Anda
          </h1>
          <div className="text-5xl sm:text-7xl font-black font-mono tracking-widest text-[#0F3F28] dark:text-[#E5B83B] my-2">
            {room.code}
          </div>

          <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto mb-6 font-medium">
            Bagikan kode atau tautan ini kepada teman untuk berkumpul di arena.
          </p>

          <div className="flex items-center justify-center gap-3 max-w-xs mx-auto">
            <button
              onClick={handleCopyCode}
              className="flex-1 py-3 px-4 rounded-2xl bg-[#0F3F28] hover:bg-[#165737] text-[#FFF8E7] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-md border border-[#D4A228]/30 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#E5B83B]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tersalin!' : 'Salin Kode'}</span>
            </button>

            <button
              onClick={handleShareLink}
              className="flex-1 py-3 px-4 rounded-2xl bg-[#D4A228] hover:bg-[#E5B83B] text-[#0C1811] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-md cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Bagikan</span>
            </button>
          </div>
        </div>

        {/* Players & Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Players List (2 cols on desktop) */}
          <div className="md:col-span-2">
            <PlayerList
              players={room.players}
              adminId={room.adminId}
              currentPlayerId={currentPlayerId}
              isAdmin={isAdmin}
              onKickPlayer={onKickPlayer}
            />
          </div>

          {/* Quick Settings Overview (1 col) */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 border-b-4 border-b-[#795548] shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200 dark:border-stone-800">
                <span className="text-xs font-black uppercase tracking-wider text-[#17221A] dark:text-stone-300">
                  Pengaturan
                </span>
                {isAdmin && (
                  <button
                    onClick={onOpenSettings}
                    className="text-[11px] font-bold text-[#2E7D32] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    Ubah
                  </button>
                )}
              </div>

              <div className="space-y-2.5 text-xs text-stone-600 dark:text-stone-300">
                <div className="flex justify-between">
                  <span className="font-medium">Pemain:</span>
                  <strong className="font-black font-mono text-[#2E7D32] dark:text-emerald-400">
                    {currentCount} / {maxPlayers}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Poin Benar:</span>
                  <strong className="font-black text-[#2E7D32] dark:text-emerald-400">
                    +{room.settings.scoreCorrect}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Poin Salah:</span>
                  <strong className="font-black text-rose-600 dark:text-rose-400">
                    {room.settings.wrongScoreEnabled ? `-${room.settings.scoreWrong}` : '0 (Mati)'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Durasi Voting:</span>
                  <strong className="font-black">{room.settings.votingDuration}s</strong>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800">
              <button
                onClick={onLeaveRoom}
                className="w-full py-2 px-3 rounded-xl text-stone-500 hover:text-rose-600 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar dari Room</span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Bottom Bar */}
        <div className="p-5 rounded-3xl bg-white dark:bg-[#1a261d] border-2 border-[#2E7D32]/20 shadow-xl text-center">
          {isAdmin ? (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-xs font-black text-[#D4A72C] flex items-center gap-1 uppercase tracking-wider">
                  <Shield className="w-4 h-4" /> Anda adalah Admin Room
                </span>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                  {currentCount < 2
                    ? 'Menunggu minimal 1 pemain lain untuk memulai...'
                    : 'Semua siap! Klik Mulai Game untuk mengaktifkan bel.'}
                </p>
              </div>

              <button
                onClick={onStartGame}
                className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#2E7D32]/30 transition-all cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>MULAI GAME</span>
              </button>
            </div>
          ) : (
            <div className="py-2 flex items-center justify-center gap-2 text-stone-600 dark:text-stone-300 text-xs sm:text-sm font-bold animate-pulse">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-ping" />
              <span>Menunggu admin memulai permainan... Bersiaplah!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

