import React, { useEffect, useState } from 'react';
import { X, ArrowRight, ExternalLink, Calendar, Users, Sparkles } from 'lucide-react';
import { buildWebsiteEnquiryUrl } from '../../data/homepageData';

function formatDisplayDate(isoDate) {
  if (!isoDate) return 'Not selected';
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}-${m}-${y}`;
}

export default function BookingRedirectModal({
  isOpen,
  onClose,
  visitDate,
  adults,
  childrenCount,
  packageLabel = '',
  contactInfo,
  onContactChange,
  onRedirectTriggered,
}) {
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { fullName = '', phone = '', email = '', notes = '' } = contactInfo || {};

  const updateField = (field, value) => {
    setError('');
    onContactChange?.((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    const targetUrl = buildWebsiteEnquiryUrl({
      visitDate,
      adults,
      childrenCount,
      fullName,
      phone,
      email,
      notes,
      packageLabel,
    });

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    onRedirectTriggered?.(targetUrl);
    onClose();
  };

  const guestSummary = `${adults} ${adults === 1 ? 'Adult' : 'Adults'}${
    childrenCount > 0
      ? `, ${childrenCount} ${childrenCount === 1 ? 'Child' : 'Children'}`
      : ''
  }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-redirect-title"
    >
      <div className="fixed inset-0 bg-[#08245F]/50 backdrop-blur-[2px]" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md bg-white rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#DCE8F6] max-h-[90svh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#075FE5] bg-[#EAF7FF] px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Final Step Before Website
            </span>
            <h2
              id="booking-redirect-title"
              className="font-heading font-bold text-lg sm:text-xl text-[#08245F] mt-1"
            >
              Complete Your Details
            </h2>
            <p className="text-xs text-[#536987] mt-0.5">
              We&apos;ll pre-fill the official Lighthouse enquiry form so you just click{' '}
              <strong className="text-[#08245F]">Send Enquiry</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking details"
            className="w-10 h-10 rounded-full bg-[#F5F9FF] text-[#08245F] flex items-center justify-center hover:bg-[#EAF7FF] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary of Visit Details Already Chosen */}
        <div className="rounded-[16px] bg-[#EAF7FF] border border-[#DCE8F6] px-3.5 py-2.5 mb-4 text-xs text-[#08245F] space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#075FE5]" />
              {formatDisplayDate(visitDate)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Users className="w-3.5 h-3.5 text-[#075FE5]" />
              {guestSummary}
            </span>
          </div>
          {packageLabel && (
            <p className="font-semibold text-[#075FE5]">Selected: {packageLabel}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="miniapp-fullname"
              className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[#536987] mb-1"
            >
              Full Name <span className="text-[#F31B73]">*</span>
            </label>
            <input
              id="miniapp-fullname"
              required
              type="text"
              value={fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full rounded-[14px] bg-[#F5F9FF] border border-[#DCE8F6] px-3.5 py-2.5 text-sm text-[#08245F] placeholder:text-[#536987]/60 focus:outline-none focus:border-[#075FE5]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="miniapp-phone"
                className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[#536987] mb-1"
              >
                Phone Number <span className="text-[#F31B73]">*</span>
              </label>
              <input
                id="miniapp-phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 98xxxxxx10"
                className="w-full rounded-[14px] bg-[#F5F9FF] border border-[#DCE8F6] px-3.5 py-2.5 text-sm text-[#08245F] placeholder:text-[#536987]/60 focus:outline-none focus:border-[#075FE5]"
              />
            </div>

            <div>
              <label
                htmlFor="miniapp-email"
                className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[#536987] mb-1"
              >
                Email Address <span className="text-[#F31B73]">*</span>
              </label>
              <input
                id="miniapp-email"
                required
                type="email"
                value={email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-[14px] bg-[#F5F9FF] border border-[#DCE8F6] px-3.5 py-2.5 text-sm text-[#08245F] placeholder:text-[#536987]/60 focus:outline-none focus:border-[#075FE5]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="miniapp-notes"
              className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[#536987] mb-1"
            >
              Special Requests (Optional)
            </label>
            <textarea
              id="miniapp-notes"
              rows={2}
              value={notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Preferred arrival time or any question..."
              className="w-full rounded-[14px] bg-[#F5F9FF] border border-[#DCE8F6] px-3.5 py-2 text-sm text-[#08245F] placeholder:text-[#536987]/60 focus:outline-none focus:border-[#075FE5] resize-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-[#F31B73]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 min-h-[46px] rounded-full text-white font-heading font-bold text-sm shadow-[0_8px_20px_rgba(243,27,115,0.28)] hover:brightness-105 transition flex items-center justify-center gap-2 cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #F31B73 0%, #FF792D 100%)' }}
          >
            <span>Open Pre-Filled Enquiry Form</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </form>
      </div>
    </div>
  );
}
