import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Clock, ArrowRight } from 'lucide-react';
import { PARK_INFO, OFFICIAL_WEBSITE_URL } from '../../data/homepageData';

export function TimingsModal({ isOpen, onClose }) {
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
      <div className="fixed inset-0 bg-[#08245F]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#DCE8F6]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#EAF7FF] text-[#075FE5] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <h2 id="timings-modal-title" className="font-heading font-bold text-lg text-[#08245F]">
                Park Timings
              </h2>
              <p className="text-xs text-[#536987]">Open daily at NH 44, Mansar, Nagpur</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timings"
            className="w-10 h-10 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center hover:bg-[#EAF7FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {PARK_INFO.timings.map((item) => (
            <div
              key={item.zone}
              className="rounded-[16px] bg-[#F5F9FF] px-4 py-3 border border-[#DCE8F6] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3"
            >
              <div>
                <p className="font-heading font-bold text-sm text-[#08245F]">{item.zone}</p>
                <p className="text-[11.5px] text-[#536987]">{item.note}</p>
              </div>
              <span className="self-start sm:self-auto text-xs font-bold text-[#075FE5] whitespace-nowrap bg-white px-2.5 py-1 rounded-full border border-[#DCE8F6]">
                {item.hours}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            to="/rules"
            onClick={onClose}
            className="text-xs font-semibold text-[#075FE5] hover:underline"
          >
            View Park Rules &amp; Dress Code &rarr;
          </Link>
          <a
            href={OFFICIAL_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD21F] text-[#08245F] font-heading font-bold text-xs shadow-sm"
          >
            <span>Book Tickets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
