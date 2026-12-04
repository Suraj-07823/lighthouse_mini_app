import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Phone, ShieldCheck, Ticket } from 'lucide-react';
import PageHero from './home/PageHero';
import SectionHeading from './home/SectionHeading';
import { useMiniAppShell } from './home/MiniAppShell';
import {
  TICKET_PACKAGES_DATA,
  OFFICIAL_WEBSITE_URL,
  PARK_INFO,
} from '../data/homepageData';

function TicketHeroGraphic() {
  return (
    <div
      aria-hidden="true"
      className="hidden min-[380px]:flex flex-col justify-center -rotate-6 bg-[#FFD21F] text-[#08245F] rounded-[16px] px-3.5 py-2.5 sm:px-5 sm:py-3.5 shadow-[0_12px_24px_rgba(8,36,95,0.28)] border-2 border-dashed border-[#08245F]/35"
    >
      <div className="flex items-center gap-1.5">
        <Ticket className="w-4 h-4 sm:w-5 sm:h-5 text-[#08245F]" strokeWidth={2.2} />
        <span className="font-heading font-extrabold text-[10px] sm:text-[12px] tracking-[0.04em] uppercase">
          LIGHTHOUSE
        </span>
      </div>
      <span className="font-heading font-bold text-[8.5px] sm:text-[10px] tracking-[0.14em] uppercase text-[#08245F]/80 mt-0.5">
        WATERPARK PASS
      </span>
    </div>
  );
}

export default function TicketsPage() {
  const {
    selectedPackageId,
    setSelectedPackageId,
    openEnquiryModal,
    visitDate,
    adults,
    childrenCount,
  } = useMiniAppShell();

  const selectedPkg =
    TICKET_PACKAGES_DATA.find((pkg) => pkg.id === selectedPackageId) || null;

  const scrollToPackages = () => {
    const el = document.getElementById('ticket-packages');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        ariaLabel="Book tickets hero"
        image="/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp"
        imageAlt="Visitors sliding down water slides at Lighthouse Waterpark & Resort"
        imagePosition="center 40%"
        titleLine1="Book Your"
        titleHighlight="Tickets Online"
        subtitle="Skip the queue & enjoy more fun!"
        ctaLabel="Book Now"
        onCtaClick={scrollToPackages}
        rightAddon={<TicketHeroGraphic />}
      />

      {/* Ticket Packages Section */}
      <section
        id="ticket-packages"
        aria-labelledby="packages-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading
          id="packages-heading"
          title="Ticket Packages"
          className="mb-1.5"
        />
        <p className="text-[12.5px] sm:text-[14px] text-[#536987] leading-snug mb-4 max-w-[680px]">
          Choose a pass to review confirmed park rates, then proceed to{' '}
          <span className="font-semibold text-[#08245F]">lighthousewaterpark.com</span>{' '}
          for live availability and booking.
        </p>

        {/* Package Comparison Cards */}
        <div className="space-y-3.5 sm:space-y-4 md:grid md:grid-cols-3 md:gap-5 md:space-y-0">
          {TICKET_PACKAGES_DATA.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`bg-white rounded-[20px] p-3.5 sm:p-4 transition-all flex md:flex-col items-center md:items-stretch gap-3.5 ${
                  isSelected
                    ? 'border-2 border-[#075FE5] shadow-[0_10px_26px_rgba(7,95,229,0.18)] ring-2 ring-[#075FE5]/15'
                    : 'border border-[#DCE8F6]/80 shadow-[0_8px_22px_rgba(8,36,95,0.08)]'
                }`}
              >
                {/* Left Thumbnail */}
                <div className="w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] md:w-full md:h-[146px] rounded-[14px] overflow-hidden shrink-0 bg-[#EAF7FF]">
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details + Select Button */}
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading font-bold text-[15px] sm:text-[17px] text-[#08245F] leading-tight">
                        {pkg.title}
                      </h3>
                      <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EAF7FF] text-[#075FE5] whitespace-nowrap">
                        {pkg.subtitle}
                      </span>
                    </div>

                    <p className="text-[11.5px] sm:text-[12.5px] text-[#536987] mt-1 leading-snug">
                      {pkg.description}
                    </p>
                    <p className="text-[10.5px] sm:text-[11.5px] text-[#536987] mt-0.5 leading-snug">
                      {pkg.confirmedDetail}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <p className="font-heading font-extrabold text-[17px] sm:text-[19px] text-[#08245F] leading-none whitespace-nowrap">
                      {pkg.priceDisplay}
                      <span className="text-[11px] font-medium text-[#536987] ml-1">
                        {pkg.priceUnit}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedPackageId(isSelected ? '' : pkg.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 min-h-[38px] rounded-full font-heading font-bold text-[12px] transition-colors shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#075FE5] text-white shadow-[0_4px_12px_rgba(7,95,229,0.28)]'
                          : 'bg-[#EAF7FF] border border-[#075FE5]/40 text-[#075FE5] hover:bg-[#075FE5] hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <span>Select</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Package Continuation Panel (preserves choice & connects to official flow without faking checkout) */}
        {selectedPkg && (
          <div
            role="region"
            aria-label="Selected package continuation"
            className="mt-4 rounded-[20px] bg-white border-2 border-[#075FE5]/30 p-4 sm:p-5 shadow-[0_10px_24px_rgba(8,36,95,0.10)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.08em] text-[#075FE5] bg-[#EAF7FF] px-2.5 py-0.5 rounded-full">
                Selected Package
              </span>
              <h3 className="font-heading font-bold text-[16px] sm:text-[18px] text-[#08245F] mt-1">
                {selectedPkg.title} ({selectedPkg.subtitle}) — {selectedPkg.priceDisplay}
              </h3>
              <p className="text-[12px] text-[#536987] mt-0.5">
                {visitDate ? `Visit date: ${visitDate.split('-').reverse().join('-')} · ` : ''}
                Guests: {adults} {adults === 1 ? 'Adult' : 'Adults'}
                {childrenCount > 0 ? `, ${childrenCount} ${childrenCount === 1 ? 'Child' : 'Children'}` : ''}
                {' · '}Complete live booking &amp; confirmation on lighthousewaterpark.com.
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap shrink-0">
              <a
                href={PARK_INFO.phones[0].href}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#EAF7FF] hover:bg-[#d7eeff] text-[#08245F] font-heading font-semibold text-xs sm:text-[13px] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#075FE5]" />
                <span>Call Desk</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal(`${selectedPkg.title} (${selectedPkg.subtitle} — ${selectedPkg.priceDisplay})`)
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full text-white font-heading font-bold text-xs sm:text-[13px] shadow-[0_8px_18px_rgba(243,27,115,0.26)] hover:brightness-105 transition cursor-pointer"
                style={{ background: 'linear-gradient(90deg, #F31B73 0%, #FF792D 100%)' }}
              >
                <span>Continue on Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Secure Online Booking Reassurance Strip */}
        <div className="mt-4 rounded-[18px] bg-[#EAF7FF] border border-[#DCE8F6] px-4 py-3.5 sm:px-6 flex items-center justify-between gap-3">
          <span className="w-9 h-9 rounded-full bg-white text-[#075FE5] flex items-center justify-center shadow-xs shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </span>

          <div className="text-center flex-1 min-w-0">
            <p className="font-heading font-bold text-[14px] sm:text-[15.5px] text-[#08245F]">
              Secure Online Booking
            </p>
            <p className="text-[11.5px] sm:text-[12.5px] text-[#536987] font-medium">
              Fast &bull; Safe &bull; Official Portal (lighthousewaterpark.com)
            </p>
          </div>

          <span className="w-9 h-9 rounded-full bg-white text-[#075FE5] flex items-center justify-center shadow-xs shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </span>
        </div>

        {/* Lower Promotional Card: Plan Your Perfect Day */}
        <div className="group relative mt-4 rounded-[20px] sm:rounded-[22px] overflow-hidden h-[126px] sm:h-[156px] shadow-[0_8px_22px_rgba(8,36,95,0.10)] bg-[#08245F]">
          <img
            src="/assets/Common/images/waterPark.webp"
            alt="Guests enjoying Lighthouse Waterpark wave pool"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,36,95,0.12) 0%, rgba(8,36,95,0.88) 100%)',
            }}
          />

          <div className="relative z-10 h-full p-4 sm:p-6 flex items-end justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-[17px] sm:text-[21px] text-white leading-tight">
                Plan Your Perfect Day
              </h3>
              <p className="text-[12px] sm:text-[13.5px] text-white/90 mt-0.5">
                Get your tickets on our official portal &middot;{' '}
                <Link
                  to="/family-picnic"
                  className="underline font-semibold text-[#FFD21F] hover:text-white transition-colors"
                >
                  Compare Family Outings
                </Link>
              </p>
            </div>
            <a
              href={OFFICIAL_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get your tickets on lighthousewaterpark.com"
              className="w-10 h-10 rounded-full bg-white text-[#08245F] flex items-center justify-center shadow-sm shrink-0 hover:scale-105 transition-transform"
            >
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
