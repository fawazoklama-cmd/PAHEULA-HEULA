import express from 'express';
import { createServer } from 'http';
import path from 'path';
import { WebSocket, WebSocketServer } from 'ws';
import { createServer as createViteServer } from 'vite';
import { Room, Player, ClientMessage, ServerMessage, GameStatus, VoteChoice } from './src/types';

const app = express();
const httpServer = createServer(app);
const PORT = 3000;

app.use(express.json());

// In-Memory Storage for Active Rooms
const rooms = new Map<string, Room>();
// Map WebSocket connections to { roomId, playerId }
const clientSockets = new Map<WebSocket, { roomId: string; playerId: string }>();
// Map active voting timeouts
const votingTimers = new Map<string, NodeJS.Timeout>();
// Map countdown timeouts
const countdownTimers = new Map<string, NodeJS.Timeout>();

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function broadcastToRoom(roomId: string, message: ServerMessage) {
  const payload = JSON.stringify(message);
  for (const [ws, info] of clientSockets.entries()) {
    if (info.roomId === roomId && ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
    }
  }
}

function sendToPlayer(roomId: string, playerId: string, message: ServerMessage) {
  const payload = JSON.stringify(message);
  for (const [ws, info] of clientSockets.entries()) {
    if (info.roomId === roomId && info.playerId === playerId && ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
      break;
    }
  }
}

function resolveVoting(roomId: string) {
  const room = rooms.get(roomId);
  if (!room || room.currentRound.status !== 'voting') return;

  // Clear timer if active
  const timer = votingTimers.get(roomId);
  if (timer) {
    clearTimeout(timer);
    votingTimers.delete(roomId);
  }

  const votes = room.currentRound.votes;
  let correctCount = 0;
  let wrongCount = 0;

  for (const choice of Object.values(votes)) {
    if (choice === 'correct') correctCount++;
    else if (choice === 'wrong') wrongCount++;
  }

  room.currentRound.correctVotesCount = correctCount;
  room.currentRound.wrongVotesCount = wrongCount;

  let result: 'correct' | 'wrong' | 'draw' = 'draw';
  let scoreDelta = 0;
  const winnerId = room.currentRound.winnerPlayerId;
  const winner = winnerId ? room.players[winnerId] : null;

  if (correctCount > wrongCount) {
    result = 'correct';
    scoreDelta = room.settings.scoreCorrect;
    if (winner) {
      winner.score += scoreDelta;
      winner.correctCount += 1;
    }
  } else if (wrongCount > correctCount) {
    result = 'wrong';
    if (room.settings.wrongScoreEnabled) {
      scoreDelta = -room.settings.scoreWrong;
      if (winner) {
        winner.score += scoreDelta;
        winner.wrongCount += 1;
      }
    } else {
      scoreDelta = 0;
      if (winner) {
        winner.wrongCount += 1;
      }
    }
  } else {
    result = 'draw';
    scoreDelta = 0;
  }

  room.currentRound.voteResult = result;
  room.currentRound.scoreDelta = scoreDelta;
  room.currentRound.status = 'vote_result';

  // Save history
  room.history.push({
    roundNumber: room.currentRound.roundNumber,
    winnerName: room.currentRound.winnerName,
    result,
    scoreDelta,
    correctVotes: correctCount,
    wrongVotes: wrongCount,
  });

  broadcastToRoom(roomId, {
    type: 'room_state',
    room,
  });
}

function startCountdownAndActivateBuzzer(roomId: string) {
  const room = rooms.get(roomId);
  if (!room) return;

  room.currentRound.status = 'countdown';
  room.currentRound.buzzerStatus = 'inactive';
  room.currentRound.winnerPlayerId = null;
  room.currentRound.winnerName = null;
  room.currentRound.winnerBuzzTime = null;
  room.currentRound.votes = {};
  room.currentRound.voteResult = null;
  room.currentRound.correctVotesCount = 0;
  room.currentRound.wrongVotesCount = 0;
  room.currentRound.scoreDelta = 0;

  broadcastToRoom(roomId, {
    type: 'room_state',
    room,
  });

  // Countdown 3 seconds
  if (countdownTimers.has(roomId)) {
    clearTimeout(countdownTimers.get(roomId)!);
  }

  const timer = setTimeout(() => {
    const currentRoom = rooms.get(roomId);
    if (!currentRoom || currentRoom.currentRound.status !== 'countdown') return;

    currentRoom.currentRound.status = 'buzzer_active';
    currentRoom.currentRound.buzzerStatus = 'active';

    broadcastToRoom(roomId, {
      type: 'room_state',
      room: currentRoom,
    });
  }, 3200);

  countdownTimers.set(roomId, timer);
}

// REST API Endpoints
app.post('/api/rooms', (req, res) => {
  const { adminName, settings } = req.body;
  if (!adminName || typeof adminName !== 'string' || adminName.trim().length < 2) {
    return res.status(400).json({ error: 'Nama minimal 2 karakter.' });
  }

  let code = generateRoomCode();
  while (rooms.has(code)) {
    code = generateRoomCode();
  }

  const roomId = code;
  const adminId = 'p_' + Math.random().toString(36).substring(2, 9);

  const initialSettings = {
    scoreCorrect: Number(settings?.scoreCorrect) || 10,
    scoreWrong: Number(settings?.scoreWrong) || 5,
    wrongScoreEnabled: settings?.wrongScoreEnabled !== false,
    votingDuration: Number(settings?.votingDuration) || 10,
    maxPlayers: Number(settings?.maxPlayers) || 20,
  };

  const adminPlayer: Player = {
    id: adminId,
    name: adminName.trim().substring(0, 20),
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    buzzerWins: 0,
    totalVotes: 0,
    isOnline: true,
    isAdmin: true,
    joinedAt: Date.now(),
    lastActiveAt: Date.now(),
  };

  const newRoom: Room = {
    id: roomId,
    code,
    adminId,
    status: 'lobby',
    createdAt: Date.now(),
    settings: initialSettings,
    players: {
      [adminId]: adminPlayer,
    },
    currentRound: {
      roundNumber: 1,
      status: 'lobby',
      buzzerStatus: 'inactive',
      winnerPlayerId: null,
      winnerName: null,
      winnerBuzzTime: null,
      votingStartedAt: null,
      votingEndsAt: null,
      votes: {},
      voteResult: null,
      correctVotesCount: 0,
      wrongVotesCount: 0,
      scoreDelta: 0,
    },
    history: [],
  };

  rooms.set(roomId, newRoom);

  res.json({
    roomId,
    code,
    playerId: adminId,
    player: adminPlayer,
    room: newRoom,
  });
});

app.get('/api/rooms/:code', (req, res) => {
  const code = req.params.code?.toUpperCase().trim();
  const room = rooms.get(code);
  if (!room) {
    return res.status(404).json({ error: 'Room tidak ditemukan.' });
  }
  res.json({
    roomId: room.id,
    code: room.code,
    status: room.status,
    playerCount: Object.keys(room.players).length,
    maxPlayers: room.settings.maxPlayers,
  });
});

// Setup WebSocket Server
const wss = new WebSocketServer({ server: httpServer });

wss.on('connection', (ws) => {
  ws.on('message', (rawData) => {
    try {
      const msg: ClientMessage = JSON.parse(rawData.toString());
      const { type, roomId, playerId, payload } = msg;

      if (!roomId || !rooms.has(roomId)) {
        if (type === 'join_room' && payload?.code) {
          // Attempt join by code
          const targetCode = payload.code.toUpperCase().trim();
          const targetRoom = rooms.get(targetCode);
          if (!targetRoom) {
            ws.send(JSON.stringify({ type: 'error', message: 'Room tidak ditemukan.' }));
            return;
          }
        } else {
          ws.send(JSON.stringify({ type: 'error', message: 'Room tidak ditemukan atau sudah berakhir.' }));
          return;
        }
      }

      const room = rooms.get(roomId)!;

      if (type === 'join_room') {
        const { playerName, existingPlayerId } = payload || {};
        const pId = existingPlayerId || playerId || ('p_' + Math.random().toString(36).substring(2, 9));
        
        // Check max players if new player
        const isExisting = Boolean(room.players[pId]);
        const currentCount = Object.keys(room.players).length;

        if (!isExisting && currentCount >= room.settings.maxPlayers) {
          ws.send(JSON.stringify({ type: 'error', message: 'Room sudah penuh.' }));
          return;
        }

        if (!isExisting && (!playerName || playerName.trim().length < 2)) {
          ws.send(JSON.stringify({ type: 'error', message: 'Nama minimal 2 karakter.' }));
          return;
        }

        if (!isExisting) {
          const newPlayer: Player = {
            id: pId,
            name: playerName.trim().substring(0, 20),
            score: 0,
            correctCount: 0,
            wrongCount: 0,
            buzzerWins: 0,
            totalVotes: 0,
            isOnline: true,
            isAdmin: room.adminId === pId,
            joinedAt: Date.now(),
            lastActiveAt: Date.now(),
          };
          room.players[pId] = newPlayer;
        } else {
          room.players[pId].isOnline = true;
          room.players[pId].lastActiveAt = Date.now();
          if (playerName) {
            room.players[pId].name = playerName.trim().substring(0, 20);
          }
        }

        clientSockets.set(ws, { roomId, playerId: pId });

        broadcastToRoom(roomId, {
          type: 'room_state',
          room,
          message: `${room.players[pId].name} bergabung ke room.`,
        });
        return;
      }

      const player = room.players[playerId];
      if (!player) {
        ws.send(JSON.stringify({ type: 'error', message: 'Pemain tidak terdaftar dalam room.' }));
        return;
      }

      player.lastActiveAt = Date.now();

      // ===========================
      // 1. ATOMIC FIRST BUZZ LOGIC
      // ===========================
      if (type === 'buzz') {
        if (room.currentRound.status !== 'buzzer_active' || room.currentRound.buzzerStatus !== 'active') {
          ws.send(JSON.stringify({ type: 'error', message: 'Buzzer sedang tidak aktif atau sudah terkunci.' }));
          return;
        }

        // Atomic check & lock
        if (room.currentRound.winnerPlayerId) {
          ws.send(JSON.stringify({ type: 'error', message: 'Pemain lain sudah lebih cepat menekan bel!' }));
          return;
        }

        room.currentRound.buzzerStatus = 'locked';
        room.currentRound.winnerPlayerId = playerId;
        room.currentRound.winnerName = player.name;
        room.currentRound.winnerBuzzTime = Date.now();
        room.currentRound.status = 'answering';
        player.buzzerWins += 1;

        broadcastToRoom(roomId, {
          type: 'room_state',
          room,
          message: `${player.name} mendapatkan giliran!`,
        });
        return;
      }

      // ===========================
      // 2. START VOTING
      // ===========================
      if (type === 'start_voting') {
        // Can be initiated by admin or automatically after answering
        if (room.currentRound.status !== 'answering') {
          return;
        }

        room.currentRound.status = 'voting';
        room.currentRound.votingStartedAt = Date.now();
        room.currentRound.votingEndsAt = Date.now() + (room.settings.votingDuration * 1000);
        room.currentRound.votes = {};
        room.currentRound.correctVotesCount = 0;
        room.currentRound.wrongVotesCount = 0;
        room.currentRound.voteResult = null;

        broadcastToRoom(roomId, {
          type: 'room_state',
          room,
          message: 'Voting dimulai! Silakan tentukan jawaban.',
        });

        // Set voting timeout timer
        if (votingTimers.has(roomId)) {
          clearTimeout(votingTimers.get(roomId)!);
        }
        const vTimer = setTimeout(() => {
          resolveVoting(roomId);
        }, (room.settings.votingDuration * 1000) + 200);

        votingTimers.set(roomId, vTimer);
        return;
      }

      // ===========================
      // 3. CAST VOTE (ATOMIC & VALIDATED)
      // ===========================
      if (type === 'cast_vote') {
        const choice: VoteChoice = payload?.choice;
        if (choice !== 'correct' && choice !== 'wrong') return;

        if (room.currentRound.status !== 'voting') {
          ws.send(JSON.stringify({ type: 'error', message: 'Voting sedang tidak berlangsung.' }));
          return;
        }

        // Answering player cannot vote
        if (room.currentRound.winnerPlayerId === playerId) {
          ws.send(JSON.stringify({
            type: 'error',
            message: 'Kamu tidak dapat melakukan voting karena kamu adalah pemain yang menjawab.',
          }));
          return;
        }

        // Single vote constraint
        if (room.currentRound.votes[playerId]) {
          ws.send(JSON.stringify({ type: 'error', message: 'Kamu sudah melakukan voting.' }));
          return;
        }

        room.currentRound.votes[playerId] = choice;
        player.totalVotes += 1;

        let correct = 0;
        let wrong = 0;
        for (const v of Object.values(room.currentRound.votes)) {
          if (v === 'correct') correct++;
          if (v === 'wrong') wrong++;
        }
        room.currentRound.correctVotesCount = correct;
        room.currentRound.wrongVotesCount = wrong;

        // Check if all online non-answering players have voted
        const eligibleVoters = Object.values(room.players).filter(
          (p) => p.isOnline && p.id !== room.currentRound.winnerPlayerId
        );
        const totalVoted = Object.keys(room.currentRound.votes).length;

        broadcastToRoom(roomId, {
          type: 'room_state',
          room,
        });

        if (eligibleVoters.length > 0 && totalVoted >= eligibleVoters.length) {
          resolveVoting(roomId);
        }
        return;
      }

      // ===========================
      // 4. ADMIN ACTIONS
      // ===========================
      if (player.isAdmin || room.adminId === playerId) {
        if (type === 'start_game') {
          room.status = 'countdown';
          startCountdownAndActivateBuzzer(roomId);
          return;
        }

        if (type === 'next_round') {
          room.currentRound.roundNumber += 1;
          startCountdownAndActivateBuzzer(roomId);
          return;
        }

        if (type === 'reset_buzzer') {
          room.currentRound.buzzerStatus = 'active';
          room.currentRound.status = 'buzzer_active';
          room.currentRound.winnerPlayerId = null;
          room.currentRound.winnerName = null;
          room.currentRound.winnerBuzzTime = null;
          room.currentRound.votes = {};
          room.currentRound.voteResult = null;
          room.currentRound.correctVotesCount = 0;
          room.currentRound.wrongVotesCount = 0;
          room.currentRound.scoreDelta = 0;

          if (votingTimers.has(roomId)) {
            clearTimeout(votingTimers.get(roomId)!);
            votingTimers.delete(roomId);
          }

          broadcastToRoom(roomId, {
            type: 'room_state',
            room,
            message: 'Buzzer telah direset oleh admin.',
          });
          return;
        }

        if (type === 'pause_game') {
          room.status = 'paused';
          broadcastToRoom(roomId, {
            type: 'room_state',
            room,
            message: 'Game dijeda oleh admin.',
          });
          return;
        }

        if (type === 'resume_game') {
          room.status = 'buzzer_active';
          broadcastToRoom(roomId, {
            type: 'room_state',
            room,
            message: 'Game dilanjutkan.',
          });
          return;
        }

        if (type === 'end_game') {
          room.status = 'ended';
          room.currentRound.status = 'ended';
          broadcastToRoom(roomId, {
            type: 'room_state',
            room,
            message: 'Permainan telah diakhiri oleh admin.',
          });
          return;
        }

        if (type === 'reset_scores') {
          for (const p of Object.values(room.players)) {
            p.score = 0;
            p.correctCount = 0;
            p.wrongCount = 0;
            p.buzzerWins = 0;
          }
          broadcastToRoom(roomId, {
            type: 'room_state',
            room,
            message: 'Semua score pemain telah direset.',
          });
          return;
        }

        if (type === 'kick_player') {
          const targetPlayerId = payload?.targetPlayerId;
          if (targetPlayerId && targetPlayerId !== room.adminId && room.players[targetPlayerId]) {
            const kickedName = room.players[targetPlayerId].name;
            delete room.players[targetPlayerId];

            sendToPlayer(roomId, targetPlayerId, {
              type: 'kicked',
              message: 'Kamu telah dikeluarkan dari room oleh admin.',
            });

            broadcastToRoom(roomId, {
              type: 'room_state',
              room,
              message: `${kickedName} telah dikeluarkan dari room.`,
            });
          }
          return;
        }

        if (type === 'update_settings') {
          const newSettings = payload?.settings;
          if (newSettings) {
            room.settings = {
              scoreCorrect: Number(newSettings.scoreCorrect) || room.settings.scoreCorrect,
              scoreWrong: Number(newSettings.scoreWrong) || room.settings.scoreWrong,
              wrongScoreEnabled: Boolean(newSettings.wrongScoreEnabled),
              votingDuration: Number(newSettings.votingDuration) || room.settings.votingDuration,
              maxPlayers: Number(newSettings.maxPlayers) || room.settings.maxPlayers,
            };
            broadcastToRoom(roomId, {
              type: 'room_state',
              room,
              message: 'Pengaturan room telah diperbarui.',
            });
          }
          return;
        }
      }
    } catch (e) {
      console.error('WebSocket message processing error:', e);
    }
  });

  ws.on('close', () => {
    const info = clientSockets.get(ws);
    if (info) {
      const { roomId, playerId } = info;
      const room = rooms.get(roomId);
      if (room && room.players[playerId]) {
        room.players[playerId].isOnline = false;
        broadcastToRoom(roomId, {
          type: 'room_state',
          room,
        });
      }
      clientSockets.delete(ws);
    }
  });
});

// Periodic room cleanup (older than 6 hours)
setInterval(() => {
  const now = Date.now();
  for (const [id, room] of rooms.entries()) {
    if (now - room.createdAt > 6 * 60 * 60 * 1000) {
      rooms.delete(id);
    }
  }
}, 15 * 60 * 1000);

// Integrate Vite Middleware
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PAHEULA-HEULA Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
