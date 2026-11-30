import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Calendar, ShieldCheck } from 'lucide-react';
import { ProjectThumbnail } from './ProjectThumbnails';

/**
 * Detailed Project Mission Dossier Modal
 * Displays comprehensive architecture details, telemetry metrics, and links from PORTOFOLIO_DATA.md.
 */

export const ProjectModal = ({ project, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="project-modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-eyebrow-row">
            <span className="modal-badge">{project.badge}</span>
            <span className="modal-status-pill">
              <span className="status-dot" />
              {project.status}
            </span>
          </div>

          <div className="modal-title-row">
            <div>
              <h2 id="modal-project-title" className="modal-title">{project.name}</h2>
              <p className="modal-tagline">{project.tagline}</p>
            </div>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body">
          {/* Top Visual & Quick Meta */}
          <div className="modal-visual-row">
            <div className="modal-thumb-box">
              <ProjectThumbnail projectId={project.id} className="modal-thumb-svg" />
            </div>

            <div className="modal-meta-grid">
              <div className="meta-item">
                <div className="meta-icon"><Cpu size={16} /></div>
                <div>
                  <span className="meta-label">ROLE</span>
                  <span className="meta-val">{project.role}</span>
                </div>
              </div>

              <div className="meta-item">
                <div className="meta-icon"><Calendar size={16} /></div>
                <div>
                  <span className="meta-label">TIMELINE</span>
                  <span className="meta-val">{project.timeline}</span>
                </div>
              </div>

              <div className="meta-item">
                <div className="meta-icon"><Layers size={16} /></div>
                <div>
                  <span className="meta-label">CATEGORY</span>
                  <span className="meta-val">{project.category}</span>
                </div>
              </div>

              <div className="meta-item">
                <div className="meta-icon"><ShieldCheck size={16} /></div>
                <div>
                  <span className="meta-label">STAGE</span>
                  <span className="meta-val">{project.status}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          {project.metrics && (
            <div className="modal-metrics-bar">
              {project.metrics.map((m, i) => (
                <div key={i} className="metric-box">
                  <span className="metric-value">{m.value}</span>
                  <span className="metric-label">{m.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Mission Architecture Overview */}
          <div className="modal-section">
            <h4 className="modal-section-title">
              <span className="section-prefix">// 01</span> MISSION ARCHITECTURE & OBJECTIVE
            </h4>
            <p className="modal-prose">{project.fullDescription}</p>
          </div>

          {/* Key Engineering Features */}
          <div className="modal-section">
            <h4 className="modal-section-title">
              <span className="section-prefix">// 02</span> KEY ENGINEERING HIGHLIGHTS
            </h4>
            <ul className="modal-features-list">
              {project.highlights.map((feat, idx) => (
                <li key={idx} className="feature-list-item">
                  <CheckCircle2 size={16} className="feature-check" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Complete Tech Arsenal */}
          <div className="modal-section">
            <h4 className="modal-section-title">
              <span className="section-prefix">// 03</span> TECHNOLOGY ARSENAL
            </h4>
            <div className="modal-tech-cloud">
              {project.allTech.map((t) => (
                <span key={t} className="modal-tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="modal-footer">
          <div className="modal-footer-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-btn modal-btn-secondary"
              >
                <Github size={16} />
                <span>View Source Code</span>
                <ExternalLink size={13} />
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-btn modal-btn-primary"
              >
                <span>Launch Live Mission</span>
                <ExternalLink size={16} />
              </a>
            )}
          </div>

          <button type="button" className="modal-dismiss-btn" onClick={onClose}>
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
