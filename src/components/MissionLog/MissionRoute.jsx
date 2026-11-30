import React from 'react';
import { MILESTONES_DATA } from '../../config/experienceData';
import { ROUTE_PATH_D, PATH_TOTAL_LENGTH, getRoutePointAtProgress } from './routeMath';

/**
 * MissionRoute: Ultra-smooth, high-precision S-Curve highway across all 10 milestones.
 * Features:
 * - Synchronous O(1) arc-length parameterization (zero 1-frame lag, zero jitter)
 * - Exact continuous C1/C2 mathematical tangent derivatives
 * - Dynamic active ribbon highway with luminous cyan/champagne glow
 * - Twin energetic thruster exhaust plumes streaming directly onto the active path
 * - Spaceship nose oriented strictly downward along the tangent vector of travel
 */
export { ROUTE_PATH_D };

export const MissionRoute = ({ progress = 0, activeIndex = 0 }) => {
  // Synchronous, zero-lag point and angle evaluation directly from progress
  const shipState = getRoutePointAtProgress(progress);

  // World translation to center the current path point under the spaceship at (500, 500)
  const worldX = 500 - shipState.x;
  const worldY = 500 - shipState.y;

  // The spaceship nose points downward (dx, dy).
  // Native model has nose at (0, -26) pointing UP.
  // Adding 90° rotates the nose to match the tangent direction.
  const shipRotation = shipState.angle + 90;

  // Active path traces behind the ship, meeting exactly at the thruster nozzles (14 units behind center)
  const pathLength = PATH_TOTAL_LENGTH;
  const currentDist = Math.max(0, progress * pathLength - 14);
  const strokeDashoffset = Math.max(0, pathLength - currentDist);

  return (
    <svg
      className="mission-route-svg"
      viewBox="0 0 1000 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Active Route Main 3D Gradient */}
        <linearGradient id="routeSubstantialGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00d2ff" />
          <stop offset="35%" stopColor="#0284c7" />
          <stop offset="70%" stopColor="#0070f3" />
          <stop offset="100%" stopColor="#00f0ff" />
        </linearGradient>

        {/* Luminous Inner Core Gradient */}
        <linearGradient id="routeCoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>

        {/* Unfilled Pale Track Gradient */}
        <linearGradient id="routeUnfilledGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>

        {/* Dual Thruster Exhaust Plume Gradient */}
        <linearGradient id="dualThrusterGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="25%" stopColor="#00f0ff" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#0284c7" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </linearGradient>

        {/* Metallic Spaceship Fuselage Shading */}
        <linearGradient id="shipFuselageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f8fafc" />
          <stop offset="80%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <linearGradient id="shipCanopyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a192f" />
          <stop offset="45%" stopColor="#0f172a" />
          <stop offset="90%" stopColor="#00d2ff" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>

        {/* Soft Ambient Track Shadow */}
        <filter id="trackAmbientShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
          <feOffset dx="0" dy="4" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.12" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Route Soft Glow Filter */}
        <filter id="routeGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Spaceship Thruster Blur Filter */}
        <filter id="thrusterGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. Moving World Layer: Continuous Smooth S-Curve with 400-unit Travel Spacing */}
      <g transform={`translate(${worldX}, ${worldY})`}>
        {/* Unfilled 3D Base Track */}
        <path
          d={ROUTE_PATH_D}
          stroke="url(#routeUnfilledGrad)"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#trackAmbientShadow)"
        />

        {/* Active Route Progress Glow Layer */}
        <path
          d={ROUTE_PATH_D}
          stroke="url(#routeSubstantialGrad)"
          strokeWidth="34"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={strokeDashoffset}
          filter="url(#routeGlow)"
          opacity="0.65"
        />

        {/* Active Route Main Luminous Ribbon */}
        <path
          d={ROUTE_PATH_D}
          stroke="url(#routeSubstantialGrad)"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={strokeDashoffset}
        />

        {/* High-Precision Inner White Core Line */}
        <path
          d={ROUTE_PATH_D}
          stroke="url(#routeCoreGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={strokeDashoffset}
        />

        {/* Destination Target Beacon at the Bottom of Route */}
        <g transform="translate(500, 3950)">
          <ellipse cx="0" cy="0" rx="38" ry="14" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
          <ellipse cx="0" cy="0" rx="26" ry="9" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <ellipse
            cx="0"
            cy="0"
            rx="14"
            ry="5"
            fill={progress > 0.95 ? '#00f0ff' : '#64748b'}
            filter={progress > 0.95 ? 'url(#routeGlow)' : 'none'}
          />
        </g>

        {/* Milestone Connectors */}
        {MILESTONES_DATA.map((milestone, idx) => {
          const isActive = idx === activeIndex;
          const { connector } = milestone;

          return (
            <g
              key={milestone.id}
              className={`milestone-connector-group ${isActive ? 'connector-active' : ''}`}
              style={{
                opacity: isActive ? 1 : 0.22,
                transition: 'opacity 0.4s ease',
              }}
            >
              <line
                x1={connector.startX}
                y1={connector.startY}
                x2={connector.endX}
                y2={connector.endY}
                stroke={isActive ? '#0284c7' : '#94a3b8'}
                strokeWidth={isActive ? '3' : '1.5'}
                strokeDasharray={isActive ? 'none' : '4 3'}
              />
              <circle
                cx={connector.startX}
                cy={connector.startY}
                r={isActive ? '5.5' : '3'}
                fill={isActive ? '#0284c7' : '#94a3b8'}
              />
              <circle
                cx={connector.endX}
                cy={connector.endY}
                r={isActive ? '6' : '3.5'}
                fill={isActive ? '#00d2ff' : '#94a3b8'}
              />
            </g>
          );
        })}
      </g>

      {/* 2. Pinned Spaceship Layer: Synchronous Zero-Lag Rotation & Scale */}
      <g transform={`translate(500, 500) rotate(${shipRotation}) scale(1.3)`}>
        {/* Soft Spaceship Drop Shadow */}
        <ellipse
          cx="0"
          cy="14"
          rx="20"
          ry="32"
          fill="rgba(15, 23, 42, 0.2)"
          filter="url(#trackAmbientShadow)"
        />

        {/* Dual Thruster Exhaust Plumes (Trailing behind onto the active highway) */}
        <g filter="url(#thrusterGlow)">
          {/* Left Engine Plume */}
          <path d="M -7,22 L -12,52 L -2,22 Z" fill="url(#dualThrusterGrad)" />
          {/* Right Engine Plume */}
          <path d="M 7,22 L 12,52 L 2,22 Z" fill="url(#dualThrusterGrad)" />
          {/* Central Energetic Core Wake */}
          <ellipse cx="0" cy="24" rx="4" ry="10" fill="#ffffff" opacity="0.9" />
          <ellipse cx="0" cy="28" rx="2" ry="6" fill="#38bdf8" opacity="0.95" />
        </g>

        {/* Sleek Aerodynamic Fuselage (Head at 0, -26) */}
        <path
          d="M 0,-26
             C 4,-14 11,-2 18,10
             C 19,14 17,20 12,21
             C 7,21 5,16 0,16
             C -5,16 -7,21 -12,21
             C -17,20 -19,14 -18,10
             C -11,-2 -4,-14 0,-26 Z"
          fill="url(#shipFuselageGrad)"
          stroke="#0f172a"
          strokeWidth="1.3"
        />

        {/* Delta Wing Outer Edges & Panel Insets */}
        <path d="M -16,10 L -25,18 L -14,19 Z" fill="#334155" />
        <path d="M 16,10 L 25,18 L 14,19 Z" fill="#334155" />

        {/* Cockpit Canopy (Deep Navy Tint with Cyan Rim Reflect) */}
        <path
          d="M 0,-16
             C 3,-8 5,0 4,8
             C 3,12 -3,12 -4,8
             C -5,0 -3,-8 0,-16 Z"
          fill="url(#shipCanopyGrad)"
          stroke="#38bdf8"
          strokeWidth="0.9"
        />

        {/* Cockpit Glass Specular Glint */}
        <ellipse
          cx="-1"
          cy="-5"
          rx="1.4"
          ry="5.5"
          fill="#ffffff"
          opacity="0.88"
          transform="rotate(-15 -1 -5)"
        />
      </g>
    </svg>
  );
};
