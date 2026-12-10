/**
 * Delicate CSS/SVG glowing butterfly & botanical flower illustrations.
 * Used across sections to keep the experience photo-free and magical.
 */

export function GlowingButterfly({ className = '', size = 34, color = '#B99AFF' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_0_12px_rgba(185,154,255,0.45)] ${className}`}
    >
      <g className="animate-wing-left">
        <path
          d="M31 31C23 18 9 14 8 24C7 32 19 36 31 33Z"
          fill={color}
          fillOpacity="0.45"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M31 34C22 36 12 43 16 49C20 55 29 46 31 35Z"
          fill="#F3B6D2"
          fillOpacity="0.38"
          stroke="#F3B6D2"
          strokeWidth="1.1"
        />
      </g>
      <g className="animate-wing-right">
        <path
          d="M33 31C41 18 55 14 56 24C57 32 45 36 33 33Z"
          fill={color}
          fillOpacity="0.45"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M33 34C42 36 52 43 48 49C44 55 35 46 33 35Z"
          fill="#F3B6D2"
          fillOpacity="0.38"
          stroke="#F3B6D2"
          strokeWidth="1.1"
        />
      </g>
      <rect x="31" y="23" width="2" height="19" rx="1" fill="#FFF8FF" fillOpacity="0.85" />
      <path d="M31.5 23C29 19 27 18 25 18" stroke="#FFF8FF" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
      <path d="M32.5 23C35 19 37 18 39 18" stroke="#FFF8FF" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function NightFlower({ className = '', size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_0_14px_rgba(243,182,210,0.3)] ${className}`}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="32"
          cy="18"
          rx="6.5"
          ry="13"
          fill="url(#petalGrad)"
          fillOpacity="0.55"
          stroke="#F3B6D2"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="5" fill="#FFF8FF" fillOpacity="0.9" />
      <circle cx="32" cy="32" r="8.5" fill="#B99AFF" fillOpacity="0.25" />
      <defs>
        <linearGradient id="petalGrad" x1="32" y1="5" x2="32" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3B6D2" />
          <stop offset="1" stopColor="#B99AFF" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
