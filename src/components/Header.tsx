import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Settings,
} from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import type { AuthModalMode } from './AuthModal';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onRequestQuote: () => void;
  onOpenAuth: (mode: AuthModalMode) => void;
  onMobileMenuChange?: (isOpen: boolean) => void;
}

export function Header({
  activeSection,
  onRequestQuote,
  onOpenAuth,
  onMobileMenuChange,
}: HeaderProps) {
  const { user, loading: authLoading, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  const userMetadata = user?.user_metadata as
    | { full_name?: string; company_name?: string }
    | undefined;
  const displayName =
    (typeof userMetadata?.full_name === 'string' && userMetadata.full_name.trim()) ||
    user?.email?.split('@')[0] ||
    'Account';
  const userInitial = displayName.charAt(0).toUpperCase();

  const closeMobileMenu = () => {
    document.body.style.overflow = '';
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    onMobileMenuChange?.(mobileMenuOpen);
  }, [mobileMenuOpen, onMobileMenuChange]);

  useEffect(() => {
    if (!accountMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [accountMenuOpen]);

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

  const handleSignOut = async () => {
    setAccountMenuOpen(false);
    closeMobileMenu();
    await signOut();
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
              <span className="hidden lg:inline-flex items-center gap-1.5 text-[#E8D9C0] whitespace-nowrap">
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
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-6">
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
              className="hidden lg:flex items-center gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3 py-2 text-[14px] rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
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

            {/* Primary Actions: Account / Sign In, Request a Quote & Mobile Drawer Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* Desktop Account / Sign In Control */}
              {!authLoading &&
                (user ? (
                  <div ref={accountMenuRef} className="relative hidden sm:block">
                    <button
                      type="button"
                      onClick={() => setAccountMenuOpen((prev) => !prev)}
                      aria-expanded={accountMenuOpen}
                      aria-haspopup="menu"
                      className="inline-flex items-center gap-2 px-3 py-2 text-[13.5px] font-medium text-[#1A1815] bg-[#FAF8F4] hover:bg-[#F3ECE0] border border-[#E2D9CB] rounded-[6px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-[#845F2B] text-white text-[11.5px] font-semibold inline-flex items-center justify-center shrink-0"
                      >
                        {userInitial}
                      </span>
                      <span className="max-w-[110px] truncate">{displayName}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#6E685F] transition-transform duration-150 ${
                          accountMenuOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>

                    {accountMenuOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-60 bg-white border border-[#DED5C7] rounded-[8px] shadow-[0_14px_34px_rgba(22,20,17,0.16)] py-1.5 z-50"
                      >
                        <div className="px-3.5 py-2.5 border-b border-[#EFE9DF]">
                          <p className="text-[13px] font-semibold text-[#161513] truncate">
                            {displayName}
                          </p>
                          <p className="text-[12px] text-[#6E685F] truncate">
                            {user.email}
                          </p>
                        </div>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            onOpenAuth('account');
                          }}
                          className="w-full px-3.5 py-2.5 text-left text-[13.5px] text-[#2A2723] hover:bg-[#FAF7F1] hover:text-[#845F2B] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <Settings className="w-4 h-4 text-[#845F2B]" strokeWidth={1.65} aria-hidden="true" />
                          <span>Account Settings</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleSignOut}
                          className="w-full px-3.5 py-2.5 text-left text-[13.5px] text-[#2A2723] hover:bg-[#FAF7F1] hover:text-[#845F2B] flex items-center gap-2.5 transition-colors border-t border-[#F2ECE2] cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 text-[#845F2B]" strokeWidth={1.65} aria-hidden="true" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signin')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium text-[#3A3631] hover:text-[#845F2B] hover:bg-[#FAF7F1] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#845F2B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Sign In</span>
                  </button>
                ))}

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
                {/* Mobile Client Account / Sign In Block */}
                {!authLoading &&
                  (user ? (
                    <div className="p-3 rounded-[6px] bg-[#FAF8F4] border border-[#E7E0D5] space-y-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-full bg-[#845F2B] text-white text-[12.5px] font-semibold inline-flex items-center justify-center shrink-0"
                        >
                          {userInitial}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#161513] truncate">
                            {displayName}
                          </p>
                          <p className="text-[12px] text-[#6E685F] truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            closeMobileMenu();
                            onOpenAuth('account');
                          }}
                          className="py-2 px-3 text-[13px] font-medium text-[#1A1815] bg-white border border-[#D7CFC2] hover:border-[#845F2B] rounded-[5px] transition-colors cursor-pointer"
                        >
                          Account
                        </button>
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="py-2 px-3 text-[13px] font-medium text-[#1A1815] bg-white border border-[#D7CFC2] hover:border-[#845F2B] rounded-[5px] transition-colors cursor-pointer"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        closeMobileMenu();
                        onOpenAuth('signin');
                      }}
                      className="w-full py-2.5 px-4 text-sm font-medium text-[#1A1815] bg-white hover:bg-[#FAF7F1] border border-[#845F2B] rounded-[6px] transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#845F2B]" strokeWidth={1.75} aria-hidden="true" />
                      <span>Client Sign In</span>
                    </button>
                  ))}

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
