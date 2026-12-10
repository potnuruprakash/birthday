import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { GlowingButterfly, NightFlower } from './BotanicalAccents';

/**
 * Dedicated Portrait Section: "A face full of sunshine."
 * Features a large portrait in an elegant rounded frame, soft lavender &
 * blush-pink glow, floating butterflies/flowers, and subtle pointer parallax.
 */
export default function PortraitSpotlight() {
  const { portraitSection, portraitImage, portraitAlt } = birthdayContent;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 12 });
  };

  return (
    <section
      id="portrait-section"
      aria-label={portraitSection.sectionTitle}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative mx-auto w-full max-w-5xl overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Soft lavender & blush-pink background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B99AFF]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 h-72 w-72 -translate-y-1/2 rounded-full bg-[#F3B6D2]/12 blur-[110px]"
      />

      <div className="glass-card relative grid grid-cols-1 items-center gap-10 rounded-3xl p-7 sm:p-12 md:grid-cols-12 md:gap-12">
        {/* Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xs md:col-span-5"
        >
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            }}
          >
            {/* Floating butterfly & flower accents */}
            <div className="animate-float-slow pointer-events-none absolute -top-5 -left-4 z-20">
              <GlowingButterfly size={38} color="#F3B6D2" />
            </div>
            <div
              className="animate-float-slow pointer-events-none absolute -right-4 -bottom-4 z-20"
              style={{ animationDelay: '1.8s' }}
            >
              <NightFlower size={42} />
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-[#B99AFF]/35 bg-[#151024] p-2 shadow-[0_24px_65px_rgba(4,2,10,0.8),0_0_45px_rgba(185,154,255,0.2)]">
              <img
                src={portraitImage}
                alt={portraitAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-[1.5rem] object-cover object-[32%_18%]"
              />
            </div>
          </div>
        </motion.div>

        {/* Editorial Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:col-span-7 md:text-left"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.26em] text-[#F3B6D2] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{portraitSection.sectionLabel}</span>
          </div>

          <h2 className="font-editorial glow-text text-3xl leading-tight font-medium text-[#FFF8FF] sm:text-5xl">
            {portraitSection.sectionTitle}
          </h2>

          <p className="mt-6 text-base leading-relaxed font-light text-[#B9ADC9] sm:text-xl sm:leading-relaxed">
            {portraitSection.message}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
