import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/homepageData';

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured promotions"
      className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
    >
      <div className="relative w-full h-[272px] sm:h-[330px] lg:h-[390px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_12px_28px_rgba(6,59,112,0.13)] bg-[#087FC5]">
        {/* Photographic Carousel Background */}
        <AnimatePresence mode="sync" initial={false}>
          <Motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            loading="eager"
            style={{ objectPosition: currentSlide.imagePosition || 'center center' }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.48, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Left & bottom deep-navy scrim so text stands out while keeping water slides vibrant */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(6, 59, 112, 0.90) 0%, rgba(6, 59, 112, 0.68) 44%, rgba(8, 127, 197, 0.14) 76%, rgba(8, 127, 197, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#063B70]/45 to-transparent"
        />

        {/* Hero Typography & Yellow CTA */}
        <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
          <div className="max-w-[230px] sm:max-w-[400px]">
            <AnimatePresence mode="wait" initial={false}>
              <Motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: 'easeOut' }}
              >
                <h1 className="font-heading font-extrabold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.03] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,59,112,0.42)]">
                  <span className="block">{currentSlide.titleLine1}</span>
                  <span className="block text-[#FFD600]">{currentSlide.titleAccent}</span>
                </h1>
                <p className="mt-1.5 text-[12.5px] sm:text-[15px] text-white/95 font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(6,59,112,0.42)]">
                  {currentSlide.subtitle}
                </p>
              </Motion.div>
            </AnimatePresence>

            <div className="mt-4">
              <Link
                to={currentSlide.ctaTo}
                className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[13px] sm:text-[14.5px] px-5 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_18px_rgba(6,59,112,0.28)] transition-colors"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Pagination Indicators */}
        <div
          className="absolute bottom-7 sm:bottom-8 inset-x-0 z-10 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Hero slide pagination"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive ? 'w-6 bg-white shadow-xs' : 'w-2 bg-white/60 hover:bg-white/90'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
