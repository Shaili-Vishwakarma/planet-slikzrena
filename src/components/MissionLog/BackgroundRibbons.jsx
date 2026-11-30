import React from 'react';

/**
 * BackgroundRibbons: Extremely subtle translucent 3D flowing ribbons sweeping
 * across the white environment in pale blue, silver, and champagne tones.
 */
export const BackgroundRibbons = () => {
  return (
    <div className="mission-background-ribbons" aria-hidden="true">
      <svg
        className="ribbons-svg"
        viewBox="0 0 1600 1200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Pale Blue / Cyan Sweep Gradient */}
          <linearGradient id="ribbonCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="40%" stopColor="#0284c7" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>

          {/* Warm Champagne Accents */}
          <linearGradient id="ribbonChampagneGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2c99a" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#d4af37" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#f3e5ab" stopOpacity="0" />
          </linearGradient>

          {/* Pale Silver / Steel Depth Ribbon */}
          <linearGradient id="ribbonSilverGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.06" />
            <stop offset="60%" stopColor="#94a3b8" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Top-Left to Center Pale Blue Ribbon */}
        <path
          d="M -100 220 C 350 180, 550 40, 950 160 C 1350 280, 1550 100, 1750 40 L 1750 260 C 1450 360, 1150 240, 850 160 C 450 60, 200 260, -100 380 Z"
          fill="url(#ribbonCyanGrad)"
        />

        {/* Diagonal Soft Champagne Ribbon (middle to bottom right) */}
        <path
          d="M -50 600 C 400 480, 600 800, 1050 720 C 1350 660, 1500 520, 1750 620 L 1750 740 C 1450 680, 1250 820, 950 860 C 550 920, 250 680, -50 740 Z"
          fill="url(#ribbonChampagneGrad)"
        />

        {/* Bottom Sweeping Pale Silver Ribbon */}
        <path
          d="M 100 1150 C 500 980, 900 1120, 1300 960 C 1500 880, 1650 940, 1750 900 L 1750 1100 C 1550 1120, 1300 1150, 1000 1180 C 600 1220, 300 1180, 100 1200 Z"
          fill="url(#ribbonSilverGrad)"
        />
      </svg>
    </div>
  );
};
