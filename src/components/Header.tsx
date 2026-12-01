import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Menu, X } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onRequestQuote: () => void;
  onMobileMenuChange?: (isOpen: boolean) => void;
}

export function Header({
  activeSection,
  onRequestQuote,
  onMobileMenuChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    document.body.style.overflow = '';
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    onMobileMenuChange?.(mobileMenuOpen);
  }, [mobileMenuOpen, onMobileMenuChange]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    const desktopMediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMobileMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopMediaQuery.addEventListener('change', handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopMediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    closeMobileMenu();
  };

  return (
    <>
      {/* Inactive blurred backdrop behind the sticky header & mobile menu */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 lg:hidden bg-[#161411]/45 backdrop-blur-[6px]"
        />
      )}

      <header
        className={`sticky top-0 z-50 transition-shadow duration-150 ${
          mobileMenuOpen
            ? 'shadow-[0_12px_32px_rgba(22,20,17,0.18)] lg:shadow-[0_1px_0_rgba(231,224,213,0.9)]'
            : 'shadow-[0_1px_0_rgba(231,224,213,0.9)]'
        }`}
      >
        {/* A. Slim Corporate Information Strip (frozen together with the main header) */}
        <div className="bg-[#7C5A27] text-[#F9F5EE] border-b border-[#694B1F]">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs">
            <div className="flex items-center gap-2 font-medium tracking-[0.01em]">
              <span>A Member of {COMPANY_INFO.parentGroup}</span>
            </div>

            <div className="hidden sm:flex items-center gap-5 text-[#F4ECE0]">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-150 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#DFC49B]" strokeWidth={1.6} aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <span className="text-[#B5925E]" aria-hidden="true">|</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-150 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#DFC49B]" strokeWidth={1.6} aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <span className="hidden lg:inline text-[#B5925E]" aria-hidden="true">|</span>
              <span
                className="hidden lg:inline-flex items-center gap-1.5 text-[#E8D9C0] whitespace-nowrap"
                title="Placeholder until verified business address is confirmed"
              >
                <MapPin className="w-3.5 h-3.5 text-[#DFC49B]" strokeWidth={1.6} aria-hidden="true" />
                <span>{COMPANY_INFO.locationPlaceholder}</span>
              </span>
            </div>

            <a
              href={COMPANY_INFO.phoneHref}
              className="sm:hidden inline-flex items-center gap-1 text-[#F9F5EE] hover:text-white tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#DFC49B]" strokeWidth={1.75} aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* B. Main White Corporate Header & Navigation */}
        <div
          className={`border-b border-[#E7E0D5] ${
            mobileMenuOpen ? 'bg-white' : 'bg-white/98 backdrop-blur-[2px]'
          }`}
        >
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
            {/* Primary Operating Brand & Parent Association */}
            <a
              href="#home"
              onClick={handleNavClick}
              className="flex items-center gap-3 shrink-0 group focus-visible:rounded-[4px]"
              aria-label={`${COMPANY_INFO.brandName} — ${COMPANY_INFO.parentGroup}`}
            >
              <BrandMark size={40} variant="light" />
              <div className="flex items-center gap-3.5">
                <div className="leading-none">
                  <span className="block font-display text-[15px] sm:text-[16px] font-bold tracking-[0.03em] text-[#161513] whitespace-nowrap">
                    {COMPANY_INFO.brandPrimary}
                  </span>
                  <span className="block mt-1 text-[10px] font-medium tracking-[0.22em] text-[#6E685F] whitespace-nowrap">
                    {COMPANY_INFO.brandSecondary}
                  </span>
                </div>

                <span
                  className="hidden xl:block h-7 w-px bg-[#DFD7CA]"
                  aria-hidden="true"
                />
                <div className="hidden xl:block leading-none">
                  <span className="block font-display text-[11px] font-semibold tracking-[0.06em] text-[#4B463F] whitespace-nowrap">
                    {COMPANY_INFO.parentShort}
                  </span>
                  <span className="block mt-0.5 text-[9.5px] tracking-[0.08em] text-[#847C71] whitespace-nowrap">
                    {COMPANY_INFO.parentSub}
                  </span>
                </div>
              </div>
            </a>

            {/* Primary Single-Line Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-2 text-[14px] rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#F6F1E8] text-[#845F2B] font-semibold'
                        : 'text-[#3A3631] font-medium hover:text-[#845F2B] hover:bg-[#FAF7F1]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-2 right-2 bottom-0 h-[2px] bg-[#845F2B] transition-opacity duration-150 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </nav>

            {/* Primary Action & Mobile Drawer Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  onRequestQuote();
                }}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-[13.5px] font-medium text-[#1A1815] bg-white border border-[#845F2B] rounded-[6px] hover:bg-[#845F2B] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request a Quote
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-panel"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border transition-colors duration-150 cursor-pointer ${
                  mobileMenuOpen
                    ? 'border-[#845F2B] bg-[#FAF6EF] text-[#845F2B]'
                    : 'border-[#E5DED3] text-[#1A1815] hover:border-[#845F2B] hover:text-[#845F2B]'
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel (elevated directly beneath the highlighted header) */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-panel"
            className="lg:hidden absolute inset-x-0 top-full bg-white border-b border-[#DED5C7] shadow-[0_18px_40px_rgba(22,20,17,0.22)] max-h-[calc(100dvh-100%)] overflow-y-auto"
          >
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-4 space-y-4">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F0EAE0]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleNavClick}
                      className={`py-3 text-[15px] font-medium flex items-center justify-between transition-colors ${
                        isActive ? 'text-[#845F2B] font-semibold' : 'text-[#1F1D1A] hover:text-[#845F2B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-medium text-[#845F2B]">Current</span>
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[#E7E0D5] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    onRequestQuote();
                  }}
                  className="w-full py-3 px-4 text-sm font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] rounded-[6px] transition-colors duration-150 cursor-pointer"
                >
                  Request a Quote
                </button>

                <div className="flex flex-col gap-2 text-xs text-[#5E584F] pt-1">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#845F2B]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#845F2B]" strokeWidth={1.6} aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-[#845F2B] tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#845F2B]" strokeWidth={1.6} aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
