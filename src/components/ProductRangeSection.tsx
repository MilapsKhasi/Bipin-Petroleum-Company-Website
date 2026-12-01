import { ArrowRight } from 'lucide-react';
import {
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
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#E7E0D5]">
            {filteredProducts.map((product, index) => {
              const isLeftColumn = index % 2 === 0;
              const isSecondRowOrLater = index >= 2;

              return (
                <article
                  key={product.id}
                  className={`py-8 sm:py-10 flex flex-col sm:flex-row items-start gap-6 ${
                    index > 0 ? 'border-t border-[#EAE3D8]' : ''
                  } ${
                    isSecondRowOrLater ? 'md:border-t md:border-[#EAE3D8]' : 'md:border-t-0'
                  } ${
                    isLeftColumn
                      ? 'md:pr-8 lg:pr-10 md:border-r md:border-[#EAE3D8]'
                      : 'md:pl-8 lg:pl-10'
                  }`}
                >
                  {/* Portrait Studio Product Visual */}
                  <div className="w-full sm:w-[164px] lg:w-[184px] shrink-0">
                    <div className="aspect-[3/4] w-full bg-white border border-[#EFE9DF] rounded-[15px] p-2.5 flex items-center justify-center overflow-hidden">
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
                  <div className="flex-1 flex flex-col justify-between self-stretch min-w-0">
                    <div>
                      <p className="text-[12px] font-medium text-[#845F2B]">
                        {product.categoryLabel}
                      </p>
                      <h3 className="mt-1 font-display text-[20px] font-semibold text-[#161513] leading-[1.25]">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#4B463F]">
                        {product.shortDescription}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-[#EFE9DF]">
                        <p className="text-[12px] text-[#7A7368]">Typical Application</p>
                        <p className="mt-0.5 text-[13.5px] font-medium text-[#1F1D1A]">
                          {product.application}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onInquireProduct(product.inquirySubject)}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#845F2B] hover:text-[#61441A] transition-colors duration-150 cursor-pointer"
                      >
                        <span>Request Quote &amp; Details</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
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

        {/* Quiet Bulk Inquiry Line */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] text-[#665F56]">
          <p>
            Looking for commercial pack sizes, grade suitability, or recurring workshop
            supply?
          </p>
          <a
            href="#contact"
            className="font-medium text-[#1A1815] underline decoration-[#C7B69B] underline-offset-4 hover:text-[#845F2B] hover:decoration-[#845F2B] transition-colors whitespace-nowrap shrink-0"
          >
            Contact our sales desk
          </a>
        </div>
      </div>
    </section>
  );
}
