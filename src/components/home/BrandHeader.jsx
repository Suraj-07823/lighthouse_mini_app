import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Clock, ChevronRight, Calendar } from 'lucide-react';
import { DRAWER_LINKS, PARK_INFO } from '../../data/homepageData';

const DESKTOP_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Top Attractions', to: '/top-attractions' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Location', to: '/location' },
  { label: 'More', to: '/more' },
];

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
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#D6EAF8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[60px] sm:h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Official Lighthouse Logo — aspect ratio strictly preserved */}
          <Link
            to="/"
            className="flex items-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#087FC5]"
            aria-label="Lighthouse Waterpark & Resort Home"
          >
            <img
              src={PARK_INFO.logoSrc}
              alt="Lighthouse Waterpark & Resort"
              width={148}
              height={48}
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (visible lg+) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {DESKTOP_NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#063B70] hover:bg-[#EAF6FF]'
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
                      className="absolute inset-0 rounded-full bg-[#087FC5] shadow-xs"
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
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EAF6FF] hover:bg-[#d8efff] text-[#063B70] text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#087FC5]" />
              Timings
            </button>

            <Link
              to="/book"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] text-[13px] font-heading font-bold shadow-[0_4px_12px_rgba(6,59,112,0.14)] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </Link>

            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open menu"
              aria-expanded={isDrawerOpen}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#063B70] flex items-center justify-center shadow-[0_4px_14px_rgba(6,59,112,0.12)] border border-[#D6EAF8] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={2.3} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Secondary Navigation Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#063B70]/45 backdrop-blur-[2px]"
            onClick={onCloseDrawer}
          />
          <div className="relative z-10 w-[86%] max-w-[360px] h-full bg-[#EAF6FF] shadow-2xl flex flex-col overflow-hidden">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#D6EAF8]">
              <img
                src={PARK_INFO.logoSrc}
                alt="Lighthouse Waterpark & Resort"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center hover:bg-[#d8efff] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Book Online CTA inside drawer */}
            <div className="px-4 pt-4">
              <Link
                to="/book"
                onClick={onCloseDrawer}
                className="w-full py-3 px-4 rounded-full bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(6,59,112,0.14)] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Online / Enquire Now
              </Link>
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
                        ? 'bg-[#087FC5] text-white'
                        : 'bg-white text-[#063B70] hover:bg-[#dff1ff]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#66839D]'}`} />
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  onCloseDrawer();
                  onTimingsClick();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-[14px] text-sm font-semibold bg-white text-[#063B70] hover:bg-[#dff1ff] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#087FC5]" />
                  Park Timings ({PARK_INFO.parkHoursSummary})
                </span>
                <ChevronRight className="w-4 h-4 text-[#66839D]" />
              </button>
            </nav>

            {/* Footer info inside drawer */}
            <div className="p-4 bg-white border-t border-[#D6EAF8] space-y-2 text-xs text-[#66839D]">
              <a
                href={PARK_INFO.phones[0].href}
                className="flex items-center gap-2 font-semibold text-[#063B70] hover:text-[#087FC5]"
              >
                <Phone className="w-4 h-4 text-[#087FC5]" />
                {PARK_INFO.phones[0].display}
              </a>
              <Link
                to="/location"
                onClick={onCloseDrawer}
                className="flex items-center gap-2 text-[#66839D] hover:text-[#087FC5]"
              >
                <MapPin className="w-4 h-4 text-[#087FC5] shrink-0" />
                <span>{PARK_INFO.addressLine}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
