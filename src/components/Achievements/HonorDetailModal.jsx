import React, { useState } from 'react';
import { X, Award, Calendar, Building2, ShieldCheck, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';

export const HonorDetailModal = ({ item, onClose }) => {
  const [activeTab, setActiveTab] = useState('primary'); // 'primary' | 'secondary'
  if (!item) return null;

  const currentPreview =
    activeTab === 'secondary' && item.secondaryPreviewImage
      ? item.secondaryPreviewImage
      : item.previewImage;

  const currentPdf =
    activeTab === 'secondary' && item.secondaryPdfUrl
      ? item.secondaryPdfUrl
      : item.pdfUrl;

  return (
    <div className="honor-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="honor-modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="honor-modal-header">
          <div className="honor-modal-badge">
            <Award size={15} style={{ color: item.accentColor || item.color || '#facc15' }} />
            <span>{item.standing || item.badgeText}</span>
          </div>
          <button
            type="button"
            className="honor-modal-close-btn"
            onClick={onClose}
            aria-label="Close Honor Dossier"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="honor-modal-body">
          <h3 className="honor-modal-title">{item.title}</h3>

          <div className="honor-modal-meta-row">
            <div className="meta-item">
              <Building2 size={14} className="meta-icon" />
              <span>{item.organizer}</span>
            </div>
            <div className="meta-item">
              <Calendar size={14} className="meta-icon" />
              <span>{item.date}</span>
            </div>
          </div>

          {/* Certificate Document Preview Viewer */}
          {currentPreview && (
            <div className="honor-modal-cert-viewer">
              {item.secondaryPreviewImage && (
                <div className="cert-viewer-tab-pills">
                  <button
                    type="button"
                    className={`cert-tab-pill ${activeTab === 'primary' ? 'tab-active' : ''}`}
                    onClick={() => setActiveTab('primary')}
                  >
                    Project Completion Certificate
                  </button>
                  <button
                    type="button"
                    className={`cert-tab-pill ${activeTab === 'secondary' ? 'tab-active' : ''}`}
                    onClick={() => setActiveTab('secondary')}
                  >
                    Participation Certificate
                  </button>
                </div>
              )}

              <div className="cert-viewer-frame">
                <img
                  src={currentPreview}
                  alt={`${item.title} Official Certificate`}
                  className="honor-modal-cert-img"
                />
                <div className="cert-viewer-corner-decor tl" />
                <div className="cert-viewer-corner-decor tr" />
                <div className="cert-viewer-corner-decor bl" />
                <div className="cert-viewer-corner-decor br" />
              </div>
            </div>
          )}

          <p className="honor-modal-description">{item.description}</p>

          <div className="honor-modal-verification-tag">
            <ShieldCheck size={14} className="check-icon" />
            <span>Verified Official Credential · Sourced from Official Records</span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="honor-modal-footer">
          <div className="honor-modal-actions-left">
            {currentPdf && (
              <a
                href={currentPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="honor-modal-pdf-btn"
                title="Open official PDF certificate in a new tab"
              >
                <FileText size={15} />
                <span>View Official PDF</span>
                <ExternalLink size={13} />
              </a>
            )}
            {item.secondaryPdfUrl && !item.secondaryPreviewImage && (
              <a
                href={item.secondaryPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="honor-modal-pdf-btn secondary"
                title="Open secondary certificate PDF in a new tab"
              >
                <FileText size={15} />
                <span>View Secondary PDF</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>

          <button type="button" className="honor-modal-dismiss" onClick={onClose}>
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
