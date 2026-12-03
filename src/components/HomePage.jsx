import React, { useState } from 'react';
import { useMiniAppShell } from './home/MiniAppShell';
import HeroBanner from './home/HeroBanner';
import BookingPanel from './home/BookingPanel';
import MenuShortcuts from './home/MenuShortcuts';
import AttractionsSection from './home/AttractionsSection';
import ExperiencesStrip from './home/ExperiencesStrip';
import SocialAndLocationCards from './home/SocialAndLocationCards';

export default function HomePage() {
  const { openDrawer, openTimings } = useMiniAppShell();

  const [visitDate, setVisitDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 2. Hero Promotional Banner */}
      <HeroBanner />

      {/* 3. Visit Date & Guests Booking Panel */}
      <BookingPanel
        visitDate={visitDate}
        onVisitDateChange={setVisitDate}
        adults={adults}
        childrenCount={childrenCount}
        onAdultsChange={setAdults}
        onChildrenChange={setChildrenCount}
      />

      {/* 4. Menu Shortcut Grid (8 items) */}
      <MenuShortcuts
        onViewAll={openDrawer}
        onTimingsClick={openTimings}
        onScrollToSection={scrollToSection}
      />

      {/* 5. Our Attractions + Book Online Pay Less strip */}
      <AttractionsSection />

      {/* 6. Experiences Promotional Strip */}
      <ExperiencesStrip />

      {/* 7 & 8. Follow Us & Our Location Cards */}
      <SocialAndLocationCards />
    </>
  );
}
