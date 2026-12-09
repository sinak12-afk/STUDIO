import { STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onOpenShowreel: () => void;
}

export function Hero({ onOpenShowreel }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[680px] md:min-h-[720px] lg:min-h-[880px] flex items-end pb-12 md:pb-14 lg:pb-20 pt-24 md:pt-28 lg:pt-32 overflow-hidden bg-surface"
    >
      <StudioImage
        src={STUDIO_IMAGES.heroBg}
        alt="Behind-the-scenes cinema camera and studio lighting at Nature of Beauty Studio"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        fallbackIcon="videocam"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/50" />
      <div className="absolute inset-0 film-grain-overlay pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-9 flex flex-col gap-4 md:gap-5 lg:gap-6">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-outline bg-surface-container px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md text-secondary uppercase">
              Capturing Beauty. Creating Stories.
            </span>
          </div>

          <h1 className="font-display text-display-xl-mobile md:text-display-lg lg:text-display-xl text-on-surface text-balance uppercase">
            WE DON&apos;T JUST CAPTURE.
            <br />
            WE <span className="text-primary">CREATE STORIES.</span>
          </h1>

          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            From powerful films and stunning photography to immersive motion graphics, we transform
            your ideas into unforgettable visual experiences.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#portfolio"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3.5 lg:py-3 font-label text-label-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap"
            >
              Explore Our Work
            </a>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-200 hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap"
            >
              Start a Project
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-4 lg:gap-8 pt-2 lg:pt-0">
          <button
            type="button"
            onClick={onOpenShowreel}
            aria-label="Play Studio Showreel"
            className="group flex items-center gap-3 lg:gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-full p-1 lg:p-2 cursor-pointer"
          >
            <span className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-primary bg-surface-container flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-primary group-hover:text-on-primary">
              <span className="material-symbols-outlined text-[24px] lg:text-[28px]" aria-hidden="true">
                play_arrow
              </span>
            </span>
            <span className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface whitespace-nowrap">
                Watch Showreel
              </span>
              <span className="font-body text-body-sm text-on-surface-variant whitespace-nowrap">
                Studio Reel · 4K
              </span>
            </span>
          </button>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap"
          >
            <span className="font-label text-label-md uppercase">Scroll to explore</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              south
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
