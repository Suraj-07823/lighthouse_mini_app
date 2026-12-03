import React, { useState } from 'react';
import MiniAppShell from './home/MiniAppShell';
import HeroBanner from './home/HeroBanner';
import BookingPanel from './home/BookingPanel';
import MenuShortcuts from './home/MenuShortcuts';
import AttractionsSection from './home/AttractionsSection';
import ExperiencesStrip from './home/ExperiencesStrip';
import SocialAndLocationCards from './home/SocialAndLocationCards';

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [timingsOpen, setTimingsOpen] = useState(false);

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
    <MiniAppShell
      drawerOpen={drawerOpen}
      onOpenDrawer={() => setDrawerOpen(true)}
      onCloseDrawer={() => setDrawerOpen(false)}
      timingsOpen={timingsOpen}
      onOpenTimings={() => setTimingsOpen(true)}
      onCloseTimings={() => setTimingsOpen(false)}
    >
      {() => (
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
            onViewAll={() => setDrawerOpen(true)}
            onTimingsClick={() => setTimingsOpen(true)}
            onScrollToSection={scrollToSection}
          />

          {/* 5. Our Attractions + Book Online Pay Less strip */}
          <AttractionsSection />

          {/* 6. Experiences Promotional Strip */}
          <ExperiencesStrip />

          {/* 7 & 8. Follow Us & Our Location Cards */}
          <SocialAndLocationCards />
        </>
      )}
    </MiniAppShell>
  );
}
