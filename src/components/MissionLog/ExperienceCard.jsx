import React from 'react';
import { Calendar } from 'lucide-react';
import { MILESTONES_DATA } from '../../config/experienceData';

/**
 * ExperienceCard: Displays experience milestones with clean typography,
 * soft shadows, and smooth transitions matching Section 04 visual reference.
 * Strictly presents ONE active experience card at a time.
 */

export const ExperienceCards = ({ activeIndex = 0, isVisible = true }) => {
  return (
    <div
      className="mission-cards-container"
      style={{
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'opacity 0.4s ease-out',
      }}
      aria-label="Experience Milestones"
    >
      {MILESTONES_DATA.map((milestone, idx) => {
        const isActive = idx === activeIndex;

        return (
          <article
            key={milestone.id}
            id={`card-${milestone.id}`}
            className={`mission-card-wrapper card-side-${milestone.side} ${isActive ? 'card-active' : 'card-inactive'}`}
            style={{
              top: milestone.cardPos.top,
              left: milestone.cardPos.left,
            }}
            aria-hidden={!isActive}
          >
            <div className="mission-experience-card">
              {/* Badge: 01 / EXPERIENCE */}
              <div className="card-badge-row">
                <span className="card-experience-badge">{milestone.badge}</span>
              </div>

              {/* Company / Milestone Name */}
              <h3 className="card-company-title">{milestone.company}</h3>

              {/* Role / Engagement Type */}
              <p className="card-role-title">{milestone.role}</p>

              {/* Period / Timeline with Calendar Icon */}
              <div className="card-period-row">
                <Calendar size={14} className="card-calendar-icon" />
                <span className="card-period-text">{milestone.period}</span>
              </div>

              {/* Responsibility Bullets */}
              <ul className="card-bullets-list">
                {milestone.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="card-bullet-item">
                    <span className="card-bullet-dot" aria-hidden="true" />
                    <span className="card-bullet-text">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
};
