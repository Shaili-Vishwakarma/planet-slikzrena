import React, { forwardRef } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const SocialLinks = forwardRef((props, ref) => {
  const { socialLinks } = PORTFOLIO_CONFIG;

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'github':
        return <Github size={18} />;
      case 'linkedin':
        return <Linkedin size={18} />;
      case 'mail':
        return <Mail size={18} />;
      default:
        return null;
    }
  };

  return (
    <div ref={ref} className="social-links-row" role="region" aria-label="Social Profiles">
      {socialLinks.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-pill-btn"
          aria-label={item.ariaLabel}
          title={item.name}
        >
          {renderIcon(item.icon)}
        </a>
      ))}
    </div>
  );
});

SocialLinks.displayName = 'SocialLinks';
