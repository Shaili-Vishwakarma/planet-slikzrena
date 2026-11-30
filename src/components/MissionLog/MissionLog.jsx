import React, { useRef, useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MISSION_LOG_CONFIG, MILESTONES_DATA } from '../../config/experienceData';
import { SkillRibbons } from './SkillRibbons';
import { BackgroundRibbons } from './BackgroundRibbons';
import { MissionRoute } from './MissionRoute';
import { AsteroidCanvas } from './AsteroidCanvas';
import { ExperienceCards } from './ExperienceCard';
import '../../styles/missionLog.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 04 — Mission Log (Professional Experience)
 * 3D-inspired, scroll-driven professional experience journey.
 *
 * Architecture:
 * - GSAP ScrollTrigger pinning with pinSpacing: true.
 * - Enters directly after Project Galaxy finishes its white transition.
 * - Header matches Image 2 (// 04 MISSION LOG PROFESSIONAL EXPERIENCE).
 * - Spaceship nose strictly oriented downward in direction of travel, follows path smoothly.
 * - Realistic 3D asteroid orbs scaled up with lustrous highlights.
 * - Active orb and experience card highlighted with glowing borders, while background fades away.
 */

export const MissionLog = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);

  const [journeyProgress, setJourneyProgress] = useState(0);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);
  const [shipPoint, setShipPoint] = useState({ x: 500, y: 200, angle: 90 });

  const handleShipPointUpdate = useCallback((pt) => {
    setShipPoint(pt);
  }, []);

  // GSAP ScrollTrigger Pinning & Experience Journey Progression
  useEffect(() => {
    if (!sectionRef.current || !viewportRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'missionLogPin',
        trigger: sectionRef.current,
        pin: viewportRef.current,
        start: 'top top',
        end: '+=550%', // 550vh scroll runway for the 6 experience milestones
        pinSpacing: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0.0 to 1.0
          setJourneyProgress(p);

          // Active milestone index across 6 verified milestones
          const numMilestones = MILESTONES_DATA.length;
          let foundIndex = 0;

          for (let i = 0; i < numMilestones; i++) {
            const [start, end] = MILESTONES_DATA[i].progressRange;
            if (p >= start && p < end) {
              foundIndex = i;
              break;
            }
            if (i === numMilestones - 1 && p >= start) {
              foundIndex = i;
            }
          }

          setActiveMilestoneIndex(foundIndex);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Click on a milestone asteroid or quick-jump button
  const handleJumpToMilestone = (index) => {
    const targetMilestone = MILESTONES_DATA[index];
    if (!targetMilestone || !sectionRef.current) return;

    const st = ScrollTrigger.getById('missionLogPin');
    if (st) {
      const scrollPos = st.start + targetMilestone.targetProgress * (st.end - st.start);
      window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    }
  };

  // Header scrolls away upward and fades out as user advances into the journey
  const headerOpacity = Math.max(0, 1 - journeyProgress * 5.0);
  const headerTranslateY = -Math.min(120, journeyProgress * 300);

  // When a milestone is active and in view, background elements gently fade away to spotlight the orb and box
  const isMilestoneFocused = true;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`mission-log-section ${isMilestoneFocused ? 'mission-stage-focused' : ''}`}
      aria-label="Section 04: Mission Log — Professional Experience"
    >
      {/* Pinned Viewport Stage — Managed by GSAP pinSpacing */}
      <div ref={viewportRef} className="mission-sticky-viewport">
        {/* Soft Ambient Spotlight Layer */}
        <div
          className={`mission-ambient-dim-layer ${isMilestoneFocused ? 'dim-active' : ''}`}
          aria-hidden="true"
        />

        {/* Background 3D Silk Ribbons with Continuous Skill Marquee Loop */}
        <SkillRibbons />
        <BackgroundRibbons />

        {/* Section Header (Top-Left) — Matches reference media_1795295612746_edca7621.jpg */}
        <div
          className="mission-header-container"
          style={{
            opacity: headerOpacity,
            transform: `translate3d(0, ${headerTranslateY}px, 0)`,
            pointerEvents: headerOpacity > 0.1 ? 'auto' : 'none',
          }}
        >
          <div className="mission-tag-row">
            <span className="mission-tag-number">{MISSION_LOG_CONFIG.sectionTag}</span>
          </div>

          <h2 className="mission-main-title">
            <span className="title-serif-italic">{MISSION_LOG_CONFIG.titlePart1}</span>{' '}
            <span className="title-bold-blue">{MISSION_LOG_CONFIG.titlePart2}</span>
          </h2>

          <div className="mission-subtitle-row">
            <span className="mission-subtitle-text">{MISSION_LOG_CONFIG.subtitle}</span>
            <div className="mission-subtitle-line" aria-hidden="true" />
          </div>

          <p className="mission-header-tagline">{MISSION_LOG_CONFIG.tagline}</p>
        </div>

        {/* Centralized 3D Stage (SVG Path + Three.js Asteroids + Experience Cards) */}
        <div className="mission-stage-container">
          {/* Layer 1: SVG S-Curve Path, Active Progress Fill, Spaceship & Connectors */}
          <MissionRoute
            progress={journeyProgress}
            activeIndex={activeMilestoneIndex}
            onShipPointUpdate={handleShipPointUpdate}
          />

          {/* Layer 2: Three.js Real 3D Asteroids with Champagne Rings & Debris */}
          <AsteroidCanvas
            activeIndex={activeMilestoneIndex}
            shipPoint={shipPoint}
            onSelectMilestone={handleJumpToMilestone}
          />

          {/* Layer 3: Experience Cards (Displaying strictly ONE active card at a time with focus highlight) */}
          <ExperienceCards activeIndex={activeMilestoneIndex} />

          {/* Milestone Jump Navigation Pills */}
          <nav className="mission-milestone-nav" aria-label="Milestone Navigation">
            {MILESTONES_DATA.map((milestone, idx) => (
              <button
                key={milestone.id}
                type="button"
                className={`milestone-nav-pill ${idx === activeMilestoneIndex ? 'nav-pill-active' : ''}`}
                onClick={() => handleJumpToMilestone(idx)}
                aria-label={`Jump to milestone 0${idx + 1}: ${milestone.company}`}
              >
                <span className="nav-pill-dot" aria-hidden="true" />
                <span>0{idx + 1}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
