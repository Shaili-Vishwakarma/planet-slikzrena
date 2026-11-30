import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  Award,
  Trophy,
  GraduationCap,
  Star,
  BookOpen,
  Sparkles,
  Building2,
  Calendar,
  FileText,
  ExternalLink,
  ShieldCheck,
  Maximize2,
} from 'lucide-react';

/**
 * 6 Verified Honors for the Interactive Trophy Arena
 * Sourced strictly from PORTOFOLIO_DATA.md — zero invented credentials.
 */
export const ARENA_SIX_HONORS = [
  {
    id: 'pixxelhack-2026',
    key: 'pixxelhack',
    number: '01',
    title: 'PixxelHack Webathon 2026',
    standing: 'Rank 11 Nationwide',
    organizer: 'TCET-ACM-SIGITE',
    date: 'August 2026',
    badgeText: 'Rank 11 Nationwide',
    iconType: 'trophy',
    accentColor: '#facc15',
    direction: 'right', // 1st curves to the right
    baseAngleDeg: 0, // 0 deg (Far Right)
    launchStart: 0.08,
    launchEnd: 0.22,
    previewImage: '/Certificates/previews/pixelhack-cert.png',
    pdfUrl: '/Certificates/pixelhack-cert.pdf',
    description:
      'Ranked 11th Nationwide out of hundreds of engineering teams for architecting Lakshya (an adaptive gamified AI learning roadmap with Google Gemini & Supabase). Awarded official Merit Certificate.',
  },
  {
    id: 'mumbaihacks-2025',
    key: 'mumbaihacks',
    number: '02',
    title: 'MumbaiHacks 2025',
    standing: 'Selected Finalist',
    organizer: 'Mumbai Tech Community',
    date: '2025',
    badgeText: 'Finalist Certificate',
    iconType: 'medal',
    accentColor: '#38bdf8',
    direction: 'left', // 2nd curves to the left
    baseAngleDeg: 180, // 180 deg (Far Left)
    launchStart: 0.22,
    launchEnd: 0.36,
    previewImage: '/Certificates/previews/MumbaiHacks_cert.png',
    pdfUrl: '/Certificates/MumbaiHacks_cert.pdf',
    description:
      'Recognized Finalist at Mumbai’s premier tech community hackathon. Received official Participation & Finalist Certificate for full-stack prototype development.',
  },
  {
    id: 'cert-sigma-8',
    key: 'sigma8',
    number: '03',
    title: 'Full Stack Development (Sigma 8.0)',
    standing: 'Certified Specialist',
    organizer: 'Apna College',
    date: '2025',
    badgeText: 'Sigma 8.0 Certified',
    iconType: 'cert',
    accentColor: '#34d399',
    direction: 'right', // 3rd curves to the right
    baseAngleDeg: 60, // 60 deg (Upper Right)
    launchStart: 0.36,
    launchEnd: 0.50,
    previewImage: '/Certificates/previews/Apna_college_sigma_cert.png',
    pdfUrl: '/Certificates/Apna_college_sigma_cert.pdf',
    description:
      'Comprehensive software engineering program mastering full stack MERN architectures, database modeling, REST API engineering, and algorithmic problem-solving.',
  },
  {
    id: 'mun-2024',
    key: 'mun',
    number: '04',
    title: 'Model United Nations Delegate',
    standing: 'UNHRC Delegate (Denmark)',
    organizer: 'TCET-MUN',
    date: '2024',
    badgeText: 'Delegate Distinction',
    iconType: 'globe',
    accentColor: '#e0a96d',
    direction: 'left', // 4th curves to the left
    baseAngleDeg: 120, // 120 deg (Upper Left)
    launchStart: 0.50,
    launchEnd: 0.64,
    previewImage: '/Certificates/previews/MUN_participation_cert.png',
    pdfUrl: '/Certificates/MUN_participation_cert.pdf',
    description:
      'Selected delegate representing Denmark in the United Nations Human Rights Council (UNHRC), debating multilateral human rights governance, consensus building, and diplomatic resolutions.',
  },
  {
    id: 'cert-ai-nlp',
    key: 'ai-text',
    number: '05',
    title: 'Industrial AI: Text Classification',
    standing: 'TensorFlow Specialist',
    organizer: 'Personifwy',
    date: '2025',
    badgeText: 'Applied AI Certified',
    iconType: 'cert',
    accentColor: '#f97316',
    direction: 'right', // 5th curves to the right
    baseAngleDeg: 300, // 300 deg (Lower Right)
    launchStart: 0.64,
    launchEnd: 0.78,
    previewImage: '/Certificates/previews/personify_project_completion_cert.png',
    pdfUrl: '/Certificates/personify_project_completion_cert.pdf',
    secondaryPreviewImage: '/Certificates/previews/personify_participation_cert.png',
    secondaryPdfUrl: '/Certificates/personify_participation_cert.pdf',
    description:
      'Applied deep learning program focusing on natural language processing, vector embeddings, tokenization pipelines, and neural network classification with TensorFlow.',
  },
  {
    id: 'math-olympiad-2025',
    key: 'math-olympiad',
    number: '06',
    title: 'National Mathematics Olympiad II',
    standing: 'Rank 9 Distinction (TCET)',
    organizer: 'NLOM',
    date: '2025',
    badgeText: 'Rank 9 Distinction',
    iconType: 'star',
    accentColor: '#e879f9',
    direction: 'left', // 6th curves to the left
    baseAngleDeg: 240, // 240 deg (Lower Left)
    launchStart: 0.78,
    launchEnd: 0.92,
    previewImage: '/Certificates/previews/NLOM_2_cert.png',
    pdfUrl: '/Certificates/NLOM 2_cert.pdf',
    description:
      'Ranked 9th within Thakur College of Engineering & Technology in the prestigious National Level Mathematics Olympiad, recognizing advanced mathematical rigor and discrete problem solving.',
  },
];

/**
 * Elegant Circular Glass Presentation Seal Frame
 * Preserves authentic certificate document preview with golden concentric rim & stamp
 */
const ElegantCertificateSeal = ({ item, isHovered, isSelected }) => {
  return (
    <div className={`elegant-certificate-seal-frame ${isSelected ? 'seal-selected' : ''}`}>
      {/* Real High-Resolution Certificate Document Preview Thumbnail */}
      {item.previewImage ? (
        <div className="cert-seal-thumb-container">
          <img
            src={item.previewImage}
            alt={`${item.title} Official Certificate Preview`}
            className="cert-seal-thumb-img"
            loading="lazy"
          />
          <div className="cert-seal-thumb-overlay" />
        </div>
      ) : (
        <div className="cert-seal-fallback-doc" />
      )}

      {/* Concentric Golden Outer Rings & Seal Stamp */}
      <svg className="cert-seal-svg" viewBox="0 0 72 72" fill="none" aria-hidden="true">
        {/* Outer Golden Concentric Ring */}
        <circle
          cx="36"
          cy="36"
          r="33.5"
          stroke={isSelected ? '#ffffff' : '#facc15'}
          strokeWidth={isSelected ? '2' : '1.5'}
          strokeOpacity={isSelected ? '1' : '0.85'}
        />
        <circle
          cx="36"
          cy="36"
          r="29.5"
          stroke="#ffffff"
          strokeWidth="0.8"
          strokeOpacity="0.35"
          strokeDasharray="2 3"
        />
        {/* Inner Border Ring */}
        <circle
          cx="36"
          cy="36"
          r="26.5"
          stroke={item.accentColor || '#facc15'}
          strokeWidth="1.2"
          strokeOpacity={isSelected ? '0.9' : '0.6'}
        />

        {/* Golden Foil Ribbon Stamp (Lower Right) */}
        <circle cx="48" cy="48" r="4.5" fill="#facc15" stroke="#ca8a04" strokeWidth="0.8" />
        <path d="M45.5 50.5 L44 55.5 L48 53.5 L52 55.5 L50.5 50.5" fill="#ca8a04" />
      </svg>

      {/* Number Badge */}
      <div className={`cert-number-pill ${isSelected ? 'pill-selected' : ''}`}>
        <span>{item.number}</span>
      </div>

      {/* Ambient Glow */}
      <div
        className="cert-seal-glow"
        style={{
          boxShadow: `0 0 ${isSelected ? '32px' : isHovered ? '26px' : '14px'} ${item.accentColor || '#facc15'}${isSelected ? '99' : '75'}`,
        }}
      />
    </div>
  );
};

/**
 * Dedicated Right-Side Certificate Details Panel
 * Displays persistent selection on click or responsive inspection on hover with zero viewport overlap.
 */
const CertificateDetailsPanel = ({ honor, isLaunched, onOpenModal }) => {
  const [activeTab, setActiveTab] = useState('primary'); // 'primary' | 'secondary'

  // Reset tab when active honor changes
  useEffect(() => {
    setActiveTab('primary');
  }, [honor?.id]);

  if (!honor) return null;

  const currentPreview =
    activeTab === 'secondary' && honor.secondaryPreviewImage
      ? honor.secondaryPreviewImage
      : honor.previewImage;

  const currentPdf =
    activeTab === 'secondary' && honor.secondaryPdfUrl
      ? honor.secondaryPdfUrl
      : honor.pdfUrl;

  return (
    <aside
      key={honor.id}
      className="trophy-details-card"
      role="region"
      aria-label={`Official Certificate Dossier: ${honor.title}`}
    >
      {/* Top Header Badge & Standing */}
      <div className="details-card-header">
        <div className="details-card-number-badge">
          <Award size={13} style={{ color: honor.accentColor || '#facc15' }} />
          <span>HONOR // {honor.number} · {honor.date}</span>
        </div>
        <div
          className="details-card-standing-pill"
          style={{ borderColor: `${honor.accentColor || '#facc15'}60` }}
        >
          <span className="standing-dot" style={{ backgroundColor: honor.accentColor || '#facc15' }} />
          <span>{honor.standing}</span>
        </div>
      </div>

      {/* Title & Organization */}
      <div className="details-card-title-group">
        <h3 className="details-card-title">{honor.title}</h3>
        <div className="details-card-meta">
          <Building2 size={13} className="meta-icon" />
          <span>{honor.organizer}</span>
        </div>
      </div>

      {/* Multi-Tab Selector if multiple certificates (e.g. Personifwy completion vs participation) */}
      {honor.secondaryPreviewImage && (
        <div className="details-card-tabs-row">
          <button
            type="button"
            className={`details-tab-btn ${activeTab === 'primary' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('primary')}
          >
            Completion Cert
          </button>
          <button
            type="button"
            className={`details-tab-btn ${activeTab === 'secondary' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('secondary')}
          >
            Participation Cert
          </button>
        </div>
      )}

      {/* Certificate Document Preview Frame (Preserves Original Aspect Ratio) */}
      {currentPreview && (
        <div className="details-card-img-frame">
          <img
            key={currentPreview}
            src={currentPreview}
            alt={`${honor.title} Official Certificate Preview`}
            className="details-card-cert-img"
            loading="lazy"
          />
          {/* Subtle Golden Corner Brackets */}
          <div className="cert-frame-corner tl" />
          <div className="cert-frame-corner tr" />
          <div className="cert-frame-corner bl" />
          <div className="cert-frame-corner br" />
        </div>
      )}

      {/* Achievement Description */}
      <p className="details-card-desc">{honor.description}</p>

      {/* Verified Seal Tag */}
      <div className="details-card-verified-tag">
        <ShieldCheck size={13} className="verified-icon" />
        <span>Verified Credential · Single Source of Truth</span>
      </div>

      {/* Action Footer */}
      <div className="details-card-actions">
        {currentPdf && (
          <a
            href={currentPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="details-card-pdf-btn"
            title="Open official PDF in a new tab"
          >
            <FileText size={14} />
            <span>View Official PDF</span>
            <ExternalLink size={13} />
          </a>
        )}

        <button
          type="button"
          className="details-card-expand-btn"
          onClick={onOpenModal}
          title="Open Fullscreen Dossier"
          aria-label="Open Fullscreen Dossier"
        >
          <Maximize2 size={13} />
          <span>Expand</span>
        </button>
      </div>
    </aside>
  );
};

export const TrophyArena = ({ progress = 0, onSelectHonor }) => {
  const [hoveredHonorId, setHoveredHonorId] = useState(null);
  const [selectedHonorId, setSelectedHonorId] = useState('pixxelhack-2026');
  const [time, setTime] = useState(0);
  const arenaRef = useRef(null);
  const isVisibleRef = useRef(false);

  // Throttled continuous revolution tick: ONLY runs when Trophy Arena is visible AND certificates have launched
  const isLaunched = progress >= 0.08;
  useEffect(() => {
    const arenaEl = arenaRef.current;
    if (!arenaEl) return;

    let animId = null;
    let frameCount = 0;

    const loop = () => {
      frameCount++;
      if (frameCount % 2 === 0) {
        setTime((prev) => prev + 0.007);
      }
      animId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && isLaunched && !animId) {
          animId = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(arenaEl);

    if (isLaunched && isVisibleRef.current && !animId) {
      animId = requestAnimationFrame(loop);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [isLaunched]);

  // Active honor to display in the right panel:
  // If user is hovering over a marker, display hovered. Otherwise display selected persistent honor.
  const activeHonor = useMemo(() => {
    const targetId = hoveredHonorId || selectedHonorId || 'pixxelhack-2026';
    return ARENA_SIX_HONORS.find((h) => h.id === targetId) || ARENA_SIX_HONORS[0];
  }, [hoveredHonorId, selectedHonorId]);

  // Adjusted orbital radii to perfectly balance within the left column of the two-panel layout
  const Rx = 340; // Horizontal width (680px diameter, cleanly fit within left column)
  const Ry = 98; // Vertical depth (creates 3D perspective tilt)

  // Top opening of the trophy in the background image:
  // Centered horizontally, situated at Y = -42px relative to stage center
  const launchOriginX = 0;
  const launchOriginY = -42;
  const launchApexY = -155; // Peak of vertical launch in the golden light beam

  // Calculate position, scale, opacity, and state for each of the 6 certificates
  const certificateStates = useMemo(() => {
    return ARENA_SIX_HONORS.map((item, idx) => {
      const { launchStart, launchEnd, baseAngleDeg, direction } = item;
      const span = launchEnd - launchStart;
      const rawProgress = (progress - launchStart) / span;

      // Current angle on the revolving orbit
      // All certificates rotate together in synchronized harmony (never overlapping)
      const currentOrbitRad = ((baseAngleDeg + time * 32) * Math.PI) / 180;
      const orbitX = Rx * Math.cos(currentOrbitRad);
      const orbitY = Ry * Math.sin(currentOrbitRad);

      // Not yet launched
      if (rawProgress <= 0) {
        return {
          ...item,
          x: launchOriginX,
          y: launchOriginY,
          scale: 0,
          opacity: 0,
          isVisible: false,
          isInOrbit: false,
          zIndex: 5,
        };
      }

      // In the middle of launching upward and curving to orbit (0 < rawProgress < 1.0)
      if (rawProgress < 1.0) {
        const t = Math.max(0, Math.min(1, rawProgress));

        // Phase A: Vertically launch upward into the light beam (t: 0 -> 0.40)
        if (t <= 0.40) {
          const u = t / 0.40;
          // Spring acceleration upward
          const easeUp = 1 - Math.cos((u * Math.PI) / 2);
          const currentY = launchOriginY + (launchApexY - launchOriginY) * easeUp;
          const currentX = launchOriginX; // perfectly centered in the light beam!
          const scale = 0.25 + 0.75 * u;
          const opacity = Math.min(1, u * 1.6);

          return {
            ...item,
            x: currentX,
            y: currentY,
            scale,
            opacity,
            isVisible: true,
            isInOrbit: false,
            zIndex: 20,
          };
        }

        // Phase B: Curved arc into the orbit position (t: 0.40 -> 1.0)
        const u = (t - 0.40) / 0.60;
        // Smooth cubic ease out
        const easeCurve = 1 - Math.pow(1 - u, 3);

        // Arc curve control point (curves out to the right or left)
        const curveDirMultiplier = direction === 'right' ? 1 : -1;
        const midArcX = curveDirMultiplier * (Rx * 0.65);
        const midArcY = launchApexY + 35;

        // Quadratic Bezier interpolation: Start=(0, launchApexY), Control=(midArcX, midArcY), End=(orbitX, orbitY)
        const oneMinusU = 1 - easeCurve;
        const currentX =
          oneMinusU * oneMinusU * launchOriginX +
          2 * oneMinusU * easeCurve * midArcX +
          easeCurve * easeCurve * orbitX;
        const currentY =
          oneMinusU * oneMinusU * launchApexY +
          2 * oneMinusU * easeCurve * midArcY +
          easeCurve * easeCurve * orbitY;

        const scale = 1.0;
        const opacity = 1.0;

        return {
          ...item,
          x: currentX,
          y: currentY,
          scale,
          opacity,
          isVisible: true,
          isInOrbit: false,
          zIndex: 15,
        };
      }

      // Fully established in orbit (rawProgress >= 1.0)
      // 3D perspective depth effect based on Y coordinate (front vs back of orbit)
      const depthRatio = (orbitY + Ry) / (2 * Ry); // 0 (back) to 1 (front)
      const scale = 0.90 + 0.18 * depthRatio; // 0.90x when far, 1.08x when near
      const opacity = 0.85 + 0.15 * depthRatio;
      const zIndex = orbitY >= 0 ? 12 : 6; // Behind trophy if Y < 0, in front if Y >= 0

      return {
        ...item,
        x: orbitX,
        y: orbitY,
        scale,
        opacity,
        isVisible: true,
        isInOrbit: true,
        zIndex,
      };
    });
  }, [progress, time, Rx, Ry]);

  // Orbit path is revealed only after the first certificate completes its launch
  const isOrbitRevealed = progress >= 0.20;
  const orbitOpacity = useMemo(() => {
    if (progress < 0.18) return 0;
    if (progress >= 0.30) return 0.55;
    return ((progress - 0.18) / 0.12) * 0.55;
  }, [progress]);

  // Count active certificates for the bottom status counter (0 through 6)
  const activeCount = useMemo(() => {
    return certificateStates.filter((c) => c.isVisible && c.scale > 0.6).length;
  }, [certificateStates]);

  return (
    <div
      className="trophy-arena-split-container"
      role="region"
      aria-label="Interactive Hall of Fame Showcase"
    >
      {/* ==================================================================
          LEFT COLUMN: Central Trophy Chamber & 3D Orbiting Certificates
          ================================================================== */}
      <div className="trophy-visual-col">
        <div ref={arenaRef} className="trophy-arena-stage">
          {/* Golden Elliptical Orbital Path */}
          <svg
            className="arena-orbit-svg"
            viewBox="-500 -250 1000 500"
            fill="none"
            aria-hidden="true"
            style={{
              opacity: orbitOpacity,
              transition: 'opacity 0.4s ease',
            }}
          >
            {/* Outer Elliptical Orbital Path */}
            <ellipse
              cx="0"
              cy="0"
              rx={Rx}
              ry={Ry}
              stroke="#facc15"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              strokeDasharray="4 8"
            />
            {/* Inner Golden Elliptical Guide */}
            <ellipse
              cx="0"
              cy="0"
              rx={Rx - 14}
              ry={Ry - 6}
              stroke="#fef08a"
              strokeWidth="0.8"
              strokeOpacity="0.25"
            />
          </svg>

          {/* Upward Launch Column Ambient Glow in the Light Beam */}
          <div
            className="trophy-launch-column-flare"
            aria-hidden="true"
            style={{
              opacity: progress >= 0.08 ? 0.75 : 0.2,
            }}
          />

          {/* ================================================================
              EMERGING & ORBITING CERTIFICATE FRAMES (6 Official Honors)
              ================================================================ */}
          <div className="arena-certificates-layer">
            {certificateStates.map((cert) => {
              if (!cert.isVisible) return null;
              const isHovered = hoveredHonorId === cert.id;
              const isSelected = selectedHonorId === cert.id;

              return (
                <div
                  key={cert.id}
                  className={`arena-certificate-frame ${cert.isInOrbit ? 'frame-orbiting' : 'frame-launching'} ${isHovered ? 'frame-hovered' : ''} ${isSelected ? 'frame-selected' : ''}`}
                  style={{
                    transform: `translate3d(${cert.x}px, ${cert.y}px, 0) translate(-50%, -50%) scale(${cert.scale * (isSelected ? 1.15 : isHovered ? 1.10 : 1.0)})`,
                    opacity: cert.opacity,
                    zIndex: isSelected ? 25 : cert.zIndex,
                  }}
                  onMouseEnter={() => setHoveredHonorId(cert.id)}
                  onMouseLeave={() => setHoveredHonorId(null)}
                  onClick={() => {
                    setSelectedHonorId(cert.id);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select Certificate: ${cert.title} - ${cert.standing}`}
                  title={`Click to inspect official credential: ${cert.title}`}
                >
                  {/* Elegant Circular Glass Seal */}
                  <ElegantCertificateSeal
                    item={cert}
                    isHovered={isHovered}
                    isSelected={isSelected}
                  />

                  {/* Compact Standing Micro-Pill */}
                  <div className={`cert-standing-tag ${isSelected ? 'tag-selected' : ''}`}>
                    <span className="standing-dot" style={{ backgroundColor: cert.accentColor }} />
                    <span className="standing-text">{cert.standing}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STATUS COUNTER INSIDE VISUAL CHAMBER */}
        <div className="arena-bottom-counter" aria-hidden="true">
          <div className="counter-dots-row">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`counter-dot ${activeCount > i ? 'dot-active' : ''}`}
              />
            ))}
          </div>
          <span className="counter-label-text">
            {activeCount > 0 ? `${activeCount} / 6 CERTIFICATES` : 'HALL OF FAME ARENA'}
          </span>
        </div>
      </div>

      {/* ==================================================================
          RIGHT COLUMN: Dedicated Certificate Details Panel
          ================================================================== */}
      <div className="trophy-details-col">
        <CertificateDetailsPanel
          honor={activeHonor}
          isLaunched={isLaunched}
          onOpenModal={() => onSelectHonor && onSelectHonor(activeHonor)}
        />
      </div>
    </div>
  );
};
