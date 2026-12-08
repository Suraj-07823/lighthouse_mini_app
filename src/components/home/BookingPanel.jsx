import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronDown, Minus, Plus, Users, ArrowRight } from 'lucide-react';

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateDisplay(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return 'Select Date';
  const [y, m, d] = isoDate.split('-');
  return `${d}-${m}-${y}`;
}

export default function BookingPanel({
  visitDate,
  onVisitDateChange,
  adults,
  childrenCount,
  onAdultsChange,
  onChildrenChange,
}) {
  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const popoverRef = useRef(null);

  useEffect(() => {
    if (!guestPopoverOpen) return;
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setGuestPopoverOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setGuestPopoverOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [guestPopoverOpen]);

  const guestSummary =
    childrenCount > 0
      ? `${adults} Adults, ${childrenCount} Child${childrenCount > 1 ? 'ren' : ''}`
      : `${adults} Adult${adults > 1 ? 's' : ''}`;

  return (
    <section
      aria-label="Quick visit planning"
      className="relative z-20 -mt-5 sm:-mt-6 px-4 sm:px-6 max-w-[1200px] mx-auto"
    >
      <div
        ref={popoverRef}
        className="relative max-w-[540px] lg:max-w-[700px] mx-auto bg-white rounded-[18px] shadow-[0_10px_26px_rgba(6,59,112,0.12)] border border-[#D6EAF8]"
      >
        <div className="grid grid-cols-[0.8fr_1.2fr] items-center">
          {/* Date Selector */}
          <label className="relative flex items-center justify-between gap-1.5 px-2.5 sm:px-5 py-3 min-h-[54px] cursor-pointer rounded-l-[18px] hover:bg-[#F3FAFF] transition-colors">
            <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <Calendar className="w-4 h-4 text-[#063B70] shrink-0" strokeWidth={2.2} />
              <span className="font-heading font-semibold text-[11.5px] sm:text-[14px] text-[#063B70] whitespace-nowrap">
                {formatDateDisplay(visitDate)}
              </span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#66839D] shrink-0" />
            <input
              type="date"
              aria-label="Select Visit Date"
              value={visitDate}
              min={getTodayISO()}
              onChange={(e) => onVisitDateChange(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </label>

          {/* Visitors Selector */}
          <button
            type="button"
            onClick={() => setGuestPopoverOpen((prev) => !prev)}
            aria-expanded={guestPopoverOpen}
            aria-label="Select visitors"
            className="flex items-center justify-between gap-1.5 px-2.5 sm:px-5 py-3 min-h-[54px] border-l border-[#D6EAF8] cursor-pointer rounded-r-[18px] hover:bg-[#F3FAFF] transition-colors text-left min-w-0"
          >
            <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <Users className="w-4 h-4 text-[#063B70] shrink-0" strokeWidth={2.2} />
              <span className="font-heading font-semibold text-[11.5px] sm:text-[14px] text-[#063B70] truncate">
                {guestSummary}
              </span>
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#66839D] shrink-0 transition-transform ${
                guestPopoverOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Accessible Visitors Stepper Popover */}
        {guestPopoverOpen && (
          <div className="absolute right-0 left-0 sm:left-auto sm:w-[330px] top-[calc(100%+8px)] z-30 bg-white rounded-[20px] p-4 shadow-[0_14px_32px_rgba(6,59,112,0.18)] border border-[#D6EAF8]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-sm text-[#063B70]">Adults</p>
                  <p className="text-[11px] text-[#66839D]">Above 5 years</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => onAdultsChange(Math.max(1, adults - 1))}
                    className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center hover:bg-[#d7ecfd] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-heading font-bold text-sm text-[#063B70]">
                    {adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => onAdultsChange(Math.min(25, adults + 1))}
                    className="w-9 h-9 rounded-full bg-[#087FC5] text-white flex items-center justify-center hover:bg-[#076fae] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EAF6FF]">
                <div>
                  <p className="font-heading font-bold text-sm text-[#063B70]">Children</p>
                  <p className="text-[11px] text-[#66839D]">Ages 2 – 5 years</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => onChildrenChange(Math.max(0, childrenCount - 1))}
                    className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center hover:bg-[#d7ecfd] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-heading font-bold text-sm text-[#063B70]">
                    {childrenCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => onChildrenChange(Math.min(25, childrenCount + 1))}
                    className="w-9 h-9 rounded-full bg-[#087FC5] text-white flex items-center justify-center hover:bg-[#076fae] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <Link
                to="/book"
                onClick={() => setGuestPopoverOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#087FC5] hover:underline"
              >
                <span>Proceed to Book</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setGuestPopoverOpen(false)}
                className="px-4 py-1.5 rounded-full bg-[#063B70] text-white text-xs font-heading font-bold cursor-pointer hover:bg-[#08498a]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
