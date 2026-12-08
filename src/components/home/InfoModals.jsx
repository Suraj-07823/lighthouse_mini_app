import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Clock,
  ArrowRight,
  HelpCircle,
  FileText,
  CreditCard,
  Headphones,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PARK_INFO } from '../../data/homepageData';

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
      <div className="fixed inset-0 bg-[#063B70]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#D6EAF8]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#087FC5] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <h2 id="timings-modal-title" className="font-heading font-bold text-lg text-[#063B70]">
                Park Timings
              </h2>
              <p className="text-xs text-[#66839D]">Open daily at {PARK_INFO.addressLine}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timings"
            className="w-10 h-10 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center hover:bg-[#d8efff] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {PARK_INFO.timings.map((item) => (
            <div
              key={item.zone}
              className="rounded-[16px] bg-[#EAF6FF]/75 px-4 py-3 border border-[#D6EAF8] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3"
            >
              <div>
                <p className="font-heading font-bold text-sm text-[#063B70]">{item.zone}</p>
                <p className="text-[11.5px] text-[#66839D]">{item.note}</p>
              </div>
              <span className="self-start sm:self-auto text-xs font-bold text-[#087FC5] whitespace-nowrap bg-white px-2.5 py-1 rounded-full border border-[#D6EAF8]">
                {item.hours}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            to="/rules"
            onClick={onClose}
            className="text-xs font-semibold text-[#087FC5] hover:underline whitespace-nowrap"
          >
            Park Rules &amp; Dress Code &rarr;
          </Link>
          <Link
            to="/book"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD600] hover:bg-[#f2c800] text-[#063B70] font-heading font-bold text-xs whitespace-nowrap shrink-0 shadow-xs"
          >
            <span>Book Online</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function HelpSupportModal({ isOpen, onClose }) {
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
      aria-labelledby="help-modal-title"
    >
      <div className="fixed inset-0 bg-[#063B70]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#D6EAF8]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#EAF6FF] text-[#087FC5] flex items-center justify-center">
              <Headphones className="w-5 h-5" />
            </span>
            <div>
              <h2 id="help-modal-title" className="font-heading font-bold text-lg text-[#063B70]">
                Help &amp; Support
              </h2>
              <p className="text-xs text-[#66839D]">We&apos;re here to assist your visit</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help dialog"
            className="w-10 h-10 rounded-full bg-[#EAF6FF] text-[#063B70] flex items-center justify-center hover:bg-[#d8efff] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <Link
            to="/faq"
            onClick={onClose}
            className="flex items-center justify-between px-4 py-3 rounded-[14px] bg-[#EAF6FF]/75 hover:bg-[#dff1ff] text-[#063B70] text-sm font-semibold transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-[#087FC5]" />
              Frequently Asked Questions
            </span>
            <ArrowRight className="w-4 h-4 text-[#66839D]" />
          </Link>

          <Link
            to="/cancellation-policy"
            onClick={onClose}
            className="flex items-center justify-between px-4 py-3 rounded-[14px] bg-[#EAF6FF]/75 hover:bg-[#dff1ff] text-[#063B70] text-sm font-semibold transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#087FC5]" />
              Cancellation Policy
            </span>
            <ArrowRight className="w-4 h-4 text-[#66839D]" />
          </Link>

          <Link
            to="/payment-refund-policy"
            onClick={onClose}
            className="flex items-center justify-between px-4 py-3 rounded-[14px] bg-[#EAF6FF]/75 hover:bg-[#dff1ff] text-[#063B70] text-sm font-semibold transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <CreditCard className="w-4 h-4 text-[#087FC5]" />
              Payment &amp; Refund Policy
            </span>
            <ArrowRight className="w-4 h-4 text-[#66839D]" />
          </Link>

          <Link
            to="/book?type=General+Enquiry"
            onClick={onClose}
            className="flex items-center justify-between px-4 py-3 rounded-[14px] bg-[#EAF6FF]/75 hover:bg-[#dff1ff] text-[#063B70] text-sm font-semibold transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Headphones className="w-4 h-4 text-[#087FC5]" />
              Send a General Enquiry
            </span>
            <ArrowRight className="w-4 h-4 text-[#66839D]" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={PARK_INFO.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#08B64B] hover:bg-[#07a042] text-white font-heading font-bold text-xs shadow-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href={PARK_INFO.phones[0].href}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#087FC5] hover:bg-[#076fae] text-white font-heading font-bold text-xs shadow-xs transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Park
          </a>
        </div>
      </div>
    </div>
  );
}
