'use client';

import React, { useState } from 'react';
import { CERTIFICATES, Certificate } from '@/data/portfolioData';
import CertificateModal from './CertificateModal';
import { useLanguage } from '@/context/LanguageContext';

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const { language, t } = useLanguage();

  return (
    <section className="section-spacing certificates-section reveal-on-scroll" id="certificates">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title-pill-dark">
            <span>{t('Sertifikat', 'Training')}</span>
            <span className="gradient-text-soft">{t('Pelatihan', 'Certificates')}</span>
          </h2>
        </div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert) => {
            const title = language === 'en' && cert.titleEn ? cert.titleEn : cert.title;

            return (
              <div
                key={cert.id}
                className="certificate-card glass-card"
                onClick={() => setSelectedCertificate(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCertificate(cert);
                  }
                }}
                id={`certificate-card-${cert.id}`}
              >
                <div className="cert-image-frame">
                  <img
                    src={cert.image}
                    alt={title}
                    className="cert-thumb-img"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src.endsWith('.jpg')) {
                        target.src = target.src.replace('.jpg', '.svg');
                      }
                    }}
                  />
                </div>

                <div className="cert-card-info">
                  <h3 className="cert-card-title">{title}</h3>
                  <p className="cert-card-issuer">{cert.issuer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <style jsx>{`
        .certificates-section {
          position: relative;
          background-color: #8a6e54;
          width: 100%;
          overflow: hidden;
        }

        .gradient-text-soft {
          background: linear-gradient(135deg, #ffffff 0%, #faedd8 50%, #dfcbb5 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }

        .certificates-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.1rem;
          width: 100%;
        }

        .certificate-card {
          padding: 0.85rem;
          background: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: var(--radius-md);
          box-shadow: 0 6px 20px rgba(35, 24, 14, 0.14);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .certificate-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(35, 24, 14, 0.22);
        }

        .cert-image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          margin-bottom: 0.75rem;
        }

        .cert-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }

        .certificate-card:hover .cert-thumb-img {
          transform: scale(1.03);
        }

        .cert-card-info {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          padding: 0 0.1rem 0.1rem;
        }

        .cert-card-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
          margin: 0;
        }

        .cert-card-issuer {
          font-size: 0.78rem;
          font-weight: 400;
          color: var(--text-secondary);
          line-height: 1.35;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .certificates-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 520px) {
          .certificates-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
