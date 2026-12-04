import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift } from 'lucide-react';
import { ATTRACTIONS_DATA } from '../../data/homepageData';
import SectionHeading from './SectionHeading';

export default function AttractionsSection() {
  return (
    <section
      id="attractions"
      aria-labelledby="attractions-heading"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
    >
      <SectionHeading
        id="attractions-heading"
        title="Our Attractions"
        rightSlot={
          <Link
            to="/aqua-park"
            className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075FE5] hover:underline pt-1"
          >
            <span>Explore More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {/* Horizontal scroll-snap carousel on mobile (shows prominent Water Slides card cleanly) -> 3-column grid on desktop */}
      <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1">
        {ATTRACTIONS_DATA.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="group relative w-[78%] sm:w-[46%] md:w-auto shrink-0 snap-start h-[156px] sm:h-[192px] lg:h-[232px] rounded-[20px] sm:rounded-[22px] overflow-hidden shadow-[0_8px_22px_rgba(8,36,95,0.10)] bg-[#08245F]"
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Localized bottom contrast scrim keeping daylight photography vivid */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,36,95,0) 36%, rgba(8,36,95,0.88) 100%)',
              }}
            />

            {/* Card Footer Content */}
            <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-[15px] sm:text-[17px] lg:text-[18px] text-white leading-[1.18]">
                  {item.title}
                </h3>
                <p className="text-[11.5px] sm:text-[12.5px] text-white/90 leading-tight mt-0.5 truncate">
                  {item.subtitle}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-sm transition-transform group-hover:translate-x-0.5 ${
                  item.highlightArrow
                    ? 'bg-[#FFD21F] text-[#08245F]'
                    : 'bg-white text-[#08245F]'
                }`}
              >
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Navy Book Online. Pay Less! Promo Banner (matches Screen 1 & new_design.md Section 5.5) */}
      <Link
        to="/tickets"
        className="mt-4 sm:mt-5 rounded-[20px] sm:rounded-[22px] px-4 py-3.5 sm:px-7 sm:py-4 flex items-center justify-between gap-3 shadow-[0_10px_24px_rgba(8,36,95,0.22)] hover:brightness-105 transition"
        style={{
          background: 'linear-gradient(125deg, #064A91 0%, #07346F 55%, #08245F 100%)',
        }}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FFD21F]/18 border border-[#FFD21F]/30 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFD21F]" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <p className="font-heading font-extrabold text-[15px] sm:text-[19px] leading-tight text-white">
              Book Online. <span className="text-[#FFD21F]">Pay Less!</span>
            </p>
            <p className="hidden sm:block text-xs text-white/85 mt-0.5">
              Compare packages &amp; proceed to official online booking
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="shrink-0 w-9 h-9 rounded-full bg-white/10 text-[#FFD21F] flex items-center justify-center"
        >
          <ArrowRight className="w-5 h-5 stroke-[2.4]" />
        </span>
      </Link>
    </section>
  );
}
