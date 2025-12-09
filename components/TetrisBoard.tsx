import React from 'react';
import { GridCell, TetrominoType } from '../types';
import { TETROMINOS } from '../constants';

interface CellProps {
  type: TetrominoType;
}

// Optimization: Memoize Cell to prevent unnecessary re-renders of the whole board
const Cell: React.FC<CellProps> = React.memo(({ type }) => {
  const color = TETROMINOS[type] ? TETROMINOS[type].color : '0, 0, 0';
  const isEmpty = type === 0 || type === '0';

  return (
    <div
      className={`w-full h-full border-b border-r border-white/10 ${
        isEmpty ? 'bg-gray-900/50' : ''
      } transition-colors duration-75`}
      style={{
        backgroundColor: !isEmpty ? `rgba(${color}, 1)` : undefined,
        boxShadow: !isEmpty
          ? `inset 0px 0px 8px rgba(0,0,0,0.5), 0 0 10px rgba(${color}, 0.5)`
          : 'none',
        borderTop: !isEmpty ? `2px solid rgba(255,255,255,0.3)` : 'none',
        borderLeft: !isEmpty ? `2px solid rgba(255,255,255,0.3)` : 'none',
      }}
    />
  );
});

interface BoardProps {
  stage: GridCell[][];
}

export const TetrisBoard: React.FC<BoardProps> = ({ stage }) => {
  return (
    <div 
      className="grid grid-rows-[repeat(20,minmax(0,1fr))] grid-cols-[repeat(10,minmax(0,1fr))] gap-[1px] bg-gray-800 border-4 border-gray-700 rounded-lg overflow-hidden shadow-2xl"
      style={{
        width: '100%',
        maxWidth: '25rem', // approx 400px
        aspectRatio: '10/20'
      }}
    >
      {stage.map((row, y) =>
        row.map((cell, x) => (
          <Cell key={`${y}-${x}`} type={cell[0]} />
        ))
      )}
    </div>
  );
};
