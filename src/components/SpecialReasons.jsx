import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import TeddyGuide from './TeddyGuide';

/**
 * Section 4: Seven interactive cards celebrating why she is special.
 * Uses subtle hover states on desktop and comfortable tap interactions on mobile.
 */
export default function SpecialReasons() {
  const { reasonsSection } = birthdayContent;
  const [revealedIds, setRevealedIds] = useState(() => new Set([1]));
  const [teddyCelebrating, setTeddyCelebrating] = useState(false);
  const reactTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (reactTimerRef.current) window.clearTimeout(reactTimerRef.current);
    };
  }, []);

  const toggleCard = (id) => {
    const isOpening = !revealedIds.has(id);
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    if (isOpening) {
      setTeddyCelebrating(true);
      if (reactTimerRef.current) window.clearTimeout(reactTimerRef.current);
      reactTimerRef.current = window.setTimeout(() => {
        setTeddyCelebrating(false);
      }, 1100);
    }
  };

  return (
    <section
      id="reasons-section"
      aria-label="Reasons You Are Special"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="text-xs font-medium tracking-[0.26em] text-[#B99AFF] uppercase">
          {reasonsSection.sectionLabel}
        </p>
        <h2 className="font-editorial glow-text mt-3 text-3xl font-medium text-[#FFF8FF] sm:text-5xl">
          {reasonsSection.sectionTitle}
        </h2>
        <p className="mt-3 text-sm text-[#B9ADC9] sm:text-base">
          {reasonsSection.subtitle}
        </p>
        <div className="mt-6 flex justify-center">
          <TeddyGuide
            state={teddyCelebrating ? 'CELEBRATING' : 'CARDS'}
            pointDirection="down"
            message={
              teddyCelebrating
                ? 'Aww, that one is so true! 💗'
                : 'Tap a card… I have something to tell you!'
            }
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasonsSection.reasons.map((item, idx) => {
          const isOpen = revealedIds.has(item.id);
          const isLast = idx === reasonsSection.reasons.length - 1;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={isLast ? 'sm:col-span-2 lg:col-span-3 lg:mx-auto lg:w-full lg:max-w-xl' : ''}
            >
              <button
                type="button"
                onClick={() => toggleCard(item.id)}
                aria-expanded={isOpen}
                className={`glass-card group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B99AFF]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF] ${
                  isOpen ? 'border-[#F3B6D2]/40 shadow-[0_18px_45px_rgba(185,154,255,0.16)]' : ''
                }`}
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium tracking-widest text-[#F3B6D2]/85">
                      0{item.id}
                    </span>
                    <h3 className="font-editorial mt-1.5 text-2xl font-medium text-[#FFF8FF] sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-[#F3B6D2]/50 bg-[#F3B6D2]/15 text-[#F3B6D2]'
                        : 'border-[#B99AFF]/30 bg-[#B99AFF]/10 text-[#B99AFF] group-hover:border-[#B99AFF]/60'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.p
                      key="msg"
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden text-sm leading-relaxed text-[#B9ADC9] sm:text-base"
                    >
                      {item.message}
                    </motion.p>
                  ) : (
                    <p className="mt-4 text-xs tracking-wider text-[#B9ADC9]/60 uppercase">
                      Tap to reveal
                    </p>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
