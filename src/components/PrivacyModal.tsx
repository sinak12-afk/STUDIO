import { useEffect } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface/90 backdrop-blur-sm p-4 md:p-8"
    >
      <div className="max-w-xl w-full rounded-xl border border-outline bg-surface-container overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
          <h3 id="privacy-modal-title" className="font-headline text-headline-sm text-on-surface">
            Privacy Policy
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="p-6 flex flex-col gap-4 font-body text-body-md text-on-surface-variant">
          <p>
            {STUDIO_CONTACT.name} respects your privacy. Information submitted through our project
            enquiry form (name, email address, phone number, service selection, and project brief)
            is used solely to respond to your production enquiry and prepare creative proposals.
          </p>
          <p>
            We do not sell or share client details with third parties. For questions or data
            removal requests, contact us at{' '}
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="text-secondary hover:underline"
            >
              {STUDIO_CONTACT.email}
            </a>
            .
          </p>
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
