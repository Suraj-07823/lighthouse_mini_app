import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNER } from '../../data/homepageData';

export default function HeroBanner() {
  return (
    <section
      aria-label="Featured promotion"
      className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
    >
      <div className="relative w-full h-[272px] sm:h-[330px] lg:h-[400px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_12px_28px_rgba(6,59,112,0.13)] bg-[#087FC5]">
        {/* Single Photographic Hero Image */}
        <img
          src={HERO_BANNER.image}
          alt={HERO_BANNER.imageAlt}
          loading="eager"
          style={{ objectPosition: HERO_BANNER.imagePosition }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Localized left-side sky-to-navy scrim for readable typography while keeping subject bright */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(6, 59, 112, 0.72) 0%, rgba(8, 127, 197, 0.36) 42%, rgba(8, 127, 197, 0) 68%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#063B70]/35 to-transparent"
        />

        {/* Hero Typography & Yellow CTA */}
        <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 pb-5 sm:pb-6">
          <div className="max-w-[225px] sm:max-w-[400px]">
            <h1 className="font-heading font-extrabold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.03] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,59,112,0.42)]">
              <span className="block">{HERO_BANNER.titleLine1}</span>
              <span className="block text-[#FFD600]">{HERO_BANNER.titleAccent}</span>
            </h1>
            <p className="mt-1.5 text-[12.5px] sm:text-[15px] text-white font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(6,59,112,0.45)]">
              {HERO_BANNER.subtitle}
            </p>

            <div className="mt-4">
              <Link
                to={HERO_BANNER.ctaTo}
                className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[13px] sm:text-[14.5px] px-5 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_18px_rgba(6,59,112,0.26)] transition-colors"
              >
                <span>{HERO_BANNER.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
