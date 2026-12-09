import { SERVICES, type ServiceItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleExplore = (service: ServiceItem) => {
    onSelectService(service.title);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6 md:gap-8 lg:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-8">
          <div className="flex flex-col gap-2 lg:gap-3 max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">Our Services</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              One Studio. Endless Creative Possibilities.
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant">
              Everything you need to bring your vision to life.
            </p>
          </div>
          <a
            href="#contact"
            className="hidden lg:inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-200 hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap"
          >
            Discuss a Brief
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
          {SERVICES.map((service) => {
            const isPrimary = service.accent === 'primary';
            return (
              <article
                key={service.id}
                className={`group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container min-h-[188px] md:min-h-[220px] lg:min-h-[340px] flex flex-col justify-end p-4 md:p-5 transition-colors duration-200 ${
                  isPrimary ? 'hover:border-primary' : 'hover:border-secondary'
                }`}
              >
                <StudioImage
                  src={service.image}
                  alt={service.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackIcon={service.icon}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/90 to-surface/40" />
                <div className="relative z-10 flex flex-col gap-1.5 lg:gap-2">
                  <span
                    className={`hidden lg:inline-block material-symbols-outlined text-[20px] ${
                      isPrimary ? 'text-primary' : 'text-secondary'
                    }`}
                    aria-hidden="true"
                  >
                    {service.icon}
                  </span>
                  <h3 className="font-headline text-label-lg md:text-title-lg lg:text-label-lg text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    <span className="lg:hidden">{service.shortDesc}</span>
                    <span className="hidden lg:inline">{service.fullDesc}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleExplore(service)}
                    className="inline-flex items-center gap-1 self-start font-label text-label-md text-primary hover:text-secondary pt-1 transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </button>
                  <span
                    className={`w-8 lg:w-10 h-1 rounded-full mt-1 ${
                      isPrimary ? 'bg-primary' : 'bg-secondary'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
