import React from 'react';
import {
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Code2,
  FolderGit2,
  CheckCircle2,
} from 'lucide-react';
import { TechLogo } from './TechLogos';
import { TECH_GALAXY_DATA } from '../../config/techGalaxyData';

/**
 * TechDetailsPanel: Dedicated Right-Side Information Panel for Section 05 Skills.
 * Renders verified technical competencies, architectural applications, and connected projects
 * with zero layout shifts and smooth transitions.
 */
export const TechDetailsPanel = ({
  skill,
  isHovered = false,
  onSelectTech,
}) => {
  // If no skill is selected or hovered yet, show the engaging initial exploration state
  if (!skill) {
    const allSkills = Object.values(TECH_GALAXY_DATA);

    return (
      <aside
        className="tech-details-card tech-details-initial-state"
        role="region"
        aria-label="Technology Constellation Exploration Guide"
      >
        <div className="tech-initial-header">
          <div className="tech-initial-icon-wrap">
            <Cpu size={24} className="tech-initial-icon" />
          </div>
          <div className="tech-initial-badge-col">
            <span className="tech-initial-tag">// ZERO-GRAVITY TOOLKIT</span>
            <h3 className="tech-initial-title">EXPLORE MY TECH STACK</h3>
          </div>
        </div>

        <p className="tech-initial-prompt">
          Select a technology from the galaxy to discover how it works, where I use it, and how it connects to my production projects.
        </p>

        <div className="tech-initial-action-pill">
          <Sparkles size={14} className="sparkle-pulse" />
          <span>HOVER OR CLICK ANY BUBBLE TO EXPLORE</span>
        </div>

        {/* Quick-Access Technology Galaxy Chips */}
        <div className="tech-initial-quick-row">
          <span className="quick-row-label">DIRECT SELECTION:</span>
          <div className="quick-chips-grid">
            {allSkills.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quick-tech-chip"
                onClick={() => onSelectTech && onSelectTech(item)}
                title={`Inspect ${item.name}`}
              >
                <span
                  className="quick-chip-dot"
                  style={{ backgroundColor: item.accentColor }}
                />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tech-card-verified-tag">
          <ShieldCheck size={13} className="verified-icon" />
          <span>Strictly Sourced from Verified Production & Research Project Records</span>
        </div>
      </aside>
    );
  }

  // Handle project link click: smooth scroll if internal hash (#home, #projects) or open external tab
  const handleProjectClick = (e, proj) => {
    if (proj.url.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(proj.url);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <aside
      key={skill.id}
      className="tech-details-card"
      role="region"
      aria-label={`Technology Details: ${skill.name}`}
    >
      {/* 1. Header with Tech Logo, Category & Selection State */}
      <div className="tech-card-header">
        <div className="tech-card-logo-box" style={{ borderColor: `${skill.accentColor}66` }}>
          <TechLogo name={skill.iconKey || skill.id} size={30} />
        </div>

        <div className="tech-card-title-col">
          <div className="tech-card-category-row">
            <span className="tech-card-cat-pill">{skill.category}</span>
            <span
              className="tech-card-badge-pill"
              style={{
                borderColor: `${skill.accentColor}55`,
                color: skill.accentColor,
              }}
            >
              {skill.badgeText}
            </span>
          </div>
          <h3 className="tech-card-name">{skill.name}</h3>
        </div>

        <div className="tech-card-state-indicator">
          <span
            className="pulse-indicator-dot"
            style={{ backgroundColor: skill.accentColor }}
          />
          <span className="pulse-indicator-text">
            {isHovered ? 'PREVIEW' : 'ACTIVE'}
          </span>
        </div>
      </div>

      {/* Scrollable details body */}
      <div className="tech-card-body-scroll">
        {/* 2. Short Description */}
        <div className="tech-card-section">
          <div className="tech-section-label-row">
            <Code2 size={13} className="section-icon" />
            <span className="tech-section-label">OVERVIEW & PROBLEM SOLVED</span>
          </div>
          <p className="tech-section-desc">{skill.shortDescription}</p>
        </div>

        {/* 3. How I Use It */}
        <div className="tech-card-section">
          <div className="tech-section-label-row">
            <Layers size={13} className="section-icon" />
            <span className="tech-section-label">HOW I USE IT IN PRACTICE</span>
          </div>
          <p className="tech-section-desc how-i-use-desc">{skill.howIUseIt}</p>
        </div>

        {/* 4. Practical Implementation Applications */}
        <div className="tech-card-section">
          <div className="tech-section-label-row">
            <Cpu size={13} className="section-icon" />
            <span className="tech-section-label">PRACTICAL APPLICATIONS</span>
          </div>
          <ul className="tech-applications-list">
            {skill.practicalApplications.map((app, idx) => (
              <li key={idx} className="tech-app-item">
                <span
                  className="tech-app-bullet-dot"
                  style={{ backgroundColor: skill.accentColor }}
                />
                <span className="tech-app-text">{app}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Related Projects (Clickable) */}
        {skill.relatedProjects && skill.relatedProjects.length > 0 && (
          <div className="tech-card-section">
            <div className="tech-section-label-row">
              <FolderGit2 size={13} className="section-icon" />
              <span className="tech-section-label">APPLIED IN PROJECTS</span>
            </div>
            <div className="tech-projects-chips-row">
              {skill.relatedProjects.map((proj, idx) => (
                <a
                  key={idx}
                  href={proj.url}
                  target={proj.url.startsWith('#') ? '_self' : '_blank'}
                  rel={proj.url.startsWith('#') ? undefined : 'noopener noreferrer'}
                  className="tech-project-link-chip"
                  onClick={(e) => handleProjectClick(e, proj)}
                  title={`View project: ${proj.name} (${proj.role})`}
                >
                  <span className="project-chip-name">{proj.name}</span>
                  <span className="project-chip-role">· {proj.role}</span>
                  {proj.url.startsWith('#') ? (
                    <ArrowRight size={12} className="project-chip-icon" />
                  ) : (
                    <ExternalLink size={12} className="project-chip-icon" />
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* 6. Related Technologies in Stack */}
        {skill.relatedTechnologies && skill.relatedTechnologies.length > 0 && (
          <div className="tech-card-section">
            <div className="tech-section-label-row">
              <Sparkles size={13} className="section-icon" />
              <span className="tech-section-label">ECOSYSTEM & STACK INTEGRATION</span>
            </div>
            <div className="tech-stack-pills-row">
              {skill.relatedTechnologies.map((techName, idx) => {
                // Find matching skill object if exists
                const matchingSkill = Object.values(TECH_GALAXY_DATA).find(
                  (s) => s.name.toLowerCase() === techName.toLowerCase() || s.id.toLowerCase() === techName.toLowerCase()
                );

                return (
                  <button
                    key={idx}
                    type="button"
                    className={`tech-stack-pill ${matchingSkill ? 'interactive-pill' : ''}`}
                    onClick={() => matchingSkill && onSelectTech && onSelectTech(matchingSkill)}
                    title={matchingSkill ? `Inspect ${matchingSkill.name}` : undefined}
                  >
                    <span>{techName}</span>
                    {idx < skill.relatedTechnologies.length - 1 && (
                      <span className="pill-arrow-separator">→</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 7. Footer Verified Badge */}
      <div className="tech-card-footer">
        <ShieldCheck size={13} className="verified-check-icon" />
        <span>Verified Production Records · Single Source of Truth</span>
      </div>
    </aside>
  );
};
