import React, { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { AboutMe } from './components/AboutMe/AboutMe';
import { ProjectExperienceShowcase } from './components/Showcase/ProjectExperienceShowcase';
import { SkillsSection } from './components/Skills/SkillsSection';
import { AchievementsSection } from './components/Achievements/AchievementsSection';
import { ContactSection } from './components/Contact/ContactSection';
import './styles/index.css';
import './styles/hero.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shaili Vishwakarma Portfolio — App Root
 * Features:
 * - Lenis Ultra-Smooth Cinematic Scroll Engine (controlled relaxed speed, zero jerky jumps)
 * - Tightly synchronized with GSAP ScrollTrigger ticker
 * - Adaptive Sticky TopNav with dynamic dark/light theme switching
 */

export function App() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [navTheme, setNavTheme] = useState('dark');
  const lenisRef = useRef(null);

  // Initialize Lenis Smooth Scroll Engine
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085, // Buttery smooth exponential damping (instant response + fluid glide)
      smoothWheel: true,
      wheelMultiplier: 1.0, // Natural 1:1 wheel response (no heavy friction)
      touchMultiplier: 1.5,
      infinite: false,
      autoResize: true,
    });

    lenisRef.current = lenis;
    if (typeof window !== 'undefined') {
      window.__lenis = lenis;
    }

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      if (typeof window !== 'undefined' && window.__lenis === lenis) {
        window.__lenis = null;
      }
      lenis.destroy();
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    setIsAudioEnabled((prev) => !prev);
  }, []);

  const handleNavigate = useCallback((id) => {
    if (lenisRef.current) {
      if (id === 'home') {
        lenisRef.current.scrollTo(0, { duration: 2.0 });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        lenisRef.current.scrollTo(el, { duration: 2.0 });
      }
    } else {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;

      // Nav appears once home pilot profile is reached (~0.62 * windowH)
      // and remains visible/sticky across all subsequent sections!
      const shouldShow = scrollY >= windowH * 0.62;
      setIsNavVisible((prev) => (prev !== shouldShow ? shouldShow : prev));

      // Determine theme based on which section is under the top navbar (80px)
      const navH = 80;
      const aboutEl = document.getElementById('about');
      const showcaseEl = document.querySelector('.project-experience-showcase');

      const aboutRect = aboutEl?.getBoundingClientRect();
      const showcaseRect = showcaseEl?.getBoundingClientRect();

      let nextTheme = 'dark';
      // Within Project & Experience Showcase
      if (showcaseRect && showcaseRect.top <= navH && showcaseRect.bottom > navH) {
        const showcaseRunway = showcaseEl.offsetHeight - windowH;
        const progress = showcaseRunway > 0 ? Math.min(1, Math.max(0, (navH - showcaseRect.top) / showcaseRunway)) : 0;
        
        // Progress >= 0.40 is White Arc Transition & Mission Log (Light background)
        if (progress >= 0.40) {
          nextTheme = 'light';
        } else {
          nextTheme = 'dark';
        }
      }
      // About Me (Light warm white background)
      else if (aboutRect && aboutRect.top <= navH && aboutRect.bottom > navH) {
        nextTheme = 'light';
      }
      // Home / Hero Section (Dark space background)
      else {
        nextTheme = 'dark';
      }

      setNavTheme((prev) => (prev !== nextTheme ? nextTheme : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="app-root">
      {/* Global Sticky Navigation Bar */}
      <TopNav
        isVisible={isNavVisible}
        theme={navTheme}
        onNavigate={handleNavigate}
        isAudioEnabled={isAudioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      <HeroSection
        isAudioEnabled={isAudioEnabled}
        onToggleAudio={handleToggleAudio}
      />
      <AboutMe />
      <ProjectExperienceShowcase onThemeChange={setNavTheme} />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </main>
  );
}

export default App;
