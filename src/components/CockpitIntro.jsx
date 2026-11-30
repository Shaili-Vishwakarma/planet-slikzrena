import React, { forwardRef } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const CockpitIntro = forwardRef((props, ref) => {
  const { pilot } = PORTFOLIO_CONFIG;

  return (
    <div ref={ref} className="cockpit-intro-container" aria-label="Cockpit Pilot Identification">
      {/* Darkened backdrop vignette behind the text for crystal clear readability */}
      <div className="cockpit-text-backplate" aria-hidden="true" />

      <div className="cockpit-intro-content">
        {/* Eyebrow: THE PILOT with sci-fi notched line */}
        <div className="cockpit-eyebrow-row">
          <span className="cockpit-eyebrow">THE PILOT</span>
          <div className="cockpit-header-line" aria-hidden="true">
            <div className="cockpit-header-notch" />
          </div>
        </div>

        {/* Large Name */}
        <div className="cockpit-name-block">
          <h2 className="cockpit-first-name">{pilot.firstName}</h2>
          <div className="cockpit-last-name-row">
            <span className="cockpit-last-name">{pilot.lastName}</span>
            <span className="cockpit-accent-slash" aria-hidden="true" />
          </div>
        </div>

        {/* Subtitle / Discipline with vertical violet line */}
        <div className="cockpit-discipline-row">
          <div className="cockpit-discipline-bar" aria-hidden="true" />
          <span className="cockpit-discipline-text">{pilot.discipline.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
});

CockpitIntro.displayName = 'CockpitIntro';
