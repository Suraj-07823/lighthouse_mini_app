import React, { useState } from 'react';
import { ArrowRight, CalendarCheck, Gift } from 'lucide-react';
import PageHero from './home/PageHero';
import SectionHeading from './home/SectionHeading';
import { useMiniAppShell } from './home/MiniAppShell';
import {
  OFFERS_FILTER_TABS,
  GENERAL_OFFERS_DATA,
} from '../data/homepageData';

function OffersDiscountTag() {
  return (
    <div
      aria-label="Up to 50% off on active offers"
      className="relative rotate-6 bg-gradient-to-b from-[#FF4B3A] to-[#D92027] text-white rounded-[18px] px-3.5 py-2.5 sm:px-5 sm:py-3.5 shadow-[0_12px_24px_rgba(8,36,95,0.28)] border border-white/30 text-center"
    >
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full bg-[#8DDCFF] border border-white/80 block mx-auto mb-1"
      />
      <span className="block font-heading font-extrabold text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-white/95">
        UP TO
      </span>
      <span className="block font-heading font-extrabold text-[22px] sm:text-[30px] leading-none">
        50%
      </span>
      <span className="block font-heading font-bold text-[10px] sm:text-[12px] tracking-[0.14em] uppercase mt-0.5">
        OFF
      </span>
    </div>
  );
}

export default function OffersPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { openEnquiryModal } = useMiniAppShell();

  const filteredOffers =
    activeCategory === 'all'
      ? GENERAL_OFFERS_DATA
      : GENERAL_OFFERS_DATA.filter((item) => item.categories.includes(activeCategory));

  const scrollToOffers = () => {
    const el = document.getElementById('offers-list');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        ariaLabel="Exclusive offers hero"
        image="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
        imageAlt="Colorful water slides at Lighthouse Waterpark & Resort"
        imagePosition="center 35%"
        titleLine1="Exclusive"
        titleHighlight="Offers!"
        subtitle="Make your visit more exciting with our special deals."
        ctaLabel="Grab the Deal"
        onCtaClick={scrollToOffers}
        rightAddon={<OffersDiscountTag />}
      />

      {/* Exclusive Offers Heading, Category Filters & Offer Cards */}
      <section
        id="offers-list"
        aria-labelledby="offers-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
      >
        <SectionHeading
          id="offers-heading"
          title="Exclusive Offers"
          className="mb-1.5"
        />
        <p className="text-[12.5px] sm:text-[14px] text-[#536987] leading-snug mb-3.5 max-w-[680px]">
          Browse verified park deals &amp; group rates. Live availability and final booking happen on{' '}
          <span className="font-semibold text-[#08245F]">lighthousewaterpark.com</span>.
        </p>

        {/* Horizontal Category Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter offers by category"
          className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1"
        >
          {OFFERS_FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 sm:px-4 py-2 min-h-[38px] sm:min-h-[40px] rounded-full text-[11.5px] sm:text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#075FE5] text-white shadow-[0_4px_12px_rgba(7,95,229,0.28)]'
                    : 'bg-white text-[#08245F] border border-[#DCE8F6] hover:bg-[#EAF7FF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Offer Cards: Image Left, Details Center, Compact Book Now CTA Right */}
        {filteredOffers.length === 0 ? (
          <div className="mt-4 bg-white rounded-[20px] p-6 text-center border border-[#DCE8F6] shadow-[0_8px_22px_rgba(8,36,95,0.06)]">
            <p className="font-heading font-bold text-[#08245F]">
              No active deals under this category right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-3 px-4 py-2 rounded-full bg-[#075FE5] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Offers
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {filteredOffers.map((offer) => (
              <article
                key={offer.id}
                className="bg-white rounded-[20px] p-2.5 sm:p-4 shadow-[0_8px_22px_rgba(8,36,95,0.08)] border border-[#DCE8F6]/70 flex items-center gap-2.5 sm:gap-4"
              >
                {/* Left Thumbnail */}
                <div className="w-[78px] h-[86px] sm:w-[112px] sm:h-[112px] rounded-[14px] overflow-hidden shrink-0 bg-[#EAF7FF]">
                  <img
                    src={offer.image}
                    alt={offer.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Center Details */}
                <div className="flex-1 min-w-0">
                  <span
                    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${offer.badgeClass}`}
                  >
                    {offer.badge}
                  </span>

                  <h3 className="font-heading font-bold text-[13.5px] sm:text-[17px] text-[#08245F] leading-tight mt-1">
                    {offer.title}
                  </h3>

                  <p className="font-heading font-semibold text-[11.5px] sm:text-[13.5px] text-[#075FE5] leading-snug mt-0.5">
                    {offer.highlight}
                  </p>

                  {offer.validity && (
                    <p className="mt-1 flex items-center gap-1 text-[10.5px] sm:text-[12px] text-[#536987] leading-tight">
                      <CalendarCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#536987] shrink-0" />
                      <span>{offer.validity}</span>
                    </p>
                  )}

                  {/* Narrow fallback CTA below content on < 365px screens */}
                  <div className="mt-2 min-[365px]:hidden">
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(`${offer.title} (${offer.highlight})`)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EAF7FF] hover:bg-[#075FE5] text-[#075FE5] hover:text-white font-heading font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Right Compact Pill CTA */}
                <button
                  type="button"
                  onClick={() => openEnquiryModal(`${offer.title} (${offer.highlight})`)}
                  className="hidden min-[365px]:inline-flex items-center gap-1 px-2.5 py-2 sm:px-3.5 min-h-[38px] rounded-full bg-[#EAF7FF] hover:bg-[#075FE5] text-[#075FE5] hover:text-white font-heading font-bold text-[11px] sm:text-[12.5px] transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Navy Promo Banner: More Fun, More Savings! */}
        <button
          type="button"
          onClick={() => openEnquiryModal('More Fun, More Savings!')}
          className="w-full text-left mt-5 rounded-[20px] sm:rounded-[22px] px-4 py-3.5 sm:px-7 sm:py-4 flex items-center justify-between gap-3 shadow-[0_10px_24px_rgba(8,36,95,0.22)] hover:brightness-105 transition cursor-pointer"
          style={{
            background: 'linear-gradient(125deg, #064A91 0%, #07346F 60%, #08245F 100%)',
          }}
        >
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FFD21F]/18 border border-[#FFD21F]/30 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 text-[#FFD21F]" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="font-heading font-extrabold text-[15px] sm:text-[18px] text-white leading-tight">
                More Fun, More <span className="text-[#FFD21F]">Savings!</span>
              </p>
              <p className="text-[11px] sm:text-xs text-white/85 truncate mt-0.5">
                Book Now &amp; Enjoy the Magic on lighthousewaterpark.com
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="shrink-0 w-9 h-9 rounded-full bg-white/10 text-[#FFD21F] flex items-center justify-center"
          >
            <ArrowRight className="w-5 h-5 stroke-[2.4]" />
          </span>
        </button>
      </section>
    </>
  );
}
