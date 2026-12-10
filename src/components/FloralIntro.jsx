import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BLOOMS = [
  { id: 1, x: '10%', y: '14%', size: 84, color: '#B99AFF', accent: '#FFF8FF', delay: 0.1, rotate: -12 },
  { id: 2, x: '26%', y: '22%', size: 64, color: '#F3B6D2', accent: '#FFF8FF', delay: 0.35, rotate: 18 },
  { id: 3, x: '48%', y: '12%', size: 74, color: '#FFF8FF', accent: '#B99AFF', delay: 0.2, rotate: 8 },
  { id: 4, x: '72%', y: '16%', size: 88, color: '#F3B6D2', accent: '#B99AFF', delay: 0.45, rotate: -16 },
  { id: 5, x: '89%', y: '24%', size: 68, color: '#9E78F0', accent: '#F3B6D2', delay: 0.28, rotate: 24 },
  { id: 6, x: '14%', y: '44%', size: 92, color: '#F3B6D2', accent: '#FFF8FF', delay: 0.55, rotate: 14 },
  { id: 7, x: '34%', y: '48%', size: 76, color: '#B99AFF', accent: '#F3B6D2', delay: 0.72, rotate: -20 },
  { id: 8, x: '52%', y: '42%', size: 108, color: '#FFF8FF', accent: '#F3B6D2', delay: 0.4, rotate: 6 },
  { id: 9, x: '70%', y: '46%', size: 80, color: '#B99AFF', accent: '#FFF8FF', delay: 0.65, rotate: 19 },
  { id: 10, x: '88%', y: '52%', size: 90, color: '#F3B6D2', accent: '#FFF8FF', delay: 0.85, rotate: -10 },
  { id: 11, x: '12%', y: '76%', size: 78, color: '#9E78F0', accent: '#FFF8FF', delay: 0.95, rotate: -8 },
  { id: 12, x: '30%', y: '82%', size: 86, color: '#FFF8FF', accent: '#B99AFF', delay: 0.6, rotate: 22 },
  { id: 13, x: '50%', y: '74%', size: 72, color: '#F3B6D2', accent: '#FFF8FF', delay: 1.05, rotate: -14 },
  { id: 14, x: '68%', y: '84%', size: 92, color: '#B99AFF', accent: '#F3B6D2', delay: 0.8, rotate: 12 },
  { id: 15, x: '86%', y: '80%', size: 74, color: '#FFF8FF', accent: '#F3B6D2', delay: 1.15, rotate: -22 },
  { id: 16, x: '22%', y: '62%', size: 58, color: '#B99AFF', accent: '#FFF8FF', delay: 1.25, rotate: 15 },
  { id: 17, x: '78%', y: '64%', size: 62, color: '#9E78F0', accent: '#F3B6D2', delay: 1.1, rotate: -18 },
];

const PETALS = [
  { id: 1, startX: '8%', startY: '85%', driftX: 70, driftY: -320, color: '#F3B6D2', delay: 0.2, duration: 4.4, size: 18 },
  { id: 2, startX: '18%', startY: '92%', driftX: -45, driftY: -360, color: '#B99AFF', delay: 0.5, duration: 4.6, size: 15 },
  { id: 3, startX: '28%', startY: '75%', driftX: 60, driftY: -340, color: '#FFF8FF', delay: 0.15, duration: 4.2, size: 14 },
  { id: 4, startX: '38%', startY: '88%', driftX: -55, driftY: -380, color: '#F3B6D2', delay: 0.75, duration: 4.5, size: 19 },
  { id: 5, startX: '48%', startY: '95%', driftX: 40, driftY: -400, color: '#B99AFF', delay: 0.35, duration: 4.7, size: 16 },
  { id: 6, startX: '58%', startY: '82%', driftX: -65, driftY: -350, color: '#FFF8FF', delay: 0.6, duration: 4.3, size: 14 },
  { id: 7, startX: '68%', startY: '90%', driftX: 55, driftY: -370, color: '#F3B6D2', delay: 0.25, duration: 4.5, size: 17 },
  { id: 8, startX: '78%', startY: '78%', driftX: -50, driftY: -330, color: '#9E78F0', delay: 0.85, duration: 4.2, size: 15 },
  { id: 9, startX: '88%', startY: '88%', driftX: -70, driftY: -360, color: '#FFF8FF', delay: 0.4, duration: 4.6, size: 16 },
  { id: 10, startX: '14%', startY: '52%', driftX: 80, driftY: -280, color: '#B99AFF', delay: 0.9, duration: 4.0, size: 14 },
  { id: 11, startX: '44%', startY: '58%', driftX: -60, driftY: -300, color: '#F3B6D2', delay: 1.0, duration: 4.1, size: 16 },
  { id: 12, startX: '74%', startY: '55%', driftX: 50, driftY: -290, color: '#FFF8FF', delay: 0.7, duration: 4.2, size: 13 },
  { id: 13, startX: '92%', startY: '60%', driftX: -85, driftY: -310, color: '#F3B6D2', delay: 1.1, duration: 4.0, size: 15 },
  { id: 14, startX: '32%', startY: '35%', driftX: 65, driftY: -250, color: '#9E78F0', delay: 0.45, duration: 3.9, size: 14 },
  { id: 15, startX: '62%', startY: '32%', driftX: -55, driftY: -240, color: '#F3B6D2', delay: 0.8, duration: 4.1, size: 16 },
  { id: 16, startX: '82%', startY: '28%', driftX: -45, driftY: -220, color: '#B99AFF', delay: 0.3, duration: 3.8, size: 13 },
];

const PARTICLES = [
  { id: 1, x: '15%', y: '25%', size: 4, delay: 0.1 },
  { id: 2, x: '28%', y: '68%', size: 5, delay: 0.4 },
  { id: 3, x: '42%', y: '34%', size: 3, delay: 0.7 },
  { id: 4, x: '56%', y: '58%', size: 5, delay: 0.2 },
  { id: 5, x: '70%', y: '28%', size: 4, delay: 0.5 },
  { id: 6, x: '84%', y: '66%', size: 4, delay: 0.8 },
  { id: 7, x: '22%', y: '48%', size: 3, delay: 0.9 },
  { id: 8, x: '64%', y: '80%', size: 4, delay: 0.3 },
  { id: 9, x: '48%', y: '18%', size: 5, delay: 0.6 },
  { id: 10, x: '90%', y: '40%', size: 3, delay: 1.0 },
];

function FlowerIllustration({ size, color, accent }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_0_18px_rgba(185,154,255,0.35)]"
    >
      {/* Outer petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={`outer-${angle}`}
          cx="40"
          cy="21"
          rx="9.5"
          ry="17"
          fill={color}
          fillOpacity="0.58"
          stroke={accent}
          strokeOpacity="0.4"
          strokeWidth="0.8"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      {/* Inner petals */}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <ellipse
          key={`inner-${angle}`}
          cx="40"
          cy="27"
          rx="6"
          ry="11"
          fill={accent}
          fillOpacity="0.42"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      {/* Luminous flower core */}
      <circle cx="40" cy="40" r="8" fill={color} fillOpacity="0.45" />
      <circle cx="40" cy="40" r="4.5" fill="#FFF8FF" fillOpacity="0.92" />
    </svg>
  );
}

/**
 * Full-screen cinematic floral intro animation.
 * Plays once on initial page load (~5.1s), then fades smoothly
 * into the midnight-purple background to reveal WelcomeScreen.
 */
export default function FloralIntro({ onComplete }) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const fadeTimer = window.setTimeout(() => setIsFadingOut(true), 600);
      const doneTimer = window.setTimeout(() => onComplete?.(), 1200);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    }

    const fadeTimer = window.setTimeout(() => {
      setIsFadingOut(true);
    }, 3600);

    const doneTimer = window.setTimeout(() => {
      onComplete?.();
    }, 5100);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#080611]"
    >
      {/* Dreamy cinematic lighting */}
      <motion.div
        initial={{ opacity: 0.15, scale: 0.85 }}
        animate={
          isFadingOut
            ? { opacity: 0, scale: 1.1 }
            : { opacity: 0.9, scale: 1.05 }
        }
        transition={{ duration: 1.8, ease: 'easeInOut' }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(185,154,255,0.28),rgba(243,182,210,0.14)_38%,rgba(8,6,17,0.96)_75%)]"
      />

      {/* Blooming garden of flowers */}
      {BLOOMS.map((bloom) => (
        <motion.div
          key={bloom.id}
          style={{ left: bloom.x, top: bloom.y }}
          initial={{ opacity: 0, scale: 0.2, rotate: bloom.rotate - 18 }}
          animate={
            isFadingOut
              ? { opacity: 0, scale: 0.72, y: -18, rotate: bloom.rotate + 12 }
              : { opacity: 0.92, scale: 1, y: 0, rotate: bloom.rotate }
          }
          transition={{
            duration: isFadingOut ? 1.25 : 1.5,
            delay: isFadingOut ? (bloom.id % 5) * 0.06 : bloom.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <FlowerIllustration
            size={bloom.size}
            color={bloom.color}
            accent={bloom.accent}
          />
        </motion.div>
      ))}

      {/* Floating flower petals */}
      {PETALS.map((petal) => (
        <motion.svg
          key={petal.id}
          width={petal.size}
          height={petal.size * 1.4}
          viewBox="0 0 20 28"
          fill="none"
          style={{ left: petal.startX, top: petal.startY }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={
            isFadingOut
              ? {
                  opacity: 0,
                  x: petal.driftX * 1.35,
                  y: petal.driftY * 1.35,
                  rotate: 190,
                }
              : {
                  opacity: [0, 0.85, 0.75, 0],
                  x: [0, petal.driftX * 0.45, petal.driftX],
                  y: [0, petal.driftY * 0.5, petal.driftY],
                  rotate: [0, 65, 130],
                }
          }
          transition={{
            duration: isFadingOut ? 1.3 : petal.duration,
            delay: isFadingOut ? 0 : petal.delay,
            ease: 'easeInOut',
          }}
          className="absolute drop-shadow-[0_0_8px_rgba(243,182,210,0.45)]"
        >
          <path
            d="M10 1C15 7 18 14 15 21C13 25 11 27 10 27C9 27 7 25 5 21C2 14 5 7 10 1Z"
            fill={petal.color}
            fillOpacity="0.72"
          />
        </motion.svg>
      ))}

      {/* Subtle glowing particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            isFadingOut
              ? { opacity: 0, scale: 0.2 }
              : { opacity: [0, 0.9, 0.4, 0.85], scale: [0.6, 1.3, 0.9, 1.1], y: -26 }
          }
          transition={{
            duration: isFadingOut ? 1.0 : 3.2,
            delay: isFadingOut ? 0 : p.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#FFF8FF] shadow-[0_0_14px_#B99AFF]"
        />
      ))}
    </motion.div>
  );
}
