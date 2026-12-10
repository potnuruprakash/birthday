import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';

/**
 * Revealed inside Section 2 once the 3D gift box is opened.
 * Smoothly reveals her portrait with glowing particles & birthday greeting.
 */
export default function BirthdayGreeting() {
  const { gift, tagline, portraitImage, portraitAlt } = birthdayContent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-8 flex max-w-3xl flex-col items-center text-center"
    >
      {/* Revealed Portrait with smooth scale + fade and subtle glowing particles */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8"
      >
        <div
          aria-hidden="true"
          className="animate-pulse-glow absolute -inset-4 rounded-full bg-gradient-to-tr from-[#B99AFF]/40 via-[#F3B6D2]/25 to-[#B99AFF]/35 blur-2xl"
        />

        {/* Subtle glowing particles around portrait */}
        {[
          { top: '-10%', left: '12%', delay: 0 },
          { top: '18%', right: '-12%', delay: 0.8 },
          { bottom: '8%', left: '-10%', delay: 1.5 },
          { bottom: '-8%', right: '18%', delay: 2.1 },
        ].map((pos, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.25, 0.8] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: pos.delay }}
            style={pos}
            className="absolute z-20 h-2 w-2 rounded-full bg-[#FFF8FF] shadow-[0_0_12px_#F3B6D2]"
          />
        ))}

        <div className="relative h-52 w-52 overflow-hidden rounded-full border-2 border-[#F3B6D2]/50 bg-[#151024] p-1.5 shadow-[0_20px_60px_rgba(8,6,17,0.85),0_0_45px_rgba(243,182,210,0.28)] sm:h-60 sm:w-60">
          <img
            src={portraitImage}
            alt={portraitAlt}
            width={240}
            height={240}
            decoding="async"
            className="h-full w-full rounded-full object-cover object-[32%_16%]"
          />
        </div>
      </motion.div>

      <div className="mb-4 flex items-center justify-center gap-4">
        <NightFlower size={32} className="opacity-80" />
        <GlowingButterfly size={32} color="#F3B6D2" />
        <NightFlower size={32} className="opacity-80" />
      </div>

      <p className="mb-3 text-xs font-medium tracking-[0.28em] text-[#F3B6D2] uppercase sm:text-sm">
        {tagline}
      </p>

      <h2 className="font-editorial glow-text bg-gradient-to-r from-[#FFF8FF] via-[#B99AFF] to-[#F3B6D2] bg-clip-text text-4xl leading-[1.12] font-semibold tracking-tight text-transparent sm:text-6xl md:text-7xl">
        {gift.mainGreeting}
      </h2>

      <p className="mt-5 text-lg font-light text-[#B9ADC9] sm:text-2xl">
        {gift.subheading}
      </p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-2 text-xs tracking-widest text-[#B9ADC9]/75 uppercase"
      >
        <span>{gift.scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#B99AFF]" />
      </motion.div>
    </motion.div>
  );
}
