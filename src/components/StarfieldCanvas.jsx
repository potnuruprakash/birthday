import { useEffect, useRef } from 'react';

/**
 * Lightweight Canvas starfield and floating dust particles.
 * Respects prefers-reduced-motion and cleans up animation frames cleanly.
 */
export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = null;

    const colors = [
      '255, 248, 255', // #FFF8FF
      '185, 154, 255', // #B99AFF
      '243, 182, 210', // #F3B6D2
    ];

    let stars = [];

    const createStars = () => {
      const count = Math.min(85, Math.max(40, Math.floor((width * height) / 18000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.4,
        baseAlpha: Math.random() * 0.55 + 0.15,
        twinkleSpeed: Math.random() * 0.018 + 0.005,
        phase: Math.random() * Math.PI * 2,
        driftY: -(Math.random() * 0.15 + 0.03),
        driftX: (Math.random() - 0.5) * 0.08,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.y < -4) s.y = height + 4;
          if (s.x < -4) s.x = width + 4;
          if (s.x > width + 4) s.x = -4;
        }

        const twinkle = prefersReduced
          ? 0
          : Math.sin(time * 0.001 * (s.twinkleSpeed * 60) + s.phase) * 0.3;
        const alpha = Math.max(0.08, Math.min(0.95, s.baseAlpha + twinkle));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fill();

        if (s.radius > 1.55) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${alpha * 0.15})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      drawFrame(0);
    };

    resize();
    drawFrame(0);

    window.addEventListener('resize', resize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', resize);
      motionQuery.removeEventListener('change', handleMotionChange);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
