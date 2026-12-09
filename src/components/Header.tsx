import { useEffect, useState } from 'react';
import { NAV_LINKS, STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        isScrolled || isMenuOpen
          ? 'bg-surface/95 backdrop-blur-md border-outline-variant'
          : 'bg-surface/95 lg:bg-transparent border-outline-variant lg:border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-3.5 md:py-4 lg:py-0 lg:h-20 flex items-center justify-between gap-3 md:gap-4 lg:gap-8">
        <a
          href="#hero"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2.5 md:gap-3 min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full overflow-hidden border border-secondary bg-on-surface p-0.5 flex items-center justify-center shrink-0">
            <StudioImage
              src={STUDIO_IMAGES.logo}
              alt="Nature of Beauty Studios Logo"
              className="w-full h-full object-contain"
              fallbackIcon="camera"
            />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-label-lg md:text-title-lg text-on-surface leading-none truncate">
              <span className="md:hidden lg:inline">Nature of Beauty</span>
              <span className="hidden md:inline lg:hidden">Nature of Beauty Studio</span>
            </span>
            <span className="hidden lg:block font-label text-label-md text-secondary uppercase tracking-widest mt-0.5 whitespace-nowrap">
              Studio · Bengaluru
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-lg transition-colors duration-200 whitespace-nowrap shrink-0 ${
                index === 0
                  ? 'text-on-surface hover:text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 py-1.5 md:px-5 md:py-2 lg:px-6 lg:py-3 font-label text-label-md md:text-label-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            className="lg:hidden w-9 h-9 md:w-10 md:h-10 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-outline-variant bg-surface px-5 md:px-8 py-4 flex flex-col md:flex-row md:flex-wrap gap-3 md:gap-6"
        >
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`font-label text-label-lg py-1 transition-colors duration-200 ${
                index === 0
                  ? 'text-on-surface hover:text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
