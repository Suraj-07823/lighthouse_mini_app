import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Shared photographic top banner across inner mini-app screens
 * (Experiences, Gallery, More, Top Attractions, Location & Directions, Book Online).
 */
export default function PageHero({
  ariaLabel,
  image,
  imageAlt,
  imagePosition = 'center center',
  titleLine1,
  titleAccent = '',
  subtitle = '',
  ctaLabel = '',
  onCtaClick = null,
  heightClass = 'h-[196px] sm:h-[248px] lg:h-[272px]',
  iconSlot = null,
  centered = false,
}) {
  return (
    <section
      aria-label={ariaLabel}
      className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
    >
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-b-[26px] lg:rounded-[26px] shadow-[0_10px_26px_rgba(6,59,112,0.12)] bg-[#063B70]`}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          style={{ objectPosition: imagePosition }}
          className="absolute inset-0 w-full h-full object-cover brightness-[1.02] saturate-[1.08]"
        />

        {/* Deep-navy directional scrim ensuring crisp readable white & yellow typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: centered
              ? 'linear-gradient(180deg, rgba(6, 59, 112, 0.72) 0%, rgba(6, 59, 112, 0.56) 55%, rgba(6, 59, 112, 0.78) 100%)'
              : 'linear-gradient(96deg, rgba(6, 59, 112, 0.88) 0%, rgba(6, 59, 112, 0.62) 48%, rgba(8, 127, 197, 0.16) 82%, rgba(8, 127, 197, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#063B70]/45 to-transparent"
        />

        <div
          className={`relative z-10 h-full flex ${
            centered
              ? 'flex-col items-center justify-center text-center px-5 sm:px-8'
              : 'items-center px-5 sm:px-8 lg:px-12'
          }`}
        >
          <div className={centered ? 'max-w-[460px]' : 'max-w-[290px] sm:max-w-[460px]'}>
            {iconSlot && (
              <div className="mb-1.5 inline-flex items-center justify-center text-[#FFD600]">
                {iconSlot}
              </div>
            )}
            <h1 className="font-heading font-extrabold text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,59,112,0.38)]">
              <span className="block">{titleLine1}</span>
              {titleAccent && (
                <span className="block text-[#FFD600]">{titleAccent}</span>
              )}
            </h1>
            <span
              aria-hidden="true"
              className={`block mt-2 h-[3.5px] w-14 rounded-full bg-[#FFD600] ${
                centered ? 'mx-auto' : ''
              }`}
            />
            {subtitle && (
              <p
                className={`mt-2 text-[12.5px] sm:text-[14.5px] text-white/95 font-medium leading-snug drop-shadow-[0_1px_4px_rgba(6,59,112,0.45)] ${
                  centered ? 'mx-auto max-w-[340px]' : 'max-w-[260px] sm:max-w-[380px]'
                }`}
              >
                {subtitle}
              </p>
            )}
            {ctaLabel && onCtaClick && (
              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_16px_rgba(6,59,112,0.24)] transition-colors cursor-pointer"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
