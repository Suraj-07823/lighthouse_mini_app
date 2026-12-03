import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Ticket,
  Zap,
  Percent,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import MiniAppShell from './home/MiniAppShell';
import AquaWaveAccent from './home/AquaWaveAccent';
import {
  TICKET_PACKAGES_DATA,
  WHY_BOOK_ONLINE,
  OFFICIAL_WEBSITE_URL,
} from '../data/homepageData';

const BENEFIT_ICONS = {
  instant: Zap,
  deals: Percent,
  mobile: Smartphone,
  secure: ShieldCheck,
};

export default function TicketsPage() {
  const scrollToPackages = () => {
    const el = document.getElementById('ticket-packages');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MiniAppShell>
      {() => (
        <>
          {/* Hero Banner */}
          <section
            aria-label="Tickets and packages hero"
            className="w-full lg:max-w-[1200px] lg:mx-auto lg:px-6 lg:pt-3"
          >
            <div className="relative w-full h-[250px] sm:h-[300px] lg:h-[340px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] shadow-[0_8px_22px_rgba(8,43,102,0.10)] bg-[#082B66]">
              <img
                src="/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp"
                alt="Yellow and blue water slides at Lighthouse Waterpark & Resort"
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
                  <span className="block">Tickets &amp;</span>
                  <span className="block text-[#FFD21A]">Packages</span>
                </h1>
                <p className="mt-2 text-[13px] sm:text-[15px] text-white/95 font-medium leading-snug max-w-[260px] sm:max-w-[360px]">
                  Choose the best ticket for your adventure!
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={scrollToPackages}
                    className="inline-flex items-center gap-2 bg-[#FFD21A] hover:bg-[#f5c400] text-[#082B66] font-heading font-bold text-[12.5px] sm:text-[14px] px-5 py-2.5 rounded-full shadow-[0_6px_16px_rgba(8,43,102,0.24)] transition-colors cursor-pointer"
                  >
                    <span>View Packages</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* All Ticket Packages */}
          <section
            id="ticket-packages"
            aria-labelledby="packages-heading"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
          >
            <div className="flex items-start justify-between mb-3.5">
              <div>
                <h2
                  id="packages-heading"
                  className="font-heading font-bold text-[18px] sm:text-[22px] text-[#082B66] leading-tight"
                >
                  All Ticket Packages
                </h2>
                <AquaWaveAccent />
              </div>
              <a
                href={OFFICIAL_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-[#075DE0] hover:underline pt-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              {TICKET_PACKAGES_DATA.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-[20px] p-3 sm:p-4 shadow-[0_6px_18px_rgba(8,43,102,0.08)] border border-[#DCE8F6]/80 flex md:flex-col items-center md:items-stretch gap-3"
                >
                  <div className="w-[84px] h-[84px] md:w-full md:h-[140px] rounded-[14px] overflow-hidden shrink-0 bg-[#DDF1FF]">
                    <img
                      src={pkg.image}
                      alt={pkg.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-[15px] sm:text-[17px] text-[#082B66] leading-tight">
                        {pkg.title}
                      </h3>
                      <p className="text-[11.5px] sm:text-[12.5px] text-[#587092] mt-1 leading-snug">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-[#DCE8F6]/70">
                      <span className="text-[11.5px] font-bold text-[#082B66]">
                        {pkg.meta}
                      </span>
                      <a
                        href={pkg.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E3F2FF] hover:bg-[#075DE0] text-[#075DE0] hover:text-white font-heading font-bold text-[11.5px] transition-colors shrink-0"
                      >
                        <span>Book</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Book Online Redirect Banner */}
            <a
              href={OFFICIAL_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-[#FFF6D6] hover:bg-[#ffefbc] border border-[#FFE596] rounded-[18px] p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs shrink-0">
                  <Ticket className="w-5 h-5 text-[#075DE0] -rotate-12" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[14px] sm:text-[15px] text-[#082B66]">
                    Book Online on Official Website
                  </p>
                  <p className="text-[11.5px] sm:text-xs text-[#587092] truncate">
                    Proceed to lighthousewaterpark.com for live ticket rates &amp; checkout
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#082B66] shrink-0" />
            </a>
          </section>

          {/* Why Book Online? */}
          <section
            aria-labelledby="why-book-heading"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-5 sm:mt-7"
          >
            <h2
              id="why-book-heading"
              className="font-heading font-bold text-[17px] sm:text-[20px] text-[#082B66] mb-3"
            >
              Why Book Online?
            </h2>

            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {WHY_BOOK_ONLINE.map((item) => {
                const Icon = BENEFIT_ICONS[item.id] || Zap;
                return (
                  <div
                    key={item.id}
                    className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-b from-[#F5FAFF] to-[#E3F1FF] border border-white/90 py-3 px-1.5 sm:py-4 flex flex-col items-center justify-center text-center gap-1.5 shadow-[0_4px_12px_rgba(8,43,102,0.06)]"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#075DE0]" strokeWidth={2.1} />
                    <span className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#082B66] leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </MiniAppShell>
  );
}
