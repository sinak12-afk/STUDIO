import { useMemo, useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  STUDIO_IMAGES,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface PortfolioProps {
  onOpenShowreel: () => void;
  onOpenProject: (project: PortfolioItem) => void;
}

export function Portfolio({ onOpenShowreel, onOpenProject }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') {
      return PORTFOLIO_ITEMS;
    }
    return PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="portfolio"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6 md:gap-8 lg:gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2 lg:gap-3">
            <span className="font-label text-label-md text-secondary uppercase">
              Portfolio &amp; Showreel
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Our Work Speaks.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 font-label text-label-md lg:text-label-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline bg-surface-container text-on-surface-variant hover:text-on-surface hover:border-secondary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Showreel Player */}
        <div
          onClick={onOpenShowreel}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenShowreel();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Play Studio Cinema & Visual Storytelling Showreel"
          className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container min-h-[240px] md:min-h-[300px] lg:min-h-[460px] flex items-end p-5 md:p-6 lg:p-8 group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <StudioImage
            src={STUDIO_IMAGES.showreelPoster}
            alt="Nature of Beauty Studio Showreel Cover"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackIcon="play_circle"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/35" />
          <div className="relative z-10 w-full flex items-end justify-between gap-4 lg:gap-6">
            <div className="flex flex-col gap-1 lg:gap-2">
              <span className="font-label text-label-md text-secondary uppercase">
                Featured Showreel · Sample Placeholder
              </span>
              <h3 className="font-headline text-title-lg md:text-headline-sm lg:text-headline-md text-on-surface">
                Studio Cinema &amp; Visual Storytelling Reel
              </h3>
              <p className="hidden md:block font-body text-body-md text-on-surface-variant">
                Sample showreel placeholder — ready for final studio master upload.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-3 rounded-full bg-primary text-on-primary p-3 lg:px-6 lg:py-3 font-label text-label-lg transition-transform duration-200 group-hover:scale-[1.04]">
              <span className="material-symbols-outlined text-[22px] lg:text-[20px]" aria-hidden="true">
                play_circle
              </span>
              <span className="hidden lg:inline whitespace-nowrap">Play Showreel</span>
            </span>
          </div>
        </div>

        {/* Sample Portfolio Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenProject(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(item);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group cursor-pointer rounded-lg border border-outline-variant bg-surface-container overflow-hidden transition-colors duration-200 hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary text-left"
              >
                <div className="overflow-hidden h-48 md:h-52 lg:h-64">
                  <StudioImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackIcon="image"
                    fallbackLabel={item.title}
                  />
                </div>
                <div className="p-4 lg:p-6 flex flex-col gap-1.5 lg:gap-2">
                  <span className="font-label text-label-md text-secondary uppercase">
                    {item.kicker}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-outline-variant bg-surface-container p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-on-surface-variant">
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="rounded-full border border-outline px-4 py-2 font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
