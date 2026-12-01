import {
  APPLICATIONS_IMAGE,
  APPLICATION_PROCESS_IMAGES,
  APPLICATION_STAGES,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

export function ApplicationsSection() {
  const [polishingStage, buffingStage, finishingStage] = APPLICATION_STAGES;

  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="bg-[#F6F2EB] border-t border-b border-[#E6DFD3] py-16 sm:py-20"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Primary Image-Led Split: Finished Brass Showcase + Final Stage Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <figure>
              <div className="overflow-hidden rounded-[15px] border border-[#E2DACB] bg-[#EFE9DD] aspect-[16/10]">
                <SafeImage
                  src={APPLICATIONS_IMAGE.src}
                  webpSrcSet={APPLICATIONS_IMAGE.webpSrcSet}
                  sizes={APPLICATIONS_IMAGE.sizes}
                  width={APPLICATIONS_IMAGE.width}
                  height={APPLICATIONS_IMAGE.height}
                  alt={APPLICATIONS_IMAGE.alt}
                  fallbackLabel="Finished Industrial Brass Components"
                  className="w-full h-full object-cover rounded-[15px]"
                />
              </div>
              <figcaption className="mt-2.5 text-[12.5px] text-[#6E685F]">
                Precision-finished brass rods, hexagonal nuts, turned valve bodies, bushings,
                and satin-finished plates.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5">
            <h2
              id="applications-heading"
              className="font-display text-[clamp(1.65rem,2.4vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.015em] text-[#161513] text-balance"
            >
              Practical Use Across{' '}
              <span className="font-semibold text-[#845F2B]">Brass Finishing</span>
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.65] text-[#4B463F]">
              Our chemical and oil solutions support workshop and industrial operations across
              machining, polishing, buffing, and final brass surface finishing.
            </p>

            {finishingStage && (
              <div className="mt-7 pt-6 border-t border-[#DFD7C8]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-[#161513]">
                    {finishingStage.title}
                  </h3>
                  <span className="text-[12px] font-medium text-[#845F2B]">
                    {finishingStage.focusArea}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#4B463F]">
                  {finishingStage.summary}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Paired Editorial Process Strips: Polishing & Buffing with Dedicated Photography */}
        <div className="mt-12 pt-10 border-t border-[#DFD7C8] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {polishingStage && (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-[15px] border border-[#E2DACB] bg-[#EFE9DD] aspect-[4/3]">
                  <SafeImage
                    src={APPLICATION_PROCESS_IMAGES.polishing.src}
                    webpSrc={APPLICATION_PROCESS_IMAGES.polishing.webpSrc}
                    width={APPLICATION_PROCESS_IMAGES.polishing.width}
                    height={APPLICATION_PROCESS_IMAGES.polishing.height}
                    alt={APPLICATION_PROCESS_IMAGES.polishing.alt}
                    fallbackLabel={polishingStage.title}
                    className="w-full h-full object-cover rounded-[15px]"
                  />
                </div>
              </div>
              <div className="sm:col-span-7">
                <p className="text-[12px] font-medium text-[#845F2B]">
                  {polishingStage.focusArea}
                </p>
                <h3 className="mt-1 font-display text-[17.5px] font-semibold text-[#161513]">
                  {polishingStage.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#4B463F]">
                  {polishingStage.summary}
                </p>
              </div>
            </div>
          )}

          {buffingStage && (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-[15px] border border-[#E2DACB] bg-[#EFE9DD] aspect-[4/3]">
                  <SafeImage
                    src={APPLICATION_PROCESS_IMAGES.buffing.src}
                    webpSrc={APPLICATION_PROCESS_IMAGES.buffing.webpSrc}
                    width={APPLICATION_PROCESS_IMAGES.buffing.width}
                    height={APPLICATION_PROCESS_IMAGES.buffing.height}
                    alt={APPLICATION_PROCESS_IMAGES.buffing.alt}
                    fallbackLabel={buffingStage.title}
                    className="w-full h-full object-cover rounded-[15px]"
                  />
                </div>
              </div>
              <div className="sm:col-span-7">
                <p className="text-[12px] font-medium text-[#845F2B]">
                  {buffingStage.focusArea}
                </p>
                <h3 className="mt-1 font-display text-[17.5px] font-semibold text-[#161513]">
                  {buffingStage.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#4B463F]">
                  {buffingStage.summary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
