import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

interface NavbarProps {
  onBookConsultation: () => void;
}

export function FallingLeafMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M25.5 6.5C16.2 6.8 9.4 11.4 7.2 21.8C15.8 23.6 23.4 18.6 25.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 25.5C10.5 20.4 16.3 15.2 24.2 8.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14.2 17.6C16.2 17.8 18.4 17.4 20.1 16.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({ onBookConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'services', 'projects', 'process', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F2F0E8] border-b border-[#D8CEBD] text-[#292D29]'
            : 'bg-gradient-to-b from-[#1B2C24]/70 to-transparent text-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-heading text-sm sm:text-base font-medium tracking-tight"
          >
            <FallingLeafMark className="w-5 h-5 shrink-0" />
            <span>{BUSINESS_INFO.name}</span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#253C32]'
                        : 'text-[#525852] hover:text-[#292D29]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px transition-transform origin-left duration-200 ${
                      scrolled ? 'bg-[#253C32]' : 'bg-white'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA on desktop, menu button on mobile */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onBookConsultation}
              className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scrolled
                  ? 'bg-[#253C32] text-[#F2F0E8] hover:bg-[#1B2C24]'
                  : 'bg-[#F2F0E8] text-[#253C32] hover:bg-white'
              }`}
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
                scrolled ? 'text-[#292D29]' : 'text-white'
              }`}
            >
              <Menu className="w-6 h-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#1B2C24]/60"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="ml-auto h-full w-full max-w-sm bg-[#F2F0E8] text-[#292D29] flex flex-col justify-between p-6 border-l border-[#D8CEBD]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#D8CEBD]">
                <span className="inline-flex items-center gap-2 font-heading text-sm font-medium text-[#253C32] whitespace-nowrap">
                  <FallingLeafMark className="w-5 h-5" />
                  <span>{BUSINESS_INFO.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#292D29] hover:text-[#253C32] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="py-4 border-b border-[#D8CEBD]/70 font-serif text-2xl text-[#292D29] hover:text-[#253C32] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#D8CEBD] space-y-4">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onBookConsultation();
                }}
                className="w-full py-3.5 px-5 bg-[#253C32] text-[#F2F0E8] text-sm font-medium hover:bg-[#1B2C24] transition-colors cursor-pointer"
              >
                Book a Consultation
              </button>
              <div className="text-xs text-[#525852] space-y-1">
                <p>
                  {BUSINESS_INFO.contactName} ·{' '}
                  <a href={BUSINESS_INFO.phoneHref} className="underline text-[#292D29]">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>{BUSINESS_INFO.serviceArea}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
