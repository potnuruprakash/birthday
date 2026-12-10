import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

/**
 * Gentle, optional background music controller.
 * - Never autoplays on load.
 * - Starts only when explicitly toggled by the user.
 * - Plays custom `musicSrc` if configured and available, or falls back
 *   to a soft, royalty-free Web Audio ambient music-box progression.
 */
export default function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const webAudioRef = useRef({ ctx: null, intervalId: null, masterGain: null });

  const stopWebAudio = () => {
    const { ctx, intervalId, masterGain } = webAudioRef.current;
    if (intervalId) {
      window.clearInterval(intervalId);
    }
    if (masterGain && ctx) {
      try {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      } catch {
        // Ignore if context already closed
      }
    }
    if (ctx) {
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 450);
    }
    webAudioRef.current = { ctx: null, intervalId: null, masterGain: null };
  };

  const startWebAudio = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 1.2);
    masterGain.connect(ctx.destination);

    // Gentle dreamy pentatonic music-box notes (Fmaj7 / Dm9 feel)
    const notes = [349.23, 440.0, 523.25, 659.25, 587.33, 440.0, 523.25, 698.46];
    let step = 0;

    const playNote = (freq) => {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.32, now + 0.06);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 2.7);
    };

    playNote(notes[0]);
    const intervalId = window.setInterval(() => {
      step = (step + 1) % notes.length;
      playNote(notes[step]);
    }, 1150);

    webAudioRef.current = { ctx, intervalId, masterGain };
    return true;
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopWebAudio();
      setIsPlaying(false);
      return;
    }

    const src = birthdayContent.musicSrc?.trim();
    if (src) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(src);
          audio.loop = true;
          audio.volume = 0.45;
          audioRef.current = audio;
        }
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // If custom file fails or is missing, fall back smoothly to ambient chime
      }
    }

    const started = startWebAudio();
    if (started) {
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopWebAudio();
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="glass-pill group flex min-h-[44px] items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium tracking-wide text-[#FFF8FF] transition-all duration-300 hover:border-[#B99AFF]/50 hover:shadow-[0_0_24px_rgba(185,154,255,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF]"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
            isPlaying
              ? 'bg-[#B99AFF]/25 text-[#F3B6D2]'
              : 'bg-white/5 text-[#B9ADC9] group-hover:text-[#FFF8FF]'
          }`}
        >
          {isPlaying ? <Music className="h-3.5 w-3.5 animate-pulse" /> : <VolumeX className="h-3.5 w-3.5" />}
        </span>
        <span className="hidden sm:inline">
          {isPlaying ? `${birthdayContent.musicLabel} · On` : 'Music · Off'}
        </span>
        <span className="sm:hidden">{isPlaying ? 'On' : 'Music'}</span>
      </button>
    </div>
  );
}
