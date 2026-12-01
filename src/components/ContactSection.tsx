import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY_INFO, CONTACT_IMAGE, PRODUCT_CATALOG } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import { SafeImage } from './SafeImage';

interface ContactSectionProps {
  prefilledProduct: string;
}

interface InquiryFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  productInterest: string;
  details: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  details?: string;
}

const INITIAL_FORM: InquiryFormData = {
  name: '',
  company: '',
  phone: '',
  email: '',
  productInterest: '',
  details: '',
};

export function ContactSection({ prefilledProduct }: ContactSectionProps) {
  const { user } = useAuth();
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryFormData | null>(null);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData((prev) => ({
        ...prev,
        productInterest: prefilledProduct,
      }));
      setSubmittedRecord(null);
    }
  }, [prefilledProduct]);

  useEffect(() => {
    if (!user) return;
    const metadata = user.user_metadata as
      | { full_name?: string; company_name?: string }
      | undefined;

    setFormData((prev) => ({
      ...prev,
      name:
        prev.name ||
        (typeof metadata?.full_name === 'string' ? metadata.full_name : ''),
      company:
        prev.company ||
        (typeof metadata?.company_name === 'string' ? metadata.company_name : ''),
      email: prev.email || user.email || '',
    }));
  }, [user]);

  const validate = (data: InquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!data.company.trim()) {
      nextErrors.company = 'Please enter your company or workshop name.';
    }
    const cleanPhone = data.phone.replace(/[\s\-()+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!data.details.trim() || data.details.trim().length < 10) {
      nextErrors.details = 'Please describe your inquiry (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRecord({ ...formData });
  };

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = (record: InquiryFormData) => {
    const subject = encodeURIComponent(
      `Business Inquiry${record.productInterest ? ` — ${record.productInterest}` : ''} (${record.company})`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${record.name}`,
        `Company: ${record.company}`,
        `Phone: ${record.phone}`,
        `Email: ${record.email}`,
        record.productInterest ? `Product: ${record.productInterest}` : null,
        '',
        'Inquiry Details:',
        record.details,
      ]
        .filter((line) => line !== null)
        .join('\n'),
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF8F4] border-t border-[#E6DFD3] py-16 sm:py-20"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
          {/* Left Column: Visual Supply Context & Direct Business Directory */}
          <div className="lg:col-span-5 lg:pr-12">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(1.65rem,2.4vw,2.1rem)] font-normal leading-[1.22] tracking-[-0.015em] text-[#161513] text-balance"
            >
              Discuss Your{' '}
              <span className="font-semibold text-[#845F2B]">Industrial Requirement</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#4B463F]">
              Send your product or bulk supply inquiry to {COMPANY_INFO.brandName}, or reach
              us directly through email, phone, or WhatsApp.
            </p>

            <div className="mt-6 overflow-hidden rounded-[15px] border border-[#E2DACB] bg-[#EFE9DD] aspect-[16/9]">
              <SafeImage
                src={CONTACT_IMAGE.src}
                webpSrc={CONTACT_IMAGE.webpSrc}
                width={CONTACT_IMAGE.width}
                height={CONTACT_IMAGE.height}
                alt={CONTACT_IMAGE.alt}
                fallbackLabel="Commercial Oil Drums & Brass Supply Dispatch"
                className="w-full h-full object-cover rounded-[15px]"
              />
            </div>

            <dl className="mt-6 divide-y divide-[#E4DDD0] border-t border-b border-[#E4DDD0] text-[14.5px]">
              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[12.5px] text-[#7A7368]">Email</dt>
                <dd className="col-span-2">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-[#1A1815] hover:text-[#845F2B] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[12.5px] text-[#7A7368]">Phone</dt>
                <dd className="col-span-2">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-medium text-[#1A1815] hover:text-[#845F2B] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[12.5px] text-[#7A7368]">WhatsApp</dt>
                <dd className="col-span-2">
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#845F2B] hover:text-[#61441A] underline decoration-[#C7B69B] underline-offset-4 transition-colors"
                  >
                    Direct WhatsApp Chat
                  </a>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[12.5px] text-[#7A7368]">Group</dt>
                <dd className="col-span-2 text-[#1F1D1A]">{COMPANY_INFO.parentGroup}</dd>
              </div>

              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[12.5px] text-[#7A7368]">Location</dt>
                <dd className="col-span-2 text-[#1F1D1A] leading-[1.55]">
                  <span>{COMPANY_INFO.address}</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Integrated Unboxed Inquiry Form */}
          <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-[#E4DDD0]">
            {submittedRecord ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3 pb-5 border-b border-[#E4DDD0]">
                  <CheckCircle2
                    className="w-5 h-5 text-[#845F2B] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-[#161513]">
                      Inquiry Ready to Send
                    </h3>
                    <p className="mt-1 text-[14.5px] text-[#4B463F]">
                      Thank you, {submittedRecord.name}. Your inquiry details have been
                      validated below.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E3D8C5] rounded-[4px] p-4 flex items-start gap-3 text-[13.5px] text-[#4B463F]">
                  <AlertCircle
                    className="w-4 h-4 text-[#845F2B] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="font-medium text-[#1A1815]">
                      Backend email dispatch is not connected yet:
                    </strong>{' '}
                    Use the button below to send this pre-filled inquiry directly to{' '}
                    {COMPANY_INFO.email}.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-[13.5px]">
                  <div>
                    <dt className="text-[#7A7368] text-[12px]">Contact Person</dt>
                    <dd className="text-[#1A1815] font-medium mt-0.5">
                      {submittedRecord.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#7A7368] text-[12px]">Company</dt>
                    <dd className="text-[#1A1815] font-medium mt-0.5">
                      {submittedRecord.company}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#7A7368] text-[12px]">Phone</dt>
                    <dd className="text-[#1A1815] font-medium mt-0.5 tabular-nums">
                      {submittedRecord.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#7A7368] text-[12px]">Email</dt>
                    <dd className="text-[#1A1815] font-medium mt-0.5 break-all">
                      {submittedRecord.email}
                    </dd>
                  </div>
                  {submittedRecord.productInterest && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#7A7368] text-[12px]">Selected Product</dt>
                      <dd className="text-[#1A1815] font-medium mt-0.5">
                        {submittedRecord.productInterest}
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-[#7A7368] text-[12px]">Inquiry Details</dt>
                    <dd className="text-[#3A3631] mt-1 whitespace-pre-wrap leading-relaxed">
                      {submittedRecord.details}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#E4DDD0] flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedRecord)}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] rounded-[6px] transition-colors duration-150 whitespace-nowrap"
                  >
                    Send via Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setFormData(INITIAL_FORM);
                      setErrors({});
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-medium text-[#1A1815] bg-white border border-[#C7B69B] hover:border-[#845F2B] rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[13px] font-medium text-[#2A2723]"
                    >
                      Name *
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className={`mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border rounded-[5px] placeholder:text-[#9C9489] transition-colors ${
                        errors.name
                          ? 'border-[#B43C2E]'
                          : 'border-[#D7CFC2] focus:border-[#845F2B]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-[12.5px] text-[#B43C2E]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-[13px] font-medium text-[#2A2723]"
                    >
                      Company Name *
                    </label>
                    <input
                      id="inquiry-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'error-company' : undefined}
                      placeholder="Company or manufacturing unit"
                      className={`mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border rounded-[5px] placeholder:text-[#9C9489] transition-colors ${
                        errors.company
                          ? 'border-[#B43C2E]'
                          : 'border-[#D7CFC2] focus:border-[#845F2B]'
                      }`}
                    />
                    {errors.company && (
                      <p id="error-company" className="mt-1.5 text-[12.5px] text-[#B43C2E]">
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-[13px] font-medium text-[#2A2723]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="+91 XXXXX XXXXX"
                      className={`mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border rounded-[5px] placeholder:text-[#9C9489] tabular-nums transition-colors ${
                        errors.phone
                          ? 'border-[#B43C2E]'
                          : 'border-[#D7CFC2] focus:border-[#845F2B]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-[12.5px] text-[#B43C2E]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-[13px] font-medium text-[#2A2723]"
                    >
                      Email *
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@company.com"
                      className={`mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border rounded-[5px] placeholder:text-[#9C9489] transition-colors ${
                        errors.email
                          ? 'border-[#B43C2E]'
                          : 'border-[#D7CFC2] focus:border-[#845F2B]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-[12.5px] text-[#B43C2E]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-product"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Product Interest
                  </label>
                  <select
                    id="inquiry-product"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={(e) => handleChange('productInterest', e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] transition-colors"
                  >
                    <option value="">Select a product (optional)</option>
                    {PRODUCT_CATALOG.map((item) => (
                      <option key={item.id} value={item.inquirySubject}>
                        {item.name}
                      </option>
                    ))}
                    <option value="Brass Components">Brass Components</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Inquiry Details *
                  </label>
                  <textarea
                    id="inquiry-details"
                    name="details"
                    rows={4}
                    value={formData.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'error-details' : undefined}
                    placeholder="Mention required products, approximate quantity, packaging preference, or process questions."
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-[14.5px] text-[#161513] bg-white border rounded-[5px] placeholder:text-[#9C9489] resize-y transition-colors ${
                      errors.details
                        ? 'border-[#B43C2E]'
                        : 'border-[#D7CFC2] focus:border-[#845F2B]'
                    }`}
                  />
                  {errors.details && (
                    <p id="error-details" className="mt-1.5 text-[12.5px] text-[#B43C2E]">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-2.5 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                  <span className="text-[12.5px] text-[#7A7368]">
                    Required fields marked with *
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
