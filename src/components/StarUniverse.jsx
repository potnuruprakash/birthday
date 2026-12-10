import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

/**
 * Section 5: Interactive night-sky constellation ("Our Little Universe").
 * Works seamlessly with tap on mobile and click + subtle parallax on desktop.
 */
export default function StarUniverse() {
  const { universe } = birthdayContent;
  const [activeStarIndex, setActiveStarIndex] = useState(2);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const activeStar = universe.stars[activeStarIndex];

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 10 });
  };

  return (
    <section
      id="universe-section"
      aria-label="Our Little Universe"
      className="relative mx-auto w-full max-w-5xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.26em] text-[#B99AFF] uppercase">
          {universe.sectionLabel}
        </p>
        <h2 className="font-editorial glow-text mt-3 text-3xl font-medium text-[#FFF8FF] sm:text-5xl">
          {universe.sectionTitle}
        </h2>
        <blockquote className="font-editorial mt-6 text-xl leading-relaxed italic text-[#F3B6D2]/95 sm:text-2xl">
          “{universe.quote}”
        </blockquote>
        <p className="mt-4 text-xs tracking-widest text-[#B9ADC9]/75 uppercase">
          {universe.instruction}
        </p>
      </motion.div>

      {/* Constellation Sky Container */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setParallax({ x: 0, y: 0 })}
        className="glass-card relative mx-auto h-[360px] w-full overflow-hidden rounded-3xl sm:h-[430px]"
      >
        {/* Ambient nebula glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(185,154,255,0.16),transparent_65%)]"
        />

        {/* Parallax inner layer */}
        <div
          className="relative h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
        >
          {/* Delicate Constellation Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {universe.connections.map(([fromIdx, toIdx], idx) => {
              const from = universe.stars[fromIdx];
              const to = universe.stars[toIdx];
              const isConnectedToActive =
                fromIdx === activeStarIndex || toIdx === activeStarIndex;

              return (
                <line
                  key={idx}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isConnectedToActive ? '#F3B6D2' : '#B99AFF'}
                  strokeOpacity={isConnectedToActive ? 0.65 : 0.25}
                  strokeWidth={isConnectedToActive ? 0.45 : 0.28}
                  strokeDasharray={isConnectedToActive ? 'none' : '1.2 1.2'}
                />
              );
            })}
          </svg>

          {/* Interactive Stars */}
          {universe.stars.map((star, idx) => {
            const isSelected = idx === activeStarIndex;

            return (
              <button
                key={star.id}
                type="button"
                onClick={() => setActiveStarIndex(idx)}
                aria-label={`Star ${star.label}: reveal birthday wish`}
                aria-pressed={isSelected}
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                }}
                className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B6D2]"
              >
                {/* Halo */}
                <span
                  aria-hidden="true"
                  className={`absolute rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'h-9 w-9 bg-[#F3B6D2]/25 blur-sm'
                      : 'h-6 w-6 bg-[#B99AFF]/15 blur-sm group-hover:h-8 group-hover:w-8 group-hover:bg-[#B99AFF]/30'
                  }`}
                />
                {/* Star Core */}
                <span
                  aria-hidden="true"
                  style={{ transform: `scale(${isSelected ? star.size * 1.35 : star.size})` }}
                  className={`relative block h-3 w-3 rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#FFF8FF] shadow-[0_0_18px_#F3B6D2,0_0_32px_#B99AFF]'
                      : 'bg-[#FFF8FF]/85 shadow-[0_0_10px_#B99AFF] group-hover:bg-[#FFF8FF]'
                  }`}
                />
                <span
                  className={`pointer-events-none absolute top-9 text-[10px] font-medium tracking-widest uppercase transition-opacity ${
                    isSelected ? 'text-[#F3B6D2] opacity-100' : 'text-[#B9ADC9]/70 opacity-75 group-hover:opacity-100'
                  }`}
                >
                  {star.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Star Wish Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStar.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="glass-card mx-auto mt-6 max-w-2xl rounded-2xl p-6 text-center"
        >
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#F3B6D2] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Star of {activeStar.label}</span>
          </div>
          <p className="text-base leading-relaxed text-[#FFF8FF] sm:text-lg">
            {activeStar.wish}
          </p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
