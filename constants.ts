import { ITetromino, TetrominoType } from './types';

export const STAGE_WIDTH = 10;
export const STAGE_HEIGHT = 20;

export const TETROMINOS: Record<string, ITetromino> = {
  0: { shape: [[0]], color: '0, 0, 0' },
  I: {
    shape: [
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
    ],
    color: '34, 211, 238', // cyan-400
  },
  J: {
    shape: [
      [0, 'J', 0],
      [0, 'J', 0],
      ['J', 'J', 0],
    ],
    color: '59, 130, 246', // blue-500
  },
  L: {
    shape: [
      [0, 'L', 0],
      [0, 'L', 0],
      [0, 'L', 'L'],
    ],
    color: '249, 115, 22', // orange-500
  },
  O: {
    shape: [
      ['O', 'O'],
      ['O', 'O'],
    ],
    color: '250, 204, 21', // yellow-400
  },
  S: {
    shape: [
      [0, 'S', 'S'],
      ['S', 'S', 0],
      [0, 0, 0],
    ],
    color: '34, 197, 94', // green-500
  },
  T: {
    shape: [
      [0, 0, 0],
      ['T', 'T', 'T'],
      [0, 'T', 0],
    ],
    color: '168, 85, 247', // purple-500
  },
  Z: {
    shape: [
      ['Z', 'Z', 0],
      [0, 'Z', 'Z'],
      [0, 0, 0],
    ],
    color: '239, 68, 68', // red-500
  },
};

export const randomTetromino = (): { type: TetrominoType; shape: (TetrominoType | 0)[][] } => {
  const tetrominos = 'IJLOSTZ';
  const randTetromino = tetrominos[Math.floor(Math.random() * tetrominos.length)] as TetrominoType;
  return {
    type: randTetromino,
    shape: TETROMINOS[randTetromino].shape,
  };
};

// Points for 1, 2, 3, 4 lines cleared
export const ROW_POINTS = [40, 100, 300, 1200];
