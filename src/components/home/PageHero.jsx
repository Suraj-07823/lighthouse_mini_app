import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Shared bright sky-aqua promotional hero used across Offers, Tickets, and More.
 * Keeps proportions, radii, and bright daylight contrast consistent across all mini-app tabs.
 */
export default function PageHero({
  ariaLabel,
  image,
  imageAlt,
  imagePosition = 'center center',
  titleLine1,
  titleHighlight,
  subtitle,
  ctaLabel,
  onCtaClick,
  rightAddon = null,
}) {
  return (
    <section
      aria-label={ariaLabel}
      className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
    >
      <div
        className="relative w-full h-[240px] sm:h-[296px] lg:h-[336px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_8px_22px_rgba(8,36,95,0.10)]"
        style={{
          background: 'linear-gradient(125deg, #075FE5 0%, #1688F5 55%, #8DDCFF 100%)',
        }}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          style={{ objectPosition: imagePosition }}
          className="absolute inset-0 w-full h-full object-cover brightness-[1.08] saturate-[1.12]"
        />

        {/* Localized sky-blue/aqua readability scrim on left; leaves right daylight scenery vibrant */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7, 95, 229, 0.88) 0%, rgba(22, 136, 245, 0.66) 44%, rgba(141, 220, 255, 0.14) 76%, rgba(141, 220, 255, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#08245F]/30 to-transparent"
        />

        <div className="relative z-10 h-full flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[270px] sm:max-w-[440px]">
            <h1 className="font-heading font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(8,36,95,0.28)]">
              <span className="block">{titleLine1}</span>
              {titleHighlight && (
                <span className="block text-[#FFD21F]">{titleHighlight}</span>
              )}
            </h1>
            <p className="mt-2 text-[12.5px] sm:text-[15px] text-white/95 font-medium leading-snug max-w-[240px] sm:max-w-[360px] drop-shadow-[0_1px_4px_rgba(8,36,95,0.35)]">
              {subtitle}
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={onCtaClick}
                className="inline-flex items-center gap-2 bg-[#FFD21F] hover:bg-[#f4c600] text-[#08245F] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_16px_rgba(8,36,95,0.22)] transition-colors cursor-pointer"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {rightAddon && <div className="shrink-0 flex items-center">{rightAddon}</div>}
        </div>
      </div>
    </section>
  );
}
