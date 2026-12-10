import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import BirthdayGreeting from './BirthdayGreeting';
import TeddyGuide from './TeddyGuide';

/**
 * Section 2: Interactive 3D-style CSS gift box.
 * Clicking/tapping opens the lid, releases glowing particles,
 * triggers confetti, and reveals the main birthday greeting.
 */
export default function GiftReveal({ onOpenGift }) {
  const [isOpened, setIsOpened] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const timerRef = useRef(null);
  const { gift } = birthdayContent;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    onOpenGift?.();
    timerRef.current = window.setTimeout(() => {
      setShowGreeting(true);
    }, 650);
  };

  return (
    <section
      id="gift-section"
      aria-label="Birthday Surprise"
      className="relative flex min-h-[92dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-20 sm:px-8"
    >
      {/* Soft radial spotlight behind gift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B99AFF]/14 blur-[110px]"
      />

      <AnimatePresence mode="wait">
        {!isOpened && (
          <motion.div
            key="gift-prompt"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            <p className="text-xs font-medium tracking-[0.26em] text-[#B99AFF] uppercase">
              A Surprise Awaits
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[#FFF8FF] sm:text-5xl">
              {gift.prompt}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D CSS Gift Box + Teddy Guide */}
      <div className="perspective-1000 relative flex flex-col items-center">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <TeddyGuide
            state={isOpened ? 'CELEBRATING' : 'GIFT'}
            pointDirection="right"
            message={isOpened ? 'Yay! Open it goes! ✨' : 'Open your little surprise!'}
            className="shrink-0"
          />
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpened}
            aria-label={isOpened ? 'Gift box opened' : 'Open birthday gift box'}
            className={`group relative flex h-52 w-52 items-center justify-center rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF] sm:h-60 sm:w-60 ${
              isOpened ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
          {/* Floating glow particles released when opened */}
          {isOpened && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {Array.from({ length: 14 }).map((_, idx) => {
                const angle = (idx / 14) * Math.PI * 2;
                const dist = 85 + (idx % 3) * 32;
                return (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist - 40,
                      scale: 1.4,
                    }}
                    transition={{ duration: 1.35, ease: 'easeOut' }}
                    className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      backgroundColor: idx % 2 === 0 ? '#B99AFF' : '#F3B6D2',
                      boxShadow: '0 0 12px currentColor',
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* 3D Box Assembly */}
          <motion.div
            animate={
              isOpened
                ? { scale: 0.88, y: 12, opacity: 0.9 }
                : { y: [0, -8, 0] }
            }
            transition={
              isOpened
                ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="preserve-3d relative h-36 w-36 sm:h-44 sm:w-44"
          >
            {/* Inner light burst when opened */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isOpened ? { opacity: 1, scale: 1.35 } : { opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pointer-events-none absolute -top-10 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#B99AFF]/60 via-[#F3B6D2]/50 to-transparent blur-xl"
            />

            {/* Gift Lid */}
            <motion.div
              animate={
                isOpened
                  ? { y: -54, x: 18, rotateZ: 22, rotateX: -28, opacity: 0.2 }
                  : { y: 0, x: 0, rotateZ: 0, rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mx-auto h-10 w-[106%] -translate-x-[3%] rounded-xl border border-[#FFF8FF]/25 bg-gradient-to-br from-[#2C1E4A] via-[#1E1436] to-[#151024] shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
            >
              {/* Lid Horizontal Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-b from-[#F3B6D2] to-[#B99AFF] opacity-90 shadow-[0_0_16px_rgba(243,182,210,0.45)]" />
              {/* Ribbon Bow */}
              <div className="absolute -top-5 left-1/2 flex -translate-x-1/2 items-center justify-center">
                <span className="h-5 w-7 -rotate-12 rounded-full border-2 border-[#F3B6D2] bg-[#B99AFF]/30 shadow-[0_0_12px_rgba(185,154,255,0.5)]" />
                <span className="h-5 w-7 rotate-12 rounded-full border-2 border-[#F3B6D2] bg-[#B99AFF]/30 shadow-[0_0_12px_rgba(185,154,255,0.5)]" />
                <span className="absolute h-3.5 w-3.5 rounded-full bg-[#FFF8FF] shadow-[0_0_10px_#F3B6D2]" />
              </div>
            </motion.div>

            {/* Gift Base */}
            <div className="relative z-10 -mt-1 h-28 w-full overflow-hidden rounded-b-2xl border border-[#B99AFF]/25 bg-gradient-to-b from-[#23183C] via-[#17102B] to-[#0E091A] shadow-[0_24px_50px_rgba(4,2,10,0.8)] sm:h-34">
              {/* Vertical Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-b from-[#F3B6D2]/90 via-[#B99AFF]/85 to-[#B99AFF]/65" />
              {/* Horizontal Ribbon */}
              <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#B99AFF]/60 via-[#F3B6D2]/85 to-[#B99AFF]/60" />
              {/* Subtle glass sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />
            </div>
          </motion.div>

          {/* Ground shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 h-4 w-36 rounded-full bg-[#B99AFF]/20 blur-md transition-transform duration-500 group-hover:scale-110"
          />
          </button>
        </div>

        {!isOpened && (
          <motion.button
            type="button"
            onClick={handleOpen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B99AFF]/30 bg-[#151024]/80 px-5 py-2 text-xs font-medium tracking-wider text-[#B9ADC9] uppercase transition-colors hover:border-[#F3B6D2]/50 hover:text-[#FFF8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F3B6D2]" />
            <span>{gift.tapHint}</span>
          </motion.button>
        )}
      </div>

      {showGreeting && <BirthdayGreeting />}
    </section>
  );
}
