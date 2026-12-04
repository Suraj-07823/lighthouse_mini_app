import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  MapPin,
  Image,
  Waves,
  HelpCircle,
  FileText,
  Headphones,
  Users,
} from 'lucide-react';
import { useMiniAppShell } from './home/MiniAppShell';
import PageHero from './home/PageHero';
import SectionHeading from './home/SectionHeading';
import SocialIconBadges from './home/SocialIconBadges';
import { PARK_INFO } from '../data/homepageData';

function WhatsAppRowIcon() {
  return (
    <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
      </svg>
    </span>
  );
}

export default function MorePage() {
  const { openTimings } = useMiniAppShell();

  const scrollToPlanVisit = () => {
    const el = document.getElementById('plan-visit');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const visitTileClass =
    'rounded-[18px] bg-[#EAF7FF] hover:bg-[#daf0ff] border border-white py-4 px-3 min-h-[104px] flex flex-col items-center justify-center text-center gap-2 shadow-[0_6px_16px_rgba(8,36,95,0.06)] transition-colors';

  return (
    <>
      <PageHero
        ariaLabel="Explore more at Lighthouse"
        image="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
        imageAlt="Water slides at Lighthouse Waterpark & Resort"
        imagePosition="center right"
        titleLine1="Explore More!"
        subtitle="Everything you need for a perfect day at Lighthouse."
        ctaLabel="Plan Your Visit"
        onCtaClick={scrollToPlanVisit}
      />

      {/* Plan Your Visit — 2x2 Shortcut Grid */}
      <section
        id="plan-visit"
        aria-labelledby="plan-visit-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading id="plan-visit-heading" title="Plan Your Visit" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={openTimings}
            className={`${visitTileClass} cursor-pointer`}
          >
            <span className="w-10 h-10 rounded-full bg-white text-[#075FE5] flex items-center justify-center shadow-xs">
              <Clock className="w-5 h-5" />
            </span>
            <span className="font-heading font-semibold text-[13px] sm:text-[14px] text-[#08245F] leading-tight">
              Park Timings
            </span>
          </button>

          <a
            href={PARK_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={visitTileClass}
          >
            <span className="w-10 h-10 rounded-full bg-white text-[#F31B73] flex items-center justify-center shadow-xs">
              <MapPin className="w-5 h-5" />
            </span>
            <span className="font-heading font-semibold text-[13px] sm:text-[14px] text-[#08245F] leading-tight">
              Location &amp; Directions
            </span>
          </a>

          <Link to="/gallery" className={visitTileClass}>
            <span className="w-10 h-10 rounded-full bg-white text-[#075FE5] flex items-center justify-center shadow-xs">
              <Image className="w-5 h-5" />
            </span>
            <span className="font-heading font-semibold text-[13px] sm:text-[14px] text-[#08245F] leading-tight">
              Photo Gallery
            </span>
          </Link>

          <Link to="/aqua-park" className={visitTileClass}>
            <span className="w-10 h-10 rounded-full bg-white text-[#075FE5] flex items-center justify-center shadow-xs">
              <Waves className="w-5 h-5" />
            </span>
            <span className="font-heading font-semibold text-[13px] sm:text-[14px] text-[#08245F] leading-tight">
              Attractions
            </span>
          </Link>
        </div>
      </section>

      {/* Group & Events */}
      <section
        aria-labelledby="group-events-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading id="group-events-heading" title="Group & Events" />

        <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_22px_rgba(8,36,95,0.08)] border border-[#DCE8F6]/70 flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#EAF7FF] text-[#075FE5] flex items-center justify-center shrink-0">
            <Users className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-bold text-[15px] sm:text-[18px] text-[#08245F] leading-tight">
              School &amp; Corporate Bookings
            </h3>
            <p className="text-[12px] sm:text-[13.5px] text-[#536987] mt-0.5 leading-snug">
              Plan group visits and special outings.
            </p>
            <div className="mt-2 flex items-center gap-4 flex-wrap">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-heading font-bold text-[#075FE5] hover:underline"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/school-picnic"
                className="text-[12px] font-semibold text-[#536987] hover:text-[#08245F] underline"
              >
                School Outing Info
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Help & Support — Clean 4-row List */}
      <section
        aria-labelledby="help-support-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading id="help-support-heading" title="Help & Support" />

        <div className="bg-white rounded-[20px] shadow-[0_8px_22px_rgba(8,36,95,0.08)] border border-[#DCE8F6]/70 divide-y divide-[#DCE8F6] overflow-hidden">
          <Link
            to="/faq"
            className="flex items-center justify-between gap-3 px-4 py-3.5 min-h-[54px] hover:bg-[#F5F9FF] transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#EAF7FF] text-[#075FE5] flex items-center justify-center shrink-0">
                <HelpCircle className="w-4 h-4" />
              </span>
              <span className="font-medium text-[14px] sm:text-[15px] text-[#08245F] truncate">
                Frequently Asked Questions
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#536987] shrink-0" />
          </Link>

          <Link
            to="/cancellation-policy"
            className="flex items-center justify-between gap-3 px-4 py-3.5 min-h-[54px] hover:bg-[#F5F9FF] transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#EAF7FF] text-[#075FE5] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </span>
              <span className="font-medium text-[14px] sm:text-[15px] text-[#08245F] truncate">
                Booking &amp; Cancellation Policy
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#536987] shrink-0" />
          </Link>

          <Link
            to="/contact"
            className="flex items-center justify-between gap-3 px-4 py-3.5 min-h-[54px] hover:bg-[#F5F9FF] transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#EAF7FF] text-[#075FE5] flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
              </span>
              <span className="font-medium text-[14px] sm:text-[15px] text-[#08245F] truncate">
                Contact Us
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#536987] shrink-0" />
          </Link>

          <a
            href={PARK_INFO.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-4 py-3.5 min-h-[54px] hover:bg-[#F5F9FF] transition-colors"
          >
            <span className="flex items-center gap-3 min-w-0">
              <WhatsAppRowIcon />
              <span className="font-medium text-[14px] sm:text-[15px] text-[#08245F] truncate">
                WhatsApp Support ({PARK_INFO.whatsapp.display})
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#536987] shrink-0" />
          </a>
        </div>
      </section>

      {/* Follow Lighthouse — Verified Official Social Profiles */}
      <section
        aria-labelledby="follow-lighthouse-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6"
      >
        <div className="bg-white rounded-[20px] px-5 py-4 shadow-[0_6px_18px_rgba(8,36,95,0.06)] border border-[#DCE8F6]/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <h2
              id="follow-lighthouse-heading"
              className="font-heading font-bold text-[17px] sm:text-[19px] text-[#08245F] leading-tight"
            >
              Follow Lighthouse
            </h2>
            <p className="text-[12px] text-[#536987] mt-0.5">
              Official social updates from Mansar, Nagpur
            </p>
          </div>
          <SocialIconBadges className="justify-center" />
        </div>
      </section>
    </>
  );
}
