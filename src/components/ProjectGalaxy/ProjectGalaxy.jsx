import React, { useState, useCallback, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { PROJECTS_DATA } from '../../config/projectsData';
import { GalaxyCanvas } from './GalaxyCanvas';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectArcTransition } from './ProjectArcTransition';
import '../../styles/projectGalaxy.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Project Galaxy — Interactive 3D Planetary Project Showcase
 * Section // 03 of Planet Slikzrena
 *
 * Architecture:
 * - GSAP ScrollTrigger pinning with pinSpacing: true guarantees Mission Log CANNOT overlap
 *   or enter the viewport while Project Galaxy is active.
 * - Stage 1 (0.0 to 0.82): Sequential scroll-driven presentation of all 5 projects.
 *   Every project (Claimora, Lakshya, GuardianTwin, NeuroGuard, Dataknot) receives its
 *   complete card presentation and 3D orbit focus.
 * - Stage 2 & 3 (0.82 to 1.00): White curved arc rises from bottom-center ONLY AFTER
 *   the final project (Dataknot) has finished its complete presentation.
 *   Expands smoothly to 100% pure white before unpinning seamlessly into Mission Log.
 * - Stage 4: 100% reversible in both directions.
 */

export const ProjectGalaxy = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const [activeProject, setActiveProject] = useState(
    PROJECTS_DATA.find((p) => p.id === 'claimora') || PROJECTS_DATA[0]
  );
  const [labels, setLabels] = useState([]);
  const [selectedModalProject, setSelectedModalProject] = useState(null);
  const [arcProgress, setArcProgress] = useState(0);

  // GSAP ScrollTrigger Pinning & Project Timeline Sequence
  useEffect(() => {
    if (!sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'projectGalaxyPin',
        trigger: sectionRef.current,
        pin: stageRef.current,
        start: 'top top',
        end: '+=420%', // 420vh scroll runway for all 5 projects + white arc transition
        pinSpacing: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress; // 0.0 to 1.0

          // Stage 1: The 5 Projects run sequentially from 0.0 to 0.82
          const projectSequenceEnd = 0.82;

          if (progress < projectSequenceEnd) {
            const projectFraction = progress / projectSequenceEnd;
            const projectIndex = Math.min(
              PROJECTS_DATA.length - 1,
              Math.floor(projectFraction * PROJECTS_DATA.length)
            );
            const target = PROJECTS_DATA[projectIndex];
            setActiveProject((curr) => (curr.id === target.id ? curr : target));
            setArcProgress(0);
          } else {
            // Stage 2: Final project (Dataknot) remains active during transition start
            const last = PROJECTS_DATA[PROJECTS_DATA.length - 1];
            setActiveProject((curr) => (curr.id === last.id ? curr : last));

            // Stage 3: White curved transition rises from 0.82 to 1.0
            const arcP = (progress - projectSequenceEnd) / (1 - projectSequenceEnd);
            setArcProgress(Math.min(1, Math.max(0, arcP)));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle active planet change from 3D canvas (on drag or direct raycaster click)
  const handleActivePlanetChange = useCallback((project) => {
    setActiveProject(project);
  }, []);

  // Update real-time 2D projected coordinates for planet HUD labels
  const handleLabelsUpdate = useCallback((newLabels) => {
    setLabels(newLabels);
  }, []);

  // Manual navigation buttons (Previous / Next Planet)
  const handleStepPlanet = (direction) => {
    const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === activeProject.id);
    const total = PROJECTS_DATA.length;
    const nextIndex =
      direction === 'next' ? (currentIndex + 1) % total : (currentIndex - 1 + total) % total;
    setActiveProject(PROJECTS_DATA[nextIndex]);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="project-galaxy-section"
      aria-label="Project Galaxy Showcase"
    >
      {/* Pinned Viewport Stage — Managed by GSAP pinSpacing */}
      <div ref={stageRef} className="galaxy-sticky-stage">
        {/* Background Starfield Depth & Subtle Cosmic Nebula Wash */}
        <div className="galaxy-cosmic-backdrop" aria-hidden="true" />
        <div className="galaxy-nebula-glow" aria-hidden="true" />

        <div className="galaxy-content-container">
          {/* Section Header */}
          <div className="galaxy-header">
            <div className="galaxy-section-tag">
              <span className="galaxy-tag-slashes">// 03</span>
            </div>
            <h2 className="galaxy-title">PROJECT GALAXY</h2>
            <p className="galaxy-subtitle">
              A constellation of real-world solutions, built with purpose.
            </p>
          </div>

          {/* 3D Orbit Stage */}
          <div className="galaxy-stage">
            {/* Three.js 3D Canvas */}
            <GalaxyCanvas
              activeProjectId={activeProject.id}
              onSelectProject={handleActivePlanetChange}
              onLabelsUpdate={handleLabelsUpdate}
            />

            {/* 2D HUD Labels anchored beneath each 3D planet */}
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

            {/* Manual Orbit Navigation Step Arrows */}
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

            {/* Drag instruction hint */}
            <div className="galaxy-drag-cue">
              <Compass size={14} className="drag-cue-icon" />
              <span>Drag orbit to navigate</span>
            </div>
          </div>

          {/* Project Information Card beneath the galaxy */}
          <ProjectCard
            project={activeProject}
            onExplore={(proj) => setSelectedModalProject(proj)}
          />
        </div>

        {/* Stage 3: Scroll-Driven Full-Screen White Arc Transition into Mission Log */}
        <ProjectArcTransition progress={arcProgress} />
      </div>

      {/* Detailed Dossier Modal */}
      {selectedModalProject && (
        <ProjectModal
          project={selectedModalProject}
          onClose={() => setSelectedModalProject(null)}
        />
      )}
    </section>
  );
};
