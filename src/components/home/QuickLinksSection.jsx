import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Image, MapPin, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { QUICK_LINKS } from '../../data/homepageData';

const QUICK_LINK_ICONS = {
  globe: Globe,
  image: Image,
  'map-pin': MapPin,
  users: Users,
};

export default function QuickLinksSection() {
  const cardClass =
    'rounded-[16px] bg-white hover:bg-[#F3FAFF] border border-[#D6EAF8] px-1.5 sm:px-3 py-3 sm:py-4 min-h-[82px] sm:min-h-[92px] flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_6px_16px_rgba(6,59,112,0.06)] transition-colors';

  return (
    <section
      aria-labelledby="quick-links-heading"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
    >
      <SectionHeading id="quick-links-heading" title="Quick Links" />

      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {QUICK_LINKS.map((item) => {
          const IconComponent = QUICK_LINK_ICONS[item.icon] || Globe;

          const inner = (
            <>
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center shrink-0">
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
              </span>
              <span className="font-heading font-semibold text-[10.5px] sm:text-[13px] text-[#063B70] leading-[1.2] break-words">
                {item.label}
              </span>
            </>
          );

          if (item.externalHref) {
            return (
              <a
                key={item.id}
                href={item.externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {inner}
              </a>
            );
          }

          return (
            <Link key={item.id} to={item.to} className={cardClass}>
              {inner}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
