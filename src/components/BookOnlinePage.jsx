import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  User,
  Users,
} from 'lucide-react';
import PageHero from './home/PageHero';
import { useMiniAppShell } from './home/MiniAppShell';
import { sendBookingEmail } from '../lib/emailjs';
import { ENQUIRY_TYPES, PARK_INFO, buildWebsiteEnquiryUrl } from '../data/homepageData';

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookOnlinePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    visitDate,
    setVisitDate,
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
  } = useMiniAppShell();

  const paramType = searchParams.get('type') || '';
  const initialEnquiryType = ENQUIRY_TYPES.includes(paramType) ? paramType : ENQUIRY_TYPES[0];

  const [enquiryType, setEnquiryType] = useState(initialEnquiryType);
  const [prevParamType, setPrevParamType] = useState(paramType);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (paramType !== prevParamType) {
    setPrevParamType(paramType);
    if (paramType && ENQUIRY_TYPES.includes(paramType)) {
      setEnquiryType(paramType);
    }
  }

  const validateForm = () => {
    if (!visitDate) return 'Please choose a preferred visit date.';
    if (visitDate < getTodayISO()) return 'Visit date cannot be in the past.';
    if (adults < 1) return 'At least 1 adult visitor is required.';
    if (fullName.trim().length < 2) return 'Please enter your full name.';

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) return 'Please enter a valid 10-digit phone number.';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await sendBookingEmail({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        visitDate,
        adults,
        children: childrenCount,
        bookingType: enquiryType,
        destination: enquiryType,
        notes: notes.trim() || `Submitted via Lighthouse Mini App (${enquiryType})`,
        pageUrl: window.location.href,
      });

      navigate('/thank-you', {
        state: {
          enquirySubmitted: true,
          summary: {
            fullName: fullName.trim(),
            visitDate,
            adults,
            childrenCount,
            enquiryType,
          },
        },
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send your enquiry right now.';
      setErrorMessage(
        `${msg} You can still reach reservations directly via WhatsApp, Phone, or our official website below.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const websiteFallbackUrl = buildWebsiteEnquiryUrl({
    visitDate,
    adults,
    childrenCount,
    fullName,
    phone,
    email,
    notes,
    enquiryType,
  });

  return (
    <>
      <PageHero
        ariaLabel="Book online and plan your visit"
        image="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
        imageAlt="Colorful water slides at Lighthouse Waterpark & Resort"
        imagePosition="center center"
        titleLine1="Book Online"
        subtitle="Plan Your Visit Today!"
        heightClass="h-[168px] sm:h-[214px]"
        centered
      />

      <section
        aria-label="Booking and enquiry form"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-4 relative z-20"
      >
        <div className="max-w-[540px] mx-auto bg-white rounded-[22px] p-4 sm:p-6 shadow-[0_12px_28px_rgba(6,59,112,0.11)] border border-[#D6EAF8]">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {/* Select Date */}
            <div>
              <label
                htmlFor="book-visit-date"
                className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
              >
                Select Date *
              </label>
              <div className="relative flex items-center bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 min-h-[48px] focus-within:border-[#087FC5]">
                <Calendar className="w-4 h-4 text-[#087FC5] shrink-0 mr-2.5" />
                <input
                  id="book-visit-date"
                  type="date"
                  required
                  min={getTodayISO()}
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#063B70] outline-none"
                />
              </div>
            </div>

            {/* Select Visitors */}
            <div>
              <span className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5">
                Select Visitors
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-heading font-bold text-[#063B70]">
                      <Users className="w-3.5 h-3.5 text-[#087FC5]" />
                      Adults
                    </span>
                    <span className="text-[10.5px] text-[#66839D]">5+ years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-8 h-8 rounded-full bg-white text-[#063B70] border border-[#D6EAF8] flex items-center justify-center hover:bg-[#EAF6FF] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-heading font-bold text-sm text-[#063B70]">
                      {adults}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => setAdults(Math.min(50, adults + 1))}
                      className="w-8 h-8 rounded-full bg-[#087FC5] text-white flex items-center justify-center hover:bg-[#076fae] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-heading font-bold text-[#063B70] block">
                      Children
                    </span>
                    <span className="text-[10.5px] text-[#66839D]">2–5 years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                      className="w-8 h-8 rounded-full bg-white text-[#063B70] border border-[#D6EAF8] flex items-center justify-center hover:bg-[#EAF6FF] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-heading font-bold text-sm text-[#063B70]">
                      {childrenCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      onClick={() => setChildrenCount(Math.min(50, childrenCount + 1))}
                      className="w-8 h-8 rounded-full bg-[#087FC5] text-white flex items-center justify-center hover:bg-[#076fae] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Type */}
            <div>
              <label
                htmlFor="book-enquiry-type"
                className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
              >
                Enquiry Purpose
              </label>
              <select
                id="book-enquiry-type"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="w-full min-h-[48px] bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 text-sm font-semibold text-[#063B70] focus:border-[#087FC5] outline-none"
              >
                {ENQUIRY_TYPES.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            {/* Full Name */}
            <div>
              <label
                htmlFor="book-full-name"
                className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
              >
                Full Name *
              </label>
              <div className="relative flex items-center bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 min-h-[48px] focus-within:border-[#087FC5]">
                <User className="w-4 h-4 text-[#66839D] shrink-0 mr-2.5" />
                <input
                  id="book-full-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#063B70] placeholder:text-[#66839D]/70 outline-none"
                />
              </div>
            </div>

            {/* Phone + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="book-phone"
                  className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
                >
                  Phone Number *
                </label>
                <div className="relative flex items-center bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 min-h-[48px] focus-within:border-[#087FC5]">
                  <Phone className="w-4 h-4 text-[#66839D] shrink-0 mr-2" />
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent text-sm text-[#063B70] placeholder:text-[#66839D]/70 outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="book-email"
                  className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
                >
                  Email Address *
                </label>
                <div className="relative flex items-center bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 min-h-[48px] focus-within:border-[#087FC5]">
                  <Mail className="w-4 h-4 text-[#66839D] shrink-0 mr-2" />
                  <input
                    id="book-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-sm text-[#063B70] placeholder:text-[#66839D]/70 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="book-notes"
                className="block text-[11.5px] font-heading font-bold uppercase tracking-wider text-[#063B70] mb-1.5"
              >
                Special Requests (Optional)
              </label>
              <textarea
                id="book-notes"
                rows={2}
                placeholder="Any preferences, group size details, or questions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#F3FAFF] border border-[#D6EAF8] rounded-[14px] px-3.5 py-2.5 text-sm text-[#063B70] placeholder:text-[#66839D]/70 focus:border-[#087FC5] outline-none resize-none"
              />
            </div>

            {/* Accessible Error State */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-[14px] bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs sm:text-[13px] text-red-700 font-medium"
              >
                {errorMessage}
              </div>
            )}

            {/* Primary Yellow CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 min-h-[50px] rounded-full bg-[#FFD600] hover:bg-[#f2c800] disabled:opacity-70 text-[#063B70] font-heading font-extrabold text-[14.5px] flex items-center justify-center gap-2 shadow-[0_8px_18px_rgba(6,59,112,0.16)] transition-colors cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Proceed to Book</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </form>

          {/* OR Divider */}
          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#D6EAF8]" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#66839D]">
              OR
            </span>
            <div className="h-px flex-1 bg-[#D6EAF8]" />
          </div>

          {/* WhatsApp & Call Alternatives */}
          <div className="space-y-2.5">
            <a
              href={PARK_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 min-h-[48px] rounded-full bg-[#08B64B] hover:bg-[#07a042] text-white font-heading font-bold text-[13.5px] flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(8,182,75,0.22)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={PARK_INFO.phones[0].href}
              className="w-full py-3 px-4 min-h-[48px] rounded-full bg-[#087FC5] hover:bg-[#076fae] text-white font-heading font-bold text-[13.5px] flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(8,127,197,0.22)] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Reservations</span>
            </a>
          </div>

          <p className="mt-4 text-center text-[11.5px] text-[#66839D]">
            Prefer the main desktop booking form?{' '}
            <a
              href={websiteFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#087FC5] hover:underline"
            >
              <span>Open on lighthousewaterpark.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
