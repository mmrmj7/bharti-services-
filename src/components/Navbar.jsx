import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, CalendarCheck } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, NAV_LINKS } from '../data/siteData';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(`#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E2E9F1] bg-white/95 py-3 shadow-sm backdrop-blur-md'
          : 'bg-[#061428]/75 py-4 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo variant={scrolled ? 'light' : 'dark'} />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? isActive
                      ? 'bg-[#E8F5FE] text-[#0284C7]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
                    : isActive
                      ? 'bg-white/15 text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
              scrolled
                ? 'text-[#0B1F3A] hover:text-[#0EA5E9]'
                : 'text-white hover:text-[#38BDF8]'
            }`}
          >
            <PhoneCall className="h-4 w-4 text-[#0EA5E9]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
          <button
            onClick={() => onBookClick()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0EA5E9]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-lg hover:shadow-[#0EA5E9]/30 active:translate-y-0"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Service
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            aria-label="Call Bharti Services"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9] transition hover:bg-[#0EA5E9] hover:text-white"
          >
            <PhoneCall className="h-4 w-4" />
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition ${
              scrolled
                ? 'border border-slate-200 text-[#0B1F3A] hover:bg-slate-100'
                : 'border border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-[#E2E9F1] bg-white px-4 pb-5 pt-3 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#E8F5FE] text-[#0284C7]'
                      : 'text-[#0B1F3A] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#0B1F3A]/15 py-2.5 text-sm font-semibold text-[#0B1F3A] transition hover:bg-slate-50"
            >
              <PhoneCall className="h-4 w-4 text-[#0EA5E9]" />
              Call {COMPANY_INFO.phoneDisplay}
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] py-3 text-sm font-semibold text-white shadow-md shadow-[#0EA5E9]/25 transition hover:bg-[#0284C7]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Service
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
