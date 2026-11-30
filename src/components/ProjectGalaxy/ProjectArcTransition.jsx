import React from 'react';

/**
 * ProjectArcTransition: Scroll-driven, full-screen white arc transition
 * directly attached to the end of Project Galaxy before Mission Log appears.
 *
 * Implements exact 4-step sequence from reference specification:
 * 1. Starts as user scrolls past project exploration (~80-90% of Project section).
 * 2. Smooth white/ivory curved shape (arc) rises from bottom-center (50% 100%),
 *    expanding outward to the left and right corners.
 * 3. Gradually covers the entire Project section (card, orbit, cosmos) until 100% filled.
 * 4. Completely reversible with scrolling in reverse.
 */

export const ProjectArcTransition = ({ progress = 0 }) => {
  if (progress <= 0) return null;

  // Smooth easeInOut curve for natural horizon swell
  const ease =
    progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;

  // Geometry parameters for expanding elliptical arc in SVG viewBox (0 0 1000 1000)
  // At progress = 0: apex is below viewport (1020), sides are below viewport (1030)
  // At progress = 0.5: apex has risen to 390 (upper middle), sides are at 470
  // At progress = 1.0: apex is at -260 (far above screen), sides are at -130 (above screen)
  const apexY = 1020 - ease * 1280;
  const sideY = 1030 - ease * 1160;

  // White arc shape covering everything underneath the rising curved horizon
  const arcPathD = `M 0,${sideY.toFixed(1)} C 250,${apexY.toFixed(1)} 750,${apexY.toFixed(1)} 1000,${sideY.toFixed(1)} L 1000,1050 L 0,1050 Z`;

  // Luminous crest horizon line along the top curved edge
  const crestLineD = `M 0,${sideY.toFixed(1)} C 250,${apexY.toFixed(1)} 750,${apexY.toFixed(1)} 1000,${sideY.toFixed(1)}`;

  return (
    <div
      className="galaxy-arc-transition-layer"
      style={{
        opacity: progress > 0.005 ? 1 : 0,
        pointerEvents: progress > 0.95 ? 'auto' : 'none',
      }}
      aria-hidden="true"
    >
      <svg
        className="galaxy-arc-svg"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Luminous Cyan & Champagne Horizon Glow */}
          <linearGradient id="arcHorizonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#f5d77f" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
          </linearGradient>

          <filter id="arcGlowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>
        </defs>

        {/* Solid Pure White Arc Body */}
        <path d={arcPathD} fill="#ffffff" />

        {/* When transition reaches 99%+, render a solid rect behind to guarantee 100% white coverage */}
        {progress >= 0.985 && <rect width="1000" height="1000" fill="#ffffff" />}

        {/* Soft Ambient Crest Glow along the curved rim */}
        {ease < 0.98 && (
          <>
            <path
              d={crestLineD}
              stroke="url(#arcHorizonGlow)"
              strokeWidth="9"
              strokeLinecap="round"
              filter="url(#arcGlowBlur)"
              opacity="0.9"
            />
            <path
              d={crestLineD}
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.95"
            />
          </>
        )}
      </svg>
    </div>
  );
};
