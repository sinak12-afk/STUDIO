import { GOOGLE_BUSINESS_URL } from '../data/studioData';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6 md:gap-8 lg:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6">
          <div className="flex flex-col gap-2 lg:gap-3">
            <span className="font-label text-label-md text-secondary uppercase">
              Client Testimonials
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Verified Client Reviews.
            </h2>
          </div>
          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 self-start md:self-auto inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-5 py-2.5 lg:px-6 lg:py-3 font-label text-label-lg transition-colors duration-200 hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              reviews
            </span>
            <span>View Google Reviews</span>
          </a>
        </div>

        <div className="rounded-xl border border-outline-variant bg-surface-container p-6 md:p-8 lg:p-12 flex flex-col items-center text-center gap-4 lg:gap-6">
          <span className="material-symbols-outlined text-secondary text-[36px] lg:text-[44px]" aria-hidden="true">
            format_quote
          </span>
          <p className="font-headline text-title-lg lg:text-headline-sm text-on-surface max-w-2xl text-balance">
            Verified Google Reviews Feed — Connect Nature of Beauty Studio&apos;s Google Business
            Profile to display authentic client testimonials here.
          </p>
          <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant max-w-xl">
            This section is reserved exclusively for verified client reviews from Google. No
            fictional testimonials or ratings are displayed.
          </p>
        </div>
      </div>
    </section>
  );
}
