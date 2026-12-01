import { ABOUT_IMAGE, COMPANY_INFO } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF8F4] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
          {/* Left: Trust & Partnership Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-[15px] border border-[#E5DED3] bg-[#F1ECE2]">
              <SafeImage
                src={ABOUT_IMAGE.src}
                webpSrc={ABOUT_IMAGE.webpSrc}
                width={ABOUT_IMAGE.width}
                height={ABOUT_IMAGE.height}
                alt={ABOUT_IMAGE.alt}
                fallbackLabel="Built on Trust. Driven by Quality"
                className="w-full h-full object-cover rounded-[15px]"
              />
            </div>
          </div>

          {/* Right: Editorial Company Introduction */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal leading-[1.2] tracking-[-0.015em] text-[#161513] text-balance"
              >
                Built on Trust.{' '}
                <span className="font-semibold text-[#845F2B]">Driven by Quality</span>
              </h2>

              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#4B463F]">
                <p>
                  <strong className="font-semibold text-[#1A1815]">
                    {COMPANY_INFO.brandName}
                  </strong>
                  , operating under{' '}
                  <strong className="font-semibold text-[#1A1815]">
                    {COMPANY_INFO.parentGroup}
                  </strong>
                  , focuses on supplying industrial chemical solutions designed specifically
                  for brass polishing, buffing, and surface finishing operations.
                </p>
                <p>
                  We work closely with brass processing units and industrial buyers who rely
                  on consistent surface clarity, practical supply dependability, and direct
                  business communication. Every engagement is built around understanding your
                  finishing stage requirements and supporting smooth, repeatable workshop
                  output.
                </p>
              </div>
            </div>

            {/* Verified Structured Company Summary */}
            <dl className="mt-8 pt-6 border-t border-[#E3DCD0] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              <div>
                <dt className="text-[12px] font-medium text-[#7A7368]">
                  Operating Brand
                </dt>
                <dd className="mt-1 text-[14.5px] font-medium text-[#1A1815]">
                  {COMPANY_INFO.brandName}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#7A7368]">
                  Parent Organisation
                </dt>
                <dd className="mt-1 text-[14.5px] font-medium text-[#1A1815]">
                  {COMPANY_INFO.parentGroup}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#7A7368]">
                  Core Specialization
                </dt>
                <dd className="mt-1 text-[14.5px] font-medium text-[#1A1815]">
                  Brass Polishing, Buffing &amp; Finishing Chemicals
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#7A7368]">
                  Business Location
                </dt>
                <dd className="mt-1 text-[14.5px] text-[#5E584F]">
                  {COMPANY_INFO.locationPlaceholder}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
