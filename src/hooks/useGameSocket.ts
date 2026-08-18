import { useState, useEffect, useRef, useCallback } from 'react';
import { Room, ClientMessage, ServerMessage, VoteChoice, RoomSettings } from '../types';
import { playSound, triggerVibration } from '../utils/audio';
import { getSoundEnabled, getVibrationEnabled } from '../utils/storage';

export type ConnectionState = 'connected' | 'connecting' | 'disconnected';

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

export function useGameSocket(roomId: string | null, playerId: string | null, playerName: string | null) {
  const [room, setRoom] = useState<Room | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isKicked, setIsKicked] = useState<boolean>(false);

  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const prevRoundStatusRef = useRef<string | null>(null);
  const prevWinnerIdRef = useRef<string | null>(null);

  const addToast = useCallback((text: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-4), { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const connect = useCallback(() => {
    if (!roomId || !playerId) return;

    if (socketRef.current) {
      socketRef.current.close();
    }

    setConnectionState('connecting');

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;

    const ws = new WebSocket(wsUrl);
    socketRef.current = ws;

    ws.onopen = () => {
      setConnectionState('connected');
      setErrorMsg(null);

      // Send join room
      const joinMsg: ClientMessage = {
        type: 'join_room',
        roomId,
        playerId,
        payload: {
          playerName: playerName || 'Pemain',
          existingPlayerId: playerId,
        },
      };
      ws.send(JSON.stringify(joinMsg));
    };

    ws.onmessage = (event) => {
      try {
        const msg: ServerMessage = JSON.parse(event.data);
        const soundOn = getSoundEnabled();
        const vibrateOn = getVibrationEnabled();

        if (msg.type === 'room_state' && msg.room) {
          const updatedRoom = msg.room;
          const currentRound = updatedRoom.currentRound;

          // Detect state transitions for sounds and vibrations
          if (prevRoundStatusRef.current !== currentRound.status) {
            if (currentRound.status === 'countdown') {
              playSound('start', soundOn);
            } else if (currentRound.status === 'buzzer_active') {
              playSound('start', soundOn);
            } else if (currentRound.status === 'voting') {
              playSound('vote', soundOn);
              addToast('Voting dimulai! Tentukan pilihanmu.', 'info');
            } else if (currentRound.status === 'vote_result') {
              if (currentRound.voteResult === 'correct') {
                playSound('correct', soundOn);
                addToast(`Jawaban dinilai BENAR! (+${currentRound.scoreDelta} poin)`, 'success');
              } else if (currentRound.voteResult === 'wrong') {
                playSound('wrong', soundOn);
                addToast(`Jawaban dinilai SALAH! (${currentRound.scoreDelta} poin)`, 'warning');
              } else if (currentRound.voteResult === 'draw') {
                playSound('vote', soundOn);
                addToast('Hasil voting imbang! Score tidak berubah.', 'info');
              }
            } else if (currentRound.status === 'ended') {
              playSound('victory', soundOn);
            }
            prevRoundStatusRef.current = currentRound.status;
          }

          // Detect winner announcement
          if (currentRound.winnerPlayerId && currentRound.winnerPlayerId !== prevWinnerIdRef.current) {
            playSound('buzz', soundOn);
            if (currentRound.winnerPlayerId === playerId) {
              triggerVibration([200, 100, 200], vibrateOn);
              playSound('winner', soundOn);
              addToast('🎉 KAMU MENDAPATKAN GILIRAN! Silakan jawab pertanyaan.', 'success');
            } else {
              playSound('winner', soundOn);
              addToast(`🔔 ${currentRound.winnerName} mendapatkan giliran!`, 'info');
            }
            prevWinnerIdRef.current = currentRound.winnerPlayerId;
          } else if (!currentRound.winnerPlayerId) {
            prevWinnerIdRef.current = null;
          }

          if (msg.message) {
            addToast(msg.message, 'info');
          }

          setRoom(updatedRoom);
        } else if (msg.type === 'kicked') {
          setIsKicked(true);
          setErrorMsg('Kamu telah dikeluarkan dari room oleh admin.');
          addToast('Kamu telah dikeluarkan dari room oleh admin.', 'error');
          ws.close();
        } else if (msg.type === 'error') {
          setErrorMsg(msg.message || 'Terjadi kesalahan.');
          addToast(msg.message || 'Terjadi kesalahan.', 'error');
        } else if (msg.type === 'toast' && msg.message) {
          addToast(msg.message, 'info');
        }
      } catch (err) {
        console.error('Socket message parse error:', err);
      }
    };

    ws.onclose = () => {
      setConnectionState('disconnected');
      // Auto-reconnect if not deliberately kicked
      if (!isKicked && roomId && playerId) {
        if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, 2000);
      }
    };

    ws.onerror = () => {
      setConnectionState('disconnected');
    };
  }, [roomId, playerId, playerName, isKicked, addToast]);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [connect]);

  const send = useCallback(
    (type: ClientMessage['type'], payload?: any) => {
      if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
        addToast('Koneksi terputus. Mencoba menghubungkan kembali...', 'error');
        return;
      }
      if (!roomId || !playerId) return;

      const msg: ClientMessage = {
        type,
        roomId,
        playerId,
        payload,
      };
      socketRef.current.send(JSON.stringify(msg));
    },
    [roomId, playerId, addToast]
  );

  const buzz = useCallback(() => {
    const soundOn = getSoundEnabled();
    const vibrateOn = getVibrationEnabled();
    playSound('buzz', soundOn);
    triggerVibration(150, vibrateOn);
    send('buzz');
  }, [send]);

  const castVote = useCallback(
    (choice: VoteChoice) => {
      const soundOn = getSoundEnabled();
      playSound('vote', soundOn);
      send('cast_vote', { choice });
    },
    [send]
  );

  const startVoting = useCallback(() => {
    send('start_voting');
  }, [send]);

  const startGame = useCallback(() => {
    send('start_game');
  }, [send]);

  const nextRound = useCallback(() => {
    send('next_round');
  }, [send]);

  const resetBuzzer = useCallback(() => {
    send('reset_buzzer');
  }, [send]);

  const pauseGame = useCallback(() => {
    send('pause_game');
  }, [send]);

  const resumeGame = useCallback(() => {
    send('resume_game');
  }, [send]);

  const endGame = useCallback(() => {
    send('end_game');
  }, [send]);

  const resetScores = useCallback(() => {
    send('reset_scores');
  }, [send]);

  const kickPlayer = useCallback(
    (targetPlayerId: string) => {
      send('kick_player', { targetPlayerId });
    },
    [send]
  );

  const updateSettings = useCallback(
    (settings: Partial<RoomSettings>) => {
      send('update_settings', { settings });
    },
    [send]
  );

  return {
    room,
    connectionState,
    toasts,
    errorMsg,
    isKicked,
    send,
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
  };
}
