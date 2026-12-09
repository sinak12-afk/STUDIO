import { ABOUT_HIGHLIGHTS, STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
          <StudioImage
            src={STUDIO_IMAGES.aboutBts}
            alt="Behind-the-scenes cinema production at Nature of Beauty Studio Bengaluru"
            className="w-full h-56 md:h-72 lg:h-[540px] object-cover"
            fallbackIcon="movie"
            fallbackLabel="Bengaluru Production House"
          />
          <div className="hidden lg:flex absolute bottom-6 left-6 right-6 rounded-md bg-surface/95 border border-outline-variant p-4 items-center justify-between">
            <span className="font-label text-label-md text-secondary uppercase">
              Bengaluru Production House
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Cinema · Photo · Post
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
          <div className="flex flex-col gap-3 lg:gap-4">
            <span className="font-label text-label-md text-secondary uppercase">About Us</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Where Creativity Meets the Lens.
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Nature of Beauty Studio is a multidisciplinary creative studio bringing ideas to life
              through photography, filmmaking, animation and digital content. We combine artistic
              vision, technical expertise and powerful storytelling to create visuals that connect,
              inspire and leave a lasting impression.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="rounded-lg bg-surface-container border border-outline-variant p-4 lg:p-5 flex items-center md:items-start gap-3"
              >
                <span
                  className={`material-symbols-outlined text-[20px] lg:text-[22px] shrink-0 ${
                    item.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-body-md md:text-title-lg lg:text-label-lg text-on-surface">
                    {item.title}
                  </h3>
                  <p className="hidden lg:block font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
