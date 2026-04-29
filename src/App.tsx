import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-white font-mono p-4 flex flex-col items-center justify-center border-4 border-dashed border-magenta-500">
      <h1 className="text-5xl font-bold text-cyan-400 mb-8 glitch-text shadow-[0_0_15px_theme(colors.cyan.400)]">
        NEON_SNAKE_SYNTH_v1.0
      </h1>
      
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <SnakeGame onScoreUpdate={setScore} />
        <div className="flex flex-col gap-4">
            <div className="w-80 border-4 border-l-8 border-cyan-500 bg-slate-950 p-4 shadow-[5px_5px_0_theme(colors.fuchsia.600)]">
                <p className="text-2xl font-bold text-cyan-300">SCORE: {String(score).padStart(5, '0')}</p>
            </div>
            <MusicPlayer />
        </div>
      </div>
    </div>
  );
}
