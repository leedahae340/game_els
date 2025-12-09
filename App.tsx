import React, { useRef, useEffect } from 'react';
import { TetrisBoard } from './components/TetrisBoard';
import { Controls } from './components/Controls';
import { useTetris } from './hooks/useTetris';
import { GameStatus } from './types';

const App: React.FC = () => {
  const {
    stage,
    score,
    rows,
    level,
    gameStatus,
    gameOver,
    startGame,
    pauseGame,
    movePlayer,
    dropPlayer,
    rotate,
    keyUp
  } = useTetris();

  const gameAreaRef = useRef<HTMLDivElement>(null);

  const move = ({ keyCode }: { keyCode: number }) => {
    if (gameOver || gameStatus !== GameStatus.PLAYING) return;

    // Left
    if (keyCode === 37) {
      movePlayer(-1);
    }
    // Right
    else if (keyCode === 39) {
      movePlayer(1);
    }
    // Down
    else if (keyCode === 40) {
      dropPlayer();
    }
    // Space (Rotate)
    else if (keyCode === 32) {
      rotate(stage, 1);
    }
    // Up (Also Rotate - standard alternative)
    else if (keyCode === 38) {
      rotate(stage, 1);
    }
  };

  useEffect(() => {
    if (gameAreaRef.current) {
      gameAreaRef.current.focus();
    }
  }, []); // Focus on mount

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Prevent scrolling for arrow keys and space
    if ([32, 37, 38, 39, 40].includes(e.keyCode)) {
      e.preventDefault();
    }
    move(e);
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    keyUp(e);
  };

  return (
    <div
      className="min-h-screen bg-gray-900 flex items-center justify-center p-4 outline-none"
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      ref={gameAreaRef}
      autoFocus
    >
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 items-start justify-center">
        
        {/* Left Column: Game Board */}
        <div className="flex flex-col items-center w-full md:w-auto relative group">
          
          {/* Overlay for Game Over / Pause / Menu */}
          {gameStatus !== GameStatus.PLAYING && (
            <div className="absolute inset-0 z-10 bg-black/80 rounded-lg flex flex-col items-center justify-center backdrop-blur-sm border-4 border-gray-700">
               {gameStatus === GameStatus.GAMEOVER && (
                 <div className="text-center mb-6">
                   <h2 className="text-4xl font-black text-red-500 mb-2 font-pixel">游戏结束</h2>
                   <p className="text-white">最终得分: {score}</p>
                 </div>
               )}
               {gameStatus === GameStatus.MENU && (
                  <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-8 font-pixel tracking-widest drop-shadow-sm text-center">
                    俄罗斯方块
                  </h1>
               )}
               {gameStatus === GameStatus.PAUSED && (
                 <h2 className="text-4xl font-black text-yellow-400 mb-6 font-pixel">已暂停</h2>
               )}
               
               <button
                onClick={gameStatus === GameStatus.PAUSED ? pauseGame : startGame}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-full text-xl hover:from-blue-500 hover:to-blue-400 transform hover:scale-105 transition-all shadow-lg active:scale-95 border-b-4 border-blue-800"
               >
                 {gameStatus === GameStatus.PAUSED ? '继续游戏' : '开始游戏'}
               </button>
            </div>
          )}

          <TetrisBoard stage={stage} />
          
          <Controls 
            onMoveLeft={() => movePlayer(-1)}
            onMoveRight={() => movePlayer(1)}
            onRotate={() => rotate(stage, 1)}
            onDrop={dropPlayer}
            gameStatus={gameStatus}
          />
        </div>

        {/* Right Column: Stats & Instructions */}
        <div className="w-full md:w-64 flex flex-col gap-4">
          
          {/* Score Card */}
          <div className="bg-gray-800 p-6 rounded-xl border-2 border-gray-700 shadow-xl">
             <div className="mb-4">
               <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">分数</h3>
               <p className="text-3xl font-pixel text-white tabular-nums">{score}</p>
             </div>
             <div className="mb-4">
               <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">行数</h3>
               <p className="text-2xl font-pixel text-green-400 tabular-nums">{rows}</p>
             </div>
             <div>
               <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">等级</h3>
               <p className="text-2xl font-pixel text-yellow-400 tabular-nums">{level}</p>
             </div>
          </div>

          {/* Controls Card */}
          <div className="bg-gray-800 p-6 rounded-xl border-2 border-gray-700 shadow-xl hidden md:block">
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">操作说明</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex justify-between items-center">
                <span>左移</span>
                <kbd className="bg-gray-900 px-2 py-1 rounded border border-gray-600 text-xs">←</kbd>
              </li>
              <li className="flex justify-between items-center">
                <span>右移</span>
                <kbd className="bg-gray-900 px-2 py-1 rounded border border-gray-600 text-xs">→</kbd>
              </li>
              <li className="flex justify-between items-center">
                <span>旋转</span>
                <kbd className="bg-gray-900 px-2 py-1 rounded border border-gray-600 text-xs">空格</kbd>
              </li>
              <li className="flex justify-between items-center">
                <span>加速下落</span>
                <kbd className="bg-gray-900 px-2 py-1 rounded border border-gray-600 text-xs">↓</kbd>
              </li>
               <li className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
                <span>暂停/继续</span>
                <button 
                  onClick={(e) => { e.currentTarget.blur(); pauseGame(); }}
                  className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-xs text-white transition-colors"
                  disabled={gameStatus === GameStatus.MENU || gameStatus === GameStatus.GAMEOVER}
                >
                  {gameStatus === GameStatus.PAUSED ? '继续' : '暂停'}
                </button>
              </li>
            </ul>
          </div>
          
           {/* Mobile Pause Button */}
           <button 
              onClick={pauseGame}
              className="md:hidden w-full py-4 bg-gray-800 rounded-xl border-2 border-gray-700 text-white font-bold active:bg-gray-700"
              disabled={gameStatus === GameStatus.MENU || gameStatus === GameStatus.GAMEOVER}
            >
              {gameStatus === GameStatus.PAUSED ? '继续游戏' : '暂停游戏'}
           </button>

        </div>
      </div>
      
      {/* Audio Element placeholder if needed later, kept silent for now */}
    </div>
  );
};

export default App;
