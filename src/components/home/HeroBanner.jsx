import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { HERO_SLIDES } from '../../data/homepageData';

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  return (
    <section aria-label="Featured promotion" className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3">
      <div className="relative w-full h-[304px] sm:h-[368px] lg:h-[430px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_8px_22px_rgba(8,43,102,0.10)] bg-[#082B66]">
        {/* Hero Waterpark Photograph */}
        <img
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          loading="eager"
          fetchpriority="high"
          style={{ objectPosition: activeSlide.imagePosition || 'center center' }}
          className="absolute inset-0 w-full h-full object-cover brightness-[1.08] saturate-[1.12] transition-opacity duration-300"
        />

        {/* Subtle navy readability gradient on left side only */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(98deg, rgba(8, 43, 102, 0.72) 0%, rgba(8, 43, 102, 0.42) 45%, rgba(8, 43, 102, 0.08) 76%, rgba(8, 43, 102, 0.0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#082B66]/40 to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 pb-7 sm:pb-10 max-w-[330px] sm:max-w-[460px] lg:max-w-[540px]">
          {/* Yellow Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5 self-start bg-[#FFD21A] text-[#082B66] px-3 py-1 rounded-full shadow-sm mb-2.5">
            <Star className="w-3 h-3 fill-[#082B66] text-[#082B66] shrink-0" />
            <span className="font-heading font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.06em]">
              {activeSlide.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-extrabold text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_8px_rgba(8,43,102,0.45)]">
            <span className="block">{activeSlide.headlineTop}</span>
            <span className="block text-[#FFD21A]">{activeSlide.headlineHighlight}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-2 text-[12.5px] sm:text-[14px] lg:text-[15px] leading-[1.45] text-white/95 font-medium max-w-[245px] sm:max-w-[380px] drop-shadow-[0_1px_4px_rgba(8,43,102,0.5)]">
            {activeSlide.description}
          </p>

          {/* Yellow Pill CTA */}
          <div className="mt-4">
            <Link
              to={activeSlide.ctaTo}
              className="inline-flex items-center gap-2 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 rounded-full shadow-[0_6px_16px_rgba(8,43,102,0.24)] transition-colors"
            >
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        {/* 3 Carousel Indicators */}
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
                aria-label={`Show promotion ${idx + 1}: ${slide.headlineTop} ${slide.headlineHighlight}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#FFD21A] shadow-sm'
                    : 'w-2 h-2 bg-white/80 hover:bg-white'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
