import React, { forwardRef, useState, useEffect } from 'react';
import { ArrowUpRight, Volume2, VolumeX, Menu, X, Download } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

/**
 * TopNav: Global fixed/sticky navigation bar.
 * Appears when the home pilot profile arrives and remains sticky across all sections
 * (Home, About Me, Project Galaxy, Mission Log) with smooth adaptive theming
 * and a full-featured responsive mobile navigation drawer.
 */

export const TopNav = forwardRef((props, ref) => {
  const {
    onNavigate,
    isAudioEnabled,
    onToggleAudio,
    isVisible = true,
    theme = 'dark',
  } = props;
  const { topNavLinks } = PORTFOLIO_CONFIG;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(link.id, link.label);
    }
  };

  return (
    <header
      ref={ref}
      className={`top-nav nav-theme-${theme} ${isVisible ? 'nav-visible' : 'nav-hidden'}`}
      aria-label="Main Navigation"
    >
      {/* Brand logo & title */}
      <a
        href="#home"
        className="brand-wrapper"
        onClick={(e) => handleLinkClick(e, { id: 'home', label: 'Home' })}
        aria-label="Shaili Vishwakarma Portfolio"
      >
        <svg
          className="brand-planet-icon"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="28" fill="url(#planetGrad)" />
          <ellipse
            cx="50"
            cy="50"
            rx="46"
            ry="14"
            stroke="url(#ringGrad)"
            strokeWidth="3.5"
            transform="rotate(-24 50 50)"
          />
          <defs>
            <linearGradient id="planetGrad" x1="22" y1="22" x2="78" y2="78" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9B83D5" />
              <stop offset="0.6" stopColor="#3B2D60" />
              <stop offset="1" stopColor="#0D1220" />
            </linearGradient>
            <linearGradient id="ringGrad" x1="4" y1="50" x2="96" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9B83D5" stopOpacity="0.3" />
              <stop offset="0.5" stopColor="#83B8C9" />
              <stop offset="1" stopColor="#9B83D5" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        <span className="brand-text">
          <span className="brand-part-light">SHAILI</span>
          <span className="brand-part-bold">VISHWAKARMA</span>
        </span>
      </a>

      {/* Right Navigation & Circular Audio Toggle */}
      <div className="top-nav-right">
        {/* Desktop Navigation Links */}
        <nav aria-label="Desktop Navigation">
          <ul className="top-nav-menu">
            {topNavLinks.map((item) => (
              <li key={item.id}>
                {item.isPill ? (
                  <button
                    type="button"
                    className="top-nav-pill-btn"
                    onClick={(e) => handleLinkClick(e, item)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="top-nav-link"
                    onClick={(e) => handleLinkClick(e, item)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Symbolic Circular Audio Toggle Button */}
        <button
          type="button"
          className={`top-nav-circle-btn ${isAudioEnabled ? 'audio-active' : ''}`}
          onClick={onToggleAudio}
          aria-label={isAudioEnabled ? 'Mute cinematic soundtrack' : 'Enable cinematic soundtrack'}
          title={isAudioEnabled ? 'Sound is ON (Click to Mute)' : 'Sound is OFF (Click to Enable)'}
        >
          {isAudioEnabled ? (
            <Volume2 size={17} className="audio-icon-pulse" />
          ) : (
            <VolumeX size={17} />
          )}
        </button>

        {/* Mobile Hamburger Menu Toggle Button */}
        <button
          type="button"
          className={`top-nav-mobile-menu-btn ${isMobileMenuOpen ? 'menu-open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Glassmorphic Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className={`top-nav-mobile-drawer nav-drawer-theme-${theme}`}>
          <div className="mobile-drawer-inner">
            <span className="mobile-drawer-tag">// NAVIGATION SECTORS</span>
            <ul className="mobile-drawer-links">
              {topNavLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="mobile-drawer-link-btn"
                    onClick={(e) => handleLinkClick(e, item)}
                  >
                    <span className="mobile-drawer-link-label">{item.label}</span>
                    <ArrowUpRight size={16} className="mobile-drawer-arrow" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mobile-drawer-footer">
              <a
                href="/Shaili_Vishwakarma_Resume.pdf"
                download="Shaili_Vishwakarma_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-drawer-resume-btn"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Download size={14} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
});

TopNav.displayName = 'TopNav';
