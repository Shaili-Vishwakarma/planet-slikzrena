import React from 'react';

/**
 * HomeLiquidWaveTransition: Organic liquid wave reveal emerging from bottom of
 * the Home / Hero Section directly over the astronaut, video, and pilot profile.
 * Expands upward and outward with an asymmetric curved edge to completely cover
 * the dark hero section before unpinning seamlessly into About Me.
 * 100% scroll-driven and fully reversible.
 */

export const HomeLiquidWaveTransition = ({ progress = 0 }) => {
  if (progress <= 0) return null;

  // Non-linear cubic ease for organic liquid expansion
  const ease =
    progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;

  // Asymmetric wave coordinates across SVG viewBox 0 0 1000 1000
  const yLeft = 1080 - ease * 1220;
  const yRight = 950 - ease * 1220;

  const cp1x = 300;
  const cp1y = yLeft - (1 - ease) * 80;
  const cp2x = 680;
  const cp2y = yRight - (1 - ease) * 110;

  const wavePathD = `M 0,${yLeft.toFixed(1)} C ${cp1x},${cp1y.toFixed(1)} ${cp2x},${cp2y.toFixed(1)} 1000,${yRight.toFixed(1)} L 1000,1100 L 0,1100 Z`;
  const waveCrestD = `M 0,${yLeft.toFixed(1)} C ${cp1x},${cp1y.toFixed(1)} ${cp2x},${cp2y.toFixed(1)} 1000,${yRight.toFixed(1)}`;

  // Secondary soft warm wave for organic depth
  const yLeftSec = 1120 - ease * 1200;
  const yRightSec = 990 - ease * 1200;
  const waveSecD = `M 0,${yLeftSec.toFixed(1)} C 380,${(yLeftSec - 90).toFixed(1)} 720,${(yRightSec - 120).toFixed(1)} 1000,${yRightSec.toFixed(1)} L 1000,1100 L 0,1100 Z`;

  return (
    <div
      className="home-liquid-wave-layer"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: progress > 0.95 ? 'auto' : 'none',
        zIndex: 50,
        opacity: progress > 0.005 ? 1 : 0,
      }}
      aria-hidden="true"
    >
      <svg
        className="home-liquid-svg"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <linearGradient id="homeLiquidCrestGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#f5d77f" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#fed7aa" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="homeLiquidWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#faf9f6" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <filter id="homeWaveGlowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          </filter>
        </defs>

        {/* Secondary warm fluid wave for depth */}
        <path d={waveSecD} fill="#fef3c7" opacity="0.35" />

        {/* Main organic cream/white liquid wave body */}
        <path d={wavePathD} fill="url(#homeLiquidWaveFill)" />

        {/* Guaranteed 100% white fill when transition is complete */}
        {progress >= 0.985 && <rect width="1000" height="1000" fill="#ffffff" />}

        {/* Luminous curved crest edge line */}
        {ease < 0.98 && (
          <>
            <path
              d={waveCrestD}
              fill="none"
              stroke="url(#homeLiquidCrestGlow)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#homeWaveGlowBlur)"
              opacity="0.9"
            />
            <path
              d={waveCrestD}
              fill="none"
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
