import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  brandName: string;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ brandName, activeSection, onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const nameParts = brandName.trim().split(/\s+/);
  const firstWord = nameParts[0] || 'ESTIAK';
  const restWords = nameParts.slice(1).join(' ');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#090807]/92 backdrop-blur-md border-b border-white/[0.08] py-3.5'
          : 'bg-gradient-to-b from-[#090807]/85 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Geometric EH Monogram + ESTIAK HASAN wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label={`${brandName} Home`}
          className="flex items-center gap-3.5 text-left transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
        >
          <svg
            width="28"
            height="22"
            viewBox="0 0 36 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M2 4H14M2 14H12M2 24H14M2 4V24"
              stroke="#F8F4F0"
              strokeWidth="2.6"
              strokeLinecap="square"
            />
            <path
              d="M20 4V24M33 4V24M20 14H33"
              stroke="#FF6B24"
              strokeWidth="2.6"
              strokeLinecap="square"
            />
          </svg>
          <span className="h-5 w-px bg-white/20" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em]">
            <span className="text-[#F8F4F0]">{firstWord}</span>
            {restWords && <span className="ml-1.5 text-[#FF6B24]">{restWords}</span>}
          </span>
        </button>

        {/* Zone 2: Clean Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24] ${
                  isActive ? 'text-[#FF6B24]' : 'text-[#E0D7D0] hover:text-[#F8F4F0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF6B24]"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Pill Action CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            data-cursor-label="BOOK SHOOT"
            className="cursor-target hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold text-[#090807] transition-all duration-200 hover:bg-[#ff7d3f] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F4F0]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] bg-[#15100E]/85 text-[#F8F4F0] transition-colors hover:border-[#FF6B24]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/[0.09] bg-[#090807]/98 px-6 pb-6 pt-4 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] items-center justify-between border-b border-white/[0.06] text-left text-base font-medium transition-colors ${
                      isActive ? 'text-[#FF6B24]' : 'text-[#F8F4F0] hover:text-[#FF6B24]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B24] px-5 py-3 text-xs font-semibold text-[#090807]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
