import React from 'react';

/**
 * Authentic SVG Vector Logos for Verified Skills (Single Source of Truth: PORTOFOLIO_DATA.md)
 * Rendered with original brand colors, crisp vector definitions, and optimized tight bounding boxes
 * to ensure maximum prominence and legibility inside interactive glass bubbles.
 */
export const TechLogo = ({ name, size = 44 }) => {
  const norm = (name || '').toLowerCase();

  // 1. Python (Core Foundation)
  if (norm.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="12 12 104 104" fill="none">
        <path
          d="M63.5 13.5C36 13.5 37.5 25.5 37.5 25.5L37.6 38H64V41.7H27.2C13.5 41.7 13.5 56.5 13.5 56.5C13.5 70.3 22.5 69.8 22.5 69.8H30.5V58.5C30.5 45.2 42.5 45.5 42.5 45.5H68.8C81.5 45.5 81.8 34 81.8 34C81.8 21.3 71.5 13.5 63.5 13.5ZM51.8 21.8C54.8 21.8 57.2 24.2 57.2 27.2C57.2 30.2 54.8 32.7 51.8 32.7C48.8 32.7 46.3 30.2 46.3 27.2C46.3 24.2 48.8 21.8 51.8 21.8Z"
          fill="#3776ab"
        />
        <path
          d="M64.5 114.5C92 114.5 90.5 102.5 90.5 102.5L90.4 90H64V86.3H100.8C114.5 86.3 114.5 71.5 114.5 71.5C114.5 57.7 105.5 58.2 105.5 58.2H97.5V69.5C97.5 82.8 85.5 82.5 85.5 82.5H59.2C46.5 82.5 46.2 94 46.2 94C46.2 106.7 56.5 114.5 64.5 114.5ZM76.2 106.2C73.2 106.2 70.8 103.8 70.8 100.8C70.8 97.8 73.2 95.3 76.2 95.3C79.2 95.3 81.7 97.8 81.7 100.8C81.7 103.8 79.2 106.2 76.2 106.2Z"
          fill="#ffd438"
        />
      </svg>
    );
  }

  // 2. React (Frontend Core)
  if (norm.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="-11.5 -10.23 23 20.46">
        <circle cx="0" cy="0" r="2.8" fill="#61dafb" />
        <g stroke="#61dafb" strokeWidth="1.5" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // 3. Node.js (Backend Core)
  if (norm.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="14 6 100 116">
        <path
          d="M64 8L16 35.7v56.6L64 120l48-27.7V35.7L64 8z"
          fill="#5fa04e"
        />
        <path
          d="M64 19l38.5 22.2v44.4L64 108 25.5 85.6V41.2L64 19z"
          fill="#222222"
        />
        <text
          x="64"
          y="74"
          fill="#5fa04e"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="38"
          textAnchor="middle"
          letterSpacing="0.04em"
        >
          JS
        </text>
      </svg>
    );
  }

  // 4. TensorFlow (AI / Machine Learning)
  if (norm.includes('tensor')) {
    return (
      <svg width={size} height={size} viewBox="10 6 108 116">
        <path d="M64 8l52 30v42l-26 15V65L64 50 38 65v30L12 80V38L64 8z" fill="#ff6f00" />
        <path d="M64 50v70l26-15V65L64 50z" fill="#ffa800" />
        <path d="M64 50L38 65v40l26 15V50z" fill="#e65100" />
      </svg>
    );
  }

  // 5. Angular (Enterprise Frontend)
  if (norm.includes('angular')) {
    return (
      <svg width={size} height={size} viewBox="10 10 108 112">
        <polygon points="64,12 12,30 20,96 64,120 108,96 116,30" fill="#dd0031" />
        <polygon points="64,12 64,120 108,96 116,30" fill="#c3002f" />
        <path
          d="M64 26L32 94h15l6-16h22l6 16h15L64 26zm-7 42l7-18 7 18h-14z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  // 6. Docker (Containerization & DevOps)
  if (norm.includes('docker')) {
    return (
      <svg width={size} height={size} viewBox="0 28 126 74">
        {/* Whale Body */}
        <path
          d="M120 62c-2.5-.5-10.5-1-16 4-1-6.5-6-11.5-12.5-13.5l-2.5-.5-.5 2.5c-1 5.5.5 11 4 15-3 1.5-9 1.5-14 0-1.5-.5-13-4-26-4-10 0-21 2.5-27 8.5-5 5-8 12-8 20.5 0 20.5 17 31 38 31 29 0 54-15 63-40 8-1.5 15.5-5 21-12.5l2-2.5-2-.5c-4-1-10-1.5-13.5-2.5z"
          fill="#2496ed"
        />
        {/* Containers */}
        <g fill="#2496ed">
          <rect x="25" y="49" width="10" height="9" rx="1" />
          <rect x="38" y="49" width="10" height="9" rx="1" />
          <rect x="51" y="49" width="10" height="9" rx="1" />
          <rect x="38" y="37" width="10" height="9" rx="1" />
          <rect x="51" y="37" width="10" height="9" rx="1" />
          <rect x="64" y="37" width="10" height="9" rx="1" />
          <rect x="64" y="49" width="10" height="9" rx="1" />
          <rect x="77" y="49" width="10" height="9" rx="1" />
        </g>
        <circle cx="34" cy="88" r="3" fill="#ffffff" />
      </svg>
    );
  }

  // 7. Java 17+ (Enterprise Backend)
  if (norm.includes('java')) {
    return (
      <svg width={size} height={size} viewBox="18 10 92 108">
        {/* Steam */}
        <path
          d="M48 22c8 8-4 16 2 24 4 5 10 7 14 3-2-2-4-5-4-8 0-6 8-11 0-19-5-5-10-4-12 0z"
          fill="#e76f00"
        />
        <path
          d="M68 12c10 10-6 20 2 30 5 6 12 8 18 4-3-3-5-6-5-10 0-7 10-14 0-24-6-6-12-5-15 0z"
          fill="#ea2d2e"
        />
        {/* Cup */}
        <path
          d="M30 58c0 26 18 40 42 40s42-14 42-40H30zm70 19c6-2 10-6 10-10s-4-6-8-6v6c0 4-1 7-2 10z"
          fill="#5382a1"
        />
        <path
          d="M22 104c16 6 60 6 84 0 0 4-18 8-42 8s-42-4-42-8z"
          fill="#5382a1"
        />
      </svg>
    );
  }

  // 8. MongoDB (NoSQL Database)
  if (norm.includes('mongo')) {
    return (
      <svg width={size} height={size} viewBox="28 10 72 108">
        <path
          d="M64 12c-2 2-30 28-30 58 0 25 18 42 30 46 12-4 30-21 30-46 0-30-28-56-30-58z"
          fill="#47a248"
        />
        <path
          d="M64 14v101c10-5 27-20 27-43 0-28-25-56-27-58z"
          fill="#499d4a"
        />
        <path
          d="M64 12c-1 1-2 2-3 3v99c2 1 3 1 3 1s1 0 3-1V15c-1-1-2-2-3-3z"
          fill="#ffffff"
          opacity="0.35"
        />
      </svg>
    );
  }

  // 9. Git & GitHub (Version Control & CI/CD)
  if (norm.includes('git')) {
    return (
      <svg width={size} height={size} viewBox="14 14 100 100">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M64 18C38.6 18 18 38.6 18 64c0 20.3 13.2 37.5 31.4 43.6 2.3.4 3.1-1 3.1-2.2v-7.8c-12.8 2.8-15.5-6.2-15.5-6.2-2.1-5.3-5.1-6.7-5.1-6.7-4.2-2.9.3-2.8.3-2.8 4.6.3 7 4.7 7 4.7 4.1 7 10.8 5 13.4 3.8.4-3 1.6-5 2.9-6.2-10.2-1.2-21-5.1-21-22.8 0-5 1.8-9.2 4.8-12.4-.5-1.2-2.1-5.9.5-12.3 0 0 3.9-1.2 12.7 4.7 3.7-1 7.6-1.5 11.5-1.5s7.8.5 11.5 1.5c8.8-6 12.7-4.7 12.7-4.7 2.6 6.4 1 11.1.5 12.3 3 3.3 4.8 7.4 4.8 12.4 0 17.8-10.8 21.6-21.1 22.7 1.7 1.4 3.1 4.2 3.1 8.5v12.7c0 1.2.8 2.6 3.2 2.2C96.8 101.5 110 84.3 110 64c0-25.4-20.6-46-46-46z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  // 10. TypeScript (Strict Type Safety)
  if (norm.includes('type')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128">
        <rect width="128" height="128" rx="24" fill="#3178c6" />
        {/* Bold Capital T */}
        <path d="M22 36h44v14H50v56H36V50H22V36z" fill="#ffffff" />
        {/* Bold Capital S */}
        <path
          d="M72 82c3.5 13 14 15 24 14 12-1 18-7 18-15 0-9-7-13-17-15l-6-1.5c-15-3.5-22-10-22-22 0-14 11-23 27-23 15 0 25 8 27 21h-14c-2-7-6-10-14-10-7 0-13 4-13 11 0 7 5 10 15 13l6 1.5c17 4 23 11 23 23 0 16-12 25-30 25-18 0-30-10-32-22h15z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  // 11. Next.js 16 (Fullstack React)
  if (norm.includes('next')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128">
        <defs>
          <linearGradient id="nextDiagonalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="62" fill="#000000" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
        {/* Left vertical post */}
        <rect x="40" y="32" width="13" height="64" fill="#ffffff" />
        {/* Right vertical post */}
        <rect x="75" y="32" width="13" height="64" fill="#ffffff" />
        {/* Authentic Top-Left to Bottom-Right Diagonal Bar with fade */}
        <path d="M40 32h14l34 64H74L40 32z" fill="url(#nextDiagonalGrad)" />
      </svg>
    );
  }

  // 12. PostgreSQL (Relational Database)
  if (norm.includes('postgres')) {
    return (
      <svg width={size} height={size} viewBox="12 12 104 104">
        <defs>
          <linearGradient id="pgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#336791" />
            <stop offset="100%" stopColor="#204565" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="50" fill="url(#pgGrad)" stroke="#4e88b8" strokeWidth="2.5" />
        <path
          d="M64 26c-17 0-30 13-30 30 0 11 6.5 21 16.5 26v15l13.5-7.5v-3.8c0-1.8-1-2.8-2.8-3.8-5.6-2.8-10.4-8.4-10.4-15 0-9.4 7.5-17 17-17s17 7.5 17 17c0 6.6-4.7 12.2-10.4 15-1.8 1-2.8 2-2.8 3.8v3.8l13.5 7.5V82c10-5 16.5-15 16.5-26 0-17-13-30-30-30z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  // 13. Google Gemini AI (Contextual AI & LLMs)
  if (norm.includes('gemini') || norm.includes('ai')) {
    return (
      <svg width={size} height={size} viewBox="6 6 116 116">
        <defs>
          <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285f4" />
            <stop offset="45%" stopColor="#9b51e0" />
            <stop offset="100%" stopColor="#e91e63" />
          </linearGradient>
          <filter id="geminiGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        {/* Main 4-point Diamond Star */}
        <path
          d="M64 8C64 39 39 64 8 64C39 64 64 89 64 120C64 89 89 64 120 64C89 64 64 39 64 8Z"
          fill="url(#geminiGrad)"
          filter="url(#geminiGlow)"
        />
        {/* Companion sparkle */}
        <path
          d="M96 20C96 28 88 36 80 36C88 36 96 44 96 52C96 44 104 36 112 36C104 36 96 28 96 20Z"
          fill="#9b51e0"
          opacity="0.85"
        />
      </svg>
    );
  }

  // Fallback generic tech node
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
      <text x="32" y="38" fill="#ffffff" fontFamily="monospace" fontWeight="700" fontSize="18" textAnchor="middle">
        {name.slice(0, 3).toUpperCase()}
      </text>
    </svg>
  );
};
