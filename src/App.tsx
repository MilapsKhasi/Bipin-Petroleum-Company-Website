import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { ProductRangeSection } from './components/ProductRangeSection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { QualitySection } from './components/QualitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NAV_ITEMS, type ProductCategory } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [prefilledProduct, setPrefilledProduct] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      const heroEl = document.getElementById('home');
      const stickyOffset = 128;

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        // Keep Home highlighted whenever the hero section is still substantially visible
        if (window.scrollY < 40 || heroRect.bottom > stickyOffset + 120) {
          setActiveSection('home');
          return;
        }
      }

      // If scrolled to the very bottom of the page, highlight the last section (contact)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const scrollMarker = window.scrollY + stickyOffset + 60;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const scrollToContact = (productSubject?: string) => {
    if (productSubject) {
      setPrefilledProduct(productSubject);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1815]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#845F2B] focus:text-white focus:rounded-[4px] text-sm font-medium"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onRequestQuote={() => scrollToContact()}
        onMobileMenuChange={setIsMobileMenuOpen}
      />

      <div
        inert={isMobileMenuOpen}
        aria-hidden={isMobileMenuOpen || undefined}
        className={`flex-1 flex flex-col ${isMobileMenuOpen ? 'pointer-events-none select-none' : ''}`}
      >
        <main id="main-content" className="flex-1">
          <HeroSection />
          <TrustStrip />
          <AboutSection />
          <ProductRangeSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onInquireProduct={(subject) => scrollToContact(subject)}
          />
          <ApplicationsSection />
          <QualitySection />
          <ContactSection prefilledProduct={prefilledProduct} />
        </main>

        <Footer onSelectProductCategory={setSelectedCategory} />
      </div>
    </div>
  );
}
