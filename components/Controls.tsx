import React from 'react';

interface ControlsProps {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onRotate: () => void;
  onDrop: () => void;
  gameStatus: string;
}

export const Controls: React.FC<ControlsProps> = ({
  onMoveLeft,
  onMoveRight,
  onRotate,
  onDrop,
  gameStatus
}) => {
  if (gameStatus !== 'PLAYING') return null;

  return (
    <div className="mt-6 w-full max-w-[25rem] flex flex-col gap-4 md:hidden">
      <div className="flex justify-between px-4">
        <button
          className="w-16 h-16 bg-gray-700 rounded-full shadow-lg active:bg-gray-600 active:scale-95 transition-all border-b-4 border-gray-900 flex items-center justify-center"
          onTouchStart={(e) => { e.preventDefault(); onMoveLeft(); }}
          onClick={onMoveLeft}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        
        <button
          className="w-16 h-16 bg-red-600/80 rounded-full shadow-lg active:bg-red-600 active:scale-95 transition-all border-b-4 border-red-800 flex items-center justify-center"
          onTouchStart={(e) => { e.preventDefault(); onRotate(); }}
          onClick={onRotate}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        </button>

        <button
          className="w-16 h-16 bg-gray-700 rounded-full shadow-lg active:bg-gray-600 active:scale-95 transition-all border-b-4 border-gray-900 flex items-center justify-center"
          onTouchStart={(e) => { e.preventDefault(); onMoveRight(); }}
          onClick={onMoveRight}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <div className="flex justify-center">
         <button
          className="w-20 h-20 bg-gray-700 rounded-full shadow-lg active:bg-gray-600 active:scale-95 transition-all border-b-4 border-gray-900 flex items-center justify-center"
          onTouchStart={(e) => { e.preventDefault(); onDrop(); }}
          onClick={onDrop}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>
    </div>
  );
};
