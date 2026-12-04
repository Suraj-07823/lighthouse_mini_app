import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { PARK_INFO } from '../../data/homepageData';
import SocialIconBadges from './SocialIconBadges';

export default function SocialAndLocationCards() {
  return (
    <section
      aria-label="Social media and park location"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
        {/* Card 1: Follow Us */}
        <div className="bg-white rounded-[22px] p-4 sm:p-5 shadow-[0_8px_22px_rgba(8,36,95,0.08)] border border-[#DCE8F6] flex flex-col justify-between">
          <div>
            <h2 className="font-heading font-bold text-[17px] sm:text-[20px] text-[#08245F] leading-tight">
              Follow Us
            </h2>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#536987] mt-0.5">
              Stay connected for latest updates
            </p>
          </div>

          <SocialIconBadges className="mt-4" />
        </div>

        {/* Card 2: Our Location */}
        <div
          id="location"
          className="bg-white rounded-[22px] p-4 sm:p-5 shadow-[0_8px_22px_rgba(8,36,95,0.08)] border border-[#DCE8F6] flex items-center justify-between gap-3.5"
        >
          <div className="min-w-0 flex-1">
            <h2 className="font-heading font-bold text-[17px] sm:text-[20px] text-[#08245F] leading-tight">
              Our Location
            </h2>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#536987] mt-0.5">
              Find us easily
            </p>
            <p className="text-[11.5px] sm:text-[12px] font-medium text-[#08245F] mt-1.5 truncate">
              {PARK_INFO.addressShort}
            </p>

            <a
              href={PARK_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EAF7FF] hover:bg-[#d6efff] text-[#08245F] font-heading font-semibold text-[12px] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F31B73] shrink-0" />
              <span>Our Location</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="w-[108px] sm:w-[138px] h-[102px] sm:h-[118px] rounded-[16px] overflow-hidden shrink-0 bg-[#EAF7FF] shadow-xs">
            <img
              src={PARK_INFO.locationPhoto}
              alt="Lighthouse Waterpark & Resort at NH 44 Mansar, Nagpur"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
