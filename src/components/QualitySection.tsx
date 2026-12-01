import { COMPANY_INFO, QUALITY_IMAGES, QUALITY_PILLARS } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function QualitySection() {
  return (
    <section
      id="quality"
      aria-labelledby="quality-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Structured Editorial Commitment & Scannable Principles */}
          <div className="lg:col-span-6">
            <h2
              id="quality-heading"
              className="font-display text-[clamp(1.65rem,2.4vw,2.1rem)] font-normal leading-[1.22] tracking-[-0.015em] text-[#161513] text-balance"
            >
              Consistent Supply.{' '}
              <span className="font-semibold text-[#845F2B]">Accountable Business.</span>
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.68] text-[#4B463F]">
              Operating under{' '}
              <span className="font-medium text-[#1A1815]">{COMPANY_INFO.parentGroup}</span>,{' '}
              {COMPANY_INFO.brandName} focuses on practical supply reliability and clear
              communication—ensuring requirements are understood directly before dispatch.
            </p>

            <div className="mt-8 divide-y divide-[#E7E0D5] border-t border-b border-[#E7E0D5]">
              {QUALITY_PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="font-display text-[16px] font-semibold text-[#161513]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#4B463F]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Asymmetric Industrial Petroleum & Inspection Visual Stack */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-[15px] border border-[#E6DFD3] bg-[#F4F0E8] aspect-[4/3]">
              <SafeImage
                src={QUALITY_IMAGES.drums.src}
                webpSrc={QUALITY_IMAGES.drums.webpSrc}
                width={QUALITY_IMAGES.drums.width}
                height={QUALITY_IMAGES.drums.height}
                alt={QUALITY_IMAGES.drums.alt}
                fallbackLabel="Industrial Oil Drums & Brass Samples"
                className="w-full h-full object-cover rounded-[15px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 overflow-hidden rounded-[15px] border border-[#E6DFD3] bg-[#F4F0E8] aspect-[16/9]">
                <SafeImage
                  src={QUALITY_IMAGES.inspection.src}
                  webpSrcSet={QUALITY_IMAGES.inspection.webpSrcSet}
                  sizes={QUALITY_IMAGES.inspection.sizes}
                  width={QUALITY_IMAGES.inspection.width}
                  height={QUALITY_IMAGES.inspection.height}
                  alt={QUALITY_IMAGES.inspection.alt}
                  fallbackLabel="Brass Component Inspection Bench"
                  className="w-full h-full object-cover rounded-[15px]"
                />
              </div>
              <div className="sm:col-span-5 sm:pl-2">
                <p className="text-[13.5px] leading-[1.6] text-[#554F47]">
                  Industrial drum packaging, clean sample handling, and dependable batch
                  consistency across commercial supply lines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
