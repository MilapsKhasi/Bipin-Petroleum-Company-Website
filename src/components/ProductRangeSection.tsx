import { ArrowRight } from 'lucide-react';
import {
  BRASS_CATEGORY_POSTER,
  OIL_CATEGORY_POSTER,
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductEntry,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProductRangeSectionProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onInquireProduct: (productSubject: string) => void;
}

export function ProductRangeSection({
  selectedCategory,
  onSelectCategory,
  onInquireProduct,
}: ProductRangeSectionProps) {
  const filteredProducts: ProductEntry[] =
    selectedCategory === 'all'
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Underline Category Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-5 border-b border-[#E5DED3]">
          <div className="max-w-xl">
            <h2
              id="products-heading"
              className="font-display text-[clamp(1.65rem,2.4vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.015em] text-[#161513] text-balance"
            >
              Industrial Oils &amp;{' '}
              <span className="font-semibold text-[#845F2B]">Product Range</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#554F47]">
              Commercial-grade oils supplied in pails, carboys, and bulk drums. Specific
              grades and pricing are shared directly on inquiry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter products"
            className="flex items-center gap-6 -mb-[21px] md:shrink-0 overflow-x-auto max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRODUCT_CATEGORIES.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`relative pb-4 text-[14px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#845F2B] font-semibold'
                      : 'text-[#5E584F] font-medium hover:text-[#161513]'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#845F2B] transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Banners (Oil Products & Brass Components) */}
        {selectedCategory === 'oil-products' && (
          <div className="py-8 sm:py-10 border-b border-[#E7E0D5]">
            <figure className="max-w-[920px] mx-auto">
              <div className="overflow-hidden rounded-[15px] border border-[#E7E0D5] bg-white">
                <SafeImage
                  src={OIL_CATEGORY_POSTER.src}
                  webpSrc={OIL_CATEGORY_POSTER.webpSrc}
                  width={OIL_CATEGORY_POSTER.width}
                  height={OIL_CATEGORY_POSTER.height}
                  alt={OIL_CATEGORY_POSTER.alt}
                  fallbackLabel="Bipin Petroleum Co. Jamnagar — Authorised Distributor"
                  className="w-full h-auto block rounded-[15px]"
                />
              </div>
            </figure>
          </div>
        )}

        {selectedCategory === 'brass-components' && (
          <div className="py-8 sm:py-10 border-b border-[#E7E0D5]">
            <figure className="max-w-[920px] mx-auto">
              <div className="overflow-hidden rounded-[15px] border border-[#E7E0D5] bg-white">
                <SafeImage
                  src={BRASS_CATEGORY_POSTER.src}
                  webpSrc={BRASS_CATEGORY_POSTER.webpSrc}
                  width={BRASS_CATEGORY_POSTER.width}
                  height={BRASS_CATEGORY_POSTER.height}
                  alt={BRASS_CATEGORY_POSTER.alt}
                  fallbackLabel="Stainless Steel Screws — SS 304 / SS 316"
                  className="w-full h-auto block rounded-[15px]"
                />
              </div>
            </figure>
          </div>
        )}

        {/* 2-Column Editorial Product Catalogue */}
        {filteredProducts.length === 0 ? (
          <div className="py-14 border-b border-[#E7E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-display text-[18px] font-semibold text-[#161513]">
                Brass Components
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#554F47]">
                Individual listings for Brass Components are currently being compiled.
                Contact our team directly to discuss requirements and supply availability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInquireProduct('Brass Components')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#1A1815] bg-white border border-[#C7B69B] hover:border-[#845F2B] hover:bg-[#845F2B] hover:text-white rounded-[6px] transition-colors duration-150 whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              <span>Inquire About Brass Components</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[340px]:grid-cols-2 border-b border-[#E7E0D5]">
            {filteredProducts.map((product, index) => {
              const isLeftColumn = index % 2 === 0;
              const isSecondRowOrLater = index >= 2;

              return (
                <article
                  key={product.id}
                  className={`py-5 sm:py-7 md:py-9 lg:py-10 flex flex-col md:flex-row items-start gap-3 sm:gap-4 md:gap-6 ${
                    index > 0 ? 'border-t border-[#EAE3D8]' : ''
                  } ${
                    isSecondRowOrLater
                      ? 'min-[340px]:border-t min-[340px]:border-[#EAE3D8]'
                      : 'min-[340px]:border-t-0'
                  } ${
                    isLeftColumn
                      ? 'min-[340px]:pr-3.5 sm:pr-6 md:pr-8 lg:pr-10 min-[340px]:border-r min-[340px]:border-[#EAE3D8]'
                      : 'min-[340px]:pl-3.5 sm:pl-6 md:pl-8 lg:pl-10'
                  }`}
                >
                  {/* Portrait Studio Product Visual */}
                  <div className="w-full md:w-[156px] lg:w-[184px] shrink-0">
                    <div className="aspect-[3/4] w-full bg-white border border-[#EFE9DF] rounded-[15px] p-1.5 sm:p-2.5 flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={product.image}
                        webpSrc={product.webpImage}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        alt={product.imageAlt}
                        fallbackLabel={product.name}
                        className="w-full h-full object-contain rounded-[15px]"
                      />
                    </div>
                  </div>

                  {/* Product Details & Direct Inquiry Link */}
                  <div className="flex-1 flex flex-col justify-between self-stretch min-w-0 w-full">
                    <div>
                      <h3 className="font-display text-[15px] sm:text-[18px] md:text-[20px] font-semibold text-[#161513] leading-[1.25]">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 sm:mt-2.5 text-[12.5px] sm:text-[14px] md:text-[14.5px] leading-[1.5] md:leading-[1.62] text-[#4B463F] line-clamp-3 md:line-clamp-none">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-3.5 sm:mt-5">
                      <button
                        type="button"
                        onClick={() => onInquireProduct(product.inquirySubject)}
                        className="group inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-[#845F2B] hover:text-[#61441A] transition-colors duration-150 cursor-pointer"
                      >
                        <span>
                          Request Quote
                          <span className="hidden sm:inline"> &amp; Details</span>
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
