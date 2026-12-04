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
  offers: { Icon: BadgePercent, color: 'text-[#F31B73]' },
  tickets: { Icon: Ticket, color: 'text-[#1688F5]' },
  attractions: { Icon: Waves, color: 'text-[#08245F]' },
  timings: { Icon: Clock, color: 'text-[#F31B73]' },
  location: { Icon: MapPin, color: 'text-[#F31B73]' },
  gallery: { Icon: Image, color: 'text-[#075FE5]' },
  contact: { Icon: Phone, color: 'text-[#F31B73]' },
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
    <section aria-labelledby="menu-heading" className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 sm:mt-6">
      {/* Heading Row */}
      <div className="flex items-center justify-between mb-2.5 sm:mb-3">
        <h2
          id="menu-heading"
          className="font-heading font-bold text-[19px] sm:text-[22px] text-[#08245F] tracking-tight"
        >
          Menu
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075FE5] hover:underline cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4x2 mobile grid -> 8-column on desktop */}
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3.5">
        {MENU_SHORTCUTS.map((item) => {
          const isHome = item.id === 'home';
          const { Icon, color } = ICON_MAP[item.id] || { Icon: Home, color: 'text-[#08245F]' };

          const tileClasses = isHome
            ? 'bg-gradient-to-b from-[#1688F5] to-[#075FE5] text-white shadow-[0_6px_16px_rgba(7,95,229,0.28)]'
            : 'bg-gradient-to-b from-white to-[#EAF7FF] hover:from-[#F5FAFF] hover:to-[#DAF0FF] border border-[#DCE8F6]/80 text-[#08245F] shadow-[0_4px_12px_rgba(8,36,95,0.06)]';

          const inner = (
            <>
              <span className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                <Icon className={`w-[22px] h-[22px] sm:w-6 sm:h-6 ${color}`} strokeWidth={2.1} />
              </span>
              <span
                className={`text-[11px] sm:text-[12px] font-semibold leading-tight text-center ${
                  isHome ? 'text-white' : 'text-[#08245F]'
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
                className={`rounded-[16px] sm:rounded-[18px] py-2.5 px-1 sm:py-3.5 flex flex-col items-center justify-center gap-1.5 transition-transform active:scale-95 ${tileClasses}`}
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
              className={`rounded-[16px] sm:rounded-[18px] py-2.5 px-1 sm:py-3.5 flex flex-col items-center justify-center gap-1.5 transition-transform active:scale-95 cursor-pointer ${tileClasses}`}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
}
