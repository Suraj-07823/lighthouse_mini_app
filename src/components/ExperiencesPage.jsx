import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from './home/PageHero';
import SectionHeading from './home/SectionHeading';
import { EXPERIENCES_DATA } from '../data/homepageData';

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        ariaLabel="Our experiences at Lighthouse"
        image="/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp"
        imageAlt="Visitors sliding together at Lighthouse Waterpark"
        imagePosition="70% 50%"
        titleLine1="Our"
        titleAccent="Experiences"
        subtitle="Splash, thrill, and unwind together in Mansar, Nagpur."
      />

      <section
        aria-labelledby="discover-fun-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading id="discover-fun-heading" title="Discover the Fun" className="mb-1.5" />
        <p className="text-[13px] sm:text-[14.5px] text-[#66839D] mb-4">
          A perfect blend of adventure and relaxation
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {EXPERIENCES_DATA.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group bg-white rounded-[18px] p-2.5 sm:p-3 shadow-[0_8px_22px_rgba(6,59,112,0.08)] border border-[#D6EAF8]/80 flex items-center gap-3 sm:gap-4 hover:border-[#20A9E8] transition-colors"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-[96px] sm:w-[124px] h-[72px] sm:h-[88px] rounded-[12px] object-cover shrink-0 bg-[#EAF6FF] group-hover:scale-[1.03] transition-transform duration-300"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-bold text-[15px] sm:text-[17px] text-[#063B70] leading-tight">
                  {item.title}
                </h3>
                <p className="text-[12px] sm:text-[13.5px] text-[#66839D] mt-1 leading-snug">
                  {item.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center shrink-0 group-hover:bg-[#087FC5] group-hover:text-white transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-label="Plan an experience"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <div className="rounded-[20px] bg-[#063B70] text-white px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 shadow-[0_10px_24px_rgba(6,59,112,0.14)]">
          <div>
            <h2 className="font-heading font-extrabold text-[17px] sm:text-[20px] leading-tight">
              Ready for a Full Day of Fun?
            </h2>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#8DDCFF] mt-0.5">
              Compare zones or plan your visit online in seconds.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-[13px] px-5 py-2.5 min-h-[44px] rounded-full shadow-xs shrink-0 transition-colors"
          >
            <span>Book Online</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </section>
    </>
  );
}
