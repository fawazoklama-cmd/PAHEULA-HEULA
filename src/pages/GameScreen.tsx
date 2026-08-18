import React from 'react';
import { Room, Player, VoteChoice } from '../types';
import { BuzzerButton } from '../components/BuzzerButton';
import { VotingPanel } from '../components/VotingPanel';
import { Leaderboard } from '../components/Leaderboard';
import { PlayerList } from '../components/PlayerList';
import { WinnerOverlay } from '../components/WinnerOverlay';
import { AdminPanel } from '../components/AdminPanel';
import { Countdown } from '../components/Countdown';
import { VibrantGeometricDiamond } from '../components/SundaOrnaments';
import { Sparkles, Trophy, Bell, Shield, Users } from 'lucide-react';

interface GameScreenProps {
  room: Room;
  currentPlayerId: string;
  isAdmin: boolean;
  onBuzz: () => void;
  onCastVote: (choice: VoteChoice) => void;
  onStartVoting: () => void;
  onNextRound: () => void;
  onResetBuzzer: () => void;
  onPauseGame: () => void;
  onResumeGame: () => void;
  onEndGame: () => void;
  onResetScores: () => void;
  onOpenSettings: () => void;
  onKickPlayer?: (targetId: string) => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  room,
  currentPlayerId,
  isAdmin,
  onBuzz,
  onCastVote,
  onStartVoting,
  onNextRound,
  onResetBuzzer,
  onPauseGame,
  onResumeGame,
  onEndGame,
  onResetScores,
  onOpenSettings,
  onKickPlayer,
}) => {
  const currentRound = room.currentRound;
  const me = room.players[currentPlayerId];
  const isWinner = currentRound.winnerPlayerId === currentPlayerId;
  const isAnswering = currentRound.status === 'answering';
  const isVoting = currentRound.status === 'voting';
  const isVoteResult = currentRound.status === 'vote_result';
  const isBuzzerActive = currentRound.status === 'buzzer_active';
  const isCountdown = currentRound.status === 'countdown';
  const hasVoted = Boolean(currentRound.votes[currentPlayerId]);
  const myVote = currentRound.votes[currentPlayerId] || null;

  const totalEligibleVoters = (Object.values(room.players || {}) as Player[]).filter(
    (p) => p.isOnline && p.id !== currentRound.winnerPlayerId
  ).length;

  return (
    <div className="relative min-h-[calc(100vh-5rem)] p-3 sm:p-6 flex flex-col justify-between max-w-7xl mx-auto w-full">
      {/* Top Game Stage Status Bar */}
      <div className="relative z-10 w-full mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl bg-white dark:bg-[#1a261d] border border-stone-200 dark:border-stone-800 shadow-sm">
          {/* Round & Mode Indicator */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-1.5 rounded-2xl bg-[#2E7D32] text-white font-black text-xs uppercase tracking-wider shadow-sm">
              RONDE {currentRound.roundNumber}
            </div>
            <div className="text-xs font-mono font-bold text-stone-500 dark:text-stone-400">
              Room: <span className="text-[#2E7D32] dark:text-emerald-400 font-black">{room.code}</span>
            </div>
          </div>

          {/* Current Game Phase Badge */}
          <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-3 py-1.5 rounded-full">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                room.status === 'paused'
                  ? 'bg-amber-500'
                  : isVoting
                  ? 'bg-[#6EB4FF] animate-pulse'
                  : isBuzzerActive
                  ? 'bg-green-500 animate-ping'
                  : 'bg-[#D4A72C]'
              }`}
            />
            <span className="text-xs font-black uppercase text-[#17221A] dark:text-[#FFF8E7] tracking-wider">
              {room.status === 'paused'
                ? 'Game Dijeda'
                : isCountdown
                ? 'Hitungan Mundur'
                : isBuzzerActive
                ? 'Bel Aktif'
                : isAnswering
                ? 'Pemain Menjawab'
                : isVoting
                ? 'Voting Berlangsung'
                : isVoteResult
                ? 'Hasil Penilaian'
                : 'Game Berlangsung'}
            </span>
          </div>

          {/* Current Player's Score Chip */}
          {me && (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-[#FFF8E7] dark:bg-stone-800 border border-[#D4A72C]/40 text-xs">
              <span className="font-bold text-[#17221A] dark:text-stone-200 truncate max-w-[100px]">
                {me.name}
              </span>
              <span className="font-mono font-black text-[#2E7D32] dark:text-emerald-400 text-sm">
                {me.score} poin
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3-Column Vibrant Arena Layout */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-6">
        {/* Left Column: Leaderboard (3 cols on lg, 4 on xl) */}
        <div className="lg:col-span-3 xl:col-span-3 order-2 lg:order-1">
          <Leaderboard
            players={room.players}
            currentPlayerId={currentPlayerId}
          />
        </div>

        {/* Center Stage Arena (6 cols on lg) */}
        <div className="lg:col-span-6 xl:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center min-h-[460px] p-6 sm:p-8 rounded-[40px] bg-white dark:bg-[#1a261d] border-2 border-[#2E7D32]/15 shadow-xl relative overflow-hidden">
          {/* Subtle Geometric Diamond Background Ornament */}
          <VibrantGeometricDiamond />

          {/* Phase 1: Countdown */}
          {isCountdown && <Countdown />}

          {/* Phase 2: Buzzer Active or Waiting */}
          {(isBuzzerActive || (!isVoting && !isVoteResult && !isAnswering && !isCountdown)) && (
            <BuzzerButton
              status={currentRound.buzzerStatus}
              winnerName={currentRound.winnerName}
              isMyTurn={isWinner}
              onBuzz={onBuzz}
              disabled={room.status === 'paused'}
            />
          )}

          {/* Phase 3: Answering Spotlight */}
          {isAnswering && (
            <WinnerOverlay
              status={currentRound.status}
              winnerName={currentRound.winnerName}
              isMyTurn={isWinner}
              voteResult={currentRound.voteResult}
              scoreDelta={currentRound.scoreDelta}
              correctVotes={currentRound.correctVotesCount}
              wrongVotes={currentRound.wrongVotesCount}
              isAdmin={isAdmin}
              onStartVoting={onStartVoting}
            />
          )}

          {/* Phase 4: Voting Panel */}
          {isVoting && (
            <VotingPanel
              winnerName={currentRound.winnerName}
              isAnsweringPlayer={isWinner}
              hasVoted={hasVoted}
              myVote={myVote}
              votingEndsAt={currentRound.votingEndsAt}
              correctVotesCount={currentRound.correctVotesCount}
              wrongVotesCount={currentRound.wrongVotesCount}
              totalEligibleVoters={totalEligibleVoters}
              onCastVote={onCastVote}
            />
          )}

          {/* Phase 5: Vote Result Banner */}
          {isVoteResult && (
            <div className="w-full flex flex-col items-center">
              <WinnerOverlay
                status={currentRound.status}
                winnerName={currentRound.winnerName}
                isMyTurn={isWinner}
                voteResult={currentRound.voteResult}
                scoreDelta={currentRound.scoreDelta}
                correctVotes={currentRound.correctVotesCount}
                wrongVotes={currentRound.wrongVotesCount}
                isAdmin={isAdmin}
              />

              {isAdmin && (
                <button
                  onClick={onNextRound}
                  className="mt-4 py-3.5 px-8 rounded-2xl bg-[#2E7D32] hover:bg-emerald-700 active:scale-95 text-white font-black text-sm uppercase tracking-wider shadow-xl transition-all cursor-pointer"
                >
                  Mulai Ronde Berikutnya ➔
                </button>
              )}
            </div>
          )}

          {/* Paused Overlay */}
          {room.status === 'paused' && (
            <WinnerOverlay
              status="paused"
              winnerName={null}
              isMyTurn={false}
              voteResult={null}
              scoreDelta={0}
              correctVotes={0}
              wrongVotes={0}
              isAdmin={isAdmin}
            />
          )}
        </div>

        {/* Right Column: Player List (3 cols on lg) */}
        <div className="lg:col-span-3 xl:col-span-3 order-3 space-y-4">
          <PlayerList
            players={room.players}
            adminId={room.adminId}
            currentPlayerId={currentPlayerId}
            isAdmin={isAdmin}
            onKickPlayer={onKickPlayer}
          />
        </div>
      </div>

      {/* Admin Technical Control Panel at bottom */}
      {isAdmin && (
        <div className="relative z-10 w-full mt-2">
          <AdminPanel
            status={room.status}
            currentRound={currentRound.roundNumber}
            onNextRound={onNextRound}
            onResetBuzzer={onResetBuzzer}
            onPauseGame={onPauseGame}
            onResumeGame={onResumeGame}
            onEndGame={onEndGame}
            onResetScores={onResetScores}
            onOpenSettings={onOpenSettings}
          />
        </div>
      )}
    </div>
  );
};

