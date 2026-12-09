import { PROCESS_STEPS } from '../data/studioData';

export function Process() {
  return (
    <section
      id="process"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6 md:gap-10 lg:gap-12">
        <div className="flex flex-col gap-2 lg:gap-3">
          <span className="font-label text-label-md text-secondary uppercase">
            Our Creative Process
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            From Concept to Creation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <article
              key={step.number}
              className={`rounded-lg bg-surface-container border border-outline-variant p-4 md:p-5 lg:p-6 flex flex-col gap-1 lg:gap-4 ${
                index === PROCESS_STEPS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-secondary tabular-nums">
                  {step.number}
                  <span className="lg:hidden"> — {step.title}</span>
                </span>
                <span
                  className="hidden lg:inline-block material-symbols-outlined text-primary text-[22px]"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
              </div>
              <h3 className="hidden lg:block font-title text-title-lg text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
