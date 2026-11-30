import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Radio, Compass } from 'lucide-react';
import { MissionControlTerminal } from './MissionControlTerminal';
import '../../styles/contact.css';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Terminal entrance animation
      if (terminalRef.current) {
        gsap.fromTo(
          terminalRef.current,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: terminalRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleReturnToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mission-control-section"
      aria-label="Mission Control Contact & Communications Terminal"
    >
      {/* Background Starfield & Subtle Cockpit Light Rays */}
      <div className="contact-cosmos-backdrop" aria-hidden="true">
        <div className="contact-nebula-glow cyan-spot" />
        <div className="contact-nebula-glow violet-spot" />
        <div className="contact-grid-floor" />
      </div>

      <div className="contact-container">
        {/* Section Header */}
        <div ref={headerRef} className="contact-header">
          <div className="contact-tag-row">
            <span className="contact-tag-slashes">// 07</span>
          </div>

          <h2 className="contact-title">
            <span className="title-bold-cyan">LET'S</span>{' '}
            <span className="title-white">CONNECT</span>
          </h2>

          <div className="contact-subtitle-row">
            <div className="contact-subtitle-line" aria-hidden="true" />
            <span className="contact-subtitle-text">MISSION CONTROL & COMMUNICATIONS</span>
            <div className="contact-subtitle-line right-line" aria-hidden="true" />
          </div>

          <p className="contact-tagline">
            Ready to contribute clean, reliable code to production systems. Actively seeking remote Full Stack Developer internships, innovative software engineering roles, and AI/ML collaborations.
          </p>
        </div>

        {/* Mission Control Interactive Terminal */}
        <div ref={terminalRef} className="contact-terminal-wrapper">
          <MissionControlTerminal />
        </div>

        {/* Portfolio Mission Footer */}
        <footer className="mission-portfolio-footer" role="contentinfo">
          <div className="footer-top-row">
            <div className="footer-brand-box">
              <svg
                className="footer-brand-icon"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="50" cy="50" r="28" fill="url(#footerPlanetGrad)" />
                <ellipse
                  cx="50"
                  cy="50"
                  rx="46"
                  ry="14"
                  stroke="url(#footerRingGrad)"
                  strokeWidth="3.5"
                  transform="rotate(-24 50 50)"
                />
                <defs>
                  <linearGradient id="footerPlanetGrad" x1="22" y1="22" x2="78" y2="78" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#9B83D5" />
                    <stop offset="0.6" stopColor="#3B2D60" />
                    <stop offset="1" stopColor="#0D1220" />
                  </linearGradient>
                  <linearGradient id="footerRingGrad" x1="4" y1="50" x2="96" y2="50" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#9B83D5" stopOpacity="0.3" />
                    <stop offset="0.5" stopColor="#00f0ff" />
                    <stop offset="1" stopColor="#9B83D5" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="footer-brand-text">
                <span className="footer-name">SHAILI VISHWAKARMA</span>
                <span className="footer-sub">PLANET SLIKZRENA EXPEDITION</span>
              </div>
            </div>

            <nav className="footer-nav-menu" aria-label="Footer Quick Navigation">
              <a href="#about" className="footer-nav-link">About</a>
              <a href="#projects" className="footer-nav-link">Projects</a>
              <a href="#experience" className="footer-nav-link">Experience</a>
              <a href="#skills" className="footer-nav-link">Skills</a>
              <a href="#achievements" className="footer-nav-link">Achievements</a>
              <a href="#contact" className="footer-nav-link">Contact</a>
            </nav>

            <button
              type="button"
              className="footer-warp-top-btn"
              onClick={handleReturnToTop}
              title="Return to orbital entry (Top of Page)"
              aria-label="Return to top of page"
            >
              <span>Return to Orbit</span>
              <ArrowUp size={16} className="warp-icon" />
            </button>
          </div>

          <div className="footer-bottom-row">
            <p className="footer-copyright">
              © 2026 Shaili Vishwakarma. Built with React, Three.js, GSAP & modern web technologies.
            </p>
            <div className="footer-signal-status">
              <span className="signal-dot" />
              <span>ALL SYSTEMS NOMINAL</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};
