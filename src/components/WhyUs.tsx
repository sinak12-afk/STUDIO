import { WHY_US_ITEMS } from '../data/studioData';

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3 lg:gap-4">
          <span className="font-label text-label-md text-secondary uppercase">Why Choose Us</span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg lg:text-display-lg text-on-surface text-balance">
            Built for Creativity. Driven by Quality.
          </h2>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {WHY_US_ITEMS.map((item) => (
            <div key={item.title} className="border-t border-outline pt-5 flex items-start gap-3">
              <span
                className={`material-symbols-outlined text-[22px] shrink-0 ${
                  item.accent === 'primary' ? 'text-primary' : 'text-secondary'
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <p className="font-title text-body-md lg:text-body-lg text-on-surface">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
