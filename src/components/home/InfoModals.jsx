import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Clock, Phone, Mail, ShieldCheck, Ticket, ArrowRight, Info } from 'lucide-react';
import { PARK_INFO } from '../../data/homepageData';

export function TimingsModal({ isOpen, onClose, onBookClick }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="timings-modal-title"
    >
      <div className="fixed inset-0 bg-[#082B66]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#DCE8F6]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#DDF1FF] text-[#075DE0] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <h2 id="timings-modal-title" className="font-heading font-bold text-lg text-[#082B66]">
                Park Timings
              </h2>
              <p className="text-xs text-[#587092]">Open daily at NH 44, Mansar, Nagpur</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timings"
            className="w-10 h-10 rounded-full bg-[#F3F8FF] text-[#082B66] flex items-center justify-center hover:bg-[#DDF1FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {PARK_INFO.timings.map((item) => (
            <div
              key={item.zone}
              className="rounded-[16px] bg-[#F3F8FF] px-4 py-3 border border-[#DCE8F6] flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-heading font-bold text-sm text-[#082B66]">{item.zone}</p>
                <p className="text-[11.5px] text-[#587092]">{item.note}</p>
              </div>
              <span className="text-xs font-bold text-[#075DE0] whitespace-nowrap bg-white px-2.5 py-1 rounded-full border border-[#DCE8F6]">
                {item.hours}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            to="/rules"
            onClick={onClose}
            className="text-xs font-semibold text-[#075DE0] hover:underline"
          >
            View Park Rules &amp; Dress Code &rarr;
          </Link>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookClick();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD21A] text-[#082B66] font-heading font-bold text-xs shadow-sm cursor-pointer"
          >
            <span>Book Tickets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AccountSheet({ isOpen, onClose, onBookClick }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="fixed inset-0 bg-[#082B66]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full sm:max-w-md bg-white rounded-t-[26px] sm:rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#DCE8F6]">
        <div className="flex items-center justify-between mb-4">
          <h2 id="account-modal-title" className="font-heading font-bold text-lg text-[#082B66]">
            Guest Help &amp; Bookings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account sheet"
            className="w-10 h-10 rounded-full bg-[#F3F8FF] text-[#082B66] flex items-center justify-center hover:bg-[#DDF1FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-[16px] bg-[#DDF1FF]/60 border border-[#DCE8F6] p-3.5 flex gap-3 items-start mb-4">
          <Info className="w-5 h-5 text-[#075DE0] shrink-0 mt-0.5" />
          <p className="text-xs text-[#102B5C] leading-relaxed">
            Guest sign-in is not yet enabled on this app. You can book tickets directly below or contact our booking desk for help with an existing reservation.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookClick();
            }}
            className="w-full py-3 px-4 rounded-full text-white font-heading font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #F02078 0%, #FF7A16 100%)' }}
          >
            <Ticket className="w-4 h-4" />
            Book Tickets / Send Enquiry
          </button>

          <a
            href={PARK_INFO.phones[0].href}
            className="w-full py-2.5 px-4 rounded-[14px] bg-[#F3F8FF] hover:bg-[#DDF1FF] text-[#082B66] text-xs font-semibold flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#075DE0]" />
              Call Booking Desk ({PARK_INFO.phones[0].display})
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={`mailto:${PARK_INFO.email}`}
            className="w-full py-2.5 px-4 rounded-[14px] bg-[#F3F8FF] hover:bg-[#DDF1FF] text-[#082B66] text-xs font-semibold flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#075DE0]" />
              {PARK_INFO.email}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <Link
            to="/admin"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-[14px] bg-[#F3F8FF] hover:bg-[#DDF1FF] text-[#587092] text-xs font-semibold flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#082B66]" />
              Staff / Offers Admin Login
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
