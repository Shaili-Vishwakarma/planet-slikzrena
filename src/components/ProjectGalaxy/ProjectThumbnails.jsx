import React from 'react';

/**
 * High-tech Sci-Fi HUD Architectural Thumbnails for the 5 Galaxy Projects
 * Rendered as crisp, responsive vector graphics with glowing nodes and blueprint grids.
 */

export const ProjectThumbnail = ({ projectId, className = '' }) => {
  switch (projectId) {
    case 'claimora':
      return (
        <div className={`project-hud-thumb thumb-claimora ${className}`}>
          <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="thumb-svg">
            <defs>
              <linearGradient id="claimoraGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0B132B" />
                <stop offset="0.6" stopColor="#1C2541" />
                <stop offset="1" stopColor="#0A1128" />
              </linearGradient>
              <linearGradient id="cyanLine" x1="20" y1="70" x2="220" y2="70" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38bdf8" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#38bdf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <rect width="240" height="140" fill="url(#claimoraGrad)" rx="8" />
            {/* Grid Lines */}
            <line x1="20" y1="35" x2="220" y2="35" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="20" y1="70" x2="220" y2="70" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="20" y1="105" x2="220" y2="105" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="60" y1="15" x2="60" y2="125" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="120" y1="15" x2="120" y2="125" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="180" y1="15" x2="180" y2="125" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Forensic Shield & SHA-256 Fingerprint Reticle */}
            <circle cx="120" cy="70" r="38" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1.5" />
            <circle cx="120" cy="70" r="28" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 2" />
            <circle cx="120" cy="70" r="16" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1.5" />

            {/* Document Hash Nodes */}
            <path d="M70 50 L105 65 L85 95 Z" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="1.2" />
            <circle cx="70" cy="50" r="3.5" fill="#38bdf8" />
            <circle cx="105" cy="65" r="3" fill="#7dd3fc" />
            <circle cx="85" cy="95" r="3.5" fill="#38bdf8" />

            <path d="M170 50 L135 65 L155 95 Z" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="1.2" />
            <circle cx="170" cy="50" r="3.5" fill="#38bdf8" />
            <circle cx="135" cy="65" r="3" fill="#7dd3fc" />
            <circle cx="155" cy="95" r="3.5" fill="#38bdf8" />

            {/* Forensic Reticle Crosshairs */}
            <line x1="120" y1="20" x2="120" y2="30" stroke="#38bdf8" strokeWidth="2" />
            <line x1="120" y1="110" x2="120" y2="120" stroke="#38bdf8" strokeWidth="2" />
            <line x1="70" y1="70" x2="80" y2="70" stroke="#38bdf8" strokeWidth="2" />
            <line x1="160" y1="70" x2="170" y2="70" stroke="#38bdf8" strokeWidth="2" />

            <text x="24" y="26" fill="#38bdf8" fontSize="8" fontFamily="monospace" letterSpacing="1">SHA-256 // INTEGRITY</text>
            <text x="160" y="126" fill="rgba(56, 189, 248, 0.7)" fontSize="8" fontFamily="monospace">6 RULES: PASS</text>
          </svg>
        </div>
      );

    case 'lakshya':
      return (
        <div className={`project-hud-thumb thumb-lakshya ${className}`}>
          <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="thumb-svg">
            <defs>
              <linearGradient id="lakshyaGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1E100A" />
                <stop offset="0.6" stopColor="#2D1810" />
                <stop offset="1" stopColor="#160C08" />
              </linearGradient>
            </defs>
            <rect width="240" height="140" fill="url(#lakshyaGrad)" rx="8" />
            {/* Curved Path Roadmaps */}
            <path d="M30 100 C60 100 80 40 120 40 C160 40 180 90 210 90" stroke="#f97316" strokeWidth="2.5" fill="none" strokeDasharray="5 3" />
            <path d="M30 100 C60 100 80 40 120 40 C160 40 180 90 210 90" stroke="rgba(249, 115, 22, 0.25)" strokeWidth="8" fill="none" />

            {/* Island Milestones */}
            <circle cx="40" cy="98" r="8" fill="#2D1810" stroke="#f97316" strokeWidth="2" />
            <circle cx="40" cy="98" r="3" fill="#fdba74" />

            <circle cx="95" cy="55" r="9" fill="#2D1810" stroke="#ea580c" strokeWidth="2" />
            <circle cx="95" cy="55" r="4" fill="#fb923c" />

            <circle cx="150" cy="52" r="11" fill="rgba(249, 115, 22, 0.2)" stroke="#f97316" strokeWidth="2.5" />
            <circle cx="150" cy="52" r="5" fill="#f97316" />

            <circle cx="200" cy="88" r="10" fill="#2D1810" stroke="#ea580c" strokeWidth="2" />
            <circle cx="200" cy="88" r="4" fill="#fdba74" />

            {/* Compass / Target Reticle */}
            <circle cx="150" cy="52" r="22" stroke="rgba(253, 186, 116, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

            <text x="24" y="26" fill="#f97316" fontSize="8" fontFamily="monospace" letterSpacing="1">PIXXELHACK // TOP 11</text>
            <text x="145" y="126" fill="rgba(253, 186, 116, 0.8)" fontSize="8" fontFamily="monospace">GEMINI AI ROADMAP</text>
          </svg>
        </div>
      );

    case 'guardiantwin':
      return (
        <div className={`project-hud-thumb thumb-guardiantwin ${className}`}>
          <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="thumb-svg">
            <defs>
              <linearGradient id="twinGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#110722" />
                <stop offset="0.6" stopColor="#1E0E38" />
                <stop offset="1" stopColor="#0B0318" />
              </linearGradient>
            </defs>
            <rect width="240" height="140" fill="url(#twinGrad)" rx="8" />

            {/* 3D City Wireframe & Multi-Agent Network */}
            {/* City Base Grid in isometric perspective */}
            <path d="M120 25 L210 65 L120 120 L30 65 Z" fill="rgba(168, 85, 247, 0.08)" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1" />
            <path d="M120 45 L180 72 L120 105 L60 72 Z" stroke="rgba(192, 132, 252, 0.25)" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Center High-Rise Tower (Digital Twin Core) */}
            <path d="M120 30 L140 40 L140 85 L120 95 L100 85 L100 40 Z" fill="rgba(168, 85, 247, 0.25)" stroke="#c084fc" strokeWidth="1.5" />
            <line x1="120" y1="30" x2="120" y2="95" stroke="#e9d5ff" strokeWidth="1.5" />
            <path d="M120 15 L120 30" stroke="#a855f7" strokeWidth="2" />
            <circle cx="120" cy="15" r="3.5" fill="#f3e8ff" />

            {/* Surrounding City Blocks */}
            <path d="M75 55 L90 62 L90 85 L75 80 Z" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1" />
            <path d="M150 55 L165 62 L165 85 L150 80 Z" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1" />

            {/* Multi-Agent Vector Beacons */}
            <circle cx="70" cy="75" r="4" fill="#a855f7" />
            <line x1="70" y1="75" x2="100" y2="70" stroke="#c084fc" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="170" cy="75" r="4" fill="#a855f7" />
            <line x1="170" y1="75" x2="140" y2="70" stroke="#c084fc" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="120" cy="108" r="4" fill="#a855f7" />
            <line x1="120" y1="108" x2="120" y2="95" stroke="#c084fc" strokeWidth="1" strokeDasharray="2 2" />

            <text x="24" y="24" fill="#c084fc" fontSize="8" fontFamily="monospace" letterSpacing="1">LANGGRAPH // 5 AGENTS</text>
            <text x="145" y="128" fill="rgba(192, 132, 252, 0.85)" fontSize="8" fontFamily="monospace">1600 NAV NODES</text>
          </svg>
        </div>
      );

    case 'neuroguard':
      return (
        <div className={`project-hud-thumb thumb-neuroguard ${className}`}>
          <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="thumb-svg">
            <defs>
              <linearGradient id="neuroGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#150820" />
                <stop offset="0.6" stopColor="#250F38" />
                <stop offset="1" stopColor="#100518" />
              </linearGradient>
            </defs>
            <rect width="240" height="140" fill="url(#neuroGrad)" rx="8" />

            {/* Oscillating Multi-channel EEG Waveform */}
            <path
              d="M20 70 Q 40 70 50 60 T 70 85 T 85 45 T 100 100 T 115 35 T 130 95 T 145 55 T 160 80 T 180 70 T 220 70"
              stroke="#c084fc"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M20 70 Q 40 70 50 60 T 70 85 T 85 45 T 100 100 T 115 35 T 130 95 T 145 55 T 160 80 T 180 70 T 220 70"
              stroke="rgba(192, 132, 252, 0.25)"
              strokeWidth="8"
              fill="none"
            />

            {/* Neural Anomaly Highlight Box */}
            <rect x="95" y="28" width="55" height="85" fill="rgba(192, 132, 252, 0.12)" stroke="#e9d5ff" strokeWidth="1" strokeDasharray="3 2" rx="4" />
            <circle cx="115" cy="35" r="4" fill="#f43f5e" />
            <circle cx="100" cy="100" r="3.5" fill="#e11d48" />

            <text x="24" y="24" fill="#c084fc" fontSize="8" fontFamily="monospace" letterSpacing="1">1D-CNN // 99.85% ACC</text>
            <text x="145" y="128" fill="rgba(233, 213, 255, 0.85)" fontSize="8" fontFamily="monospace">SUB-100MS LATENCY</text>
          </svg>
        </div>
      );

    case 'dataknot':
      return (
        <div className={`project-hud-thumb thumb-dataknot ${className}`}>
          <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="thumb-svg">
            <defs>
              <linearGradient id="dataknotGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#041E26" />
                <stop offset="0.6" stopColor="#083344" />
                <stop offset="1" stopColor="#03161C" />
              </linearGradient>
            </defs>
            <rect width="240" height="140" fill="url(#dataknotGrad)" rx="8" />

            {/* Active Lineage Graph with interconnected nodes */}
            <line x1="45" y1="70" x2="90" y2="45" stroke="#2dd4bf" strokeWidth="1.5" />
            <line x1="45" y1="70" x2="90" y2="95" stroke="#2dd4bf" strokeWidth="1.5" />
            <line x1="90" y1="45" x2="150" y2="70" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="4 2" />
            <line x1="90" y1="95" x2="150" y2="70" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="4 2" />
            <line x1="150" y1="70" x2="195" y2="45" stroke="#14b8a6" strokeWidth="1.5" />
            <line x1="150" y1="70" x2="195" y2="95" stroke="#14b8a6" strokeWidth="1.5" />

            {/* Nodes */}
            <circle cx="45" cy="70" r="7" fill="#041E26" stroke="#2dd4bf" strokeWidth="2" />
            <circle cx="90" cy="45" r="8" fill="#041E26" stroke="#2dd4bf" strokeWidth="2" />
            <circle cx="90" cy="95" r="8" fill="#041E26" stroke="#2dd4bf" strokeWidth="2" />

            {/* Center Schema Contract Shield Node */}
            <circle cx="150" cy="70" r="14" fill="rgba(45, 212, 191, 0.2)" stroke="#5eead4" strokeWidth="2" />
            <circle cx="150" cy="70" r="6" fill="#2dd4bf" />

            <circle cx="195" cy="45" r="7" fill="#041E26" stroke="#14b8a6" strokeWidth="2" />
            <circle cx="195" cy="95" r="7" fill="#041E26" stroke="#14b8a6" strokeWidth="2" />

            <text x="24" y="24" fill="#2dd4bf" fontSize="8" fontFamily="monospace" letterSpacing="1">METADATA // GRAPH</text>
            <text x="140" y="128" fill="rgba(94, 234, 212, 0.85)" fontSize="8" fontFamily="monospace">SCHEMA DRIFT SAFE</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
};
