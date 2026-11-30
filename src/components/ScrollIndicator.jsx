import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export const ScrollIndicator = forwardRef(({ onClick }, ref) => {
  return (
    <div
      ref={ref}
      className="scroll-indicator-container"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      }}
      aria-label="Scroll to explore Planet Slikzrena"
    >
      <div className="scroll-mouse-icon" aria-hidden="true">
        <div className="scroll-mouse-wheel" />
      </div>

      <span className="scroll-indicator-label">Scroll to Explore</span>

      <ChevronDown size={14} className="scroll-indicator-chevron" aria-hidden="true" />
    </div>
  );
});

ScrollIndicator.displayName = 'ScrollIndicator';
