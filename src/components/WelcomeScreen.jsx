import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';
import TeddyGuide from './TeddyGuide';

/**
 * Section 1: Mysterious full-screen cinematic introduction with portrait centerpiece.
 */
export default function WelcomeScreen({ onStart }) {
  const { welcome, siteTitle, tagline, portraitImage, portraitAlt } = birthdayContent;

  return (
    <section
      aria-label="Welcome"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-14 text-center"
    >
      {/* Ambient midnight purple & soft pink nebula glows */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B99AFF]/18 blur-[95px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full bg-[#F3B6D2]/12 blur-[90px]"
      />

      {/* Subtle botanical & star accents */}
      <div className="animate-float-slow pointer-events-none absolute top-14 left-6 opacity-55 sm:top-20 sm:left-16">
        <GlowingButterfly size={36} />
      </div>
      <div
        className="animate-float-slow pointer-events-none absolute right-6 bottom-20 opacity-50 sm:right-20"
        style={{ animationDelay: '2s' }}
      >
        <NightFlower size={44} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-xs font-medium tracking-[0.28em] text-[#B99AFF] uppercase sm:text-sm"
        >
          {siteTitle}
        </motion.p>

        {/* Portrait Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8"
        >
          {/* Soft lavender glow halo */}
          <div
            aria-hidden="true"
            className="animate-pulse-glow absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#B99AFF]/35 via-[#F3B6D2]/20 to-[#B99AFF]/35 blur-xl"
          />

          {/* Decorative floating stars & flower around portrait */}
          <Star
            aria-hidden="true"
            className="animate-float-slow absolute -top-3 -right-3 z-20 h-5 w-5 fill-[#FFF8FF]/70 text-[#B99AFF]"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -bottom-4 -left-4 z-20 opacity-85"
            style={{ animationDelay: '1.4s' }}
          >
            <NightFlower size={32} />
          </div>

          <div className="relative h-56 w-44 overflow-hidden rounded-[1.75rem] border border-[#B99AFF]/45 bg-[#151024] p-1.5 shadow-[0_20px_60px_rgba(8,6,17,0.85),0_0_40px_rgba(185,154,255,0.22)] sm:h-68 sm:w-52">
            <img
              src={portraitImage}
              alt={portraitAlt}
              width={208}
              height={272}
              loading="eager"
              decoding="async"
              className="h-full w-full rounded-[1.35rem] object-cover object-[32%_18%]"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial glow-text text-4xl leading-tight font-medium tracking-tight text-[#FFF8FF] sm:text-6xl"
        >
          {welcome.introLine}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-lg font-light text-[#B9ADC9] sm:text-2xl"
        >
          {welcome.revealLine}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="mt-2.5 text-sm italic text-[#F3B6D2]/80"
        >
          {tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
        >
          <TeddyGuide
            state="WELCOME"
            pointDirection="right"
            message="Psst… click here! 🧸"
            className="shrink-0"
          />
          <button
            type="button"
            onClick={onStart}
            className="glow-button group relative inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-[#B99AFF]/45 bg-gradient-to-r from-[#B99AFF]/25 via-[#151024]/90 to-[#F3B6D2]/25 px-8 py-4 text-sm font-medium tracking-wide text-[#FFF8FF] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF] sm:text-base"
          >
            <Sparkles className="h-4 w-4 text-[#F3B6D2] transition-transform duration-500 group-hover:rotate-12" />
            <span>{welcome.ctaLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
