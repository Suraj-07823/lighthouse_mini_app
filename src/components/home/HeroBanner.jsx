import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/homepageData';
import { useMiniAppShell } from './MiniAppShell';

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openEnquiryModal } = useMiniAppShell();
  const activeSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  const ctaClasses =
    'inline-flex items-center gap-2 bg-white hover:bg-[#EAF7FF] text-[#08245F] font-heading font-bold text-[13px] sm:text-[14px] px-5 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_18px_rgba(8,36,95,0.22)] transition-colors cursor-pointer';

  return (
    <section
      aria-label="Featured promotion"
      className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
    >
      <div
        className="relative w-full h-[300px] sm:h-[368px] lg:h-[420px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_8px_22px_rgba(8,36,95,0.10)]"
        style={{
          background: 'linear-gradient(125deg, #1688F5 0%, #3AC2FF 55%, #8DDCFF 100%)',
        }}
      >
        {/* Bright Daylight Waterpark Photography */}
        <img
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          loading="eager"
          fetchpriority="high"
          style={{ objectPosition: activeSlide.imagePosition || 'center center' }}
          className="absolute inset-0 w-full h-full object-cover brightness-[1.03] saturate-[1.08] transition-opacity duration-300"
        />

        {/* Subtle localized left contrast scrim keeping sunny sky & splash bright */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              activeIndex === 0
                ? 'linear-gradient(96deg, rgba(7, 95, 229, 0.56) 0%, rgba(22, 136, 245, 0.24) 38%, rgba(141, 220, 255, 0) 64%)'
                : 'linear-gradient(96deg, rgba(14, 134, 244, 0.78) 0%, rgba(56, 188, 255, 0.46) 38%, rgba(141, 220, 255, 0.08) 68%, rgba(141, 220, 255, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#08245F]/22 to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 max-w-[300px] sm:max-w-[460px] lg:max-w-[540px]">
          {/* Tilted Yellow Promotional Ribbon */}
          <span className="inline-block self-start -rotate-2 bg-[#FFD21F] text-[#08245F] font-heading font-extrabold text-[11px] sm:text-[12px] tracking-[0.02em] px-3.5 py-1 rounded-xl shadow-[0_4px_12px_rgba(8,36,95,0.2)] mb-2.5">
            {activeSlide.ribbon}
          </span>

          {/* Bold Promotional Headline */}
          <h1 className="font-heading font-extrabold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.02] tracking-[-0.025em] text-white drop-shadow-[0_2px_10px_rgba(8,36,95,0.34)]">
            {activeSlide.headline}
          </h1>

          {/* Supporting Line */}
          <p className="mt-1.5 text-[14px] sm:text-[17px] lg:text-[19px] leading-snug text-white font-heading font-bold drop-shadow-[0_1px_6px_rgba(8,36,95,0.38)]">
            {activeSlide.subtitle}
          </p>

          {/* Pill CTA */}
          <div className="mt-4">
            {activeSlide.isExternal ? (
              <button
                type="button"
                onClick={() => openEnquiryModal(`${activeSlide.ribbon} (${activeSlide.headline})`)}
                className={ctaClasses}
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            ) : (
              <Link to={activeSlide.ctaTo} className={ctaClasses}>
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            )}
          </div>
        </div>

        {/* Hero Pagination Indicators */}
        <div
          className="absolute bottom-9 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
          role="tablist"
          aria-label="Hero promotions"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show promotion ${idx + 1}: ${slide.ribbon} ${slide.headline}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-5 h-2 bg-white shadow-sm'
                    : 'w-2 h-2 bg-white/75 hover:bg-white'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
