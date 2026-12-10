import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import StarfieldCanvas from './components/StarfieldCanvas';
import ConfettiEffect from './components/ConfettiEffect';
import MusicController from './components/MusicController';
import FloralIntro from './components/FloralIntro';
import WelcomeScreen from './components/WelcomeScreen';
import GiftReveal from './components/GiftReveal';
import { birthdayContent } from './data/birthdayContent';

const PortraitSpotlight = lazy(() => import('./components/PortraitSpotlight'));
const BirthdayLetter = lazy(() => import('./components/BirthdayLetter'));
const SpecialReasons = lazy(() => import('./components/SpecialReasons'));
const StarUniverse = lazy(() => import('./components/StarUniverse'));
const BirthdayCake = lazy(() => import('./components/BirthdayCake'));

function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto flex max-w-xs items-center justify-center gap-3 py-2 opacity-40">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B99AFF]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#F3B6D2]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B99AFF]" />
    </div>
  );
}

export default function App() {
  const [showFloralIntro, setShowFloralIntro] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [experienceKey, setExperienceKey] = useState(0);

  const triggerConfetti = () => {
    setConfettiKey((prev) => prev + 1);
  };

  const handleStart = () => {
    setHasStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setHasStarted(false);
    setExperienceKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#080611] via-[#110B20] to-[#080611] text-[#FFF8FF]">
        <StarfieldCanvas />
        <ConfettiEffect triggerKey={confettiKey} />
        <MusicController />

        {showFloralIntro && (
          <FloralIntro onComplete={() => setShowFloralIntro(false)} />
        )}

        <AnimatePresence mode="wait">
          {!showFloralIntro && !hasStarted ? (
            <motion.main
              key={`welcome-${experienceKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <WelcomeScreen onStart={handleStart} />
            </motion.main>
          ) : hasStarted ? (
            <motion.main
              key={`story-${experienceKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75 }}
              className="relative z-10 pb-16"
            >
              <GiftReveal onOpenGift={triggerConfetti} />

              <Suspense
                fallback={
                  <div className="py-24 text-center text-sm tracking-widest text-[#B9ADC9] uppercase">
                    Loading...
                  </div>
                }
              >
                <SectionDivider />
                <PortraitSpotlight />
                <SectionDivider />
                <BirthdayLetter />
                <SectionDivider />
                <SpecialReasons />
                <SectionDivider />
                <StarUniverse />
                <SectionDivider />
                <BirthdayCake
                  onBlowCandles={triggerConfetti}
                  onRestart={handleRestart}
                />
              </Suspense>

              <footer className="mt-8 px-6 text-center text-xs tracking-widest text-[#B9ADC9]/55 uppercase">
                {birthdayContent.siteTitle} · Made for {birthdayContent.recipientName}
              </footer>
            </motion.main>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
