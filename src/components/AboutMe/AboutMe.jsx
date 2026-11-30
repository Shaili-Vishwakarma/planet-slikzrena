import React from 'react';
import {
  Code,
  Layers,
  Sparkles,
  GraduationCap,
  Award,
  Github,
  Linkedin,
  Instagram,
  Mail,
  FileText,
} from 'lucide-react';
import '../../styles/aboutMe.css';

/**
 * Modern X (Twitter) Logo SVG
 */
const XIcon = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/**
 * Curved Orbital Connection & Resume Links
 * Positioned in a graceful bottom arc around the circular portrait image
 * Coordinates calculated along the orbital ring (r = 50.5%, angles 145° to 35°)
 */
const ORBITAL_CONNECTIONS = [
  {
    id: 'github',
    label: 'GitHub',
    ariaLabel: "Visit Shaili's GitHub Profile",
    href: 'https://github.com/Shaili-Vishwakarma',
    icon: <Github size={17} strokeWidth={2.2} />,
    pos: { left: '8.63%', top: '78.97%' },
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    ariaLabel: 'Connect with Shaili on LinkedIn',
    href: 'https://www.linkedin.com/in/shaili-vishwakarma-772b53323',
    icon: <Linkedin size={17} strokeWidth={2.2} />,
    pos: { left: '22.50%', top: '92.35%' },
  },
  {
    id: 'resume',
    label: 'Resume (PDF)',
    ariaLabel: "View and Download Shaili's Resume",
    href: '/Shaili_Vishwakarma_Resume.pdf',
    download: 'Shaili_Vishwakarma_Resume.pdf',
    isResume: true,
    icon: <FileText size={17} strokeWidth={2.2} />,
    pos: { left: '40.36%', top: '99.57%' },
  },
  {
    id: 'email',
    label: 'Email',
    ariaLabel: 'Send an Email to Shaili',
    href: 'mailto:shailivish7071@gmail.com',
    target: '_self',
    icon: <Mail size={17} strokeWidth={2.2} />,
    pos: { left: '59.64%', top: '99.57%' },
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    ariaLabel: 'Follow Shaili on X (Twitter)',
    href: 'https://x.com/shailivish7071',
    icon: <XIcon size={15} />,
    pos: { left: '77.50%', top: '92.35%' },
  },
  {
    id: 'instagram',
    label: 'Instagram',
    ariaLabel: "Visit Shaili's Instagram Profile",
    href: 'https://www.instagram.com/shaili1203/',
    icon: <Instagram size={17} strokeWidth={2.2} />,
    pos: { left: '91.37%', top: '78.97%' },
  },
];

/**
 * Section 01 — About Me
 * Editorial Layout matching reference media_1795295625880_b5fa4398.jpg:
 * - Two-column composition: Left portrait photograph, right editorial content
 * - Authentic photograph with delicate golden halo ring and orbital nodes
 * - Charcoal typography with restrained burnt-orange accents
 * - 3 visual markers: Web Development, Problem Solving, Product Thinking
 * - Academic & Hackathon credential badges at bottom
 * - Curved orbital connection and resume circle icons arranged below the circular portrait
 */

export const AboutMe = () => {
  return (
    <section
      id="about"
      className="about-section-container"
      aria-label="Section 01: About Me — Editorial Profile"
    >
      {/* Background Flowing Silk Ribbons */}
      <div className="about-bg-ribbons" aria-hidden="true">
        <svg
          className="about-ribbons-svg"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M-80,160 C320,40 560,260 920,90 C1200,-20 1380,80 1560,30"
            stroke="url(#aboutBlueSilk)"
            strokeWidth="42"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M-60,840 C240,760 520,900 880,800 C1160,710 1400,840 1560,780"
            stroke="url(#aboutGoldSilk)"
            strokeWidth="48"
            strokeLinecap="round"
            opacity="0.32"
          />
          <defs>
            <linearGradient id="aboutBlueSilk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="aboutGoldSilk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#fef3c7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="about-editorial-wrapper">
        <div className="about-editorial-grid">
          {/* Left Column: Portrait with Circular Golden Halo Ring & Curved Orbital Links */}
          <div className="about-portrait-column">
            <div className="about-portrait-composition">
              {/* Delicate Golden Orbital Ring with Celestial Nodes */}
              <svg
                className="about-orbital-halo-svg"
                viewBox="0 0 460 460"
                aria-hidden="true"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="215"
                  fill="none"
                  stroke="#fed7aa"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  opacity="0.85"
                />
                <circle
                  cx="230"
                  cy="230"
                  r="215"
                  fill="none"
                  stroke="url(#haloGrad)"
                  strokeWidth="2"
                  opacity="0.7"
                />
                {/* Orbital nodes / celestial dots on upper arc */}
                <circle cx="85" cy="115" r="4.5" fill="#f59e0b" />
                <circle cx="230" cy="15" r="4" fill="#0284c7" opacity="0.85" />
                <circle cx="395" cy="150" r="4.5" fill="#f59e0b" />
                <defs>
                  <linearGradient id="haloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#fed7aa" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Real Portrait Photo */}
              <div className="about-portrait-mask">
                <img
                  src="/shaili-portrait-clean.png"
                  alt="Shaili Vishwakarma — Full Stack & AI/ML Engineer"
                  className="about-portrait-img"
                  loading="eager"
                />
              </div>

              {/* Curved Orbital Connection & Resume Links around bottom */}
              <div
                className="about-orbital-links-container"
                role="navigation"
                aria-label="Social connection links and resume"
              >
                {ORBITAL_CONNECTIONS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`about-orbital-link-btn ${item.isResume ? 'is-resume' : ''}`}
                    style={{
                      left: item.pos.left,
                      top: item.pos.top,
                    }}
                    target={item.target || '_blank'}
                    rel="noopener noreferrer"
                    download={item.download || undefined}
                    aria-label={item.ariaLabel}
                  >
                    <span className="about-orbital-icon-wrapper">
                      {item.icon}
                    </span>
                    <span className="about-orbital-tooltip" aria-hidden="true">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Markers */}
          <div className="about-content-column">
            {/* Tag Header */}
            <div className="about-tag-header">
              <span className="about-tag-slashes">// 01</span>
            </div>

            {/* Title with burnt-orange accent & rule */}
            <div className="about-title-row">
              <h2 className="about-main-title">
                ABOUT <span className="about-title-me">ME</span>
              </h2>
              <div className="about-title-line" aria-hidden="true" />
            </div>

            {/* Narrative Paragraphs from reference */}
            <p className="about-narrative-primary">
              I'm an engineer who enjoys exploring how technology can solve meaningful problems.
              I work across full-stack development and AI/ML, with a growing interest in
              intelligent systems, research, and building products that are useful beyond the screen.
            </p>

            <p className="about-narrative-secondary">
              Currently a 3rd-year Information Technology Engineering student at{' '}
              <strong>Thakur College of Engineering & Technology (TCET), Mumbai</strong> with a{' '}
              <strong>CGPA of 9.06</strong>. I architect end-to-end applications across modern
              web stacks and intelligent systems—from MERN and Spring Boot enterprise forensic fraud
              engines to real-time multi-agent digital twin simulations.
            </p>

            {/* Three Visual Markers */}
            <div className="about-markers-row" role="list">
              {/* Marker 1: Web Development */}
              <div className="about-marker-card" role="listitem">
                <div className="about-marker-icon-box" aria-hidden="true">
                  <Code size={18} className="about-marker-icon" />
                </div>
                <div className="about-marker-body">
                  <h3 className="about-marker-title">Web Development</h3>
                  <p className="about-marker-desc">
                    Full-stack systems across MERN, Next.js 16, Spring Boot & Angular
                  </p>
                </div>
              </div>

              {/* Marker 2: Problem Solving */}
              <div className="about-marker-card" role="listitem">
                <div className="about-marker-icon-box" aria-hidden="true">
                  <Layers size={18} className="about-marker-icon" />
                </div>
                <div className="about-marker-body">
                  <h3 className="about-marker-title">Problem Solving</h3>
                  <p className="about-marker-desc">
                    Core DSA, active metadata contracts & automated fraud rules engines
                  </p>
                </div>
              </div>

              {/* Marker 3: Product Thinking */}
              <div className="about-marker-card" role="listitem">
                <div className="about-marker-icon-box" aria-hidden="true">
                  <Sparkles size={18} className="about-marker-icon" />
                </div>
                <div className="about-marker-body">
                  <h3 className="about-marker-title">Product Thinking</h3>
                  <p className="about-marker-desc">
                    Autonomous multi-agent digital twins & adaptive AI learning engines
                  </p>
                </div>
              </div>
            </div>

            {/* Credential Badges at Bottom */}
            <div className="about-badges-row">
              <div className="about-badge-item">
                <GraduationCap size={15} className="about-badge-icon" />
                <span>TCET Mumbai · IT Engineering (CGPA 9.06)</span>
              </div>
              <div className="about-badge-item">
                <Award size={15} className="about-badge-icon" />
                <span>PixxelHack Rank 11 Nationwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
