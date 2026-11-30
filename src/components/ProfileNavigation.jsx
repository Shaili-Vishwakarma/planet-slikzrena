import React, { forwardRef } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const ProfileNavigation = forwardRef(({ activeSection = 'home', onNavigate }, ref) => {
  const { verticalNavItems } = PORTFOLIO_CONFIG;

  const handleClick = (e, item) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(item.id, item.label);
    }
  };

  return (
    <aside ref={ref} className="profile-vertical-nav" aria-label="Section Navigation Rail">
      <nav className="nav-rail-track">
        <div className="nav-rail-line" aria-hidden="true" />

        {verticalNavItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              className={`nav-rail-item ${isActive ? 'active' : ''}`}
              onClick={(e) => handleClick(e, item)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Navigate to ${item.label}`}
            >
              <div className="nav-rail-node">
                {isActive ? (
                  <div className="nav-rail-ring">
                    <div className="nav-rail-ring-inner" />
                  </div>
                ) : (
                  <div className="nav-rail-dot" />
                )}
              </div>

              <span className="nav-rail-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
});

ProfileNavigation.displayName = 'ProfileNavigation';
