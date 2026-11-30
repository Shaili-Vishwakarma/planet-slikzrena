import React, { useRef, useEffect, useState } from 'react';
import '../../styles/missionLog.css';

/**
 * SkillRibbons: Elegant, flowing 3D silk ribbons precisely shaped to follow
 * the user's hand-drawn red curves in Section 04 reference:
 * - Upper-right ribbon: undulating S-curves weaving gracefully around the experience card.
 * - Lower-left ribbon: sinuous wave rippling along the left perimeter down to bottom.
 * Skills run continuously along their surfaces with upright, sharp typography.
 */

const UPPER_SKILLS = [
  'Spring Boot',
  'Next.js 16',
  'Docker',
  'PostgreSQL',
  'Web Development',
  'AI / ML',
  'React',
  'Node.js',
  'Java 17',
  'TypeScript',
  'Tess4J OCR',
  'Apache PDFBox',
];

const LOWER_SKILLS = [
  'Python',
  'LangGraph',
  'Three.js',
  'FastAPI',
  'MongoDB',
  'REST APIs',
  'Tailwind CSS',
  'Problem Solving',
  'Product Thinking',
  'Data Structures & Algorithms',
];

// Upper-right flowing ribbon path matching user's hand-drawn red marker in media_1795294046416_26881ca7.png
const UPPER_RIBBON_PATH =
  'M 820, 20 C 800, 70 890, 100 1020, 90 C 1140, 80 1140, 180 1040, 230 C 970, 265 1120, 335 1250, 320 C 1370, 305 1420, 275 1520, 290';

// Lower-left flowing ribbon path matching user's hand-drawn red marker in media_1795294046416_26881ca7.png
const LOWER_RIBBON_PATH =
  'M -40, 320 C 60, 360 145, 430 140, 510 C 135, 590 75, 640 120, 715 C 160, 775 220, 800 170, 870 C 130, 925 70, 950 30, 1020';

export const SkillRibbons = () => {
  const [textOffset, setTextOffset] = useState(0);
  const animRef = useRef(null);

  const upperText = [...UPPER_SKILLS, ...UPPER_SKILLS, ...UPPER_SKILLS, ...UPPER_SKILLS]
    .map((s) => `${s}   •   `)
    .join('');

  const lowerText = [...LOWER_SKILLS, ...LOWER_SKILLS, ...LOWER_SKILLS, ...LOWER_SKILLS]
    .map((s) => `${s}   •   `)
    .join('');

  // Continuous smooth marquee movement from right to left
  useEffect(() => {
    let currentOffset = 0;
    const speed = 0.45; // Smooth cinematic velocity

    const step = () => {
      currentOffset -= speed;
      if (currentOffset <= -1600) {
        currentOffset = 0;
      }
      setTextOffset(currentOffset);
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="mission-skill-ribbon-s-container" aria-hidden="true">
      <svg
        className="skill-ribbon-s-svg"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Main 3D Translucent Silk Gradient */}
          <linearGradient id="silkRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="30%" stopColor="#f0f9ff" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#fefbf2" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
          </linearGradient>

          {/* Delicate Metallic Rim Highlight */}
          <linearGradient id="silkRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#f5d77f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.65" />
          </linearGradient>

          {/* Soft 3D Ambient Drop Shadow */}
          <filter id="ribbon3dShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
            <feOffset dx="0" dy="5" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.08" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <path id="upperSkillPath" d={UPPER_RIBBON_PATH} />
          <path id="lowerSkillPath" d={LOWER_RIBBON_PATH} />
        </defs>

        {/* ----------------- UPPER-RIGHT RIBBON (HAND-DRAWN PATH) ----------------- */}
        {/* Shadow */}
        <path
          d={UPPER_RIBBON_PATH}
          stroke="rgba(15, 23, 42, 0.06)"
          strokeWidth="48"
          strokeLinecap="round"
          filter="url(#ribbon3dShadow)"
        />
        {/* 3D Silk Body */}
        <path
          d={UPPER_RIBBON_PATH}
          stroke="url(#silkRibbonGrad)"
          strokeWidth="42"
          strokeLinecap="round"
        />
        {/* Rim Metallic Highlight Top */}
        <path
          d={UPPER_RIBBON_PATH}
          stroke="url(#silkRimGrad)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Upright Continuous Marquee Text */}
        <text className="skill-text-path-stream" dy="5">
          <textPath
            href="#upperSkillPath"
            startOffset={`${textOffset}px`}
            className="skill-text-content"
          >
            {upperText}
          </textPath>
        </text>

        {/* ----------------- LOWER-LEFT RIBBON (HAND-DRAWN PATH) ----------------- */}
        {/* Shadow */}
        <path
          d={LOWER_RIBBON_PATH}
          stroke="rgba(15, 23, 42, 0.06)"
          strokeWidth="48"
          strokeLinecap="round"
          filter="url(#ribbon3dShadow)"
        />
        {/* 3D Silk Body */}
        <path
          d={LOWER_RIBBON_PATH}
          stroke="url(#silkRibbonGrad)"
          strokeWidth="42"
          strokeLinecap="round"
        />
        {/* Rim Metallic Highlight */}
        <path
          d={LOWER_RIBBON_PATH}
          stroke="url(#silkRimGrad)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Upright Continuous Marquee Text */}
        <text className="skill-text-path-stream" dy="5">
          <textPath
            href="#lowerSkillPath"
            startOffset={`${textOffset * 0.9}px`}
            className="skill-text-content"
          >
            {lowerText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
