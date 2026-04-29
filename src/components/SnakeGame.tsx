import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 200;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (s: number) => void }) {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const gameLoop = useRef<NodeJS.Timeout>();

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
    setDirection({ x: 0, y: -1 });
    setScore(0);
    setGameOver(false);
    setIsRunning(true);
    onScoreUpdate(0);
  }, [onScoreUpdate]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': direction.y !== 1 && setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': direction.y !== -1 && setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': direction.x !== 1 && setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': direction.x !== -1 && setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isRunning || gameOver) return;

    gameLoop.current = setInterval(() => {
      setSnake((prev) => {
        const newSnake = [...prev];
        const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || newSnake.some(seg => seg.x === head.x && seg.y === head.y)) {
          setGameOver(true);
          setIsRunning(false);
          return prev;
        }

        newSnake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreUpdate(newScore);
          setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    }, INITIAL_SPEED);

    return () => clearInterval(gameLoop.current);
  }, [direction, food, gameOver, isRunning, onScoreUpdate, score]);

  return (
    <div className="relative border-4 border-cyan-500 shadow-[0_0_20px_theme(colors.cyan.500)] p-1 bg-slate-950 rounded-lg">
      <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-px bg-slate-900 w-80 h-80">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.slice(1).some(seg => seg.x === x && seg.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div key={i} className={`w-4 h-4 border border-white/5 ${isSnakeHead ? 'bg-cyan-400 shadow-[0_0_10px_theme(colors.cyan.400)]' : isSnakeBody ? 'bg-cyan-600' : isFood ? 'bg-fuchsia-500 shadow-[0_0_10px_theme(colors.fuchsia.500)]' : ''}`}></div>
          );
        })}
      </div>
      {gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 text-cyan-400">
          <p className="text-2xl font-bold mb-4">GAME OVER</p>
          <button onClick={resetGame} className="px-4 py-2 border border-cyan-500 hover:bg-cyan-500 hover:text-white transition">Restart</button>
        </div>
      )}
    </div>
  );
}
