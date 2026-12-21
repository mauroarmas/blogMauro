'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function CertificatePreview({ src, title, institution, openLabel, closeLabel }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!src) return null;

  return (
    <>
      <button
        type="button"
        className="edu-cert-btn"
        onClick={() => setOpen(true)}
        aria-label={`${openLabel}: ${title}`}
        title={`${openLabel}: ${title}`}
      >
        <Image
          src={src}
          alt={`${title} — ${institution}`}
          width={96}
          height={64}
          className="edu-cert-thumb"
        />
        <span className="edu-cert-overlay" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      </button>

      {open && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — ${institution}`}
          onClick={() => setOpen(false)}
        >
          <div className="cert-modal-content" onClick={(event) => event.stopPropagation()}>
            <div className="cert-modal-header">
              <div>
                <p className="cert-modal-title">{title}</p>
                <p className="cert-modal-sub">{institution}</p>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setOpen(false)}
                aria-label={closeLabel}
                title={closeLabel}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="cert-modal-body">
              <Image
                src={src}
                alt={`${title} — ${institution}`}
                width={1400}
                height={990}
                className="cert-modal-img"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
