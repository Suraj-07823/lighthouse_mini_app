import React from 'react';
import { Link } from 'react-router-dom';
import { PARK_INFO } from '../../data/homepageData';

export default function HomeWaveFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-7 sm:mt-10 relative overflow-hidden">
      {/* Subtle aqua-blue wave transition */}
      <div className="w-full overflow-hidden leading-none text-[#082B66]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 54"
          preserveAspectRatio="none"
          fill="none"
          className="block w-full h-7 sm:h-11"
        >
          <path
            d="M0 24C240 52 480 4 720 26C960 48 1200 10 1440 28V54H0V24Z"
            fill="#087BEE"
            fillOpacity="0.22"
          />
          <path
            d="M0 32C280 54 560 10 840 28C1120 46 1280 18 1440 30V54H0V32Z"
            fill="#082B66"
          />
        </svg>
      </div>

      {/* Navy Wave Brand Sign-off (pb-24 keeps content clear of fixed bottom nav on mobile/tablet) */}
      <div className="-mt-px bg-[#082B66] text-white px-4 sm:px-6 pt-4 pb-24 lg:pb-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={PARK_INFO.logoSrc}
              alt="Lighthouse Waterpark & Resort"
              className="h-9 sm:h-10 w-auto object-contain rounded-lg bg-white p-0.5"
            />
            <div className="hidden sm:block h-8 w-px bg-white/25" aria-hidden="true" />
            <div className="text-left">
              <p className="font-heading font-semibold text-sm sm:text-base text-white">
                {PARK_INFO.tagline}
              </p>
              <span
                aria-hidden="true"
                className="block h-[2.5px] w-28 bg-[#FFD21A] rounded-full mt-1"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] text-white/80">
            <Link to="/rules" className="hover:text-[#FFD21A] transition-colors">
              Rules
            </Link>
            <Link to="/faq" className="hover:text-[#FFD21A] transition-colors">
              FAQ
            </Link>
            <Link to="/cancellation-policy" className="hover:text-[#FFD21A] transition-colors">
              Cancellation Policy
            </Link>
            <Link to="/contact" className="hover:text-[#FFD21A] transition-colors">
              Contact
            </Link>
          </div>
        </div>

        <p className="max-w-[1200px] mx-auto text-center sm:text-left text-[11px] text-white/60 mt-4 pt-3 border-t border-white/10">
          &copy; {currentYear} Lighthouse Waterpark &amp; Resort, NH 44, Mansar, Nagpur.
        </p>
      </div>
    </footer>
  );
}
