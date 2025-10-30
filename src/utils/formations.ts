import { Player, Ball, PlayerPosition } from '@/types';

const FIELD_WIDTH = 800;
const FIELD_HEIGHT = 520;

export const createDefaultFormation = (): { players: Player[], ball: Ball } => {
  // Team A (Blue) - 4-4-2 formation (left side of field)
  const teamAPositions: Array<{ position: PlayerPosition, x: number, y: number }> = [
    { position: 'GK', x: 80, y: FIELD_HEIGHT / 2 },
    { position: 'LB', x: 160, y: FIELD_HEIGHT * 0.25 },
    { position: 'CB', x: 160, y: FIELD_HEIGHT * 0.4 },
    { position: 'CB', x: 160, y: FIELD_HEIGHT * 0.6 },
    { position: 'RB', x: 160, y: FIELD_HEIGHT * 0.75 },
    { position: 'LM', x: 280, y: FIELD_HEIGHT * 0.25 },
    { position: 'CM', x: 280, y: FIELD_HEIGHT * 0.4 },
    { position: 'CM', x: 280, y: FIELD_HEIGHT * 0.6 },
    { position: 'RM', x: 280, y: FIELD_HEIGHT * 0.75 },
    { position: 'ST', x: 360, y: FIELD_HEIGHT * 0.4 },
    { position: 'ST', x: 360, y: FIELD_HEIGHT * 0.6 },
  ];

  // Team B (Red) - 4-4-2 formation (right side of field)
  const teamBPositions: Array<{ position: PlayerPosition, x: number, y: number }> = [
    { position: 'GK', x: FIELD_WIDTH - 80, y: FIELD_HEIGHT / 2 },
    { position: 'LB', x: FIELD_WIDTH - 160, y: FIELD_HEIGHT * 0.25 },
    { position: 'CB', x: FIELD_WIDTH - 160, y: FIELD_HEIGHT * 0.4 },
    { position: 'CB', x: FIELD_WIDTH - 160, y: FIELD_HEIGHT * 0.6 },
    { position: 'RB', x: FIELD_WIDTH - 160, y: FIELD_HEIGHT * 0.75 },
    { position: 'LM', x: FIELD_WIDTH - 280, y: FIELD_HEIGHT * 0.25 },
    { position: 'CM', x: FIELD_WIDTH - 280, y: FIELD_HEIGHT * 0.4 },
    { position: 'CM', x: FIELD_WIDTH - 280, y: FIELD_HEIGHT * 0.6 },
    { position: 'RM', x: FIELD_WIDTH - 280, y: FIELD_HEIGHT * 0.75 },
    { position: 'ST', x: FIELD_WIDTH - 360, y: FIELD_HEIGHT * 0.4 },
    { position: 'ST', x: FIELD_WIDTH - 360, y: FIELD_HEIGHT * 0.6 },
  ];

  const players: Player[] = [
    ...teamAPositions.map((pos, index) => ({
      id: `teamA-${index + 1}`,
      number: index + 1,
      position: pos.position,
      coordinates: { x: pos.x, y: pos.y },
      team: 'A' as const,
    })),
    ...teamBPositions.map((pos, index) => ({
      id: `teamB-${index + 1}`,
      number: index + 1,
      position: pos.position,
      coordinates: { x: pos.x, y: pos.y },
      team: 'B' as const,
    })),
  ];

  const ball: Ball = {
    id: 'ball',
    coordinates: { x: FIELD_WIDTH / 2, y: FIELD_HEIGHT / 2 },
  };

  return { players, ball };
};