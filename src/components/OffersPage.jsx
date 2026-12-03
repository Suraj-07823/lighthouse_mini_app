import React, { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import MiniAppShell from './home/MiniAppShell';
import {
  OFFERS_FILTER_TABS,
  GENERAL_OFFERS_DATA,
  OFFICIAL_WEBSITE_URL,
} from '../data/homepageData';

export default function OffersPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredOffers =
    activeCategory === 'all'
      ? GENERAL_OFFERS_DATA
      : GENERAL_OFFERS_DATA.filter((item) => item.category === activeCategory);

  const scrollToOffers = () => {
    const el = document.getElementById('offers-list');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MiniAppShell>
      {() => (
        <>
          {/* Hero Banner */}
          <section
            aria-label="Special offers hero"
            className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
          >
            <div className="relative w-full h-[250px] sm:h-[300px] lg:h-[340px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_8px_22px_rgba(8,43,102,0.10)] bg-[#082B66]">
              <img
                src="/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp"
                alt="Waterpark slides at Lighthouse Waterpark & Resort"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover object-center brightness-[1.06] saturate-[1.1]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(96deg, rgba(8, 43, 102, 0.84) 0%, rgba(8, 43, 102, 0.56) 52%, rgba(8, 43, 102, 0.14) 100%)',
                }}
              />

              <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-12 max-w-[340px] sm:max-w-[480px]">
                <h1 className="font-heading font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.08] tracking-tight text-white">
                  <span className="block">Our Special</span>
                  <span className="block text-[#FFD21A]">Offers</span>
                </h1>
                <p className="mt-2 text-[13px] sm:text-[15px] text-white/95 font-medium leading-snug max-w-[260px] sm:max-w-[360px]">
                  Make your visit more exciting with amazing deals!
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={scrollToOffers}
                    className="inline-flex items-center gap-2 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 rounded-full shadow-[0_6px_16px_rgba(8,43,102,0.24)] transition-colors cursor-pointer"
                  >
                    <span>Explore Offers</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Filter Pills + Offers List */}
          <section
            id="offers-list"
            aria-label="Available park offers"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
          >
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {OFFERS_FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#075DE0] text-white shadow-[0_4px_12px_rgba(7,93,224,0.28)]'
                        : 'bg-[#E3F2FF] text-[#082B66] hover:bg-[#D4EBFF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Offer Cards */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
              {filteredOffers.map((offer) => (
                <article
                  key={offer.id}
                  className="relative rounded-[22px] bg-gradient-to-r from-[#EAF5FF] via-[#F5FAFF] to-white shadow-[0_8px_22px_rgba(8,43,102,0.08)] border border-white overflow-hidden grid grid-cols-[1fr_132px] sm:grid-cols-[1fr_170px] min-h-[136px] sm:min-h-[156px]"
                >
                  {/* Left Text Content */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between gap-2 min-w-0">
                    <div>
                      <span
                        className={`inline-block text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${offer.badgeClass}`}
                      >
                        {offer.badge}
                      </span>
                      <h2 className="font-heading font-bold text-[17px] sm:text-[20px] text-[#082B66] leading-tight mt-1.5">
                        {offer.title}
                      </h2>
                      <p className="font-heading font-extrabold text-[15px] sm:text-[17px] text-[#075DE0] leading-snug">
                        {offer.highlight}
                      </p>
                      <p className="text-[11.5px] sm:text-[12.5px] text-[#587092] mt-0.5 leading-snug">
                        {offer.subtitle}
                      </p>
                    </div>

                    <a
                      href={offer.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-bold text-[#082B66] hover:text-[#075DE0] transition-colors w-fit mt-1"
                    >
                      <span>Know More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Right Genuine Image */}
                  <div className="relative h-full overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#F5FAFF] to-transparent"
                    />
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Book Online & Save Banner */}
            <div
              className="mt-5 rounded-[20px] sm:rounded-[22px] px-4 py-3.5 sm:px-7 sm:py-4 flex items-center justify-between gap-3 shadow-[0_10px_24px_rgba(7,93,224,0.22)]"
              style={{
                background: 'linear-gradient(125deg, #075DE0 0%, #0A84FF 65%, #4DB7FF 100%)',
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                  <Gift className="w-6 h-6 text-white" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="font-heading font-extrabold text-[15px] sm:text-[18px] text-white leading-tight">
                    Book Online &amp; <span className="text-[#FFD21A]">Save</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-white/90 truncate">
                    Check live offer terms &amp; complete booking on lighthousewaterpark.com
                  </p>
                </div>
              </div>

              <a
                href={OFFICIAL_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-md transition-colors"
              >
                <span>Book Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </div>
          </section>
        </>
      )}
    </MiniAppShell>
  );
}
