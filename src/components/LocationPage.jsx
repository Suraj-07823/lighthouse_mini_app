import React from 'react';
import { MapPin, ArrowRight, Phone, MessageCircle, Building2, Car, Navigation } from 'lucide-react';
import PageHero from './home/PageHero';
import { PARK_INFO } from '../data/homepageData';

export default function LocationPage() {
  return (
    <>
      <PageHero
        ariaLabel="Location and directions to Lighthouse Waterpark"
        image="/assets/Resort/images/Resort.webp"
        imageAlt="Lighthouse Waterpark & Resort entrance and pool area"
        imagePosition="center center"
        iconSlot={<MapPin className="w-7 h-7 stroke-[2.2]" />}
        titleLine1="Location &"
        titleAccent="Directions"
        heightClass="h-[180px] sm:h-[224px]"
        centered
      />

      <section
        aria-label="Park address and Google Maps directions"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-4 relative z-20"
      >
        <div className="max-w-[760px] mx-auto bg-white rounded-[22px] p-4 sm:p-6 shadow-[0_10px_28px_rgba(6,59,112,0.10)] border border-[#D6EAF8]">
          {/* Verified Address Block */}
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-full bg-[#EAF6FF] text-[#087FC5] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-heading font-extrabold text-[17px] sm:text-[20px] text-[#063B70] leading-tight">
                {PARK_INFO.brandName} Waterpark &amp; Resort
              </h2>
              <p className="font-heading font-semibold text-[13.5px] sm:text-[15px] text-[#087FC5] mt-0.5">
                {PARK_INFO.addressFull}
              </p>
              <p className="text-[12.5px] sm:text-[13.5px] text-[#66839D] mt-1.5 flex items-start gap-1.5 leading-snug">
                <Car className="w-4 h-4 text-[#087FC5] shrink-0 mt-0.5" />
                <span>{PARK_INFO.distanceNote}</span>
              </p>
            </div>
          </div>

          {/* Crisp Light Map Preview Card (reliable across all browsers, links to verified Google Maps destination) */}
          <a
            href={PARK_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Preview location map and open Lighthouse Waterpark & Resort on Google Maps"
            className="group relative mt-4 block rounded-[16px] overflow-hidden border border-[#D6EAF8] bg-[#EEF6EC] aspect-[16/9] sm:aspect-[16/8]"
          >
            {/* Light pastel map grid & NH 44 route illustration */}
            <svg
              viewBox="0 0 600 280"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full"
            >
              <rect width="600" height="280" fill="#EDF6EB" />
              <path d="M0 95 Q180 85 320 130 T600 105" stroke="#FFFFFF" strokeWidth="14" fill="none" />
              <path d="M0 95 Q180 85 320 130 T600 105" stroke="#FCE39C" strokeWidth="7" fill="none" />
              <path d="M120 0 L210 280" stroke="#FFFFFF" strokeWidth="10" fill="none" />
              <path d="M410 0 L355 280" stroke="#FFFFFF" strokeWidth="9" fill="none" />
              <path d="M40 215 Q260 190 560 230" stroke="#FFFFFF" strokeWidth="8" fill="none" />
              <ellipse cx="475" cy="180" rx="68" ry="38" fill="#C7E7FA" />
              <rect x="42" y="28" width="96" height="44" rx="10" fill="#DDEED8" />
              <rect x="470" y="34" width="88" height="50" rx="10" fill="#DDEED8" />
            </svg>

            {/* NH 44 highway chip */}
            <span className="relative z-10 inline-flex items-center gap-1.5 m-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-heading font-bold text-[#063B70] border border-[#D6EAF8] shadow-xs">
              <Navigation className="w-3 h-3 text-[#087FC5]" />
              NH 44 &middot; Mansar
            </span>

            {/* Center Verified Destination Pin */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
              <div className="relative flex flex-col items-center">
                <span className="bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-[12px] shadow-md border border-[#D6EAF8] mb-1.5">
                  <span className="block font-heading font-extrabold text-[12px] sm:text-[13px] text-[#063B70] leading-tight">
                    Lighthouse Waterpark &amp; Resort
                  </span>
                  <span className="block text-[10.5px] font-medium text-[#66839D]">
                    {PARK_INFO.geo.lat.toFixed(4)}&deg; N, {PARK_INFO.geo.lng.toFixed(4)}&deg; E
                  </span>
                </span>
                <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white flex items-center justify-center shadow-[0_6px_14px_rgba(225,29,72,0.35)] ring-4 ring-white group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </span>
              </div>
            </div>
          </a>

          {/* Open in Google Maps CTA */}
          <div className="mt-4">
            <a
              href={PARK_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 min-h-[48px] rounded-full bg-[#EAF6FF] hover:bg-[#d7ecfd] border border-[#20A9E8]/50 text-[#063B70] font-heading font-bold text-[13.5px] sm:text-[14.5px] flex items-center justify-center gap-2 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowRight className="w-4 h-4 stroke-[2.3]" />
            </a>
          </div>
        </div>

        {/* Corporate Office & Quick Contact Help Card */}
        <div className="max-w-[760px] mx-auto mt-4 bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_20px_rgba(6,59,112,0.07)] border border-[#D6EAF8] space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#087FC5] flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-heading font-bold text-sm text-[#063B70]">Corporate Office (Nagpur)</h3>
              <p className="text-xs sm:text-[13px] text-[#66839D] mt-0.5 leading-snug">
                {PARK_INFO.corporateOffice}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#EAF6FF]">
            <a
              href={PARK_INFO.phones[0].href}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-full bg-[#087FC5] hover:bg-[#076fae] text-white font-heading font-bold text-xs sm:text-[13px] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {PARK_INFO.phones[0].display}</span>
            </a>
            <a
              href={PARK_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-full bg-[#08B64B] hover:bg-[#07a042] text-white font-heading font-bold text-xs sm:text-[13px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Directions Help</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
