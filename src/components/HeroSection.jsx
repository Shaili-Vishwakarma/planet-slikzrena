import React, { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { FastForward } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { ScrollVideo } from './ScrollVideo';
import { CockpitIntro } from './CockpitIntro';
import { ProfileIntroduction } from './ProfileIntroduction';
import { ProfileNavigation } from './ProfileNavigation';
import { SocialLinks } from './SocialLinks';
import { ScrollIndicator } from './ScrollIndicator';
import { HomeLiquidWaveTransition } from './HomeLiquidWaveTransition';

export const HeroSection = ({
  isAudioEnabled: propAudio,
  onToggleAudio: propToggleAudio,
}) => {
  const containerRef = useRef(null);
  const scrollVideoRef = useRef(null);

  // Animated DOM refs
  const scrollCueRef = useRef(null);
  const cockpitIntroRef = useRef(null);
  const skipBtnRef = useRef(null);
  const backdropVignetteRef = useRef(null);
  const uiContainerRef = useRef(null);
  const profilePanelRef = useRef(null);
  const socialLinksRef = useRef(null);
  const verticalNavRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // State
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [localAudio, setLocalAudio] = useState(false);
  const isAudioEnabled = propAudio !== undefined ? propAudio : localAudio;
  const [activeNavSection, setActiveNavSection] = useState('home');
  const [isUiInteractive, setIsUiInteractive] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastActive, setIsToastActive] = useState(false);
  const [waveProgress, setWaveProgress] = useState(0);

  const toastTimeoutRef = useRef(null);
  const gsapTimelineRef = useRef(null);

  // Initialize GSAP Timeline for the Profile Interface reveal
  useEffect(() => {
    if (gsapTimelineRef.current) {
      gsapTimelineRef.current.kill();
    }

    const tl = gsap.timeline({ paused: true });

    tl
      // 1. Soft vignette for contrast without obscuring Shaili or spacecraft
      .fromTo(
        backdropVignetteRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power1.out' },
        0
      )
      // 2. Left profile panel slide & fade (preserving yPercent: -50 for vertical centering)
      .fromTo(
        profilePanelRef.current,
        { x: -35, yPercent: -50, opacity: 0 },
        { x: 0, yPercent: -50, opacity: 1, duration: 0.55, ease: 'power2.out' },
        0.1
      )
      // 3. Bottom-left social links slide & fade
      .fromTo(
        socialLinksRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
        0.15
      )
      // 4. Right vertical navigation rail slide & fade (preserving yPercent: -50)
      .fromTo(
        verticalNavRef.current,
        { x: 30, yPercent: -50, opacity: 0 },
        { x: 0, yPercent: -50, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.15
      )
      // 5. Scroll indicator fade in at bottom right (takes over from skip button)
      .fromTo(
        scrollIndicatorRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        0.2
      );

    gsapTimelineRef.current = tl;
    tl.progress(0);

    return () => {
      tl.kill();
    };
  }, []);

  // Show temporary notification
  const showPortalToast = useCallback((message) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    setIsToastActive(true);
    toastTimeoutRef.current = setTimeout(() => {
      setIsToastActive(false);
    }, 2800);
  }, []);

  // Stable video loaded callback
  const handleVideoLoaded = useCallback(() => {
    setIsVideoLoaded(true);
  }, []);

  // Audio toggle handler
  const handleToggleAudio = useCallback(() => {
    if (propToggleAudio) {
      propToggleAudio();
      return;
    }
    setLocalAudio((prev) => {
      const next = !prev;
      showPortalToast(next ? 'Soundtrack Engaged 🔊' : 'Soundtrack Muted 🔇');
      return next;
    });
  }, [propToggleAudio, showPortalToast]);

  // Skip Intro handler: smoothly glide to the final hero composition with controlled speed
  const handleSkipIntro = useCallback(() => {
    const totalMax = containerRef.current?.scrollHeight
      ? containerRef.current.scrollHeight - window.innerHeight
      : window.innerHeight * 7.5;
    // Glide to 0.85 progress (final hero composition in full view)
    const targetScroll = totalMax * 0.85;
    const startScroll = window.scrollY;
    const distance = targetScroll - startScroll;
    const duration = 2200; // ~2.2 seconds controlled smooth glide (not too fast)
    let startTime = null;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startScroll + distance * ease);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
    showPortalToast('Skipping smoothly to Pilot Profile...');
  }, [showPortalToast]);

  // Handle navigation clicks
  const handleNavigate = useCallback(
    (sectionId, sectionLabel) => {
      setActiveNavSection(sectionId);
      if (sectionId === 'home') {
        const heroMaxScroll = containerRef.current?.scrollHeight || window.innerHeight * 8;
        window.scrollTo({ top: heroMaxScroll, behavior: 'smooth' });
      } else if (sectionId === 'about') {
        const aboutEl = document.getElementById('about');
        if (aboutEl) {
          aboutEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (sectionId === 'projects') {
        const projectsEl = document.getElementById('projects');
        if (projectsEl) {
          projectsEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (sectionId === 'experience') {
        const expEl = document.getElementById('experience');
        if (expEl) {
          expEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        showPortalToast(`Transmitting to ${sectionLabel} module... (Section connects in Phase 2)`);
      }
    },
    [showPortalToast]
  );

  // Handle CTA buttons
  const handleActionClick = useCallback(
    (actionType) => {
      if (actionType === 'explore') {
        const projectsEl = document.getElementById('projects');
        if (projectsEl) {
          projectsEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (actionType === 'resume') {
        window.open('/Shaili_Vishwakarma_Resume.pdf', '_blank');
      }
    },
    [showPortalToast]
  );

  // High performance window scroll listener synchronized with requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    let cachedMaxScroll = window.innerHeight * 7.5;

    const updateMaxScroll = () => {
      cachedMaxScroll = Math.max(1, (containerRef.current?.offsetHeight || window.innerHeight * 8.5) - window.innerHeight);
    };

    updateMaxScroll();
    window.addEventListener('resize', updateMaxScroll);

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const progress = Math.min(Math.max(scrollY / cachedMaxScroll, 0), 1);

          // 1. "Scroll to Initiate" opening cue (visible at 0.0, dissolves as user scrolls)
          if (scrollCueRef.current) {
            if (progress <= 0.04) {
              const cueAlpha = 1 - progress / 0.04;
              scrollCueRef.current.style.opacity = cueAlpha.toFixed(3);
            } else {
              scrollCueRef.current.style.opacity = '0';
            }
          }

          // 2. Scrub video playback (with non-linear mapping and frozen cockpit zone)
          if (scrollVideoRef.current) {
            scrollVideoRef.current.seekToProgress(progress);
          }

          // 3. Stage 2: Cockpit Short Intro (frames ~14-15s, scroll progress 0.40 to 0.58)
          // Video frame is 100% frozen on cockpit shot across this entire zone
          const { cockpitZoneStartProgress, cockpitZoneEndProgress } = PORTFOLIO_CONFIG.videoConfig;
          if (cockpitIntroRef.current) {
            if (progress >= cockpitZoneStartProgress && progress <= cockpitZoneEndProgress) {
              const cockpitSpan = cockpitZoneEndProgress - cockpitZoneStartProgress; // 0.18
              const localP = (progress - cockpitZoneStartProgress) / cockpitSpan;
              let introAlpha = 0;
              if (localP < 0.22) {
                introAlpha = localP / 0.22;
              } else if (localP <= 0.78) {
                introAlpha = 1.0;
              } else {
                introAlpha = 1.0 - (localP - 0.78) / 0.22;
              }

              cockpitIntroRef.current.style.opacity = Math.max(0, Math.min(1, introAlpha)).toFixed(3);
              cockpitIntroRef.current.style.pointerEvents = introAlpha > 0.3 ? 'auto' : 'none';
            } else {
              cockpitIntroRef.current.style.opacity = '0';
              cockpitIntroRef.current.style.pointerEvents = 'none';
            }
          }

          // 4. Bottom-Right Skip Intro Button Visibility:
          // Visible when video is being scrolled; smoothly disappears as hero section comes (progress >= 0.74)
          const { uiRevealStartProgress, uiRevealEndProgress = 0.84 } = PORTFOLIO_CONFIG.videoConfig;
          if (skipBtnRef.current) {
            if (progress < uiRevealStartProgress) {
              skipBtnRef.current.style.opacity = '1';
              skipBtnRef.current.style.pointerEvents = 'auto';
              skipBtnRef.current.style.transform = 'translateY(0)';
            } else {
              skipBtnRef.current.style.opacity = '0';
              skipBtnRef.current.style.pointerEvents = 'none';
              skipBtnRef.current.style.transform = 'translateY(12px)';
            }
          }

          // 5. Stage 4: Synchronize Final Hero UI Entrance (scroll progress 0.74 to 0.84)
          // Reaches 100% full view by 0.84, remaining completely visible through progress = 1.0
          if (progress < uiRevealStartProgress) {
            if (uiContainerRef.current) {
              uiContainerRef.current.style.opacity = '0';
              uiContainerRef.current.style.pointerEvents = 'none';
            }
            if (gsapTimelineRef.current) {
              gsapTimelineRef.current.progress(0);
            }
            setIsUiInteractive((prev) => (prev ? false : prev));
          } else {
            const uiProgress = Math.min(
              Math.max((progress - uiRevealStartProgress) / (uiRevealEndProgress - uiRevealStartProgress), 0),
              1
            );
            if (uiContainerRef.current) {
              uiContainerRef.current.style.opacity = uiProgress.toFixed(3);
              uiContainerRef.current.style.pointerEvents = uiProgress > 0.3 ? 'auto' : 'none';
            }
            if (gsapTimelineRef.current) {
              gsapTimelineRef.current.progress(uiProgress);
            }
            const nextInteractive = uiProgress > 0.3;
            setIsUiInteractive((prev) => (prev !== nextInteractive ? nextInteractive : prev));
          }

          // 6. Stage 5: Home-to-About Organic Liquid Wave Transition (progress 0.88 to 1.0)
          // Rises directly over the astronaut, video, and pilot profile with zero empty blue screen
          if (progress < 0.88) {
            setWaveProgress((prev) => (prev !== 0 ? 0 : prev));
          } else {
            const waveP = Math.min(1, Math.max(0, (progress - 0.88) / 0.12));
            setWaveProgress((prev) => (Math.abs(prev - waveP) > 0.005 ? waveP : prev));
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateMaxScroll);
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleScrollToExplore = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      const scrollTarget = containerRef.current?.scrollHeight || window.innerHeight * 8;
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="hero-scroll-container">
      {/* Pinned Stage */}
      <div className="hero-pinned-stage">
        {/* Fullscreen HD Video Engine */}
        <ScrollVideo
          ref={scrollVideoRef}
          onVideoLoaded={handleVideoLoaded}
          isAudioEnabled={isAudioEnabled}
        />

        {/* Subtle Space Wash */}
        <div className="hero-initial-wash" aria-hidden="true" />

        {/* Scroll to Initiate Cue at the very beginning */}
        <div ref={scrollCueRef} className="hero-scroll-cue" aria-hidden="true">
          <span className="hero-scroll-cue-text">Scroll to Initiate</span>
          <div className="hero-scroll-cue-line" />
        </div>

        {/* Stage 2: Cockpit Short Intro (Frames ~14-15s) with Dark Backplate */}
        <CockpitIntro ref={cockpitIntroRef} />

        {/* Floating Bottom-Right Skip Intro Button (Visible during scrolling, disappears at hero section) */}
        <button
          ref={skipBtnRef}
          type="button"
          className="bottom-right-skip-btn"
          onClick={handleSkipIntro}
          aria-label="Skip cinematic intro to profile"
          title="Skip directly to Pilot Profile"
        >
          <span>Skip Intro</span>
          <FastForward size={14} />
        </button>

        {/* Stage 4: Subtle Readability Vignette for Final Hero */}
        <div ref={backdropVignetteRef} className="hero-backdrop-vignette" aria-hidden="true" />

        {/* Stage 4: Translucent Glassmorphic Profile Interface */}
        <div
          ref={uiContainerRef}
          className={`hero-ui-container ${isUiInteractive ? 'interactive' : ''}`}
          aria-hidden={!isUiInteractive}
          style={{ opacity: 0 }}
        >
          {/* Left Profile Panel */}
          <ProfileIntroduction ref={profilePanelRef} onActionClick={handleActionClick} />

          {/* Bottom Left Social Links */}
          <SocialLinks ref={socialLinksRef} />

          {/* Right Vertical Navigation Rail */}
          <ProfileNavigation
            ref={verticalNavRef}
            activeSection={activeNavSection}
            onNavigate={handleNavigate}
          />

          {/* Bottom Right Scroll Indicator (appears when hero section is reached) */}
          <ScrollIndicator ref={scrollIndicatorRef} onClick={handleScrollToExplore} />
        </div>

        {/* Stage 5: Organic Liquid Wave Transition into About Me (Rises directly over Home) */}
        <HomeLiquidWaveTransition progress={waveProgress} />
      </div>

      {/* Loading Overlay */}
      <div
        className={`hero-loading-overlay ${isVideoLoaded ? 'loaded' : ''}`}
        aria-live="polite"
      >
        <div className="hero-loader-spinner">
          <div className="hero-loader-pulse" />
        </div>
        <p className="hero-loader-text">Initializing Systems</p>
      </div>

      {/* Interactive feedback toast */}
      <div
        className={`portal-toast ${isToastActive ? 'active' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
};
