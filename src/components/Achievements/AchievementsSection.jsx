import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import { TrophyArena } from './TrophyArena';
import { HonorDetailModal } from './HonorDetailModal';
import { ACHIEVEMENTS_DATA } from '../../config/achievementsData';
import '../../styles/achievements.css';

gsap.registerPlugin(ScrollTrigger);

export const AchievementsSection = () => {
  const [selectedHonor, setSelectedHonor] = useState(null);
  const [galleryProgress, setGalleryProgress] = useState(0);
  const [isVaultDrawerOpen, setIsVaultDrawerOpen] = useState(false);

  const galleryRunwayRef = useRef(null);
  const galleryStageRef = useRef(null);

  // GSAP ScrollTrigger for pinned Trophy Gallery Arena runway
  useEffect(() => {
    const runway = galleryRunwayRef.current;
    const stage = galleryStageRef.current;
    if (!runway || !stage) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runway,
        start: 'top top',
        end: 'bottom bottom',
        pin: stage,
        pinSpacing: false,
        scrub: 0.25,
        onUpdate: (self) => {
          setGalleryProgress(self.progress);
        },
      });
    }, runway);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ==================================================================
          1. TITLE SECTION: Completely Independent, Full-Width Section
          Minimal, dark space background with subtle gold accents.
          No trophy, certificates, orbit, or gallery elements inside here.
          Scrolls away naturally before the trophy gallery begins.
          ================================================================== */}
      <section
        id="achievements"
        className="hall-of-fame-title-section"
        aria-label="Section 06: Hall of Fame Title"
      >
        <div className="hall-title-cosmic-backdrop" aria-hidden="true" />
        <div className="hall-title-gold-nebula" aria-hidden="true" />

        <div className="hall-title-inner">
          {/* Tag: // 06 */}
          <div className="hall-tag-row">
            <span className="hall-tag-number">// 06</span>
          </div>

          {/* Large Heading with subtle golden horizontal lines on either side */}
          <div className="hall-main-title-container">
            <div className="hall-title-line left-line" aria-hidden="true" />
            <h2 className="hall-main-title">HALL OF FAME</h2>
            <div className="hall-title-line right-line" aria-hidden="true" />
          </div>

          {/* Subtitle strictly matching specification */}
          <p className="hall-subtitle-text">
            Milestones, recognition and moments worth remembering.
          </p>
        </div>
      </section>

      {/* ==================================================================
          2. TROPHY GALLERY SECTION: Pinned Interactive Arena Runway
          Begins only after the title section has completely ended.
          Dark futuristic arena background with golden light slats.
          Central golden trophy with emerging orbital certificates.
          ================================================================== */}
      <section
        ref={galleryRunwayRef}
        className="hall-of-fame-gallery-runway"
        aria-label="Hall of Fame Trophy Gallery"
      >
        <div ref={galleryStageRef} className="trophy-gallery-pinned-stage">
          <TrophyArena
            progress={galleryProgress}
            onSelectHonor={(honor) => setSelectedHonor(honor)}
          />

          {/* Subtle Vault Archive Trigger */}
          <button
            type="button"
            className="hall-vault-archive-btn"
            onClick={() => setIsVaultDrawerOpen(true)}
            aria-label="Open Full Verified Honors Archive"
          >
            <ShieldCheck size={14} className="archive-icon" />
            <span>Complete Honors Record ({ACHIEVEMENTS_DATA.length})</span>
          </button>
        </div>
      </section>

      {/* ==================================================================
          3. FULL HONORS VAULT DRAWER / MODAL
          Allows visitors to inspect all 8 verified achievements
          ================================================================== */}
      {isVaultDrawerOpen && (
        <div
          className="honor-modal-backdrop"
          onClick={() => setIsVaultDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="hall-vault-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="vault-drawer-header">
              <div className="vault-header-title-col">
                <span className="vault-header-tag">// VERIFIED CREDENTIALS</span>
                <h3 className="vault-header-title">Full Honors Archive</h3>
              </div>
              <button
                type="button"
                className="vault-close-btn"
                onClick={() => setIsVaultDrawerOpen(false)}
                aria-label="Close Archive"
              >
                ✕
              </button>
            </div>

            <div className="vault-items-list">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <div
                  key={item.id}
                  className="vault-list-item interactive"
                  onClick={() => {
                    setSelectedHonor(item);
                    setIsVaultDrawerOpen(false);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${item.title}`}
                >
                  <div className="vault-item-header">
                    <span className="vault-item-standing" style={{ color: item.color }}>
                      {item.standing}
                    </span>
                    <span className="vault-item-date">{item.date}</span>
                  </div>
                  <h4 className="vault-item-title">{item.title}</h4>
                  <p className="vault-item-organizer">{item.organizer}</p>
                  <p className="vault-item-desc">{item.description}</p>
                  <div className="vault-item-actions-row">
                    {item.pdfUrl ? (
                      <span className="vault-cert-available-pill">
                        <Sparkles size={11} /> Verified Certificate Attached
                      </span>
                    ) : (
                      <span className="vault-record-verified-pill">
                        <ShieldCheck size={11} /> Verified Institutional Record
                      </span>
                    )}
                    <span className="vault-inspect-cue">Click to inspect dossier →</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="vault-drawer-footer">
              <ShieldCheck size={14} />
              <span>Strictly Sourced from Official College & National Evaluation Records</span>
            </div>
          </div>
        </div>
      )}

      {/* Active Certificate Detail Dossier */}
      {selectedHonor && (
        <HonorDetailModal
          item={selectedHonor}
          onClose={() => setSelectedHonor(null)}
        />
      )}
    </>
  );
};

export default AchievementsSection;
