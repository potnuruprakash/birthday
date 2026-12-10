import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, RotateCcw, Wind } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';
import TeddyGuide from './TeddyGuide';

/**
 * Section 7: Final birthday celebration with an illustrated SVG/CSS cake,
 * TeddyGuide blowing toward the candles, optional user-initiated mic blow
 * detection, confetti trigger, portrait in a glassmorphism frame, and restart.
 */
export default function BirthdayCake({ onBlowCandles, onRestart }) {
  const [candlesOut, setCandlesOut] = useState(false);
  const [teddyState, setTeddyState] = useState('BREATHING');
  const [micStatus, setMicStatus] = useState('idle'); // 'idle' | 'listening' | 'unavailable'
  const micCleanupRef = useRef(null);
  const { celebration, portraitImage, portraitAlt } = birthdayContent;

  const stopMicrophone = useCallback(() => {
    if (micCleanupRef.current) {
      micCleanupRef.current();
      micCleanupRef.current = null;
    }
  }, []);

  const handleBlow = useCallback(() => {
    setCandlesOut((prev) => {
      if (prev) return prev;
      onBlowCandles?.();
      return true;
    });
    stopMicrophone();
    setMicStatus('idle');
  }, [onBlowCandles, stopMicrophone]);

  // Alternate teddy between BREATHING (inhale) and BLOWING toward the candles
  useEffect(() => {
    if (candlesOut) return undefined;

    const intervalId = window.setInterval(() => {
      setTeddyState((prev) => (prev === 'BREATHING' ? 'BLOWING' : 'BREATHING'));
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, [candlesOut]);

  useEffect(() => {
    return () => stopMicrophone();
  }, [stopMicrophone]);

  const enableMicToBlow = async () => {
    if (candlesOut || micStatus === 'listening') return;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('unavailable');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        stream.getTracks().forEach((t) => t.stop());
        setMicStatus('unavailable');
        return;
      }

      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let rafId = null;
      let consecutiveBlowFrames = 0;

      setMicStatus('listening');

      const cleanup = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
      };
      micCleanupRef.current = cleanup;

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i += 1) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;

        if (avg > 42) {
          consecutiveBlowFrames += 1;
          if (consecutiveBlowFrames >= 6) {
            handleBlow();
            return;
          }
        } else {
          consecutiveBlowFrames = Math.max(0, consecutiveBlowFrames - 1);
        }

        rafId = window.requestAnimationFrame(checkVolume);
      };

      rafId = window.requestAnimationFrame(checkVolume);
    } catch {
      setMicStatus('unavailable');
    }
  };

  const candlePositions = [88, 120, 152];

  return (
    <section
      id="celebration-section"
      aria-label="Final Birthday Celebration"
      className="relative mx-auto flex min-h-[95dvh] w-full max-w-4xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8"
    >
      {/* Ambient celebration glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-all duration-1000 ${
          candlesOut ? 'bg-[#F3B6D2]/22' : 'bg-[#B99AFF]/15'
        }`}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-8"
      >
        <p className="text-xs font-medium tracking-[0.26em] text-[#B99AFF] uppercase">
          {celebration.sectionLabel}
        </p>
        <h2 className="font-editorial glow-text mt-3 text-3xl font-medium text-[#FFF8FF] sm:text-5xl">
          {candlesOut ? celebration.afterBlowHeading : celebration.sectionTitle}
        </h2>
      </motion.div>

      {/* Teddy Guide + Illustrated SVG Birthday Cake */}
      <div className="relative z-10 my-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
        <TeddyGuide
          state={candlesOut ? 'CELEBRATING' : teddyState}
          pointDirection="right"
          message={
            candlesOut
              ? 'Yay! Your wish is on its way! 💗'
              : 'Come on! Make a wish and blow the candles! 🧸💨'
          }
          className="shrink-0"
        />

        <svg
          width="240"
          height="220"
          viewBox="0 0 240 220"
          fill="none"
          role="img"
          aria-label={
            candlesOut
              ? 'Birthday cake with candles blown out'
              : 'Birthday cake with glowing candles'
          }
          className="shrink-0 drop-shadow-[0_24px_45px_rgba(4,2,10,0.85)]"
        >
          {/* Plate */}
          <ellipse cx="120" cy="196" rx="96" ry="12" fill="#1E1633" stroke="#B99AFF" strokeOpacity="0.3" strokeWidth="1.2" />

          {/* Bottom Tier */}
          <rect x="46" y="138" width="148" height="54" rx="14" fill="url(#tierBottom)" stroke="#B99AFF" strokeOpacity="0.25" />
          {/* Bottom Frosting Drip */}
          <path
            d="M46 146C46 138 56 138 66 138H174C184 138 194 138 194 146V154C186 160 178 150 170 156C162 162 154 150 146 156C138 162 130 150 120 156C110 162 102 150 94 156C86 162 78 150 70 156C62 162 54 152 46 154V146Z"
            fill="#F3B6D2"
            fillOpacity="0.75"
          />

          {/* Top Tier */}
          <rect x="68" y="94" width="104" height="46" rx="12" fill="url(#tierTop)" stroke="#F3B6D2" strokeOpacity="0.3" />
          {/* Top Frosting Drip */}
          <path
            d="M68 100C68 94 74 94 82 94H158C166 94 172 94 172 100V108C164 113 156 104 148 110C140 116 132 104 120 110C108 116 100 104 92 110C84 116 76 105 68 108V100Z"
            fill="#FFF8FF"
            fillOpacity="0.88"
          />

          {/* Decorative pearls */}
          {[62, 82, 102, 120, 138, 158, 178].map((cx) => (
            <circle key={cx} cx={cx} cy="182" r="2.6" fill="#FFF8FF" fillOpacity="0.75" />
          ))}

          {/* Candles */}
          {candlePositions.map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx - 4}
                y="62"
                width="8"
                height="32"
                rx="3"
                fill={i === 1 ? '#F3B6D2' : '#B99AFF'}
                stroke="#FFF8FF"
                strokeOpacity="0.35"
              />
              {/* Wick */}
              <line x1={cx} y1="56" x2={cx} y2="62" stroke="#FFF8FF" strokeWidth="1.4" strokeLinecap="round" />

              {!candlesOut ? (
                <g
                  className="animate-flame"
                  style={{
                    transform: teddyState === 'BLOWING' ? 'skewX(12deg) scaleY(0.88)' : 'none',
                    transition: 'transform 0.35s ease-out',
                  }}
                >
                  {/* Outer flame glow */}
                  <circle cx={cx} cy="48" r="13" fill="#FDE68A" fillOpacity="0.22" />
                  {/* Flame */}
                  <path
                    d={`M${cx} 35C${cx + 5} 43 ${cx + 5} 53 ${cx} 55C${cx - 5} 53 ${cx - 5} 43 ${cx} 35Z`}
                    fill="url(#flameGrad)"
                  />
                </g>
              ) : (
                <circle
                  cx={cx}
                  cy="48"
                  r="4"
                  fill="#B9ADC9"
                  className="animate-smoke"
                />
              )}
            </g>
          ))}

          <defs>
            <linearGradient id="tierBottom" x1="46" y1="138" x2="194" y2="192" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2D1E4E" />
              <stop offset="1" stopColor="#17102B" />
            </linearGradient>
            <linearGradient id="tierTop" x1="68" y1="94" x2="172" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B2763" />
              <stop offset="1" stopColor="#21163A" />
            </linearGradient>
            <linearGradient id="flameGrad" x1="0" y1="35" x2="0" y2="55" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF8FF" />
              <stop offset="0.45" stopColor="#FDE68A" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Interaction / Final Message */}
      <AnimatePresence mode="wait">
        {!candlesOut ? (
          <motion.div
            key="blow-controls"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative z-10 mt-4 flex flex-col items-center"
          >
            <p className="mb-5 max-w-md text-sm text-[#B9ADC9] sm:text-base">
              {micStatus === 'listening'
                ? 'Listening… gently blow toward your microphone to put out the candles!'
                : micStatus === 'unavailable'
                  ? 'Microphone unavailable or declined — tap the button below to blow out the candles!'
                  : celebration.beforeBlowHint}
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleBlow}
                className="glow-button inline-flex min-h-[52px] cursor-pointer items-center gap-3 rounded-full border border-[#F3B6D2]/50 bg-gradient-to-r from-[#B99AFF]/25 via-[#151024]/90 to-[#F3B6D2]/30 px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFF8FF] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B6D2] sm:text-base"
              >
                <Wind className="h-4 w-4 text-[#F3B6D2]" />
                <span>{celebration.blowButtonLabel}</span>
              </button>

              {micStatus !== 'listening' && (
                <button
                  type="button"
                  onClick={enableMicToBlow}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#B99AFF]/30 bg-[#151024]/80 px-5 py-2.5 text-xs font-medium tracking-wider text-[#B9ADC9] uppercase transition-colors hover:border-[#F3B6D2]/50 hover:text-[#FFF8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF]"
                >
                  <Mic className="h-3.5 w-3.5 text-[#B99AFF]" />
                  <span>Use Mic to Blow</span>
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="final-message"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative z-10 mt-6 flex max-w-2xl flex-col items-center rounded-3xl p-8 sm:p-12"
          >
            {/* Portrait inside premium glassmorphism frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6"
            >
              <div
                aria-hidden="true"
                className="animate-pulse-glow absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#B99AFF]/35 to-[#F3B6D2]/30 blur-xl"
              />
              <div className="relative h-44 w-36 overflow-hidden rounded-2xl border border-[#FFF8FF]/25 bg-[#151024]/70 p-1.5 backdrop-blur-md shadow-[0_18px_45px_rgba(4,2,10,0.75)] sm:h-52 sm:w-42">
                <img
                  src={portraitImage}
                  alt={portraitAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover object-[32%_18%]"
                />
              </div>
            </motion.div>

            <div className="mb-4 flex items-center justify-center gap-4">
              <NightFlower size={30} />
              <GlowingButterfly size={30} color="#F3B6D2" />
              <NightFlower size={30} />
            </div>

            <div className="space-y-1.5">
              {celebration.finalLines.map((line, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[#B9ADC9] sm:text-xl"
                >
                  {line}
                </p>
              ))}
            </div>

            <h3 className="font-editorial glow-text mt-6 bg-gradient-to-r from-[#FFF8FF] via-[#B99AFF] to-[#F3B6D2] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-5xl">
              {celebration.finalHeadline}
            </h3>

            <div className="mt-9">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border border-[#B99AFF]/35 bg-[#151024]/85 px-6 py-3 text-xs font-medium tracking-wider text-[#FFF8FF] uppercase transition-all hover:border-[#F3B6D2]/60 hover:bg-[#1E1633] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#B99AFF]" />
                <span>{celebration.restartButtonLabel}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
