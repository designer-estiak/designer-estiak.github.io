import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { TargetCursor } from '../../components/animations/TargetCursor';
import { Preloader } from '../../components/animations/Preloader';
import { smoothScrollTo } from '../../components/animations/SmoothScroll';
import { Footer } from '../../components/common/Footer';
import { Hero } from '../../components/hero/Hero';
import { Navbar } from '../../components/navigation/Navbar';
import { AboutSection } from '../../sections/About/AboutSection';
import { ContactSection } from '../../sections/Contact/ContactSection';
import { PortfolioSection } from '../../sections/Portfolio/PortfolioSection';
import { ProcessSection } from '../../sections/Process/ProcessSection';
import { ProductsSection } from '../../sections/Products/ProductsSection';
import { ServicesSection } from '../../sections/Services/ServicesSection';
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection';

const SECTION_IDS = ['home', 'about', 'services', 'portfolio', 'products', 'process', 'contact'];

export function HomePage() {
  const { data, isDraftPreview, resetToPublished } = usePortfolio();
  const [activeSection, setActiveSection] = useState('home');
  const [contactSubject, setContactSubject] = useState('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      smoothScrollTo(el);
      setActiveSection(sectionId);
    }
  }, []);

  const handleCollaborate = useCallback(
    (subject?: string) => {
      if (subject) {
        setContactSubject(subject);
      }
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const onScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#090807] text-[#F8F4F0]">
      <Preloader enabled={data.website.showPreloader} brandName={data.profile.brandName} />
      <TargetCursor
        spinDuration={2.2}
        hoverDuration={0.2}
        parallaxOn
        hideDefaultCursor
        cursorColor="#F8F4F0"
        cursorColorOnTarget="#FF6B24"
        blendMode="normal"
      />

      {isDraftPreview && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 border border-[#FF6B24]/50 bg-[#15100E]/95 px-4 py-2.5 text-xs text-[#F8F4F0] backdrop-blur-md">
          <span>Draft Preview Mode</span>
          <Link to="/admin" className="font-semibold text-[#FF6B24] underline">
            Return to Admin
          </Link>
          <button
            type="button"
            onClick={() => void resetToPublished()}
            className="text-[#A69A92] hover:text-[#F8F4F0]"
          >
            Reset
          </button>
        </div>
      )}

      <Navbar
        brandName={data.profile.brandName}
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
      />

      <main>
        <Hero
          profile={data.profile}
          onExploreWork={() => scrollToSection('portfolio')}
          onCollaborate={() => handleCollaborate('Creative Collaboration Inquiry')}
        />

        <AboutSection about={data.about} />

        <ServicesSection
          services={data.services}
          onInquireService={(title) => handleCollaborate(`Service Inquiry: ${title}`)}
        />

        <PortfolioSection
          projects={data.projects}
          gallery={data.gallery}
          onCollaborate={(subject) => handleCollaborate(subject)}
        />

        <ProductsSection
          products={data.products}
          contact={data.contact}
          visible={data.website.showProductsSection}
        />

        <ProcessSection
          steps={data.process}
          visible={data.website.showProcessSection}
        />

        <TestimonialsSection
          testimonials={data.testimonials}
          visible={data.website.showTestimonialsSection}
        />

        <ContactSection
          contact={data.contact}
          socialLinks={data.socialLinks}
          preselectedSubject={contactSubject}
        />
      </main>

      <Footer
        brandName={data.profile.brandName}
        contact={data.contact}
        socialLinks={data.socialLinks}
        website={data.website}
        onNavigateSection={scrollToSection}
      />
    </div>
  );
}
