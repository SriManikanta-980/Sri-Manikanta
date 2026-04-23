import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: typeof INITIAL_SNAKE) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = { x: prevSnake[0].x + direction.x, y: prevSnake[0].y + direction.y };

      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prev => prev + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full flex gap-12 mb-8 justify-center border-y-2 border-neon-cyan/20 py-4 bg-neon-cyan/5">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-neon-magenta flicker">BYTE_COUNT</p>
          <p className="text-5xl font-pixel font-bold glitch-cyan">{score}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-neon-magenta flicker">OPT_INDEX</p>
          <p className="text-5xl font-pixel font-bold glitch-magenta">{highScore}</p>
        </div>
      </div>

      <div className="relative p-2 bg-black jarring-border rounded-none">
        <div 
          className="grid gap-[1px] bg-zinc-900 overflow-hidden" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(85vw, 450px)',
            height: 'min(85vw, 450px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i}
                className={`w-full h-full transition-colors duration-0 ${
                  isHead ? 'bg-neon-lime shadow-[0_0_15px_#00ff00] z-10' :
                  isSnake ? 'bg-neon-cyan/60 shadow-[0_0_5px_#00ffff]' :
                  isFood ? 'bg-neon-magenta shadow-[0_0_15px_#ff00ff] animate-pulse flicker' :
                  'bg-black'
                }`}
              />
            );
          })}
        </div>

        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center cursor-pointer group"
              onClick={() => setIsPaused(false)}
            >
              <div className="w-24 h-24 border-4 border-neon-cyan flex items-center justify-center shadow-[8px_8px_0_0_#ff00ff] group-hover:scale-110 transition-transform">
                <Play className="w-12 h-12 text-neon-cyan fill-neon-cyan" />
              </div>
              <p className="mt-8 text-neon-cyan font-pixel text-xl tracking-[0.5em] uppercase flicker">INIT_LINK_SEQUENCE</p>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-neon-magenta text-black flex flex-col items-center justify-center p-8 text-center"
            >
              <ShieldAlert className="w-24 h-24 mb-4 animate-bounce" />
              <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter leading-none">CORE_CRITICAL_ERROR</h2>
              <p className="font-sans text-xs uppercase mb-8">Data_Corrupted: Segment_{score}</p>
              <button 
                onClick={resetGame}
                className="bg-black text-neon-magenta px-10 py-3 font-pixel text-2xl uppercase tracking-widest hover:bg-neon-cyan hover:text-black transition-colors jarring-border"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6 md:hidden">
        <div />
        <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: -1 })} className="p-6 bg-zinc-900 border-2 border-neon-cyan text-neon-cyan"><Play className="-rotate-90" /></button>
        <div />
        <button onClick={() => direction.x === 0 && setDirection({ x: -1, y: 0 })} className="p-6 bg-zinc-900 border-2 border-neon-cyan text-neon-cyan"><Play className="rotate-180" /></button>
        <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: 1 })} className="p-6 bg-zinc-900 border-2 border-neon-cyan text-neon-cyan"><Play className="rotate-90" /></button>
        <button onClick={() => direction.x === 0 && setDirection({ x: 1, y: 0 })} className="p-6 bg-zinc-900 border-2 border-neon-cyan text-neon-cyan"><Play /></button>
      </div>
      
      <div className="mt-8 p-4 border-2 border-neon-magenta/20 bg-neon-magenta/5 w-full flex justify-center">
        <p className="text-[10px] text-neon-magenta uppercase tracking-[0.4em] flicker">
          CMD: ARROWS_TO_SYNC // SPACE_TO_HOLD
        </p>
      </div>
    </div>
  );
}
