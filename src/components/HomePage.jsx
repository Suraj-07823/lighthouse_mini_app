import React from 'react';
import { useMiniAppShell } from './home/MiniAppShell';
import HeroBanner from './home/HeroBanner';
import BookingPanel from './home/BookingPanel';
import MenuShortcuts from './home/MenuShortcuts';
import AttractionsSection from './home/AttractionsSection';
import ExperiencesStrip from './home/ExperiencesStrip';
import SocialAndLocationCards from './home/SocialAndLocationCards';

export default function HomePage() {
  const {
    openDrawer,
    openTimings,
    visitDate,
    setVisitDate,
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
  } = useMiniAppShell();

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 1. Light Sky/Aqua Promotional Hero */}
      <HeroBanner />

      {/* 2. Visit Date & Guests Booking Panel */}
      <BookingPanel
        visitDate={visitDate}
        onVisitDateChange={setVisitDate}
        adults={adults}
        childrenCount={childrenCount}
        onAdultsChange={setAdults}
        onChildrenChange={setChildrenCount}
      />

      {/* 3. Menu Shortcut Grid (8 items) */}
      <MenuShortcuts
        onViewAll={openDrawer}
        onTimingsClick={openTimings}
        onScrollToSection={scrollToSection}
      />

      {/* 4. Our Attractions + Navy Book Online. Pay Less! Banner */}
      <AttractionsSection />

      {/* 5. Experiences Promotional Strip */}
      <ExperiencesStrip />

      {/* 6. Follow Us & Our Location Cards */}
      <SocialAndLocationCards />
    </>
  );
}
