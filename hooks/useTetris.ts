import { useState, useCallback, useEffect } from 'react';
import { createStage, checkCollision, rotateMatrix } from '../utils/gameUtils';
import { TETROMINOS, randomTetromino, ROW_POINTS, STAGE_WIDTH, STAGE_HEIGHT } from '../constants';
import { useInterval } from './useInterval';
import { GameStatus, Grid, Player } from '../types';

export const useTetris = () => {
  const [dropTime, setDropTime] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.MENU);
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);

  const [stage, setStage] = useState<Grid>(createStage());
  const [player, setPlayer] = useState<Player>({
    pos: { x: 0, y: 0 },
    tetromino: TETROMINOS[0].shape,
    tetrominoType: '0',
    collided: false,
  });

  const movePlayer = (dir: number) => {
    if (!checkCollision(player, stage, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0, collided: false });
    }
  };

  const startGame = () => {
    // Reset everything
    setStage(createStage());
    setDropTime(1000);
    resetPlayer();
    setGameOver(false);
    setScore(0);
    setRows(0);
    setLevel(0);
    setGameStatus(GameStatus.PLAYING);
  };

  const pauseGame = () => {
    if (gameStatus === GameStatus.PLAYING) {
        setGameStatus(GameStatus.PAUSED);
        setDropTime(null);
    } else if (gameStatus === GameStatus.PAUSED) {
        setGameStatus(GameStatus.PLAYING);
        setDropTime(1000 / (level + 1) + 200);
    }
  };

  const updatePlayerPos = ({ x, y, collided }: { x: number; y: number; collided: boolean }) => {
    setPlayer((prev) => ({
      ...prev,
      pos: { x: (prev.pos.x += x), y: (prev.pos.y += y) },
      collided,
    }));
  };

  const resetPlayer = useCallback(() => {
    const newTetromino = randomTetromino();
    setPlayer({
      pos: { x: STAGE_WIDTH / 2 - 2, y: 0 },
      tetromino: newTetromino.shape,
      tetrominoType: newTetromino.type,
      collided: false,
    });
  }, []);

  const drop = () => {
    // Increase level every 10 rows
    if (rows > (level + 1) * 10) {
      setLevel((prev) => prev + 1);
      // Increase speed
      setDropTime(1000 / ((level + 1) + 1) + 200);
    }

    if (!checkCollision(player, stage, { x: 0, y: 1 })) {
      updatePlayerPos({ x: 0, y: 1, collided: false });
    } else {
      // Game Over
      if (player.pos.y < 1) {
        setGameOver(true);
        setGameStatus(GameStatus.GAMEOVER);
        setDropTime(null);
      }
      updatePlayerPos({ x: 0, y: 0, collided: true });
    }
  };

  const dropPlayer = () => {
    setDropTime(null); // Stop auto drop when user forces drop
    drop();
  };

  // Resume auto drop after user move
  const keyUp = ({ keyCode }: { keyCode: number }) => {
    if (!gameOver && gameStatus === GameStatus.PLAYING) {
      if (keyCode === 40) {
        setDropTime(1000 / (level + 1) + 200);
      }
    }
  };

  const rotate = (stage: Grid, dir: number) => {
    // Deep clone player to mutate safely for checking
    const clonedPlayer = JSON.parse(JSON.stringify(player));
    clonedPlayer.tetromino = rotateMatrix(clonedPlayer.tetromino, dir);
    
    const pos = clonedPlayer.pos.x;
    let offset = 1;
    
    // Wall kick (basic)
    while (checkCollision(clonedPlayer, stage, { x: 0, y: 0 })) {
      clonedPlayer.pos.x += offset;
      offset = -(offset + (offset > 0 ? 1 : -1));
      if (offset > clonedPlayer.tetromino[0].length) {
        rotateMatrix(clonedPlayer.tetromino, -dir);
        clonedPlayer.pos.x = pos;
        return;
      }
    }
    setPlayer(clonedPlayer);
  };

  // Determine stage update
  useEffect(() => {
    const sweepRows = (newStage: Grid) => {
      return newStage.reduce((ack, row) => {
        // Cast cell[0] to any to allow comparison with 0 (number) as GridCell type definition doesn't include 0
        if (row.findIndex((cell) => (cell[0] as any) === 0) === -1) {
          setRows((prev) => prev + 1);
          setScore((prev) => prev + ROW_POINTS[ack.length / STAGE_WIDTH]); // Approximate logic for bulk clear
          // Add new empty row at top
          ack.unshift(new Array(newStage[0].length).fill([0, 'clear']));
          return ack;
        }
        ack.push(row);
        return ack;
      }, [] as Grid);
    };

    const updateStage = (prevStage: Grid) => {
      // 1. Flush the stage from the previous render
      const newStage = prevStage.map(
        (row) =>
          row.map((cell) => (cell[1] === 'clear' ? [0, 'clear'] : cell)) as any
      );

      // 2. Draw the tetromino
      player.tetromino.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            if (
              newStage[y + player.pos.y] &&
              newStage[y + player.pos.y][x + player.pos.x]
            ) {
              newStage[y + player.pos.y][x + player.pos.x] = [
                value,
                `${player.collided ? 'merged' : 'clear'}`,
              ];
            }
          }
        });
      });

      // 3. Check if collided
      if (player.collided) {
        resetPlayer();
        const sweptStage = sweepRows(newStage);
        
        // Calculate Score more accurately based on swept rows difference
        const clearedRowCount = STAGE_HEIGHT - sweptStage.filter(r => r.some(c => c[1] === 'merged')).length; // Simplified logic, real logic needs to track cleared lines in sweepRows
        if (clearedRowCount > 0) {
             setScore(prev => prev + (ROW_POINTS[clearedRowCount - 1] || 100));
        }

        return sweptStage;
      }

      return newStage;
    };

    setStage((prev) => updateStage(prev));
  }, [player, resetPlayer]);

  useInterval(() => {
    drop();
  }, dropTime);

  return {
    stage,
    player,
    score,
    rows,
    level,
    gameOver,
    gameStatus,
    startGame,
    pauseGame,
    movePlayer,
    dropPlayer,
    rotate,
    keyUp,
    setDropTime
  };
};