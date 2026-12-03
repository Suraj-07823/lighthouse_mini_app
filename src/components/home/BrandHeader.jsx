import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Clock, ChevronRight, Ticket } from 'lucide-react';
import { DRAWER_LINKS, PARK_INFO, OFFICIAL_WEBSITE_URL } from '../../data/homepageData';

export default function BrandHeader({
  isDrawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  onTimingsClick,
}) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCloseDrawer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, onCloseDrawer]);

  return (
    <>
      <header className="sticky top-0 z-30 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EEF6FF]/95 backdrop-blur-md border-b border-[#DCE8F6]/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Official Lighthouse Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#075DE0]"
            aria-label="Lighthouse Waterpark & Resort Home"
          >
            <img
              src={PARK_INFO.logoSrc}
              alt="Lighthouse Waterpark & Resort"
              width={142}
              height={46}
              className="h-10 sm:h-11 w-auto object-contain rounded-lg"
            />
          </Link>

          {/* Desktop Navigation (visible lg+) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'Offers', to: '/offers' },
              { label: 'Tickets', to: '/tickets' },
              { label: 'Attractions', to: '/aqua-park' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'More', to: '/more' },
            ].map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#082B66] hover:bg-[#DDF1FF]'
                  }`}
                >
                  {active && (
                    <Motion.span
                      layoutId="desktopNavPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#075DE0] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onTimingsClick}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#DDF1FF] hover:bg-[#cbe7fd] text-[#082B66] text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#075DE0]" />
              Timings
            </button>

            <a
              href={OFFICIAL_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] text-[13px] font-bold shadow-[0_4px_12px_rgba(8,43,102,0.14)] transition-colors"
            >
              <Ticket className="w-4 h-4" />
              Book Tickets
            </a>

            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open menu"
              aria-expanded={isDrawerOpen}
              className="w-11 h-11 rounded-full bg-white text-[#082B66] flex items-center justify-center shadow-[0_4px_14px_rgba(8,43,102,0.12)] border border-[#DCE8F6]/80 hover:bg-[#DDF1FF]/60 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#082B66]/45 backdrop-blur-[2px]"
            onClick={onCloseDrawer}
          />
          <div className="relative z-10 w-[86%] max-w-[360px] h-full bg-[#F3F8FF] shadow-2xl flex flex-col overflow-hidden">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#DCE8F6]">
              <img
                src={PARK_INFO.logoSrc}
                alt="Lighthouse Waterpark & Resort"
                className="h-9 w-auto object-contain rounded-md"
              />
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-[#F3F8FF] text-[#082B66] flex items-center justify-center hover:bg-[#DDF1FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Official Website Booking CTA inside drawer */}
            <div className="px-4 pt-4">
              <a
                href={OFFICIAL_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onCloseDrawer}
                className="w-full py-3 px-4 rounded-full text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_18px_rgba(240,32,120,0.28)]"
                style={{ background: 'linear-gradient(90deg, #F02078 0%, #FF7A16 100%)' }}
              >
                <Ticket className="w-4 h-4" />
                Book Tickets on Website
              </a>
            </div>

            {/* Links list */}
            <nav aria-label="Menu drawer links" className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
              {DRAWER_LINKS.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onCloseDrawer}
                    className={`flex items-center justify-between px-4 py-3 rounded-[14px] text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#075DE0] text-white'
                        : 'bg-white text-[#082B66] hover:bg-[#DDF1FF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#587092]'}`} />
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  onCloseDrawer();
                  onTimingsClick();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-[14px] text-sm font-semibold bg-white text-[#082B66] hover:bg-[#DDF1FF] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F02078]" />
                  Park Timings
                </span>
                <ChevronRight className="w-4 h-4 text-[#587092]" />
              </button>
            </nav>

            {/* Footer info inside drawer */}
            <div className="p-4 bg-white border-t border-[#DCE8F6] space-y-2 text-xs text-[#587092]">
              <a
                href={PARK_INFO.phones[0].href}
                className="flex items-center gap-2 font-semibold text-[#082B66] hover:text-[#075DE0]"
              >
                <Phone className="w-4 h-4 text-[#075DE0]" />
                {PARK_INFO.phones[0].display}
              </a>
              <a
                href={PARK_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#587092] hover:text-[#075DE0]"
              >
                <MapPin className="w-4 h-4 text-[#F02078] shrink-0" />
                <span>{PARK_INFO.addressShort}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
