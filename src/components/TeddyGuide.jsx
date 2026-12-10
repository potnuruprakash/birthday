import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Rigged 2D Animated Teddy Bear Guide ("TeddyGuide").
 *
 * State Machine States:
 * - 'WELCOME'     : Waves left paw, looks at & points right paw toward "Open Your Surprise"
 * - 'GIFT'        : Leans toward the gift box and gestures for the user to open it
 * - 'CARDS'       : Looks down toward the cards and points at them
 * - 'BREATHING'   : Takes a deep breath, chest/belly expands, cheeks puff up
 * - 'BLOWING'     : Exhales visible breath streams toward the candles
 * - 'CELEBRATING' : Jumps, waves both paws, happy crescent eyes & big joyful smile
 *
 * All joints (head, ears, eyelids, pupils, left/right shoulders & paws, torso,
 * chest, cheeks, mouth, feet, bow) animate independently with smooth transitions.
 */
export default function TeddyGuide({
  state = 'WELCOME',
  message = '',
  pointDirection = 'right',
  className = '',
  bubblePosition = 'top',
}) {
  const prefersReduced = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);

  // Natural periodic eye blink (every ~3.4s)
  useEffect(() => {
    if (prefersReduced || state === 'CELEBRATING') return undefined;

    let blinkResetTimer = null;
    const intervalId = window.setInterval(() => {
      setIsBlinking(true);
      blinkResetTimer = window.setTimeout(() => setIsBlinking(false), 150);
    }, 3400);

    return () => {
      window.clearInterval(intervalId);
      if (blinkResetTimer) window.clearTimeout(blinkResetTimer);
    };
  }, [prefersReduced, state]);

  const isWelcome = state === 'WELCOME';
  const isGift = state === 'GIFT';
  const isCards = state === 'CARDS';
  const isBreathing = state === 'BREATHING';
  const isBlowing = state === 'BLOWING';
  const isCelebrating = state === 'CELEBRATING';

  // Eye pupil tracking offset
  const pupilOffset = isCards
    ? { x: 0, y: 2.2 }
    : pointDirection === 'left'
      ? { x: -2.2, y: 0.4 }
      : pointDirection === 'right'
        ? { x: 2.2, y: 0.4 }
        : { x: 0, y: 0 };

  // Head orientation per state
  const headAnimate = prefersReduced
    ? {}
    : isGift
      ? { rotate: 10, x: 4, y: 1 }
      : isCards
        ? { rotate: 4, y: 3 }
        : isBreathing
          ? { rotate: -4, y: -2 }
          : isBlowing
            ? { rotate: 7, x: 4, y: 1 }
            : isCelebrating
              ? { rotate: [-5, 5, -5], y: [0, -2, 0] }
              : { rotate: pointDirection === 'right' ? 6 : -4, y: 0 };

  // Torso lean & bounce per state
  const bodyAnimate = prefersReduced
    ? {}
    : isCelebrating
      ? { y: [0, -14, 0, -9, 0], scaleY: [1, 1.04, 0.96, 1.03, 1] }
      : isGift
        ? { rotate: [2, 6, 2], x: [0, 4, 0] }
        : isBreathing
          ? { scale: [1, 1.05, 1.06], y: [0, -2, -2] }
          : isBlowing
            ? { rotate: [4, 7, 5], x: [2, 5, 3], scale: [1.04, 0.98, 0.99] }
            : { y: [0, -3, 0] };

  const bodyTransition = isCelebrating
    ? { duration: 0.9, repeat: Infinity, repeatDelay: 0.35, ease: 'easeInOut' }
    : isBreathing
      ? { duration: 1.9, ease: 'easeInOut' }
      : isBlowing
        ? { duration: 1.4, ease: 'easeOut' }
        : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' };

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none relative inline-flex flex-col items-center select-none ${className}`}
    >
      {/* Contextual Speech Bubble */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: bubblePosition === 'top' ? 6 : -6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-pill relative z-20 max-w-[230px] rounded-2xl border border-[#B99AFF]/35 px-3.5 py-2 text-center text-xs leading-snug font-medium text-[#FFF8FF] shadow-[0_8px_24px_rgba(8,6,17,0.7)] sm:max-w-[250px] sm:text-[13px] ${
              bubblePosition === 'top' ? 'order-1 mb-2' : 'order-3 mt-2'
            }`}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rigged 2D Teddy Bear SVG */}
      <motion.div
        animate={bodyAnimate}
        transition={prefersReduced ? { duration: 0 } : bodyTransition}
        style={{ originX: '50%', originY: '85%' }}
        className="relative order-2 flex items-center justify-center"
      >
        <svg
          width="116"
          height="124"
          viewBox="0 0 132 136"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_12px_24px_rgba(8,6,17,0.78)]"
        >
          {/* Ground shadow */}
          <ellipse cx="64" cy="126" rx="34" ry="6" fill="#04020A" fillOpacity="0.45" />

          {/* Celebration sparkles */}
          {isCelebrating && !prefersReduced && (
            <g>
              <motion.path
                d="M16 28L18.5 21L21 28L28 30.5L21 33L18.5 40L16 33L9 30.5Z"
                fill="#F3B6D2"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.0, repeat: Infinity }}
              />
              <motion.path
                d="M110 24L112.5 17L115 24L122 26.5L115 29L112.5 36L110 29L103 26.5Z"
                fill="#B99AFF"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.0, delay: 0.35, repeat: Infinity }}
              />
            </g>
          )}

          {/* Left & Right Feet (articulated bounce on celebrate) */}
          <motion.g
            animate={
              prefersReduced
                ? {}
                : isCelebrating
                  ? { y: [0, -4, 0], rotate: [-6, 6, -6] }
                  : { y: 0, rotate: 0 }
            }
            transition={{ duration: 0.9, repeat: isCelebrating ? Infinity : 0 }}
            style={{ originX: '46px', originY: '114px' }}
          >
            <ellipse cx="46" cy="116" rx="13" ry="9" fill="#D5A67E" />
            <ellipse cx="46" cy="116" rx="8" ry="5.5" fill="#F2D7BE" />
          </motion.g>
          <motion.g
            animate={
              prefersReduced
                ? {}
                : isCelebrating
                  ? { y: [0, -4, 0], rotate: [6, -6, 6] }
                  : { y: 0, rotate: 0 }
            }
            transition={{ duration: 0.9, repeat: isCelebrating ? Infinity : 0 }}
            style={{ originX: '82px', originY: '114px' }}
          >
            <ellipse cx="82" cy="116" rx="13" ry="9" fill="#D5A67E" />
            <ellipse cx="82" cy="116" rx="8" ry="5.5" fill="#F2D7BE" />
          </motion.g>

          {/* Torso & Expanding Chest/Belly */}
          <motion.g
            style={{ originX: '64px', originY: '92px' }}
            animate={
              prefersReduced
                ? {}
                : isBreathing
                  ? { scaleX: [1, 1.1, 1.12], scaleY: [1, 1.06, 1.07] }
                  : isBlowing
                    ? { scaleX: [1.1, 0.96, 0.98], scaleY: [1.06, 0.98, 1] }
                    : { scaleX: 1, scaleY: 1 }
            }
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          >
            <ellipse cx="64" cy="91" rx="26" ry="25" fill="#E3BA94" />
            <ellipse cx="64" cy="93" rx="16.5" ry="17.5" fill="#F6E2CE" />
          </motion.g>

          {/* Lavender Bow Tie */}
          <motion.g
            transform="translate(64, 71)"
            animate={prefersReduced ? {} : isBreathing ? { y: -1.5 } : { y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <path d="M-2 0L-13 -6V6L-2 0Z" fill="#B99AFF" stroke="#FFF8FF" strokeOpacity="0.45" strokeWidth="0.8" />
            <path d="M2 0L13 -6V6L2 0Z" fill="#B99AFF" stroke="#FFF8FF" strokeOpacity="0.45" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="3.5" fill="#F3B6D2" />
          </motion.g>

          {/* LEFT ARM + PAW (waves in WELCOME & CELEBRATING, holds chest in BREATHING) */}
          <motion.g
            style={{ originX: '40px', originY: '77px' }}
            animate={
              prefersReduced
                ? {}
                : isWelcome
                  ? { rotate: [25, 58, 22, 58, 25] }
                  : isCelebrating
                    ? { rotate: [35, 70, 35] }
                    : isBreathing
                      ? { rotate: -18, x: 4 }
                      : { rotate: 6 }
            }
            transition={{
              duration: isWelcome || isCelebrating ? 1.3 : 0.7,
              repeat: isWelcome || isCelebrating ? Infinity : 0,
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="32" cy="87" rx="9" ry="15" transform="rotate(24 32 87)" fill="#D8AB83" />
            <circle cx="26" cy="98" r="6.5" fill="#E6BE98" />
            <circle cx="26" cy="98" r="3.5" fill="#F2D7BE" />
          </motion.g>

          {/* RIGHT ARM + POINTING PAW */}
          <motion.g
            style={{ originX: '88px', originY: '77px' }}
            animate={
              prefersReduced
                ? {}
                : isWelcome || isGift
                  ? { rotate: [-48, -62, -48] }
                  : isCards
                    ? { rotate: [16, 26, 16] }
                    : isCelebrating
                      ? { rotate: [-35, -70, -35] }
                      : isBreathing
                        ? { rotate: 18, x: -4 }
                        : { rotate: -14 }
            }
            transition={{
              duration: isWelcome || isGift || isCards || isCelebrating ? 1.25 : 0.7,
              repeat: isWelcome || isGift || isCards || isCelebrating ? Infinity : 0,
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="96" cy="87" rx="9" ry="15" transform="rotate(-24 96 87)" fill="#D8AB83" />
            <circle cx="102" cy="98" r="6.5" fill="#E6BE98" />
            <circle cx="102" cy="98" r="3.5" fill="#F2D7BE" />
          </motion.g>

          {/* HEAD BONE (Ears, Face, Blinking Eyes, Tracking Pupils, Cheeks, Mouth) */}
          <motion.g
            style={{ originX: '64px', originY: '56px' }}
            animate={headAnimate}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left & Right Ears with subtle wiggle */}
            <motion.g
              style={{ originX: '40px', originY: '28px' }}
              animate={
                prefersReduced
                  ? {}
                  : isWelcome || isCelebrating
                    ? { rotate: [0, -8, 0] }
                    : { rotate: 0 }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="39" cy="25" r="11" fill="#D8AB83" />
              <circle cx="39" cy="25" r="6" fill="#F2D7BE" />
            </motion.g>

            <motion.g
              style={{ originX: '88px', originY: '28px' }}
              animate={
                prefersReduced
                  ? {}
                  : isWelcome || isCelebrating
                    ? { rotate: [0, 8, 0] }
                    : { rotate: 0 }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="89" cy="25" r="11" fill="#D8AB83" />
              <circle cx="89" cy="25" r="6" fill="#F2D7BE" />
            </motion.g>

            {/* Head */}
            <ellipse cx="64" cy="45" rx="28" ry="25" fill="#E6BE98" />

            {/* Muzzle */}
            <ellipse cx="64" cy="51" rx="12.5" ry="9.5" fill="#F8E7D6" />

            {/* Nose */}
            <ellipse cx="64" cy="47.5" rx="4.2" ry="3" fill="#4A2E2B" />

            {/* Eyes (happy crescents when celebrating, blinking or tracking otherwise) */}
            {isCelebrating ? (
              <g>
                <path d="M48 41C50 37.5 54 37.5 56 41" stroke="#231629" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M72 41C74 37.5 78 37.5 80 41" stroke="#231629" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                {/* Eye whites/sockets */}
                <circle cx="52" cy="40" r="4.2" fill="#231629" />
                <circle cx="76" cy="40" r="4.2" fill="#231629" />

                {/* Tracking catchlights */}
                <motion.g
                  animate={{ x: pupilOffset.x, y: pupilOffset.y }}
                  transition={{ duration: 0.35 }}
                >
                  <circle cx="52" cy="39.2" r="1.5" fill="#FFF8FF" />
                  <circle cx="76" cy="39.2" r="1.5" fill="#FFF8FF" />
                </motion.g>

                {/* Eyelids for natural blink */}
                <motion.ellipse
                  cx="52"
                  cy="40"
                  rx="4.8"
                  ry={isBlinking ? 4.6 : 0.1}
                  fill="#E6BE98"
                  animate={{ ry: isBlinking ? 4.6 : 0.1 }}
                  transition={{ duration: 0.08 }}
                />
                <motion.ellipse
                  cx="76"
                  cy="40"
                  rx="4.8"
                  ry={isBlinking ? 4.6 : 0.1}
                  fill="#E6BE98"
                  animate={{ ry: isBlinking ? 4.6 : 0.1 }}
                  transition={{ duration: 0.08 }}
                />
              </g>
            )}

            {/* Blush Cheeks (puff up in BREATHING & BLOWING!) */}
            <motion.ellipse
              cx="43"
              cy="48"
              rx="5.5"
              ry="3.5"
              fill="#F3B6D2"
              animate={{
                scale: isBreathing || isBlowing ? 1.38 : 1,
                fillOpacity: isBreathing || isBlowing ? 0.9 : 0.65,
              }}
              transition={{ duration: 0.5 }}
            />
            <motion.ellipse
              cx="85"
              cy="48"
              rx="5.5"
              ry="3.5"
              fill="#F3B6D2"
              animate={{
                scale: isBreathing || isBlowing ? 1.38 : 1,
                fillOpacity: isBreathing || isBlowing ? 0.9 : 0.65,
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Expressive Mouth */}
            {isBlowing ? (
              <circle cx="64" cy="54.5" r="2.7" fill="#6E3B46" />
            ) : isBreathing ? (
              <ellipse cx="64" cy="54.5" rx="2.8" ry="1.8" fill="#6E3B46" />
            ) : isCelebrating ? (
              <g>
                <path d="M58 52.5C60 58.5 68 58.5 70 52.5Z" fill="#6E3B46" />
                <path d="M61 55.5C62.5 57.5 65.5 57.5 67 55.5Z" fill="#F3B6D2" />
              </g>
            ) : (
              <path
                d="M59.5 53C61.5 56 66.5 56 68.5 53"
                stroke="#4A2E2B"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            )}
          </motion.g>

          {/* Visible Breath Air Stream in BLOWING state */}
          {isBlowing && !prefersReduced && (
            <g>
              <motion.path
                d="M84 54C96 50 108 52 122 48"
                stroke="#FFF8FF"
                strokeOpacity="0.75"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 0], opacity: [0, 0.9, 0], x: [0, 10, 18] }}
                transition={{ duration: 1.0, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.path
                d="M86 60C98 58 110 62 124 58"
                stroke="#B99AFF"
                strokeOpacity="0.8"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 0], opacity: [0, 0.85, 0], x: [0, 10, 18] }}
                transition={{ duration: 1.0, delay: 0.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="118"
                cy="53"
                r="2.2"
                fill="#F3B6D2"
                animate={{ opacity: [0, 0.9, 0], x: [0, 14], y: [0, -4] }}
                transition={{ duration: 1.0, delay: 0.15, repeat: Infinity }}
              />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
