import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  MapPin,
  Waves,
  Mail,
  Users,
  HelpCircle,
} from 'lucide-react';
import { useMiniAppShell } from './home/MiniAppShell';
import PageHero from './home/PageHero';
import SocialIconBadges from './home/SocialIconBadges';
import { MORE_MENU_ROWS } from '../data/homepageData';

const ROW_ICONS = {
  clock: Clock,
  'map-pin': MapPin,
  waves: Waves,
  mail: Mail,
  users: Users,
  help: HelpCircle,
};

export default function MorePage() {
  const { openTimings, openHelp } = useMiniAppShell();

  const handleRowAction = (action) => {
    if (action === 'timings') {
      openTimings();
    } else if (action === 'help') {
      openHelp();
    }
  };

  return (
    <>
      <PageHero
        ariaLabel="More park details and support"
        image="/assets/Resort/images/Resort.webp"
        imageAlt="Lighthouse Waterpark resort pool and garden cottages"
        imagePosition="center center"
        titleLine1="More"
        subtitle="Timings, directions, general enquiries & visitor support."
        heightClass="h-[164px] sm:h-[208px]"
      />

      {/* Actionable More List */}
      <section
        aria-label="Park information and enquiry links"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 sm:mt-6"
      >
        <div className="bg-white rounded-[20px] shadow-[0_8px_22px_rgba(6,59,112,0.08)] border border-[#D6EAF8] divide-y divide-[#D6EAF8]/80 overflow-hidden">
          {MORE_MENU_ROWS.map((row) => {
            const IconComponent = ROW_ICONS[row.icon] || HelpCircle;
            const inner = (
              <>
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#EAF6FF] text-[#087FC5] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block font-heading font-bold text-[14.5px] sm:text-[15.5px] text-[#063B70] leading-tight truncate">
                      {row.title}
                    </span>
                    <span className="block text-[12px] sm:text-[13px] text-[#66839D] mt-0.5 leading-snug truncate">
                      {row.subtitle}
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-5 h-5 text-[#66839D] shrink-0" />
              </>
            );

            if (row.action) {
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => handleRowAction(row.action)}
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 min-h-[64px] hover:bg-[#F3FAFF] transition-colors cursor-pointer"
                >
                  {inner}
                </button>
              );
            }

            return (
              <Link
                key={row.id}
                to={row.to}
                className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 min-h-[64px] hover:bg-[#F3FAFF] transition-colors"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Follow Us — Official Verified Accounts Only */}
      <section
        aria-labelledby="follow-us-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6 text-center"
      >
        <h2
          id="follow-us-heading"
          className="font-heading font-bold text-[15px] sm:text-[17px] text-[#063B70]"
        >
          Follow Us
        </h2>
        <p className="text-[11.5px] sm:text-xs text-[#66839D] mt-0.5 mb-3">
          Connect with Lighthouse Waterpark &amp; Resort
        </p>
        <SocialIconBadges className="justify-center" />
      </section>
    </>
  );
}
