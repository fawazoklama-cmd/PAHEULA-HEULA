export type GameStatus = 'lobby' | 'countdown' | 'buzzer_active' | 'answering' | 'voting' | 'vote_result' | 'paused' | 'ended';

export type BuzzerStatus = 'inactive' | 'active' | 'locked';

export type VoteChoice = 'correct' | 'wrong';

export interface Player {
  id: string;
  name: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  buzzerWins: number;
  totalVotes: number;
  isOnline: boolean;
  isAdmin: boolean;
  joinedAt: number;
  lastActiveAt: number;
}

export interface RoomSettings {
  scoreCorrect: number;
  scoreWrong: number;
  wrongScoreEnabled: boolean;
  votingDuration: number; // in seconds: 5, 10, 15, 20
  maxPlayers: number;
}

export interface VoteRecord {
  playerId: string;
  choice: VoteChoice;
  timestamp: number;
}

export interface RoundState {
  roundNumber: number;
  status: GameStatus;
  buzzerStatus: BuzzerStatus;
  winnerPlayerId: string | null;
  winnerName: string | null;
  winnerBuzzTime: number | null;
  votingStartedAt: number | null;
  votingEndsAt: number | null;
  votes: Record<string, VoteChoice>; // playerId -> VoteChoice
  voteResult: 'correct' | 'wrong' | 'draw' | null;
  correctVotesCount: number;
  wrongVotesCount: number;
  scoreDelta: number;
}

export interface Room {
  id: string;
  code: string;
  adminId: string;
  status: GameStatus;
  createdAt: number;
  settings: RoomSettings;
  players: Record<string, Player>;
  currentRound: RoundState;
  history: Array<{
    roundNumber: number;
    winnerName: string | null;
    result: 'correct' | 'wrong' | 'draw' | null;
    scoreDelta: number;
    correctVotes: number;
    wrongVotes: number;
  }>;
}

// WebSocket Message Types
export type ClientMessageType =
  | 'join_room'
  | 'leave_room'
  | 'start_game'
  | 'buzz'
  | 'start_voting'
  | 'cast_vote'
  | 'next_round'
  | 'reset_buzzer'
  | 'pause_game'
  | 'resume_game'
  | 'end_game'
  | 'reset_scores'
  | 'kick_player'
  | 'update_settings';

export interface ClientMessage {
  type: ClientMessageType;
  roomId: string;
  playerId: string;
  payload?: any;
}

export type ServerMessageType =
  | 'room_state'
  | 'buzzer_winner'
  | 'vote_update'
  | 'voting_started'
  | 'voting_ended'
  | 'kicked'
  | 'error'
  | 'toast'
  | 'pong';

export interface ServerMessage {
  type: ServerMessageType;
  room?: Room;
  data?: any;
  message?: string;
}
