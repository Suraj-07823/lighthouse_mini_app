import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from './home/PageHero';
import { TOP_ATTRACTIONS_CARDS } from '../data/homepageData';

export default function TopAttractionsPage() {
  return (
    <>
      <PageHero
        ariaLabel="Top attractions at Lighthouse"
        image="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
        imageAlt="Water slide complex and splash pool at Lighthouse Waterpark"
        imagePosition="center center"
        titleLine1="Top Attractions"
        subtitle="Discover thrilling water slides and family amusement rides."
        heightClass="h-[172px] sm:h-[220px]"
        centered
      />

      <section
        aria-label="Featured attraction highlights"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {TOP_ATTRACTIONS_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.to}
              className="group relative aspect-[16/10] sm:aspect-[16/11] rounded-[20px] overflow-hidden shadow-[0_10px_26px_rgba(6,59,112,0.14)] bg-[#063B70] block"
            >
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                style={{ objectPosition: card.imagePosition || 'center center' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#063B70]/92 via-[#063B70]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-heading font-extrabold text-[22px] sm:text-[26px] text-white leading-tight drop-shadow-xs">
                    {card.title}
                  </h2>
                  <p className="text-[13px] sm:text-[14.5px] font-semibold text-[#FFD600] mt-0.5">
                    {card.subtitle}
                  </p>
                  <p className="text-[11.5px] sm:text-[12.5px] text-white/90 mt-1">
                    {card.highlights}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-white text-[#063B70] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#FFD600] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Book Your Visit Today Banner */}
        <div className="mt-5 rounded-[20px] bg-gradient-to-r from-[#063B70] via-[#075096] to-[#087FC5] text-white px-5 py-5 sm:px-7 sm:py-6 text-center shadow-[0_10px_26px_rgba(6,59,112,0.16)]">
          <h2 className="font-heading font-extrabold text-[18px] sm:text-[22px]">
            Book Your Visit Today!
          </h2>
          <p className="text-[12.5px] sm:text-[14px] text-[#EAF6FF] mt-1">
            Plan your waterpark &amp; amusement rides outing at Mansar, Nagpur.
          </p>
          <div className="mt-3.5">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[13.5px] px-6 py-2.5 min-h-[44px] rounded-full shadow-[0_6px_16px_rgba(6,59,112,0.25)] transition-colors"
            >
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
