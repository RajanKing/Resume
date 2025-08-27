import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface GameState {
  running: boolean;
  score: number;
  timeLeft: number;
  player: { x: number; y: number; width: number; height: number };
  dataPoints: Array<{ x: number; y: number; width: number; height: number; speed: number; id: string }>;
  obstacles: Array<{ x: number; y: number; width: number; height: number; speed: number; id: string }>;
}

interface MiniGameProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MiniGame({ isOpen, onClose }: MiniGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  const timerRef = useRef<number>();
  const spawnerRef = useRef<number>();
  
  const [gameState, setGameState] = useState<GameState>({
    running: false,
    score: 0,
    timeLeft: 30,
    player: { x: 200, y: 250, width: 20, height: 20 },
    dataPoints: [],
    obstacles: []
  });

  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('portfolio-high-score') || '0');
  });

  const [keys, setKeys] = useState<Record<string, boolean>>({});

  const resetGame = useCallback(() => {
    setGameState({
      running: false,
      score: 0,
      timeLeft: 30,
      player: { x: 200, y: 250, width: 20, height: 20 },
      dataPoints: [],
      obstacles: []
    });
  }, []);

  const endGame = useCallback(() => {
    setGameState(prev => ({ ...prev, running: false }));
    
    if (gameState.score > highScore) {
      setHighScore(gameState.score);
      localStorage.setItem('portfolio-high-score', gameState.score.toString());
    }

    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnerRef.current) clearInterval(spawnerRef.current);
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
  }, [gameState.score, highScore]);

  const startGame = useCallback(() => {
    resetGame();
    setGameState(prev => ({ ...prev, running: true }));

    // Game timer
    timerRef.current = window.setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;
        if (newTimeLeft <= 0) {
          return { ...prev, timeLeft: 0, running: false };
        }
        return { ...prev, timeLeft: newTimeLeft };
      });
    }, 1000);

    // Spawner for data points and obstacles
    spawnerRef.current = window.setInterval(() => {
      setGameState(prev => {
        if (!prev.running) return prev;
        
        const newState = { ...prev };
        
        // Spawn data point
        if (Math.random() < 0.7) {
          newState.dataPoints = [...prev.dataPoints, {
            id: Math.random().toString(36),
            x: Math.random() * 360,
            y: -15,
            width: 15,
            height: 15,
            speed: 2 + Math.random() * 2
          }];
        }
        
        // Spawn obstacle
        if (Math.random() < 0.3) {
          newState.obstacles = [...prev.obstacles, {
            id: Math.random().toString(36),
            x: Math.random() * 360,
            y: -20,
            width: 20,
            height: 20,
            speed: 1.5 + Math.random() * 1.5
          }];
        }
        
        return newState;
      });
    }, 1000);
  }, [resetGame]);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setGameState(prev => {
      if (!prev.running) return prev;

      const newState = { ...prev };
      
      // Update player position based on keys
      if (keys['ArrowLeft'] && newState.player.x > 0) newState.player.x -= 5;
      if (keys['ArrowRight'] && newState.player.x < canvas.width - newState.player.width) newState.player.x += 5;
      if (keys['ArrowUp'] && newState.player.y > 0) newState.player.y -= 5;
      if (keys['ArrowDown'] && newState.player.y < canvas.height - newState.player.height) newState.player.y += 5;

      // Update data points
      newState.dataPoints = prev.dataPoints.filter(point => {
        point.y += point.speed;
        
        // Check collision with player
        if (point.x < newState.player.x + newState.player.width &&
            point.x + point.width > newState.player.x &&
            point.y < newState.player.y + newState.player.height &&
            point.y + point.height > newState.player.y) {
          newState.score += 10;
          return false; // Remove data point
        }
        
        return point.y < canvas.height;
      });

      // Update obstacles
      newState.obstacles = prev.obstacles.filter(obstacle => {
        obstacle.y += obstacle.speed;
        
        // Check collision with player
        if (obstacle.x < newState.player.x + newState.player.width &&
            obstacle.x + obstacle.width > newState.player.x &&
            obstacle.y < newState.player.y + newState.player.height &&
            obstacle.y + obstacle.height > newState.player.y) {
          newState.running = false;
          return false;
        }
        
        return obstacle.y < canvas.height;
      });

      return newState;
    });

    // Clear canvas
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--background');
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw player
    ctx.fillStyle = '#3b82f6'; // Blue
    ctx.fillRect(gameState.player.x, gameState.player.y, gameState.player.width, gameState.player.height);
    
    // Draw data points
    ctx.fillStyle = '#10b981'; // Green
    gameState.dataPoints.forEach(point => {
      ctx.fillRect(point.x, point.y, point.width, point.height);
    });
    
    // Draw obstacles
    ctx.fillStyle = '#ef4444'; // Red
    gameState.obstacles.forEach(obstacle => {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });

    if (gameState.running) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
  }, [gameState, keys]);

  useEffect(() => {
    if (gameState.running && gameState.timeLeft <= 0) {
      endGame();
    }
  }, [gameState.timeLeft, gameState.running, endGame]);

  useEffect(() => {
    if (gameState.running) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState.running, gameLoop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
        setKeys(prev => ({ ...prev, [e.code]: true }));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
        setKeys(prev => ({ ...prev, [e.code]: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (spawnerRef.current) clearInterval(spawnerRef.current);
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-testid="game-overlay"
        >
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-2xl p-8 text-center max-w-md mx-auto shadow-2xl border border-gray-200 dark:border-gray-700"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Data Collection Game</h3>
              <Button
                onClick={onClose}
                variant="ghost"
                size="icon"
                data-testid="button-close-game"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Collect green data points while avoiding red obstacles! Use arrow keys to move.
            </p>

            <canvas
              ref={canvasRef}
              width={400}
              height={300}
              className="border-2 border-gray-300 dark:border-gray-600 rounded-lg mb-4 bg-gray-50 dark:bg-gray-800"
              data-testid="game-canvas"
            />

            <div className="flex justify-between items-center text-sm mb-6 text-gray-700 dark:text-gray-300">
              <span data-testid="text-score">Score: {gameState.score}</span>
              <span data-testid="text-high-score">High Score: {highScore}</span>
              <span data-testid="text-time">Time: {gameState.timeLeft}s</span>
            </div>

            <div className="flex gap-4 justify-center">
              {!gameState.running ? (
                <Button
                  onClick={startGame}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
                  data-testid="button-start-game"
                >
                  {gameState.score > 0 ? 'Play Again' : 'Start Game'}
                </Button>
              ) : (
                <Button
                  onClick={endGame}
                  variant="destructive"
                  className="px-6 py-2"
                  data-testid="button-end-game"
                >
                  End Game
                </Button>
              )}
              
              <Button
                onClick={resetGame}
                variant="outline"
                className="px-4 py-2"
                data-testid="button-reset-game"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>

            {!gameState.running && gameState.score > 0 && (
              <motion.div
                className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 25 }}
              >
                Game Over! Final Score: {gameState.score}
                {gameState.score === highScore && " 🎉 New High Score!"}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
