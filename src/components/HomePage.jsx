import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MessageCircle, Phone } from 'lucide-react';
import { useMiniAppShell } from './home/MiniAppShell';
import HeroBanner from './home/HeroBanner';
import BookingPanel from './home/BookingPanel';
import ExploreSection from './home/ExploreSection';
import QuickLinksSection from './home/QuickLinksSection';
import { PARK_INFO } from '../data/homepageData';

export default function HomePage() {
  const {
    visitDate,
    setVisitDate,
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
  } = useMiniAppShell();

  return (
    <>
      {/* 1. Large Photographic Hero */}
      <HeroBanner />

      {/* 2. Quick Booking Strip (Date & Visitors) */}
      <BookingPanel
        visitDate={visitDate}
        onVisitDateChange={setVisitDate}
        adults={adults}
        childrenCount={childrenCount}
        onAdultsChange={setAdults}
        onChildrenChange={setChildrenCount}
      />

      {/* 3. Explore Lighthouse (2x2 Photo Grid) */}
      <ExploreSection />

      {/* 4. Quick Links (4 Cards) */}
      <QuickLinksSection />

      {/* 5. Top Attractions Promo Card */}
      <section
        aria-label="Top attractions overview"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <Link
          to="/top-attractions"
          className="group relative flex items-center justify-between gap-4 rounded-[20px] overflow-hidden px-5 py-4 sm:px-7 sm:py-6 min-h-[104px] shadow-[0_10px_24px_rgba(6,59,112,0.14)] bg-[#063B70]"
        >
          <img
            src="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
            alt="Colorful water slides at Lighthouse Waterpark"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(6, 59, 112, 0.94) 0%, rgba(6, 59, 112, 0.78) 52%, rgba(8, 127, 197, 0.35) 100%)',
            }}
          />

          <div className="relative z-10 text-left">
            <span className="inline-block text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-[#8DDCFF]">
              Top Attractions
            </span>
            <h2 className="font-heading font-extrabold text-[19px] sm:text-[24px] text-white leading-[1.12] mt-0.5">
              15+ Water Slides
            </h2>
            <p className="font-heading font-bold text-[15px] sm:text-[18px] text-[#FFD600] leading-tight mt-0.5">
              10+ Rides
            </p>
          </div>

          <span
            aria-hidden="true"
            className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#063B70] flex items-center justify-center shrink-0 shadow-sm group-hover:translate-x-0.5 transition-transform"
          >
            <ArrowRight className="w-5 h-5" />
          </span>
        </Link>
      </section>

      {/* 6. Book Online Banner & Direct Enquiry Actions */}
      <section
        aria-label="Book online or contact reservations"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 sm:mt-5"
      >
        <Link
          to="/book"
          className="group relative flex items-center justify-between gap-4 rounded-[20px] overflow-hidden px-5 py-4 sm:px-7 sm:py-5 shadow-[0_10px_24px_rgba(6,59,112,0.14)] bg-[#063B70]"
        >
          <img
            src="/assets/Common/images/waterPark.webp"
            alt="Visitors enjoying the waterfall pool at Lighthouse Waterpark"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#063B70]/95 via-[#063B70]/85 to-[#087FC5]/70"
          />

          <div className="relative z-10 flex items-center gap-3.5 min-w-0">
            <span className="w-11 h-11 rounded-[14px] bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-heading font-extrabold text-[17px] sm:text-[21px] text-white leading-tight">
                Book Online
              </h2>
              <p className="text-[12px] sm:text-[14px] text-[#EAF6FF] truncate">
                Plan Your Visit Today!
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#063B70] flex items-center justify-center shrink-0 shadow-sm group-hover:translate-x-0.5 transition-transform"
          >
            <ArrowRight className="w-5 h-5" />
          </span>
        </Link>

        {/* High-Visibility WhatsApp & Call Reservations CTAs */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3">
          <a
            href={PARK_INFO.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2.5 sm:px-5 min-h-[48px] rounded-full bg-[#08B64B] hover:bg-[#07a042] text-white font-heading font-bold text-[11.5px] sm:text-[14px] whitespace-nowrap shadow-[0_8px_18px_rgba(8,182,75,0.24)] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={PARK_INFO.phones[0].href}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2.5 sm:px-5 min-h-[48px] rounded-full bg-white hover:bg-[#F3FAFF] text-[#063B70] border border-[#D6EAF8] font-heading font-bold text-[11.5px] sm:text-[14px] whitespace-nowrap shadow-[0_6px_16px_rgba(6,59,112,0.08)] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#063B70]" />
            <span>Call Reservations</span>
          </a>
        </div>
      </section>
    </>
  );
}
