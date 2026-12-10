import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';

/**
 * Section 1: Mysterious full-screen cinematic introduction.
 */
export default function WelcomeScreen({ onStart }) {
  const { welcome, siteTitle, tagline } = birthdayContent;

  return (
    <section
      aria-label="Welcome"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
    >
      {/* Ambient midnight purple & soft pink nebula glows */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B99AFF]/15 blur-[95px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full bg-[#F3B6D2]/12 blur-[90px]"
      />

      {/* Subtle botanical accents */}
      <div className="animate-float-slow pointer-events-none absolute top-16 left-6 opacity-50 sm:top-24 sm:left-16">
        <GlowingButterfly size={38} />
      </div>
      <div className="animate-float-slow pointer-events-none absolute right-6 bottom-24 opacity-45 sm:right-20" style={{ animationDelay: '2s' }}>
        <NightFlower size={46} />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-xs font-medium tracking-[0.28em] text-[#B99AFF] uppercase sm:text-sm"
        >
          {siteTitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial glow-text text-4xl leading-tight font-medium tracking-tight text-[#FFF8FF] sm:text-6xl md:text-7xl"
        >
          {welcome.introLine}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-lg font-light text-[#B9ADC9] sm:text-2xl"
        >
          {welcome.revealLine}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.55 }}
          className="mt-3 text-sm italic text-[#F3B6D2]/80"
        >
          {tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onStart}
            className="glow-button group relative inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#B99AFF]/45 bg-gradient-to-r from-[#B99AFF]/25 via-[#151024]/90 to-[#F3B6D2]/25 px-8 py-4 text-sm font-medium tracking-wide text-[#FFF8FF] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF] sm:text-base"
          >
            <Sparkles className="h-4 w-4 text-[#F3B6D2] transition-transform duration-500 group-hover:rotate-12" />
            <span>{welcome.ctaLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
