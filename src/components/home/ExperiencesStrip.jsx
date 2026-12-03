import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Ticket, Building2 } from 'lucide-react';
import { EXPERIENCES_DATA } from '../../data/homepageData';
import AquaWaveAccent from './AquaWaveAccent';

const EXP_ICONS = {
  'family-fun': Users,
  'group-bookings': Ticket,
  'corporate-events': Building2,
};

export default function ExperiencesStrip() {
  return (
    <section
      aria-labelledby="experiences-heading"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
    >
      <div className="rounded-[22px] bg-gradient-to-br from-[#EAF5FF] via-white to-[#DDF1FF] p-4 sm:p-6 shadow-[0_8px_22px_rgba(8,43,102,0.08)] border border-[#DCE8F6]">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="experiences-heading"
              className="font-heading font-bold text-[18px] sm:text-[22px] text-[#082B66] leading-tight tracking-tight"
            >
              Plan Your Perfect Day!
            </h2>
            <AquaWaveAccent />
          </div>

          <Link
            to="/family-picnic"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#075DE0] hover:bg-[#064ec0] text-white font-heading font-semibold text-[13px] px-4 py-2 rounded-full shadow-[0_6px_16px_rgba(7,93,224,0.24)] transition-colors shrink-0"
          >
            <span>Explore Experiences</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Experience Categories: Family Fun, Group Bookings, Corporate Events */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-3.5">
          {EXPERIENCES_DATA.map((exp) => {
            const Icon = EXP_ICONS[exp.id] || Users;
            return (
              <Link
                key={exp.id}
                to={exp.to}
                className={`rounded-[18px] bg-gradient-to-b ${exp.bgTint} py-3 px-2 sm:py-4 sm:px-3 flex flex-col items-center justify-center text-center gap-1.5 border border-white shadow-[0_4px_12px_rgba(8,43,102,0.06)] hover:-translate-y-0.5 transition-transform`}
              >
                <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 text-[#082B66] flex items-center justify-center shadow-xs">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#082B66]" strokeWidth={2} />
                </span>
                <span className="font-heading font-semibold text-[11px] sm:text-[13.5px] text-[#082B66] leading-tight">
                  {exp.title}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <Link
          to="/family-picnic"
          className="sm:hidden mt-3.5 w-full py-2.5 px-4 rounded-full bg-[#075DE0] hover:bg-[#064ec0] text-white font-heading font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-[0_6px_16px_rgba(7,93,224,0.24)] transition-colors"
        >
          <span>Explore Experiences</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
