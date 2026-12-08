import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import { EXPLORE_TILES } from '../../data/homepageData';

export default function ExploreSection() {
  return (
    <section
      id="explore-section"
      aria-labelledby="explore-heading"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
    >
      <SectionHeading id="explore-heading" title="Explore Lighthouse" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {EXPLORE_TILES.map((tile) => (
          <Link
            key={tile.id}
            to={tile.to}
            className="group relative aspect-[16/10] sm:aspect-[16/11] rounded-[16px] overflow-hidden shadow-[0_8px_22px_rgba(6,59,112,0.09)] bg-[#063B70] block"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#063B70]/85 via-[#063B70]/20 to-transparent"
            />
            <span className="absolute inset-x-3 bottom-2.5 sm:bottom-3 font-heading font-bold text-[13px] sm:text-[15px] text-white leading-tight drop-shadow-[0_1px_4px_rgba(6,59,112,0.5)]">
              {tile.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
