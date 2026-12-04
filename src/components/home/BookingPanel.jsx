import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Users, ChevronDown, Ticket, ArrowRight, Minus, Plus, ExternalLink } from 'lucide-react';
import { buildWebsiteEnquiryUrl } from '../../data/homepageData';
import { useMiniAppShell } from './MiniAppShell';

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTomorrowISO() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return 'Select Date';
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}-${m}-${y}`;
}

function formatGuestSummary(adults, childrenCount) {
  const adultPart = `${adults} ${adults === 1 ? 'Adult' : 'Adults'}`;
  if (!childrenCount) return adultPart;
  return `${adultPart}, ${childrenCount} ${childrenCount === 1 ? 'Child' : 'Children'}`;
}

export default function BookingPanel({
  visitDate,
  onVisitDateChange,
  adults,
  childrenCount,
  onAdultsChange,
  onChildrenChange,
}) {
  const { openEnquiryModal, lastRedirectUrl } = useMiniAppShell();
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const [validationError, setValidationError] = useState('');
  const dateInputRef = useRef(null);
  const guestBoxRef = useRef(null);

  const todayISO = getTodayISO();

  useEffect(() => {
    if (!visitDate) {
      onVisitDateChange(getTomorrowISO());
    }
  }, [visitDate, onVisitDateChange]);

  useEffect(() => {
    if (!guestMenuOpen) return;
    const handleOutside = (e) => {
      if (guestBoxRef.current && !guestBoxRef.current.contains(e.target)) {
        setGuestMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setGuestMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [guestMenuOpen]);

  const totalGuests = adults + childrenCount;

  const handleOpenDatePicker = () => {
    setGuestMenuOpen(false);
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
        return;
      } catch {
        // Fallback below
      }
    }
    input.focus();
    input.click();
  };

  const handleBookNow = () => {
    if (!visitDate) {
      setValidationError('Please select your visit date.');
      return;
    }
    if (visitDate < todayISO) {
      setValidationError('Visit date cannot be in the past.');
      return;
    }
    if (totalGuests < 1) {
      setValidationError('Please select at least 1 guest.');
      return;
    }
    setValidationError('');
    setGuestMenuOpen(false);
    openEnquiryModal('');
  };

  const fallbackHref =
    lastRedirectUrl ||
    buildWebsiteEnquiryUrl({ visitDate, adults, childrenCount });

  return (
    <section
      aria-label="Quick ticket booking"
      className="relative z-20 -mt-7 px-4 sm:px-6 max-w-[1200px] mx-auto"
    >
      <div className="bg-white rounded-[24px] p-3 sm:p-4 lg:p-5 shadow-[0_12px_28px_rgba(8,36,95,0.14)] border border-[#DCE8F6]/80 max-w-[920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-2.5 sm:gap-3 lg:gap-4 items-center">
          {/* Upper row: Visit Date + Guests (wider Guest col prevents truncation on 390px) */}
          <div className="grid grid-cols-[0.86fr_1.14fr] sm:grid-cols-2 divide-x divide-[#DCE8F6] items-center">
            {/* Visit Date Selector */}
            <div className="relative pr-2 sm:pr-4">
              <button
                type="button"
                onClick={handleOpenDatePicker}
                aria-label="Select visit date"
                className="w-full flex items-center justify-between gap-1.5 sm:gap-2 py-1.5 text-left rounded-xl hover:bg-[#F5F9FF] px-1 sm:px-1.5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                  <Calendar className="w-[17px] h-[17px] sm:w-5 sm:h-5 text-[#08245F] shrink-0" strokeWidth={2.1} />
                  <div className="min-w-0">
                    <span className="block text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.06em] text-[#F31B73] leading-tight">
                      VISIT DATE
                    </span>
                    <span className="block text-[12px] sm:text-[15px] font-bold text-[#08245F] whitespace-nowrap mt-0.5">
                      {formatDisplayDate(visitDate)}
                    </span>
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#536987] shrink-0" />
              </button>

              <input
                ref={dateInputRef}
                type="date"
                aria-label="Visit Date"
                min={todayISO}
                value={visitDate}
                onChange={(e) => {
                  setValidationError('');
                  onVisitDateChange(e.target.value);
                }}
                className="sr-only"
                tabIndex={-1}
              />
            </div>

            {/* Guests Selector */}
            <div ref={guestBoxRef} className="relative pl-2 sm:pl-4">
              <button
                type="button"
                onClick={() => setGuestMenuOpen((prev) => !prev)}
                aria-expanded={guestMenuOpen}
                aria-label="Select number of guests"
                className="w-full flex items-center justify-between gap-1.5 sm:gap-2 py-1.5 text-left rounded-xl hover:bg-[#F5F9FF] px-1 sm:px-1.5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                  <Users className="w-[17px] h-[17px] sm:w-5 sm:h-5 text-[#08245F] shrink-0" strokeWidth={2.1} />
                  <div className="min-w-0">
                    <span className="block text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.06em] text-[#F31B73] leading-tight">
                      GUESTS
                    </span>
                    <span className="block text-[12px] sm:text-[15px] font-bold text-[#08245F] truncate mt-0.5">
                      {formatGuestSummary(adults, childrenCount)}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#536987] shrink-0 transition-transform ${
                    guestMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Guest Stepper Popover */}
              {guestMenuOpen && (
                <div
                  role="dialog"
                  aria-label="Guest count selector"
                  className="absolute right-0 top-full mt-2 w-64 bg-white rounded-[18px] p-4 shadow-[0_14px_34px_rgba(8,36,95,0.18)] border border-[#DCE8F6] z-40 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#08245F]">Adults</p>
                      <p className="text-[11px] text-[#536987]">Ages 6 &amp; above</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease adults"
                        disabled={adults <= 1}
                        onClick={() => onAdultsChange(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center disabled:opacity-40 hover:bg-[#EAF7FF] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[#08245F]">
                        {adults}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase adults"
                        disabled={adults >= 30}
                        onClick={() => onAdultsChange(Math.min(30, adults + 1))}
                        className="w-8 h-8 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center disabled:opacity-40 hover:bg-[#EAF7FF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#DCE8F6]">
                    <div>
                      <p className="text-sm font-bold text-[#08245F]">Children</p>
                      <p className="text-[11px] text-[#536987]">2–5 years</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease children"
                        disabled={childrenCount <= 0}
                        onClick={() => onChildrenChange(Math.max(0, childrenCount - 1))}
                        className="w-8 h-8 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center disabled:opacity-40 hover:bg-[#EAF7FF] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[#08245F]">
                        {childrenCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase children"
                        disabled={childrenCount >= 20}
                        onClick={() => onChildrenChange(Math.min(20, childrenCount + 1))}
                        className="w-8 h-8 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center disabled:opacity-40 hover:bg-[#EAF7FF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestMenuOpen(false)}
                    className="w-full py-2 rounded-full bg-[#075FE5] text-white text-xs font-bold hover:bg-[#064fc3] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* CTA: Redirect to official website */}
          <button
            type="button"
            onClick={handleBookNow}
            className="w-full py-3 px-5 min-h-[46px] rounded-full text-white font-heading font-bold text-[14px] sm:text-[15px] shadow-[0_8px_20px_rgba(243,27,115,0.28)] hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #F31B73 0%, #FF792D 100%)' }}
          >
            <Ticket className="w-[18px] h-[18px] shrink-0" strokeWidth={2.2} />
            <span>Book Tickets Now</span>
            <ArrowRight className="w-4 h-4 shrink-0 stroke-[2.5]" />
          </button>
        </div>

        {validationError && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#E11D48] text-center">
            {validationError}
          </p>
        )}

        {lastRedirectUrl && (
          <p role="status" className="mt-2 text-xs text-[#08245F] text-center flex items-center justify-center gap-1.5 flex-wrap">
            <span>Pre-filled form opened:</span>
            <a
              href={fallbackHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#075FE5] hover:underline inline-flex items-center gap-1"
            >
              <span>lighthousewaterpark.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
