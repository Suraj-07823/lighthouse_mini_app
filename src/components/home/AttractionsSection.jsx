import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ticket } from 'lucide-react';
import { ATTRACTIONS_DATA } from '../../data/homepageData';
import AquaWaveAccent from './AquaWaveAccent';

export default function AttractionsSection({ onBookClick }) {
  return (
    <section
      id="attractions"
      aria-labelledby="attractions-heading"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6 sm:mt-8"
    >
      {/* Heading Row */}
      <div className="flex items-start justify-between mb-3.5">
        <div>
          <h2
            id="attractions-heading"
            className="font-heading font-bold text-[19px] sm:text-[22px] text-[#082B66] leading-tight tracking-tight"
          >
            Our Attractions
          </h2>
          <AquaWaveAccent />
        </div>
        <Link
          to="/aqua-park"
          className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075DE0] hover:underline pt-1"
        >
          <span>Explore More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Horizontal Carousel on narrow mobile (partial 3rd card visible), 3-column grid from sm+ */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-4 lg:gap-6">
        {ATTRACTIONS_DATA.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="group relative flex-none w-[44%] min-w-[162px] sm:w-auto sm:min-w-0 snap-start h-[136px] sm:h-[188px] lg:h-[235px] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-[0_8px_22px_rgba(8,43,102,0.10)] bg-[#082B66]"
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Bottom readability gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,43,102,0.02) 32%, rgba(6,28,70,0.86) 100%)',
              }}
            />

            {/* Card Footer Content */}
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-[13.5px] sm:text-[16px] lg:text-[18px] text-white leading-tight truncate">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-[12.5px] text-white/90 leading-snug mt-0.5 truncate">
                  {item.subtitle}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full shrink-0 flex items-center justify-center shadow-sm transition-transform group-hover:translate-x-0.5 ${
                  item.highlightArrow
                    ? 'bg-[#FFD21A] text-[#082B66]'
                    : 'bg-white text-[#082B66]'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.4]" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Book online. Pay less! Promo Strip (matches reference screenshots) */}
      <div
        className="mt-4 sm:mt-5 rounded-[20px] sm:rounded-[22px] px-4 py-3.5 sm:px-7 sm:py-4 flex items-center justify-between gap-3 shadow-[0_10px_24px_rgba(7,93,224,0.22)] relative overflow-hidden"
        style={{
          background: 'linear-gradient(125deg, #075DE0 0%, #0A84FF 65%, #4DB7FF 100%)',
        }}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Ticket className="w-6 h-6 sm:w-7 sm:h-7 text-white -rotate-12" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <p className="font-heading font-extrabold text-[15px] sm:text-[19px] leading-tight text-white">
              Book online.{' '}
              <span className="text-[#FFD21A] block sm:inline">Pay less!</span>
            </p>
            <p className="hidden sm:block text-xs text-white/90 mt-0.5">
              Reserve your visit online for quick entry &amp; exclusive park offers
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBookClick}
          className="shrink-0 inline-flex items-center gap-1.5 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-[0_6px_14px_rgba(8,43,102,0.22)] transition-colors cursor-pointer"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
        </button>
      </div>
    </section>
  );
}
