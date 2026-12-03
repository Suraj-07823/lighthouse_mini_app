import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  MapPin,
  Image,
  Waves,
  HelpCircle,
  FileText,
  Headphones,
  Users,
} from 'lucide-react';
import MiniAppShell from './home/MiniAppShell';
import AquaWaveAccent from './home/AquaWaveAccent';
import { PARK_INFO, OFFICIAL_WEBSITE_URL } from '../data/homepageData';

function WhatsAppBadgeIcon() {
  return (
    <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs">
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
      </svg>
    </span>
  );
}

function SocialCircleIcon({ id }) {
  if (id === 'facebook') {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
        <polygon fill="#FFFFFF" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    );
  }
  return <span className="text-[11px] font-bold">Tp</span>;
}

const SOCIAL_BADGE_COLORS = {
  instagram: 'bg-gradient-to-tr from-[#F58529] via-[#F02078] to-[#8134AF] text-white',
  facebook: 'bg-[#1877F2] text-white',
  youtube: 'bg-[#EF4444] text-white',
  tripadvisor: 'bg-[#00AA6C] text-white',
};

export default function MorePage() {
  const scrollToPlanVisit = () => {
    const el = document.getElementById('plan-visit');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MiniAppShell>
      {({ openTimings }) => (
        <>
          {/* Hero Banner — Explore More! */}
          <section
            aria-label="Explore more at Lighthouse"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-2.5 sm:pt-3"
          >
            <div className="relative w-full h-[210px] sm:h-[270px] lg:h-[320px] overflow-hidden rounded-[22px] sm:rounded-[28px] shadow-[0_8px_22px_rgba(8,43,102,0.10)] bg-[#075DE0]">
              <img
                src="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
                alt="Water slides at Lighthouse Waterpark & Resort"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover object-right brightness-[1.08] saturate-[1.1]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(98deg, rgba(7, 93, 224, 0.94) 0%, rgba(8, 123, 238, 0.78) 48%, rgba(8, 43, 102, 0.16) 100%)',
                }}
              />

              <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 max-w-[330px] sm:max-w-[460px]">
                <h1 className="font-heading font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.1] tracking-tight text-white">
                  Explore <span className="text-[#FFD21A]">More!</span>
                </h1>
                <p className="mt-2 text-[13px] sm:text-[15px] text-white/95 font-medium leading-snug max-w-[260px] sm:max-w-[360px]">
                  Everything you need for a perfect day at Lighthouse.
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={scrollToPlanVisit}
                    className="inline-flex items-center gap-2 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 rounded-full shadow-[0_6px_16px_rgba(8,43,102,0.22)] transition-colors cursor-pointer"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Plan Your Visit (4 tiles) */}
          <section
            id="plan-visit"
            aria-labelledby="plan-visit-heading"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2
                  id="plan-visit-heading"
                  className="font-heading font-bold text-[18px] sm:text-[22px] text-[#082B66] leading-tight"
                >
                  Plan Your Visit
                </h2>
                <AquaWaveAccent />
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075DE0] hover:underline pt-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              <button
                type="button"
                onClick={openTimings}
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)] cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#075DE0] flex items-center justify-center shadow-xs">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#082B66] leading-tight">
                  Park Timings
                </span>
              </button>

              <a
                href={PARK_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#F02078] flex items-center justify-center shadow-xs">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#082B66] leading-tight">
                  Location &amp; Directions
                </span>
              </a>

              <Link
                to="/gallery"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#075DE0] flex items-center justify-center shadow-xs">
                  <Image className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#082B66] leading-tight">
                  Photo Gallery
                </span>
              </Link>

              <Link
                to="/aqua-park"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#082B66] flex items-center justify-center shadow-xs">
                  <Waves className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#082B66] leading-tight">
                  Attractions
                </span>
              </Link>
            </div>
          </section>

          {/* Group & Events Featured Card */}
          <section aria-label="Group and events bookings" className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5">
            <div className="bg-white rounded-[22px] shadow-[0_8px_22px_rgba(8,43,102,0.08)] border border-[#DCE8F6]/70 overflow-hidden grid grid-cols-[44%_1fr] sm:grid-cols-[260px_1fr] items-stretch">
              <div className="relative min-h-[156px]">
                <img
                  src="/assets/Common/images/waterPark.webp"
                  alt="Visitors enjoying Lighthouse Waterpark & Resort pools"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1 self-start bg-[#FFE4EF] text-[#F02078] text-[10.5px] font-bold px-2.5 py-0.5 rounded-full">
                  <Users className="w-3 h-3" />
                  Group &amp; Events
                </span>
                <h3 className="font-heading font-bold text-[16px] sm:text-[20px] text-[#082B66] leading-tight mt-2">
                  School &amp; Corporate Bookings
                </h3>
                <p className="text-[11.5px] sm:text-[13px] text-[#587092] mt-1 leading-snug">
                  Plan group visits and special outings on our official website.
                </p>
                <a
                  href={OFFICIAL_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] sm:text-[14px] font-bold text-[#075DE0] hover:underline w-fit"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>

          {/* Help & Support (4 tiles) */}
          <section
            aria-labelledby="help-support-heading"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2
                  id="help-support-heading"
                  className="font-heading font-bold text-[18px] sm:text-[22px] text-[#082B66] leading-tight"
                >
                  Help &amp; Support
                </h2>
                <AquaWaveAccent />
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075DE0] hover:underline pt-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              <Link
                to="/faq"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-[#075DE0] text-white flex items-center justify-center shadow-xs">
                  <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10px] sm:text-[12px] font-semibold text-[#082B66] leading-tight">
                  Frequently Asked Questions
                </span>
              </Link>

              <Link
                to="/cancellation-policy"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-[#087BEE] text-white flex items-center justify-center shadow-xs">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10px] sm:text-[12px] font-semibold text-[#082B66] leading-tight">
                  Booking &amp; Cancellation Policy
                </span>
              </Link>

              <Link
                to="/contact"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#075DE0] flex items-center justify-center shadow-xs">
                  <Headphones className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10px] sm:text-[12px] font-semibold text-[#082B66] leading-tight">
                  Contact Us
                </span>
              </Link>

              <a
                href={PARK_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] hover:to-[#D4EBFF] border border-white py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
              >
                <WhatsAppBadgeIcon />
                <span className="text-[10px] sm:text-[12px] font-semibold text-[#082B66] leading-tight">
                  WhatsApp Support
                </span>
              </a>
            </div>
          </section>

          {/* Follow Lighthouse Strip */}
          <section aria-label="Follow Lighthouse" className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5">
            <div className="rounded-[20px] bg-gradient-to-r from-[#DDF1FF] via-[#ECF7FF] to-[#D4ECFF] border border-white px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-2.5 shadow-[0_6px_18px_rgba(8,43,102,0.07)]">
              <div className="min-w-0">
                <h2 className="font-heading font-bold text-[15px] sm:text-[18px] text-[#082B66] leading-tight">
                  Follow Lighthouse
                </h2>
                <p className="text-[11px] sm:text-[12.5px] text-[#587092] mt-0.5 leading-snug">
                  Stay connected for the latest updates!
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                {PARK_INFO.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Lighthouse on ${social.name}`}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-transform ${
                      SOCIAL_BADGE_COLORS[social.id] || 'bg-[#075DE0] text-white'
                    }`}
                  >
                    <SocialCircleIcon id={social.id} />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </MiniAppShell>
  );
}
