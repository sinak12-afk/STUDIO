import { useEffect, useState } from 'react';
import { STUDIO_IMAGES, type PortfolioItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

export type PreviewModalState =
  | { isOpen: false }
  | { isOpen: true; mode: 'showreel' }
  | { isOpen: true; mode: 'project'; project: PortfolioItem };

interface PreviewModalProps {
  modalState: PreviewModalState;
  onClose: () => void;
  onEnquireService: (serviceTitle: string) => void;
}

const SHOWREEL_CHAPTERS = [
  {
    id: 'cinema',
    label: '01 · Commercial & Ad Films',
    caption: 'Anamorphic brand narratives, kinetic camera work, and director-led studio productions.',
  },
  {
    id: 'editorial',
    label: '02 · Editorial & Portrait Photography',
    caption: 'Controlled studio lighting, sculpted contrast, and high-fashion visual compositions.',
  },
  {
    id: 'post',
    label: '03 · Motion, VFX & Color Grading',
    caption: 'DaVinci Resolve film grading, 2D animation, and seamless compositing workflows.',
  },
];

export function PreviewModal({ modalState, onClose, onEnquireService }: PreviewModalProps) {
  const [activeChapterId, setActiveChapterId] = useState(SHOWREEL_CHAPTERS[0].id);

  useEffect(() => {
    if (!modalState.isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState.isOpen, onClose]);

  if (!modalState.isOpen) return null;

  const isShowreel = modalState.mode === 'showreel';
  const activeChapter =
    SHOWREEL_CHAPTERS.find((c) => c.id === activeChapterId) ?? SHOWREEL_CHAPTERS[0];

  const subtitle = isShowreel
    ? 'Featured Showreel · Sample Placeholder'
    : modalState.project.servicesLabel;
  const title = isShowreel
    ? 'Nature of Beauty Studio — Cinema Showreel'
    : modalState.project.title;
  const imageSrc = isShowreel ? STUDIO_IMAGES.showreelPoster : modalState.project.image;
  const imageAlt = isShowreel
    ? 'Nature of Beauty Studio Cinema Showreel'
    : modalState.project.alt;
  const description = isShowreel
    ? 'Sample showreel media placeholder. Connect your final 4K studio showreel master to activate video playback.'
    : modalState.project.extendedNotes;
  const enquiryService = isShowreel ? 'Cinematography' : modalState.project.primaryService;

  const handleRequestSimilar = () => {
    onClose();
    onEnquireService(enquiryService);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="preview-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface/90 backdrop-blur-sm p-4 md:p-8"
    >
      <div className="max-w-3xl w-full rounded-xl border border-outline bg-surface-container overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 md:px-6 py-4 border-b border-outline-variant gap-4">
          <div className="flex flex-col min-w-0">
            <span id="modal-subtitle" className="font-label text-label-md text-secondary uppercase truncate">
              {subtitle}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-sm text-on-surface truncate">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-5 md:p-6 flex flex-col gap-4 overflow-y-auto">
          <div className="relative overflow-hidden rounded-lg border border-outline-variant">
            <StudioImage
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-60 md:h-80 object-cover"
              fallbackIcon="movie"
            />
            {isShowreel ? (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/80 to-transparent p-4 flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface">{activeChapter.caption}</span>
                <span className="font-label text-label-md text-secondary uppercase whitespace-nowrap shrink-0">
                  4K Master Slot
                </span>
              </div>
            ) : null}
          </div>

          {isShowreel ? (
            <div className="flex flex-wrap gap-2">
              {SHOWREEL_CHAPTERS.map((chapter) => {
                const selected = chapter.id === activeChapterId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterId(chapter.id)}
                    className={`rounded-full px-3.5 py-1.5 font-label text-label-md transition-colors cursor-pointer ${
                      selected
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {chapter.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-body-sm text-secondary">
              {modalState.project.deliverables.map((deliverable, idx) => (
                <span key={deliverable} className="inline-flex items-center gap-2">
                  {idx > 0 ? <span aria-hidden="true">·</span> : null}
                  <span>{deliverable}</span>
                </span>
              ))}
            </div>
          )}

          <p id="modal-desc" className="font-body text-body-md text-on-surface-variant">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-outline px-5 py-2.5 font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleRequestSimilar}
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:scale-[1.02] transition-transform cursor-pointer"
            >
              Start a Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
