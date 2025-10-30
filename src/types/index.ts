export interface Position {
  x: number;
  y: number;
}

export type PlayerPosition = 'GK' | 'DF' | 'LB' | 'RB' | 'CB' | 'LWB' | 'RWB' | 'DMF' | 'CM' | 'CAM' | 'LM' | 'RM' | 'ST' | 'LW' | 'RW';

export interface Player {
  id: string;
  number: number;
  position: PlayerPosition;
  coordinates: Position;
  team: 'A' | 'B';
}

export interface Ball {
  id: string;
  coordinates: Position;
}

export interface GameState {
  players: Player[];
  ball: Ball;
  isRecording: boolean;
  recordingStartTime?: number;
}

export interface RecordingFrame {
  timestamp: number;
  players: Player[];
  ball: Ball;
}