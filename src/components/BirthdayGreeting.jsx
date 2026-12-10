import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';

/**
 * Revealed inside Section 2 once the 3D gift box is opened.
 */
export default function BirthdayGreeting() {
  const { gift, tagline } = birthdayContent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-8 max-w-3xl text-center"
    >
      <div className="mb-5 flex items-center justify-center gap-4">
        <NightFlower size={34} className="opacity-80" />
        <GlowingButterfly size={34} color="#F3B6D2" />
        <NightFlower size={34} className="opacity-80" />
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
        className="mt-12 flex flex-col items-center gap-2 text-xs tracking-widest text-[#B9ADC9]/75 uppercase"
      >
        <span>{gift.scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#B99AFF]" />
      </motion.div>
    </motion.div>
  );
}
