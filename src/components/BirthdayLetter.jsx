import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

/**
 * Section 3: Interactive animated envelope that opens to reveal
 * a personal birthday letter on lavender paper with gentle typing animation.
 */
export default function BirthdayLetter() {
  const { letter, senderName } = birthdayContent;
  const fullText = letter.body;

  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [skipTyping, setSkipTyping] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (!isOpen || skipTyping || typedCount >= fullText.length) return undefined;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 22);

    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, skipTyping, fullText.length]);

  const effectiveCount = skipTyping ? fullText.length : typedCount;
  const isDoneTyping = effectiveCount >= fullText.length;

  return (
    <section
      id="letter-section"
      aria-label="Personal Birthday Letter"
      className="relative mx-auto w-full max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="text-xs font-medium tracking-[0.26em] text-[#B99AFF] uppercase">
          {letter.sectionLabel}
        </p>
        <h2 className="font-editorial glow-text mt-3 text-3xl font-medium text-[#FFF8FF] sm:text-5xl">
          {letter.sectionTitle}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex max-w-md flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open birthday letter envelope"
              className="group relative flex h-60 w-full max-w-sm cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#B99AFF]/30 bg-gradient-to-br from-[#1C1430] via-[#151024] to-[#0E0A19] p-6 shadow-[0_24px_60px_rgba(4,2,10,0.7)] transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99AFF] sm:h-64"
            >
              {/* Envelope flap lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 border-b border-[#B99AFF]/20 bg-gradient-to-b from-[#B99AFF]/10 to-transparent"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#B99AFF]/8 to-transparent"
                style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
              />

              {/* Wax Seal */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#F3B6D2]/60 bg-gradient-to-br from-[#F3B6D2]/35 to-[#B99AFF]/35 shadow-[0_0_28px_rgba(243,182,210,0.4)] transition-transform duration-300 group-hover:scale-110">
                <Heart className="h-6 w-6 fill-[#F3B6D2]/60 text-[#FFF8FF]" />
              </div>

              <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-widest text-[#B9ADC9] uppercase transition-colors group-hover:text-[#FFF8FF]">
                <MailOpen className="h-3.5 w-3.5 text-[#B99AFF]" />
                {letter.envelopePrompt}
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="open-letter"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#B99AFF]/35 bg-gradient-to-b from-[#EDE3FF] via-[#E5D7FE] to-[#F6E4F3] p-7 text-[#1B1230] shadow-[0_28px_80px_rgba(8,6,17,0.75),0_0_50px_rgba(185,154,255,0.2)] sm:p-12"
          >
            {/* Subtle paper texture lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 31px, rgba(120, 90, 175, 0.14) 32px)',
              }}
            />

            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#5B3D8F]/15 pb-4">
                <span className="font-editorial text-xl font-semibold text-[#2E1E4F] sm:text-2xl">
                  {letter.paperTitle}
                </span>
                {!isDoneTyping && (
                  <button
                    type="button"
                    onClick={() => setSkipTyping(true)}
                    className="min-h-[36px] rounded-full border border-[#5B3D8F]/25 bg-white/50 px-3.5 py-1 text-xs font-medium text-[#3D286B] transition hover:bg-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3D8F]"
                  >
                    {letter.skipTypingLabel}
                  </button>
                )}
              </div>

              <div className="min-h-[260px] whitespace-pre-line text-base leading-relaxed font-normal text-[#251840] sm:text-lg sm:leading-8">
                {fullText.slice(0, effectiveCount)}
                {!isDoneTyping && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#6B46C1] align-middle"
                  />
                )}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isDoneTyping ? 1 : 0 }}
                transition={{ duration: 0.6 }}
                className="mt-8 border-t border-[#5B3D8F]/15 pt-5 text-right"
              >
                <p className="text-sm italic text-[#5B3D8F]">{letter.signature}</p>
                <p className="font-editorial mt-1 text-2xl font-semibold text-[#2E1E4F]">
                  — {senderName}
                </p>
              </motion.div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
