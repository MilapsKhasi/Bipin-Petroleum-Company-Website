import { COMPANY_INFO, NAV_ITEMS, type ProductCategory } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectProductCategory: (category: ProductCategory) => void;
}

const FOOTER_PRODUCTS: { label: string; category: ProductCategory }[] = [
  { label: 'All Products', category: 'all' },
  { label: 'Oil Products', category: 'oil-products' },
  { label: 'Brass Components', category: 'brass-components' },
];

export function Footer({ onSelectProductCategory }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#211C16] text-[#DFD8CE] border-t border-[#362E24]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Operating Brand & Parent Association */}
          <div className="lg:col-span-4 space-y-3.5">
            <a href="#home" className="inline-flex items-center gap-3">
              <BrandMark size={36} variant="dark" />
              <div className="leading-none">
                <span className="block font-display text-[15px] font-bold tracking-[0.03em] text-[#FAF6EF]">
                  {COMPANY_INFO.brandPrimary}
                </span>
                <span className="block mt-1 text-[10px] font-medium tracking-[0.22em] text-[#B8AE9E]">
                  {COMPANY_INFO.brandSecondary}
                </span>
              </div>
            </a>

            <p className="text-[13px] font-medium text-[#D2B07A]">
              A Member of {COMPANY_INFO.parentGroup}
            </p>

            <p className="text-[13.5px] leading-[1.65] text-[#B5ADA1] max-w-[34ch]">
              {COMPANY_INFO.industrySummary}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[13px] font-semibold text-[#FAF6EF]">
              Navigation
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#C2BBB0] hover:text-[#FAF6EF] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-semibold text-[#FAF6EF]">
              Products
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13.5px]">
              {FOOTER_PRODUCTS.map((item) => (
                <li key={item.label}>
                  <a
                    href="#products"
                    onClick={() => onSelectProductCategory(item.category)}
                    className="text-[#C2BBB0] hover:text-[#FAF6EF] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-semibold text-[#FAF6EF]">
              Contact
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#C2BBB0]">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#FAF6EF] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-[#FAF6EF] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8BA87] hover:text-[#FAF6EF] transition-colors"
                >
                  WhatsApp Inquiry
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8BA87] hover:text-[#FAF6EF] transition-colors"
                >
                  LinkedIn Profile
                </a>
              </li>
              <li className="text-[#C2BBB0] leading-[1.6] pt-1">
                {COMPANY_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-10 pt-5 border-t border-[#342C23] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#9A9185]">
          <p>
            © {currentYear} {COMPANY_INFO.brandName}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.parentGroup}</p>
        </div>
      </div>
    </footer>
  );
}
