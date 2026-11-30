import React, { useState, useCallback, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { PROJECTS_DATA } from '../../config/projectsData';
import { GalaxyCanvas } from '../ProjectGalaxy/GalaxyCanvas';
import { ProjectCard } from '../ProjectGalaxy/ProjectCard';
import { ProjectModal } from '../ProjectGalaxy/ProjectModal';
import { ProjectArcTransition } from '../ProjectGalaxy/ProjectArcTransition';
import { MISSION_LOG_CONFIG, MILESTONES_DATA } from '../../config/experienceData';
import { SkillRibbons } from '../MissionLog/SkillRibbons';
import { BackgroundRibbons } from '../MissionLog/BackgroundRibbons';
import { MissionRoute } from '../MissionLog/MissionRoute';
import { getRoutePointAtProgress } from '../MissionLog/routeMath';
import { AsteroidCanvas } from '../MissionLog/AsteroidCanvas';
import { ExperienceCards } from '../MissionLog/ExperienceCard';
import '../../styles/projectGalaxy.css';
import '../../styles/missionLog.css';
import '../../styles/projectExperienceShowcase.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * ProjectExperienceShowcase — Unified Seamless Architecture
 * Orchestrates Section 03 (Project Galaxy) and Section 04 (Mission Log)
 * inside a single, continuous GSAP ScrollTrigger pinned stage.
 *
 * Guaranteed sequence (100% scroll-driven & reversible):
 * 1. Progress 0.00 – 0.40: Project Galaxy (All 5 projects sequentially presented)
 * 2. Progress 0.40 – 0.46: White Arc Transition rises from bottom-center,
 *    expanding outward until 100% of viewport is solid pure white.
 *    (Mission Log content strictly hidden at opacity: 0).
 * 3. Progress 0.46 – 0.50: Mission Log smoothly fades in from underneath the
 *    white surface with a subtle upward reveal.
 * 4. Progress 0.50 – 1.00: Mission Log Timeline Journey (Spaceship navigates
 *    the ultra-smooth curvy S-path visiting all 6 milestones).
 */
export const ProjectExperienceShowcase = ({ onThemeChange }) => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const experienceAnchorRef = useRef(null);

  // --- Project Galaxy State ---
  const [activeProject, setActiveProject] = useState(PROJECTS_DATA[0]);
  const [labels, setLabels] = useState([]);
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  // --- Transition State ---
  const [arcProgress, setArcProgress] = useState(0);

  // --- Mission Log State ---
  const [missionLogReveal, setMissionLogReveal] = useState(0); // 0.0 to 1.0
  const [journeyProgress, setJourneyProgress] = useState(0); // 0.0 to 1.0
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);
  const [titleHero, setTitleHero] = useState({ opacity: 0, translateY: 0 });
  const [isCardsVisible, setIsCardsVisible] = useState(false);

  // Synchronous, zero-lag ship coordinates for Three.js camera tracking
  const shipPoint = getRoutePointAtProgress(journeyProgress);

  // High-performance ref tracking last known values to eliminate unnecessary React re-renders on scroll
  const lastStateRef = useRef({
    projectId: 'pravaah',
    arcProgress: 0,
    missionLogReveal: 0,
    titleHeroOpacity: 0,
    isCardsVisible: false,
    journeyProgress: 0,
    activeMilestoneIndex: 0,
    theme: 'dark',
  });

  // GSAP ScrollTrigger Unified Pinning Timeline
  useEffect(() => {
    if (!sectionRef.current || !stageRef.current) return;

    // Timeline Phase Constants
    const GALAXY_END = 0.35;
    const ARC_FULL_COVERAGE = 0.40;
    const MISSION_INTRO_START = 0.425;
    const MISSION_INTRO_END = 0.44;
    const JOURNEY_START = 0.50;

    // Position the #experience anchor element precisely at MISSION_INTRO_START scroll offset
    const updateAnchor = () => {
      if (experienceAnchorRef.current) {
        const totalHeight = window.innerHeight * 11.0;
        experienceAnchorRef.current.style.top = `${totalHeight * MISSION_INTRO_START}px`;
      }
    };
    updateAnchor();
    window.addEventListener('resize', updateAnchor);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'showcasePin',
        trigger: sectionRef.current,
        pin: stageRef.current,
        start: 'top top',
        end: '+=1100%', // 1100vh total scroll runway for 5 projects + transition + 10 milestones
        pinSpacing: true,
        scrub: 0.25,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0.0 to 1.0
          const last = lastStateRef.current;

          // Helper: Only call onThemeChange when theme actually transitions
          const updateTheme = (targetTheme) => {
            if (last.theme !== targetTheme) {
              last.theme = targetTheme;
              if (onThemeChange) onThemeChange(targetTheme);
            }
          };

          // Helper: Only update activeProject when changed
          const updateProject = (targetProj) => {
            if (last.projectId !== targetProj.id) {
              last.projectId = targetProj.id;
              setActiveProject(targetProj);
            }
          };

          // Helper: Only update arcProgress when crossing thresholds
          const updateArc = (targetArc) => {
            const rounded = Math.round(targetArc * 100) / 100;
            if (Math.abs(rounded - last.arcProgress) >= 0.01 || (rounded === 0 && last.arcProgress !== 0) || (rounded === 1 && last.arcProgress !== 1)) {
              last.arcProgress = rounded;
              setArcProgress(rounded);
            }
          };

          // Helper: Only update missionLogReveal when crossing thresholds
          const updateReveal = (targetRev) => {
            const rounded = Math.round(targetRev * 100) / 100;
            if (Math.abs(rounded - last.missionLogReveal) >= 0.01 || (rounded === 0 && last.missionLogReveal !== 0) || (rounded === 1 && last.missionLogReveal !== 1)) {
              last.missionLogReveal = rounded;
              setMissionLogReveal(rounded);
            }
          };

          // Helper: Only update titleHero when opacity changes
          const updateTitle = (targetOp) => {
            const rounded = Math.round(targetOp * 100) / 100;
            if (Math.abs(rounded - last.titleHeroOpacity) >= 0.02 || (rounded === 0 && last.titleHeroOpacity !== 0) || (rounded === 1 && last.titleHeroOpacity !== 1)) {
              last.titleHeroOpacity = rounded;
              setTitleHero({ opacity: rounded, translateY: 0 });
            }
          };

          // Helper: Only update isCardsVisible on boolean flip
          const updateCardsVisible = (targetVis) => {
            if (last.isCardsVisible !== targetVis) {
              last.isCardsVisible = targetVis;
              setIsCardsVisible(targetVis);
            }
          };

          // Helper: Only update journeyProgress and activeMilestoneIndex when changed
          const updateJourney = (targetJp, targetIdx) => {
            const rounded = Math.round(targetJp * 200) / 200;
            if (Math.abs(rounded - last.journeyProgress) >= 0.005 || (rounded === 0 && last.journeyProgress !== 0) || (rounded === 1 && last.journeyProgress !== 1)) {
              last.journeyProgress = rounded;
              setJourneyProgress(rounded);
            }
            if (last.activeMilestoneIndex !== targetIdx) {
              last.activeMilestoneIndex = targetIdx;
              setActiveMilestoneIndex(targetIdx);
            }
          };

          // STAGE 1: Project Galaxy (0.00 to 0.35)
          if (p < GALAXY_END) {
            const fraction = p / GALAXY_END;
            const projectIndex = Math.min(
              PROJECTS_DATA.length - 1,
              Math.floor(fraction * PROJECTS_DATA.length)
            );
            updateProject(PROJECTS_DATA[projectIndex]);
            updateArc(0);
            updateReveal(0);
            updateTitle(0);
            updateCardsVisible(false);
            updateJourney(0, 0);
            updateTheme('dark');
          }
          // STAGE 2A: White Arc Rises & Fills Viewport (0.35 to 0.40)
          else if (p < ARC_FULL_COVERAGE) {
            const lastProj = PROJECTS_DATA[PROJECTS_DATA.length - 1]; // Dataknot
            updateProject(lastProj);

            const arcP = (p - GALAXY_END) / (ARC_FULL_COVERAGE - GALAXY_END);
            updateArc(Math.min(1, Math.max(0, arcP)));
            updateReveal(0);
            updateTitle(0);
            updateCardsVisible(false);
            updateJourney(0, 0);
            updateTheme('dark');
          }
          // STAGE 2B: Screen 100% White & Grand Title Hero Presentation (0.40 to 0.44)
          else if (p < MISSION_INTRO_END) {
            updateArc(1);
            const revealP = (p - ARC_FULL_COVERAGE) / 0.015;
            const clampedReveal = Math.min(1, Math.max(0, revealP));
            updateReveal(clampedReveal);
            updateTitle(clampedReveal);
            updateCardsVisible(false);
            updateJourney(0, 0);
            updateTheme('light');
          }
          // STAGE 2C: Title Hero Dissolves in Place, Cards Reveal (0.44 to 0.50)
          else if (p < JOURNEY_START) {
            updateArc(1);
            updateReveal(1);
            const scrollT = (p - MISSION_INTRO_END) / (JOURNEY_START - MISSION_INTRO_END);
            updateTitle(Math.max(0, 1 - scrollT * 2.5));
            updateCardsVisible(scrollT > 0.35);
            updateJourney(0, 0);
            updateTheme('light');
          }
          // STAGE 3: Mission Log Timeline Journey across all 10 Milestones (0.50 to 1.00)
          else {
            updateArc(1);
            updateReveal(1);
            updateTitle(0);
            updateCardsVisible(true);

            const jp = (p - JOURNEY_START) / (1.0 - JOURNEY_START);
            const clampedJp = Math.min(1, Math.max(0, jp));

            // Determine active milestone across 10 verified milestones
            const numMilestones = MILESTONES_DATA.length;
            let foundIndex = 0;
            for (let i = 0; i < numMilestones; i++) {
              const [start, end] = MILESTONES_DATA[i].progressRange;
              if (clampedJp >= start && clampedJp < end) {
                foundIndex = i;
                break;
              }
              if (i === numMilestones - 1 && clampedJp >= start) {
                foundIndex = i;
              }
            }
            updateJourney(clampedJp, foundIndex);
            updateTheme('light');
          }
        },
      });
    }, sectionRef);

    return () => {
      window.removeEventListener('resize', updateAnchor);
      ctx.revert();
    };
  }, [onThemeChange]);

  // Planet selection handlers
  const handleActivePlanetChange = useCallback((project) => {
    setActiveProject(project);
  }, []);

  const handleLabelsUpdate = useCallback((newLabels) => {
    setLabels(newLabels);
  }, []);

  const handleStepPlanet = (direction) => {
    const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === activeProject.id);
    const total = PROJECTS_DATA.length;
    const nextIndex =
      direction === 'next' ? (currentIndex + 1) % total : (currentIndex - 1 + total) % total;
    setActiveProject(PROJECTS_DATA[nextIndex]);
  };

  // Milestone jump handler
  const handleJumpToMilestone = (index) => {
    const targetMilestone = MILESTONES_DATA[index];
    if (!targetMilestone || !sectionRef.current) return;

    const st = ScrollTrigger.getById('showcasePin');
    if (st) {
      const JOURNEY_START = 0.50;
      const targetProgress = JOURNEY_START + targetMilestone.targetProgress * (1.0 - JOURNEY_START);
      const scrollPos = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    }
  };

  // Layer visibility helpers
  const isGalaxyVisible = arcProgress < 1.0;
  const isGalaxyInteractive = arcProgress < 0.5;
  const isMissionLogVisible = missionLogReveal > 0;
  const isMissionLogInteractive = missionLogReveal >= 0.9;

  // Upward reveal translation for Mission Log during reveal phase
  const missionTranslateY = (1 - missionLogReveal) * 24;

  return (
    <>
      {/* ==================================================================
          SECTION 03 TITLE: Standalone Full-Width Heading Section
          Scrolls away naturally on scroll so the pinned galaxy stage gets maximum vertical space
          ================================================================== */}
      <section id="projects" className="project-galaxy-title-section" aria-label="Section 03: Project Galaxy">
        <div className="galaxy-title-section-backdrop" aria-hidden="true" />
        <div className="galaxy-heading-inner">
          <div className="galaxy-tag-row">
            <span className="galaxy-tag-number">// 03</span>
          </div>
          <h2 className="galaxy-main-title">PROJECT GALAXY</h2>
          <div className="galaxy-subtitle-row">
            <div className="galaxy-subtitle-line" aria-hidden="true" />
            <span className="galaxy-subtitle-category">SELECTED WORKS</span>
            <div className="galaxy-subtitle-line right-line" aria-hidden="true" />
          </div>
          <p className="galaxy-header-tagline">
            A constellation of real-world solutions, built with purpose.
          </p>
        </div>
      </section>

      <section
        ref={sectionRef}
        className="project-experience-showcase"
        aria-label="Projects and Professional Experience"
      >
        {/* Invisible Anchor for TopNav and Profile Navigation Links */}
        <div id="experience" ref={experienceAnchorRef} className="showcase-anchor-experience" />

        {/* GSAP Pinned Stage: Fixed at top: 0 for the entire 900vh runway */}
        <div ref={stageRef} className="showcase-pinned-stage">
          {/* ==================================================================
              LAYER 1: Section 03 — Project Galaxy Stage
              ================================================================== */}
          <div
            className="showcase-galaxy-layer"
            style={{
              visibility: isGalaxyVisible ? 'visible' : 'hidden',
              pointerEvents: isGalaxyInteractive ? 'auto' : 'none',
            }}
            aria-hidden={!isGalaxyInteractive}
          >
            {/* Cosmic Starfield & Nebula Glow */}
            <div className="galaxy-cosmic-backdrop" aria-hidden="true" />
            <div className="galaxy-nebula-glow" aria-hidden="true" />

            {/* Dedicated Centered Galaxy Visualization & Information Showcase */}
            <div className="galaxy-visualization-container">
            {/* 3D Orbit Canvas & Controls */}
            <div className="galaxy-stage">
              <GalaxyCanvas
                activeProjectId={activeProject.id}
                onSelectProject={handleActivePlanetChange}
                onLabelsUpdate={handleLabelsUpdate}
              />

              {/* 2D HUD Labels beneath 3D planets */}
              <div className="galaxy-hud-labels-layer" aria-hidden="true">
                {labels.map((lbl) => {
                  if (!lbl.visible) return null;
                  const isActive = lbl.id === activeProject.id;
                  return (
                    <button
                      key={lbl.id}
                      type="button"
                      className={`planet-hud-label ${isActive ? 'active-planet-label' : ''}`}
                      style={{
                        transform: `translate3d(${lbl.x}px, ${lbl.y}px, 0) translate(-50%, 0)`,
                      }}
                      onClick={() => {
                        const targetProj = PROJECTS_DATA.find((p) => p.id === lbl.id);
                        if (targetProj) setActiveProject(targetProj);
                      }}
                      tabIndex={-1}
                    >
                      <span className="planet-label-name">{lbl.name}</span>
                      <span className="planet-label-sub">{lbl.subtitle}</span>
                      {isActive && <div className="planet-active-dot" />}
                    </button>
                  );
                })}
              </div>

              {/* Orbit Step Arrows */}
              <div className="galaxy-orbit-controls" aria-label="Orbit Navigation Controls">
                <button
                  type="button"
                  className="orbit-nav-arrow arrow-left"
                  onClick={() => handleStepPlanet('prev')}
                  aria-label="Previous Project Planet"
                  title="Rotate to previous planet"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="orbit-nav-arrow arrow-right"
                  onClick={() => handleStepPlanet('next')}
                  aria-label="Next Project Planet"
                  title="Rotate to next planet"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Drag Hint */}
              <div className="galaxy-drag-cue">
                <Compass size={14} className="drag-cue-icon" />
                <span>Drag orbit to navigate</span>
              </div>
            </div>

            {/* Active Project Card */}
            <ProjectCard
              project={activeProject}
              onExplore={(proj) => setSelectedModalProject(proj)}
            />
          </div>
        </div>

        {/* ==================================================================
            LAYER 2: Scroll-Driven Full-Screen White Arc Transition
            Rises from bottom-center (50% 100%) and covers 100% of Galaxy
            ================================================================== */}
        <div className="showcase-arc-layer" aria-hidden="true">
          <ProjectArcTransition progress={arcProgress} />
        </div>

        {/* ==================================================================
            LAYER 3: Section 04 — Mission Log Stage
            Reveals underneath the white arc once screen is 100% covered
            ================================================================== */}
        <div
          className="showcase-mission-layer"
          style={{
            opacity: missionLogReveal,
            transform: `translate3d(0, ${missionTranslateY}px, 0)`,
            visibility: isMissionLogVisible ? 'visible' : 'hidden',
            pointerEvents: isMissionLogInteractive ? 'auto' : 'none',
          }}
          aria-hidden={!isMissionLogInteractive}
        >
          {/* Ambient Spotlight Layer */}
          <div className="mission-ambient-dim-layer dim-active" aria-hidden="true" />

          {/* Background Silk Ribbons with Continuous Skill Marquee Loop */}
          <SkillRibbons />
          <BackgroundRibbons />

          {/* Grand Mission Log Title Hero Component: Covers 50vh at top of Section 04 */}
          <div
            className="mission-title-hero-component"
            style={{
              opacity: titleHero.opacity,
              transform: `translate3d(0, ${titleHero.translateY}px, 0)`,
              pointerEvents: titleHero.opacity > 0.1 ? 'auto' : 'none',
            }}
          >
            <div className="mission-title-hero-inner">
              <div className="mission-tag-row">
                <span className="mission-tag-number">{MISSION_LOG_CONFIG.sectionTag}</span>
              </div>

              <h2 className="mission-main-title">
                <span className="title-serif-italic">{MISSION_LOG_CONFIG.titlePart1}</span>{' '}
                <span className="title-bold-blue">{MISSION_LOG_CONFIG.titlePart2}</span>
              </h2>

              <div className="mission-subtitle-row">
                <div className="mission-subtitle-line" aria-hidden="true" />
                <span className="mission-subtitle-text">{MISSION_LOG_CONFIG.subtitle}</span>
                <div className="mission-subtitle-line right-line" aria-hidden="true" />
              </div>

              <p className="mission-header-tagline">{MISSION_LOG_CONFIG.tagline}</p>
            </div>
          </div>

          {/* Central 3D Mission Log Stage */}
          <div className="mission-stage-container">
            {/* SVG S-Curve Path, Active Progress Fill, Spaceship & Connectors */}
            <MissionRoute
              progress={journeyProgress}
              activeIndex={activeMilestoneIndex}
            />

            {/* Three.js Real 3D Asteroids with Champagne Rings & Debris */}
            <AsteroidCanvas
              activeIndex={activeMilestoneIndex}
              shipPoint={shipPoint}
              onSelectMilestone={handleJumpToMilestone}
            />

            {/* Experience Cards (Strictly ONE active card at a time with focus highlight) */}
            <ExperienceCards activeIndex={activeMilestoneIndex} isVisible={isCardsVisible} />

            {/* Milestone Jump Navigation Pills */}
            <nav className="mission-milestone-nav" aria-label="Milestone Navigation">
              {MILESTONES_DATA.map((milestone, idx) => (
                <button
                  key={milestone.id}
                  type="button"
                  className={`milestone-nav-pill ${idx === activeMilestoneIndex ? 'nav-pill-active' : ''}`}
                  onClick={() => handleJumpToMilestone(idx)}
                  aria-label={`Jump to milestone ${idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}: ${milestone.company}`}
                >
                  <span className="nav-pill-dot" aria-hidden="true" />
                  <span>{idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Dossier Modal when clicking "Explore Mission Dossier" */}
      {selectedModalProject && (
        <ProjectModal
          project={selectedModalProject}
          onClose={() => setSelectedModalProject(null)}
        />
      )}
    </section>
  </>
  );
};

export default ProjectExperienceShowcase;
