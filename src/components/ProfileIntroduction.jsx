import React, { forwardRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const ProfileIntroduction = forwardRef(({ onActionClick }, ref) => {
  const { pilot } = PORTFOLIO_CONFIG;

  const handleAction = (e, actionType, target) => {
    e.preventDefault();
    if (onActionClick) {
      onActionClick(actionType, target);
    }
  };

  return (
    <section ref={ref} className="profile-panel" aria-label="Pilot Profile Summary">
      {/* Eyebrow Callout */}
      <div className="profile-eyebrow-container">
        <span className="profile-eyebrow">{pilot.eyebrow}</span>
        <div className="profile-eyebrow-line" aria-hidden="true" />
      </div>

      {/* Main Identity Heading */}
      <div className="profile-name-title">
        <h1 className="profile-name-first">{pilot.firstName}</h1>
        <div className="profile-name-last-row">
          <span className="profile-name-last">{pilot.lastName}</span>
          <span className="profile-accent-badge" aria-hidden="true" />
        </div>
      </div>

      {/* Academic & Engineering Roles */}
      <div className="profile-credentials">
        <p className="profile-discipline">{pilot.discipline}</p>
        <p className="profile-roles">{pilot.roles}</p>
      </div>

      {/* Mission Statement */}
      <blockquote className="profile-mission-quote">
        “{pilot.missionStatement}”
      </blockquote>

      {/* Primary and Secondary Action Buttons */}
      <div className="profile-actions">
        <a
          href={pilot.cta.primary.target}
          className="btn-primary-explore"
          onClick={(e) => handleAction(e, 'explore', pilot.cta.primary.target)}
        >
          <span>{pilot.cta.primary.label}</span>
          <ArrowRight size={17} />
        </a>

        <a
          href={pilot.cta.secondary.target}
          className="btn-secondary-resume"
          onClick={(e) => handleAction(e, 'resume', pilot.cta.secondary.target)}
          title="Download Shaili's Resume"
        >
          <Download size={16} />
          <span>{pilot.cta.secondary.label}</span>
        </a>
      </div>
    </section>
  );
});

ProfileIntroduction.displayName = 'ProfileIntroduction';
