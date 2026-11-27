'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Certificate } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const { language, t } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (certificate) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [certificate, onClose]);

  if (!certificate || !mounted) return null;

  const title = language === 'en' && certificate.titleEn ? certificate.titleEn : certificate.title;
  const date = language === 'en' && certificate.dateEn ? certificate.dateEn : certificate.date;

  const modalContent = (
    <div className="cert-modal-backdrop" onClick={onClose} id="certificate-detail-modal">
      <div
        className="cert-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
      >
        {/* Mobile sticky top bar (visible on smaller screens so close button stays reachable) */}
        <div className="cert-modal-mobile-bar">
          <button
            type="button"
            className="cert-close-btn"
            onClick={onClose}
            aria-label={t('Tutup detail sertifikat', 'Close certificate details')}
            id="close-cert-modal-mobile-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="cert-modal-grid">
          {/* Left Side: Larger, Clear Certificate Image */}
          <div className="cert-modal-visual">
            <img
              src={certificate.image}
              alt={title}
              className="cert-modal-img"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src.endsWith('.jpg')) {
                  target.src = target.src.replace('.jpg', '.svg');
                }
              }}
            />
          </div>

          {/* Right Side: Concise Explanation */}
          <div className="cert-modal-right">
            <div className="cert-right-header">
              <button
                type="button"
                className="cert-close-btn"
                onClick={onClose}
                aria-label={t('Tutup detail sertifikat', 'Close certificate details')}
                id="close-cert-modal-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="cert-right-scroll">
              <h2 id="cert-modal-title" className="cert-modal-title">
                {title}
              </h2>

              <div className="cert-meta-list">
                <div className="cert-meta-item">
                  <span className="cert-meta-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18"></path>
                      <path d="M5 21V7l8-4v18"></path>
                      <path d="M19 21V11l-6-4"></path>
                    </svg>
                  </span>
                  <div className="cert-meta-text">
                    <span className="cert-meta-label">{t('Penerbit', 'Issuer')}</span>
                    <span className="cert-meta-value">{certificate.issuer}</span>
                  </div>
                </div>

                <div className="cert-meta-item">
                  <span className="cert-meta-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </span>
                  <div className="cert-meta-text">
                    <span className="cert-meta-label">{t('Tanggal', 'Date')}</span>
                    <span className="cert-meta-value">{date}</span>
                  </div>
                </div>

                <div className="cert-meta-item">
                  <span className="cert-meta-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                      <line x1="2" y1="10" x2="22" y2="10"></line>
                      <line x1="7" y1="15" x2="12" y2="15"></line>
                    </svg>
                  </span>
                  <div className="cert-meta-text">
                    <span className="cert-meta-label">Credential ID</span>
                    <span className="cert-meta-value cert-credential-value">
                      {certificate.credentialId}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cert-modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                {t('Tutup', 'Close')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cert-modal-backdrop {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          background: rgba(28, 25, 22, 0.68);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
          overflow: hidden;
          animation: certFadeIn 0.2s ease-out;
          overscroll-behavior: contain;
        }

        @keyframes certFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .cert-modal-card {
          background: #ffffff;
          border-radius: var(--radius-lg);
          max-width: 940px;
          width: 100%;
          max-height: calc(100vh - 2.5rem);
          max-height: calc(100dvh - 2.5rem);
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(138, 110, 84, 0.16);
          border: 1px solid var(--border-subtle);
          overflow: hidden;
          animation: certSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes certSlideUp {
          from { transform: translateY(18px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .cert-modal-mobile-bar {
          display: none;
        }

        .cert-modal-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          min-height: 0;
          flex: 1;
        }

        .cert-modal-visual {
          background: #f5efe6;
          border-right: 1px solid var(--border-subtle);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 360px;
          overflow: hidden;
        }

        .cert-modal-img {
          width: 100%;
          height: 100%;
          max-height: 68vh;
          object-fit: contain;
          border-radius: var(--radius-sm);
          box-shadow: 0 8px 24px rgba(45, 35, 25, 0.1);
          background: #ffffff;
        }

        .cert-modal-right {
          display: flex;
          flex-direction: column;
          min-height: 0;
          background: #ffffff;
        }

        .cert-right-header {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0.9rem 1.25rem;
          border-bottom: 1px solid var(--border-subtle);
          flex-shrink: 0;
        }

        .cert-close-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .cert-close-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .cert-right-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 1.35rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.05rem;
          overscroll-behavior: contain;
        }

        .cert-right-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .cert-right-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .cert-right-scroll::-webkit-scrollbar-thumb {
          background: #dcd4c7;
          border-radius: 4px;
        }

        .cert-modal-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
          margin: 0;
        }

        .cert-meta-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding: 0.85rem 1rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
        }

        .cert-meta-item {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
        }

        .cert-meta-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          background: #ffffff;
          color: var(--accent-taupe-dark);
          border: 1px solid var(--border-subtle);
          flex-shrink: 0;
          margin-top: 1px;
        }

        .cert-meta-text {
          display: flex;
          flex-direction: column;
          gap: 0.05rem;
        }

        .cert-meta-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--text-muted);
        }

        .cert-meta-value {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .cert-credential-value {
          font-family: var(--font-mono);
          font-size: 0.84rem;
          word-break: break-word;
        }

        .cert-modal-footer {
          padding: 0.9rem 1.5rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          justify-content: flex-end;
          background: #faf8f5;
          flex-shrink: 0;
        }

        @media (max-width: 820px) {
          .cert-modal-backdrop {
            padding: 0.75rem;
          }

          .cert-modal-card {
            max-height: calc(100dvh - 1.5rem);
            border-radius: var(--radius-md);
          }

          .cert-modal-mobile-bar {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding: 0.75rem 1rem;
            border-bottom: 1px solid var(--border-subtle);
            background: #ffffff;
            flex-shrink: 0;
          }

          .cert-right-header {
            display: none;
          }

          .cert-modal-grid {
            grid-template-columns: 1fr;
            overflow-y: auto;
            overscroll-behavior: contain;
          }

          .cert-modal-visual {
            border-right: none;
            border-bottom: 1px solid var(--border-subtle);
            padding: 1rem;
            min-height: 210px;
          }

          .cert-modal-img {
            max-height: 36vh;
          }

          .cert-right-scroll {
            overflow-y: visible;
            padding: 1.15rem 1rem;
          }

          .cert-modal-footer {
            padding: 0.85rem 1rem;
          }
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, document.body);
}
