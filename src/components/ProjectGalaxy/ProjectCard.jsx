import React from 'react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { ProjectThumbnail } from './ProjectThumbnails';

/**
 * Project Information Card beneath the orbital scene
 * Matches the reference image layout with direct access to Source Code and Live Link:
 * - Top center glowing diamond notch
 * - Left: Sci-Fi HUD Project Thumbnail
 * - Center: Project Name, Description, and Tech Badges
 * - Right: Direct Source Code & Live Link buttons + Explore Dossier Button
 */

export const ProjectCard = ({ project, onExplore }) => {
  if (!project) return null;

  return (
    <div className="galaxy-project-card-wrapper" role="region" aria-label={`Featured Project: ${project.name}`}>
      {/* Top Center Notched Glowing Diamond Connector */}
      <div className="galaxy-card-notch-connector" aria-hidden="true">
        <div className="notch-line left-line" />
        <div className="notch-diamond">
          <div className="diamond-inner" />
        </div>
        <div className="notch-line right-line" />
      </div>

      {/* Main Glassmorphic Card Container */}
      <div className="galaxy-project-card">
        {/* Left: Sci-Fi Architectural Thumbnail */}
        <div className="card-thumb-column">
          <div className="card-thumb-frame">
            <ProjectThumbnail projectId={project.id} />
            <div className="thumb-corner-bracket top-left" aria-hidden="true" />
            <div className="thumb-corner-bracket top-right" aria-hidden="true" />
            <div className="thumb-corner-bracket bottom-left" aria-hidden="true" />
            <div className="thumb-corner-bracket bottom-right" aria-hidden="true" />
          </div>
        </div>

        {/* Center: Details & Tech Badges */}
        <div className="card-info-column">
          <div className="card-title-row">
            <h3 className="card-project-name">{project.name}</h3>
            <span className="card-project-badge">{project.badge}</span>
          </div>

          <p className="card-project-desc">{project.shortDescription}</p>

          <div className="card-tech-badges">
            {project.tags.map((tech) => (
              <span key={tech} className="tech-badge-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Direct Action Buttons (Source Code, Live Link, Explore) */}
        <div className="card-action-column">
          <button
            type="button"
            className="explore-project-btn"
            onClick={() => onExplore(project)}
            aria-label={`Explore detailed dossier for ${project.name}`}
          >
            <span>Explore Project</span>
            <ArrowRight size={16} className="btn-arrow" />
          </button>

          <div className="card-direct-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card-quick-link"
                title="View Source Code"
                aria-label={`View source code for ${project.name} on GitHub`}
              >
                <Github size={14} className="quick-link-icon" />
                <span>Source Code</span>
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="card-quick-link card-live-link"
                title="Open Live Deployment"
                aria-label={`Open live link for ${project.name}`}
              >
                <ExternalLink size={14} className="quick-link-icon" />
                <span>Live Link</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
