import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';
import { TRACKS } from '../constants/music';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
        if (isPlaying) {
            audioRef.current.play().catch(e => console.error("Playback failed", e));
        } else {
            audioRef.current.pause();
        }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipTrack = (direction: number) => {
    setCurrentTrackIndex((prev) => (prev + direction + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-80 border-4 border-l-8 border-fuchsia-500 bg-slate-950 p-4 shadow-[5px_5px_0_theme(colors.cyan.600)] text-white">
      <div className="flex items-center gap-3 mb-4">
        <Music className="text-fuchsia-400" />
        <span className="font-mono text-cyan-400 tracking-wider">TRACK_DATA::{currentTrack.title}</span>
      </div>
      <audio ref={audioRef} src={currentTrack.url} onEnded={() => skipTrack(1)} />
      <div className="flex justify-center gap-4">
        <button onClick={() => skipTrack(-1)} className="text-fuchsia-400 hover:text-white"><SkipBack /></button>
        <button onClick={togglePlay} className="p-2 border border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-900 transition">
          {isPlaying ? <Pause /> : <Play />}
        </button>
        <button onClick={() => skipTrack(1)} className="text-fuchsia-400 hover:text-white"><SkipForward /></button>
      </div>
    </div>
  );
}
