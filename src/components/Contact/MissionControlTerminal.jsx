import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Send,
  FileText,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  ExternalLink,
  Radio,
} from 'lucide-react';

export const MissionControlTerminal = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'shailivish7071@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="mission-control-console" role="region" aria-label="Mission Control Transmission Console">
      {/* Console Holographic Status Bar */}
      <div className="console-status-bar">
        <div className="console-status-left">
          <span className="console-status-dot" />
          <span className="console-frequency">COMM CHANNEL: 1420.405 MHz // ONLINE</span>
        </div>
        <div className="console-status-right">
          <Radio size={14} className="radar-icon" />
          <span className="console-uplink">SUBSPACE UPLINK ACTIVE</span>
        </div>
      </div>

      <div className="console-grid">
        {/* Communications Hub & Verified Transmission Channels */}
        <div className="console-channels-column">
          <div className="channel-box-header">
            <h3 className="channel-box-title">DIRECT SUBSPACE CHANNELS</h3>
            <p className="channel-box-desc">
              Open to Remote / WFH Full Stack Developer internships, collaborative systems engineering, and innovative AI/ML ventures.
            </p>
          </div>

          {/* Primary Email Card */}
          <div className="channel-email-card">
            <div className="email-card-icon">
              <Mail size={22} className="mail-icon" />
            </div>

            <div className="email-card-info">
              <span className="email-label">PRIMARY TRANSMISSION ADDRESS</span>
              <a href={`mailto:${emailAddress}`} className="email-value" title="Send direct email">
                {emailAddress}
              </a>
            </div>

            <div className="email-card-actions">
              <button
                type="button"
                className="action-copy-btn"
                onClick={handleCopyEmail}
                title="Copy email to clipboard"
                aria-label="Copy email address to clipboard"
              >
                {copied ? <Check size={16} className="btn-icon-check" /> : <Copy size={16} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <a
                href={`mailto:${emailAddress}`}
                className="action-mail-btn"
                title="Open default email application"
              >
                <Send size={15} />
                <span>Launch</span>
              </a>
            </div>
          </div>

          {/* Resume / Flight Dossier Download Card */}
          <div className="channel-dossier-card">
            <div className="dossier-icon-box">
              <FileText size={20} className="dossier-icon" />
            </div>
            <div className="dossier-text-box">
              <span className="dossier-label">OFFICIAL FLIGHT DOSSIER</span>
              <span className="dossier-name">Shaili_Vishwakarma_Resume.pdf</span>
            </div>
            <a
              href="/Shaili_Vishwakarma_Resume.pdf"
              download="Shaili_Vishwakarma_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="dossier-download-btn"
              title="Download official PDF resume"
            >
              <span>Download</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Verified Subspace Links Grid */}
          <div className="subspace-socials-grid">
            <a
              href="https://github.com/Shaili-Vishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="subspace-social-link"
              title="GitHub Profile (7 Shipped Systems)"
            >
              <Github size={18} className="social-icon" />
              <div className="social-text-box">
                <span className="social-platform">GitHub</span>
                <span className="social-handle">@Shaili-Vishwakarma</span>
              </div>
              <ExternalLink size={13} className="social-arrow" />
            </a>

            <a
              href="https://www.linkedin.com/in/shaili-vishwakarma-772b53323"
              target="_blank"
              rel="noopener noreferrer"
              className="subspace-social-link"
              title="LinkedIn Professional Network"
            >
              <Linkedin size={18} className="social-icon" />
              <div className="social-text-box">
                <span className="social-platform">LinkedIn</span>
                <span className="social-handle">shaili-vishwakarma</span>
              </div>
              <ExternalLink size={13} className="social-arrow" />
            </a>

            <a
              href="https://x.com/shailivish7071"
              target="_blank"
              rel="noopener noreferrer"
              className="subspace-social-link"
              title="Twitter / X Profile"
            >
              <Twitter size={18} className="social-icon" />
              <div className="social-text-box">
                <span className="social-platform">Twitter / X</span>
                <span className="social-handle">@shailivish7071</span>
              </div>
              <ExternalLink size={13} className="social-arrow" />
            </a>

            <a
              href="https://www.instagram.com/shaili1203/"
              target="_blank"
              rel="noopener noreferrer"
              className="subspace-social-link"
              title="Instagram Profile"
            >
              <Instagram size={18} className="social-icon" />
              <div className="social-text-box">
                <span className="social-platform">Instagram</span>
                <span className="social-handle">@shaili1203</span>
              </div>
              <ExternalLink size={13} className="social-arrow" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
