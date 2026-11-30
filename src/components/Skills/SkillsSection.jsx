import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_CONFIG } from '../../config/skillsData';
import { LunarMeteorCanvas } from './LunarMeteorCanvas';
import '../../styles/skills.css';

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection = () => {
  const [lunarScrollProgress, setLunarScrollProgress] = useState(0);

  const sectionRef = useRef(null);
  const titleSectionRef = useRef(null);
  const lunarRunwayRef = useRef(null);
  const lunarStageRef = useRef(null);

  useEffect(() => {
    const runway = lunarRunwayRef.current;
    const stage = lunarStageRef.current;
    if (!runway || !stage) return;

    const ctx = gsap.context(() => {
      // 1. Standalone Title Section Entrance Animation
      gsap.fromTo(
        titleSectionRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleSectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 2. Pinned 3-Stage Lunar Runway ScrollTrigger
      ScrollTrigger.create({
        trigger: runway,
        start: 'top top',
        end: 'bottom bottom',
        pin: stage,
        pinSpacing: false,
        scrub: 0.25,
        onUpdate: (self) => {
          setLunarScrollProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="technology-constellation-section"
      aria-label="Section 05 — Technology Constellation and Technical Skills"
    >
      {/* 1. Atmospheric Reentry Horizon Transition (from Mission Log white to Deep Space) */}
      <div className="skills-atmospheric-transition" aria-hidden="true">
        <svg
          className="atmospheric-horizon-svg"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0,0 C 480,120 960,120 1440,0 L 1440,160 L 0,160 Z"
            fill="#04060c"
          />
          <path
            d="M 0,0 C 480,120 960,120 1440,0"
            stroke="url(#reentryGlowGrad)"
            strokeWidth="3.5"
            fill="none"
          />
          <defs>
            <linearGradient id="reentryGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
              <stop offset="25%" stopColor="#00f0ff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#9b83d5" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#00f0ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Transition Tagline */}
        <div className="reentry-hud-tag">
          <span className="reentry-hud-dot" />
          <span>RE-ENTERING DEEP ORBIT // SECTOR 05</span>
        </div>
      </div>

      {/* 2. STANDALONE TITLE SECTION (Completely independent, scrolls away naturally) */}
      <div ref={titleSectionRef} className="skills-title-section">
        <div className="skills-title-container">
          <div className="skills-tag-row">
            <span className="skills-tag-slashes">{SKILLS_CONFIG.sectionTag}</span>
          </div>

          <h2 className="skills-main-title">
            <span className="title-bold-cyan">{SKILLS_CONFIG.titlePart1}</span>{' '}
            <span className="title-white">{SKILLS_CONFIG.titlePart2}</span>
          </h2>

          <div className="skills-subtitle-row">
            <div className="skills-subtitle-line" aria-hidden="true" />
            <span className="skills-subtitle-text">{SKILLS_CONFIG.subtitle}</span>
            <div className="skills-subtitle-line right-line" aria-hidden="true" />
          </div>

          <p className="skills-main-tagline">{SKILLS_CONFIG.tagline}</p>
        </div>
      </div>

      {/* 3. SCROLL-DRIVEN 3-STAGE LUNAR METEOR RUNWAY (Pinned for Progressive Batches) */}
      <section
        ref={lunarRunwayRef}
        className="skills-lunar-runway"
        aria-label="Progressive Meteor Shower and Technology Bubbles Runway"
      >
        <div ref={lunarStageRef} className="skills-lunar-pinned-stage">
          <LunarMeteorCanvas scrollProgress={lunarScrollProgress} />
        </div>
      </section>
    </section>
  );
};
