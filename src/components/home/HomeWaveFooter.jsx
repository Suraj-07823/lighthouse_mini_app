import React from 'react';
import { Link } from 'react-router-dom';
import { PARK_INFO } from '../../data/homepageData';

export default function HomeWaveFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 sm:mt-10 relative overflow-hidden">
      {/* Gentle ocean-blue to deep-navy wave transition */}
      <div className="w-full overflow-hidden leading-none text-[#063B70]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          fill="none"
          className="block w-full h-6 sm:h-10"
        >
          <path
            d="M0 22C240 46 480 4 720 24C960 44 1200 10 1440 26V48H0V22Z"
            fill="#20A9E8"
            fillOpacity="0.22"
          />
          <path
            d="M0 30C280 48 560 10 840 26C1120 42 1280 16 1440 28V48H0V30Z"
            fill="#063B70"
          />
        </svg>
      </div>

      {/* pb-24 keeps footer content clear of the fixed mobile BottomNav */}
      <div className="-mt-px bg-[#063B70] text-white px-4 sm:px-6 pt-4 pb-24 lg:pb-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={PARK_INFO.logoSrc}
              alt="Lighthouse Waterpark & Resort"
              className="h-9 sm:h-10 w-auto object-contain rounded-lg bg-white p-0.5"
            />
            <div className="hidden sm:block h-7 w-px bg-white/25" aria-hidden="true" />
            <div className="text-left">
              <p className="font-heading font-semibold text-sm sm:text-base text-white">
                {PARK_INFO.tagline}
              </p>
              <span
                aria-hidden="true"
                className="block h-[2.5px] w-24 bg-[#FFD600] rounded-full mt-1"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] text-white/80">
            <Link to="/top-attractions" className="hover:text-[#FFD600] transition-colors">
              Attractions
            </Link>
            <Link to="/location" className="hover:text-[#FFD600] transition-colors">
              Location
            </Link>
            <Link to="/faq" className="hover:text-[#FFD600] transition-colors">
              FAQ
            </Link>
            <Link to="/book?type=General+Enquiry" className="hover:text-[#FFD600] transition-colors">
              General Enquiry
            </Link>
          </div>
        </div>

        <p className="max-w-[1200px] mx-auto text-center sm:text-left text-[11px] text-white/60 mt-4 pt-3 border-t border-white/10">
          &copy; {currentYear} Lighthouse Waterpark &amp; Resort, {PARK_INFO.addressLine}.
        </p>
      </div>
    </footer>
  );
}
