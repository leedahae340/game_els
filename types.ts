export type TetrominoType = '0' | 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

export interface ITetromino {
  shape: (TetrominoType | 0)[][];
  color: string;
}

export type GridCell = [TetrominoType, string]; // [Type, ColorState ('clear' or 'merged')]
export type Grid = GridCell[][];

export interface Player {
  pos: { x: number; y: number };
  tetromino: (TetrominoType | 0)[][];
  tetrominoType: TetrominoType;
  collided: boolean;
}

export enum GameStatus {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAMEOVER = 'GAMEOVER',
}
