import { HERO_IMAGE } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-white overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Column: Clean Editorial Headline & Actions */}
          <div className="lg:col-span-6 relative z-10 pt-12 pb-6 sm:pt-16 sm:pb-10 lg:py-24">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.25rem,4.1vw,3.6rem)] leading-[1.12] tracking-[-0.02em] text-balance"
            >
              <span className="block font-light text-[#161513]">
                The Art of Brass Finishing.
              </span>
              <span className="block font-bold text-[#845F2B] mt-1.5">
                Perfected.
              </span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#4B463F] max-w-[44ch]">
              High-performance chemical solutions for brass polishing, buffing and finishing.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-6 py-3 text-[14.5px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] rounded-[6px] transition-colors duration-150 whitespace-nowrap"
              >
                Explore Our Products
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-6 py-3 text-[14.5px] font-medium text-[#1A1815] bg-white border border-[#C7B69B] hover:border-[#845F2B] hover:text-[#845F2B] rounded-[6px] transition-colors duration-150 whitespace-nowrap"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Column Spacer on Desktop */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
        </div>
      </div>

      {/* Right-to-Bottom Bleed Brass Rods Visual (transparent cutout rotated 180deg, flush to right & bottom section edges) */}
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%] flex items-end justify-end pointer-events-none">
        <SafeImage
          src={HERO_IMAGE.src}
          webpSrc={HERO_IMAGE.webpSrc}
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          alt={HERO_IMAGE.alt}
          loading="eager"
          fetchPriority="high"
          fallbackLabel="Precision-Finished Solid Brass Rods"
          className="w-[88%] sm:w-[72%] lg:w-auto lg:h-[90%] xl:h-[95%] max-w-full object-contain object-left-top rotate-180 block"
        />
      </div>
    </section>
  );
}
