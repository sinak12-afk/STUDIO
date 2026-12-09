import { type FormEvent, useState } from 'react';
import {
  BUDGET_OPTIONS,
  GOOGLE_BUSINESS_URL,
  SERVICE_SELECT_OPTIONS,
  STUDIO_CONTACT,
} from '../data/studioData';

interface ContactProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  description?: string;
}

export function Contact({ selectedService, onServiceChange }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (description.trim().length < 10) {
      nextErrors.description = 'Please share a brief description (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setBudget(BUDGET_OPTIONS[1]);
    setDescription('');
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-16 lg:py-section-lg border-t border-outline-variant bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
          <div className="flex flex-col gap-3 lg:gap-4">
            <span className="font-label text-label-md text-secondary uppercase">
              Contact &amp; Enquiry
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Let&apos;s Create Something Extraordinary.
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Have an idea? Let&apos;s turn it into a visual experience worth remembering.
            </p>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface-container p-5 lg:p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[22px] shrink-0" aria-hidden="true">
                location_on
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-on-surface">{STUDIO_CONTACT.name}</h3>
                <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                  {STUDIO_CONTACT.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:gap-3 pt-1">
              <a
                href={STUDIO_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-high border border-outline px-4 py-2.5 font-label text-label-md lg:text-label-lg text-on-surface hover:border-primary hover:text-primary transition-colors duration-200 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-high border border-outline px-4 py-2.5 font-label text-label-md lg:text-label-lg text-on-surface hover:border-primary hover:text-primary transition-colors duration-200 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-high border border-outline px-4 py-2.5 font-label text-label-md lg:text-label-lg text-on-surface hover:border-secondary hover:text-secondary transition-colors duration-200 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  directions
                </span>
                <span>Get Directions</span>
              </a>
            </div>

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-1">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors tabular-nums"
              >
                Phone: {STUDIO_CONTACT.phoneDisplay}
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
              >
                Email: {STUDIO_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Embedded Studio Map Location */}
          <div className="rounded-lg border border-outline-variant bg-surface-container overflow-hidden">
            <div className="p-4 lg:px-5 lg:py-4 flex items-center justify-between gap-4 border-b border-outline-variant">
              <div className="flex items-center gap-3 min-w-0">
                <span className="material-symbols-outlined text-secondary text-[22px] shrink-0" aria-hidden="true">
                  map
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-label-lg text-on-surface">
                    Studio Map Location
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant truncate">
                    {STUDIO_CONTACT.shortAddress}
                  </span>
                </div>
              </div>
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-secondary hover:text-primary transition-colors uppercase whitespace-nowrap shrink-0"
              >
                Open Maps
              </a>
            </div>
            <iframe
              title="Nature of Beauty Studio Location Map"
              src={STUDIO_CONTACT.mapsEmbedUrl}
              className="w-full h-52 border-0 grayscale contrast-125 opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-xl border border-outline-variant bg-surface-container p-5 md:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
        >
          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Full Name</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="Your full name"
              className={`w-full rounded bg-surface-container-high border px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                errors.fullName
                  ? 'border-error focus:border-error focus:ring-error'
                  : 'border-outline focus:border-primary focus:ring-primary'
              }`}
            />
            {errors.fullName ? (
              <span className="font-body text-body-sm text-error">{errors.fullName}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="you@company.com"
              className={`w-full rounded bg-surface-container-high border px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                errors.email
                  ? 'border-error focus:border-error focus:ring-error'
                  : 'border-outline focus:border-primary focus:ring-primary'
              }`}
            />
            {errors.email ? (
              <span className="font-body text-body-sm text-error">{errors.email}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Phone Number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+91 98XXX XXXXX"
              className={`w-full rounded bg-surface-container-high border px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                errors.phone
                  ? 'border-error focus:border-error focus:ring-error'
                  : 'border-outline focus:border-primary focus:ring-primary'
              }`}
            />
            {errors.phone ? (
              <span className="font-body text-body-sm text-error">{errors.phone}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Select Service</span>
            <select
              value={selectedService}
              onChange={(e) => onServiceChange(e.target.value)}
              className="w-full rounded bg-surface-container-high border border-outline px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              {SERVICE_SELECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-2 flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Estimated Budget</span>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded bg-surface-container-high border border-outline px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-2 flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Project Description</span>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
              }}
              placeholder="Tell us about your project, timeline, and creative goals..."
              className={`w-full rounded bg-surface-container-high border px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                errors.description
                  ? 'border-error focus:border-error focus:ring-error'
                  : 'border-outline focus:border-primary focus:ring-primary'
              }`}
            />
            {errors.description ? (
              <span className="font-body text-body-sm text-error">{errors.description}</span>
            ) : null}
          </label>

          <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-label-lg transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Start Creating</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            {isSubmitted ? (
              <div
                role="status"
                className="flex flex-wrap items-center gap-3 rounded-lg border border-success/40 bg-surface-container-high px-4 py-2.5"
              >
                <span className="material-symbols-outlined text-success text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-sm text-on-surface">
                  Thank you! Your {selectedService} enquiry has been received.
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
