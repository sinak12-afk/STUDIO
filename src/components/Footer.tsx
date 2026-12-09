import { GOOGLE_BUSINESS_URL, NAV_LINKS, STUDIO_CONTACT, STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenPrivacy: () => void;
}

const FOOTER_SERVICE_LINKS = [
  { label: 'Cinematography & Ad Films', service: 'Cinematography' },
  { label: 'Video Editing & Color Grading', service: 'Video Editing' },
  { label: 'Photography & Videography', service: 'Photography' },
  { label: 'Motion Graphics & 2D Animation', service: 'Motion Graphics' },
  { label: 'VFX & Social Media Content', service: 'Visual Effects (VFX)' },
];

export function Footer({ onSelectService, onOpenPrivacy }: FooterProps) {
  const handleServiceJump = (service: string) => {
    onSelectService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-10 md:py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 lg:pb-12 border-b border-outline-variant">
        <div className="lg:col-span-4 flex flex-col gap-3 lg:gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full overflow-hidden border border-secondary bg-on-surface p-0.5 flex items-center justify-center shrink-0">
              <StudioImage
                src={STUDIO_IMAGES.logo}
                alt="Nature of Beauty Studios Logo"
                className="w-full h-full object-contain"
                fallbackIcon="camera"
              />
            </span>
            <span className="font-title text-title-lg text-on-surface">{STUDIO_CONTACT.name}</span>
          </div>
          <p className="font-body text-body-md text-secondary">{STUDIO_CONTACT.tagline}</p>
          <p className="font-body text-body-sm text-on-surface-variant">{STUDIO_CONTACT.address}</p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5 lg:gap-3">
          <span className="font-label text-label-md text-on-surface uppercase">Navigation</span>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5 lg:gap-3">
          <span className="font-label text-label-md text-on-surface uppercase">Services</span>
          {FOOTER_SERVICE_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleServiceJump(item.service)}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5 lg:gap-3">
          <span className="font-label text-label-md text-on-surface uppercase">Connect</span>
          <a
            href={STUDIO_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            WhatsApp Studio Desk
          </a>
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            Email Studio
          </a>
          <a
            href={STUDIO_CONTACT.phoneHref}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors tabular-nums"
          >
            Call {STUDIO_CONTACT.phoneDisplay}
          </a>
          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-on-surface-variant hover:text-secondary transition-colors"
          >
            Google Maps &amp; Reviews
          </a>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 pt-6 lg:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-body text-body-sm text-on-surface-variant">
          © 2026 {STUDIO_CONTACT.name}. All rights reserved.
        </span>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
        >
          Privacy Policy
        </button>
      </div>
    </footer>
  );
}
