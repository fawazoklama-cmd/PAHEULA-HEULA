import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { SettingsModal } from './components/SettingsModal';
import { RulesModal } from './components/RulesModal';
import { Home } from './pages/Home';
import { CreateRoom } from './pages/CreateRoom';
import { JoinRoom } from './pages/JoinRoom';
import { Lobby } from './pages/Lobby';
import { GameScreen } from './pages/GameScreen';
import { GameResult } from './pages/GameResult';
import { useGameSocket } from './hooks/useGameSocket';
import {
  SavedSession,
  getSavedSession,
  saveSession,
  clearSession,
  getSoundEnabled,
  setSoundEnabled,
  getVibrationEnabled,
  setVibrationEnabled,
  getTheme,
  setTheme,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState<'home' | 'create_room' | 'join_room' | 'lobby' | 'game' | 'result'>('home');
  const [roomId, setRoomId] = useState<string | null>(null);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [initialJoinCode, setInitialJoinCode] = useState<string>('');

  const [soundEnabled, setSoundState] = useState<boolean>(getSoundEnabled());
  const [vibrationEnabled, setVibrationState] = useState<boolean>(getVibrationEnabled());
  const [isDark, setIsDark] = useState<boolean>(getTheme() === 'dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [savedSession, setSavedSession] = useState<SavedSession | null>(getSavedSession());

  // Dark mode effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    }
  }, [isDark]);

  // Check URL params for room invite code
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('room');
    if (codeParam) {
      setInitialJoinCode(codeParam.toUpperCase().trim());
      setView('join_room');
    }
  }, []);

  const {
    room,
    connectionState,
    toasts,
    errorMsg,
    isKicked,
    buzz,
    castVote,
    startVoting,
    startGame,
    nextRound,
    resetBuzzer,
    pauseGame,
    resumeGame,
    endGame,
    resetScores,
    kickPlayer,
    updateSettings,
    addToast,
  } = useGameSocket(roomId, playerId, playerName);

  // Synchronize view with server room status
  useEffect(() => {
    if (!room || isKicked) return;

    if (room.status === 'lobby') {
      setView('lobby');
    } else if (room.status === 'ended') {
      setView('result');
    } else {
      setView('game');
    }
  }, [room?.status, isKicked]);

  // Handle kicked event
  useEffect(() => {
    if (isKicked) {
      clearSession();
      setSavedSession(null);
      setRoomId(null);
      setRoomCode(null);
      setView('home');
    }
  }, [isKicked]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundState(next);
    setSoundEnabled(next);
  };

  const handleToggleVibration = () => {
    const next = !vibrationEnabled;
    setVibrationState(next);
    setVibrationEnabled(next);
  };

  const handleToggleDark = () => {
    setIsDark((prev) => !prev);
  };

  const handleCreateSuccess = (
    rId: string,
    rCode: string,
    pId: string,
    pName: string,
    roomData: any
  ) => {
    setRoomId(rId);
    setRoomCode(rCode);
    setPlayerId(pId);
    setPlayerName(pName);

    const session: SavedSession = {
      roomId: rId,
      roomCode: rCode,
      playerId: pId,
      playerName: pName,
      isAdmin: true,
    };
    saveSession(session);
    setSavedSession(session);
    setView('lobby');
  };

  const handleJoinSuccess = (
    rId: string,
    rCode: string,
    pId: string,
    pName: string
  ) => {
    setRoomId(rId);
    setRoomCode(rCode);
    setPlayerId(pId);
    setPlayerName(pName);

    const session: SavedSession = {
      roomId: rId,
      roomCode: rCode,
      playerId: pId,
      playerName: pName,
      isAdmin: false,
    };
    saveSession(session);
    setSavedSession(session);
    setView('lobby');
  };

  const handleResumeSession = () => {
    const session = getSavedSession();
    if (session) {
      setRoomId(session.roomId);
      setRoomCode(session.roomCode);
      setPlayerId(session.playerId);
      setPlayerName(session.playerName);
      setView('lobby');
    }
  };

  const handleClearSession = () => {
    clearSession();
    setSavedSession(null);
  };

  const handleLeaveRoom = () => {
    clearSession();
    setSavedSession(null);
    setRoomId(null);
    setRoomCode(null);
    setPlayerId(null);
    setPlayerName(null);
    setView('home');
  };

  const isAdmin = Boolean(
    (playerId && room?.adminId === playerId) ||
    (playerId && room?.players[playerId]?.isAdmin)
  );

  return (
    <div className="min-h-screen bg-[#FFF8E7] dark:bg-[#17221A] text-stone-900 dark:text-stone-100 flex flex-col font-sans transition-colors duration-200 selection:bg-emerald-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        connectionState={roomId ? connectionState : undefined}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        vibrationEnabled={vibrationEnabled}
        onToggleVibration={handleToggleVibration}
        isDark={isDark}
        onToggleDark={handleToggleDark}
        onOpenRules={() => setIsRulesOpen(true)}
        onHomeClick={() => {
          if (!roomId || window.confirm('Kembali ke beranda? Sesi bermainmu akan tetap aktif.')) {
            setView('home');
          }
        }}
        roomCode={roomCode || undefined}
      />

      {/* Main Screen Views */}
      <div className="flex-1 flex flex-col">
        {view === 'home' && (
          <Home
            onNavigateCreate={() => setView('create_room')}
            onNavigateJoin={() => setView('join_room')}
            savedSession={savedSession}
            onResumeSession={handleResumeSession}
            onClearSession={handleClearSession}
          />
        )}

        {view === 'create_room' && (
          <CreateRoom
            onBack={() => setView('home')}
            onCreateSuccess={handleCreateSuccess}
          />
        )}

        {view === 'join_room' && (
          <JoinRoom
            initialCode={initialJoinCode}
            onBack={() => setView('home')}
            onJoinSuccess={handleJoinSuccess}
          />
        )}

        {view === 'lobby' && room && playerId && (
          <Lobby
            room={room}
            currentPlayerId={playerId}
            isAdmin={isAdmin}
            onStartGame={startGame}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onKickPlayer={kickPlayer}
            onLeaveRoom={handleLeaveRoom}
            onAddToast={addToast}
          />
        )}

        {view === 'game' && room && playerId && (
          <GameScreen
            room={room}
            currentPlayerId={playerId}
            isAdmin={isAdmin}
            onBuzz={buzz}
            onCastVote={castVote}
            onStartVoting={startVoting}
            onNextRound={nextRound}
            onResetBuzzer={resetBuzzer}
            onPauseGame={pauseGame}
            onResumeGame={resumeGame}
            onEndGame={endGame}
            onResetScores={resetScores}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}

        {view === 'result' && room && playerId && (
          <GameResult
            room={room}
            currentPlayerId={playerId}
            isAdmin={isAdmin}
            onPlayAgain={() => {
              resetScores();
              nextRound();
            }}
            onBackToHome={handleLeaveRoom}
          />
        )}
      </div>

      {/* Settings Modal (Admin) */}
      {room && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          currentSettings={room.settings}
          onSave={updateSettings}
        />
      )}

      {/* Rules & Guide Modal */}
      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />

      {/* Realtime Toast Notifications */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
