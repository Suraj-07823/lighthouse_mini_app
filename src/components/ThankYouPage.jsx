import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PARK_INFO } from '../data/homepageData';

export default function ThankYouPage() {
  const location = useLocation();
  const state = location.state;

  // Enforce honest confirmation: never display Thank You unless a submission actually succeeded
  if (!state?.enquirySubmitted) {
    return <Navigate to="/book" replace />;
  }

  const summary = state.summary;

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#EAF6FF] via-[#F7FBFF] to-[#EAF6FF] overflow-hidden">
      {/* Subtle decorative resort scenery across bottom matching reference */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 overflow-hidden">
        <img
          src="/assets/Resort/images/Resort.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#F7FBFF] via-[#F7FBFF]/75 to-transparent"
        />
      </div>

      {/* Top Centered Brand Logo */}
      <div className="relative z-10 pt-10 sm:pt-14 px-6 flex justify-center">
        <Link to="/" aria-label="Lighthouse Waterpark & Resort Home">
          <img
            src={PARK_INFO.logoSrc}
            alt="Lighthouse Waterpark & Resort"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Centered Confirmation Stack */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 text-center max-w-md mx-auto">
        <div className="relative mb-6">
          <span
            aria-hidden="true"
            className="absolute -top-2 -left-4 w-3 h-3 rounded-full bg-[#FFD600]/80"
          />
          <span
            aria-hidden="true"
            className="absolute top-1 -right-5 w-2.5 h-2.5 rounded-full bg-[#20A9E8]/80"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -left-5 w-2 h-2 rounded-full bg-[#08B64B]/70"
          />
          <div className="w-20 h-20 rounded-full bg-[#08B64B] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(8,182,75,0.28)]">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>
        </div>

        <h1 className="font-heading font-extrabold text-[30px] sm:text-[36px] text-[#063B70] leading-tight">
          Thank You!
        </h1>

        <p className="mt-3 text-[14px] sm:text-[15.5px] text-[#063B70]/85 font-medium leading-relaxed">
          Your enquiry has been sent successfully.
          <br />
          Our team will get back to you soon.
        </p>

        {summary && (
          <div className="mt-5 w-full bg-white/90 backdrop-blur-xs rounded-[18px] px-4 py-3 border border-[#D6EAF8] shadow-xs text-xs text-[#66839D] space-y-1">
            <p className="font-heading font-bold text-[#063B70] text-[13px]">
              {summary.fullName} &middot; {summary.enquiryType}
            </p>
            <p>
              Visit Date: <strong className="text-[#063B70]">{summary.visitDate}</strong> &middot;{' '}
              <strong className="text-[#063B70]">
                {summary.adults} Adult{summary.adults > 1 ? 's' : ''}
                {summary.childrenCount > 0 ? `, ${summary.childrenCount} Child` : ''}
              </strong>
            </p>
          </div>
        )}

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[14px] px-7 py-3 min-h-[48px] rounded-full shadow-[0_8px_20px_rgba(6,59,112,0.16)] transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </div>

      <div className="relative z-10 pb-8 px-6 text-center text-[11.5px] text-[#063B70]/70">
        Need immediate assistance? Call{' '}
        <a href={PARK_INFO.phones[0].href} className="font-bold underline">
          {PARK_INFO.phones[0].display}
        </a>
      </div>
    </div>
  );
}
