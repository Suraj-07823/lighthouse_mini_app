import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  BadgePercent,
  Ticket,
  Waves,
  Clock,
  MapPin,
  Image,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { MENU_SHORTCUTS } from '../../data/homepageData';

const ICON_MAP = {
  home: { Icon: Home, color: 'text-white' },
  offers: { Icon: BadgePercent, color: 'text-[#E11D48]' },
  tickets: { Icon: Ticket, color: 'text-[#0891B2]' },
  attractions: { Icon: Waves, color: 'text-[#082B66]' },
  timings: { Icon: Clock, color: 'text-[#E11D48]' },
  location: { Icon: MapPin, color: 'text-[#F02078]' },
  gallery: { Icon: Image, color: 'text-[#075DE0]' },
  contact: { Icon: Phone, color: 'text-[#E11D48]' },
};

export default function MenuShortcuts({
  onViewAll,
  onBookClick,
  onTimingsClick,
  onScrollToSection,
}) {
  const handleAction = (action) => {
    if (action === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'book') {
      onBookClick();
    } else if (action === 'timings') {
      onTimingsClick();
    } else if (action === 'scroll-attractions') {
      onScrollToSection('attractions');
    } else if (action === 'scroll-location') {
      onScrollToSection('location');
    }
  };

  return (
    <section aria-labelledby="menu-heading" className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7">
      {/* Heading Row */}
      <div className="flex items-center justify-between mb-3">
        <h2
          id="menu-heading"
          className="font-heading font-bold text-[19px] sm:text-[22px] text-[#082B66] tracking-tight"
        >
          Menu
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075DE0] hover:underline cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4x2 mobile grid -> 8-column on desktop */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3.5">
        {MENU_SHORTCUTS.map((item) => {
          const isHome = item.id === 'home';
          const { Icon, color } = ICON_MAP[item.id] || { Icon: Home, color: 'text-[#082B66]' };

          const tileClasses = isHome
            ? 'bg-[#075DE0] text-white shadow-[0_6px_16px_rgba(7,93,224,0.28)]'
            : 'bg-[#E3F2FF] hover:bg-[#D6ECFF] text-[#082B66] shadow-[0_3px_10px_rgba(8,43,102,0.06)]';

          const inner = (
            <>
              <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
                <Icon className={`w-6 h-6 ${color}`} strokeWidth={2.1} />
              </span>
              <span
                className={`text-[11px] sm:text-[12px] font-semibold leading-tight text-center ${
                  isHome ? 'text-white' : 'text-[#082B66]'
                }`}
              >
                {item.label}
              </span>
            </>
          );

          if (item.to) {
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`rounded-[18px] py-3 px-1.5 sm:py-3.5 flex flex-col items-center justify-center gap-1.5 transition-transform active:scale-95 ${tileClasses}`}
              >
                {inner}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleAction(item.action)}
              aria-current={isHome ? 'page' : undefined}
              className={`rounded-[18px] py-3 px-1.5 sm:py-3.5 flex flex-col items-center justify-center gap-1.5 transition-transform active:scale-95 cursor-pointer ${tileClasses}`}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
}
