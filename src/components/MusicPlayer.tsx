import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "Synth Runner",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth1/400/400"
  },
  {
    id: 2,
    title: "Cyber Synth",
    artist: "Digital Ghost",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/synth2/400/400"
  },
  {
    id: 3,
    title: "Retro Wave",
    artist: "Wave Master",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth3/400/400"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const val = parseFloat(e.target.value);
      const time = (val / 100) * audioRef.current.duration;
      audioRef.current.currentTime = time;
      setProgress(val);
    }
  };

  return (
    <div className="w-full bg-black p-4 md:p-6 space-y-8">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
      
      <div className="flex flex-col gap-4">
        <motion.div 
          key={currentTrack.id}
          className="relative aspect-square w-full bg-zinc-900 border-2 border-neon-cyan overflow-hidden group shadow-[4px_4px_0_0_#ff00ff]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale contrast-125 opacity-80 group-hover:grayscale-0 transition-all duration-300"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neon-cyan/10 group-hover:bg-transparent pointer-events-none transition-colors" />
          <div className="absolute top-2 left-2 bg-black px-2 py-1 text-[8px] uppercase tracking-widest text-neon-cyan border border-neon-cyan flicker">
            AUDIO_ID_0x{currentTrack.id}
          </div>
        </motion.div>
        
        <div className="border-l-4 border-neon-magenta pl-4 py-2">
          <h3 className="font-pixel font-bold text-3xl text-white uppercase leading-none glitch-cyan">{currentTrack.title}</h3>
          <p className="text-neon-cyan text-xs uppercase tracking-[0.2em] mt-1 font-sans opacity-70">SOURCE: {currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        <input 
          type="range"
          min="0"
          max="100"
          value={progress || 0}
          onChange={handleProgressChange}
          className="w-full h-4 bg-zinc-900 appearance-none cursor-pointer accent-neon-magenta border-2 border-white/10"
        />
        
        <div className="flex items-center justify-between">
          <button onClick={skipBackward} className="text-neon-cyan hover:text-white transition-colors p-2 border-2 border-transparent hover:border-neon-cyan active:bg-neon-cyan active:text-black">
            <SkipBack size={32} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 bg-neon-magenta text-black flex items-center justify-center shadow-[6px_6px_0_0_#00ffff] hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause size={48} fill="currentColor" /> : <Play size={48} fill="currentColor" className="ml-1" />}
          </button>

          <button onClick={skipForward} className="text-neon-cyan hover:text-white transition-colors p-2 border-2 border-transparent hover:border-neon-cyan active:bg-neon-cyan active:text-black">
            <SkipForward size={32} />
          </button>
        </div>
      </div>

      <div className="h-10 flex items-center justify-center border-2 border-neon-cyan/20 bg-neon-cyan/5">
        <AnimatePresence mode="wait">
          <motion.p
            key={isPlaying ? 'playing' : 'paused'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-pixel text-2xl uppercase tracking-[0.2em] text-neon-cyan flicker"
          >
            {isPlaying ? 'LINK_ESTABLISHED' : 'SYNC_LOST_WAITING...'}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 h-8">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              backgroundColor: isPlaying ? (Math.random() > 0.5 ? '#00ffff' : '#ff00ff') : '#111',
              opacity: isPlaying ? [0.2, 1, 0.2] : 0.2
            }}
            transition={{ 
              duration: 0.1 + Math.random() * 0.4, 
              repeat: Infinity,
            }}
            className="w-full h-full border border-white/5"
          />
        ))}
      </div>
    </div>
  );
}
