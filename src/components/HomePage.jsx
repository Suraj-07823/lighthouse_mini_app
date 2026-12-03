import React, { useState } from 'react';
import BrandHeader from './home/BrandHeader';
import HeroBanner from './home/HeroBanner';
import BookingPanel from './home/BookingPanel';
import MenuShortcuts from './home/MenuShortcuts';
import AttractionsSection from './home/AttractionsSection';
import ExperiencesStrip from './home/ExperiencesStrip';
import SocialAndLocationCards from './home/SocialAndLocationCards';
import HomeWaveFooter from './home/HomeWaveFooter';
import BottomNav from './home/BottomNav';
import { TimingsModal, AccountSheet } from './home/InfoModals';
import ReservationForm from './ReservationForm';

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [timingsOpen, setTimingsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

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
    <div className="min-h-screen bg-[#F3F8FF] text-[#102B5C]">
      {/* 1. Brand Header & Slide-out Hamburger Menu */}
      <BrandHeader
        isDrawerOpen={drawerOpen}
        onOpenDrawer={() => setDrawerOpen(true)}
        onCloseDrawer={() => setDrawerOpen(false)}
        onBookClick={() => setBookingOpen(true)}
        onTimingsClick={() => setTimingsOpen(true)}
      />

      <main>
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
          onSubmitBooking={() => setBookingOpen(true)}
        />

        {/* 4. Menu Shortcut Grid (8 items) */}
        <MenuShortcuts
          onViewAll={() => setDrawerOpen(true)}
          onBookClick={() => setBookingOpen(true)}
          onTimingsClick={() => setTimingsOpen(true)}
          onScrollToSection={scrollToSection}
        />

        {/* 5. Our Attractions + Book Online Pay Less strip */}
        <AttractionsSection onBookClick={() => setBookingOpen(true)} />

        {/* 6. Experiences Promotional Strip */}
        <ExperiencesStrip />

        {/* 7 & 8. Follow Us & Our Location Cards */}
        <SocialAndLocationCards />
      </main>

      {/* Navy Wave Brand Footer */}
      <HomeWaveFooter />

      {/* 9. Fixed Bottom Navigation (mobile & tablet) */}
      <BottomNav
        onTicketsClick={() => setBookingOpen(true)}
        onAccountClick={() => setAccountOpen(true)}
      />

      {/* Connected Working Booking Flow */}
      {bookingOpen && (
        <ReservationForm
          onClose={() => setBookingOpen(false)}
          initialVisitDate={visitDate}
          initialAdults={adults}
          initialChildren={childrenCount}
          destination={{
            title: 'Lighthouse Waterpark & Resort',
            price: 'Day Passes & Packages',
            image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
          }}
        />
      )}

      {/* Park Timings Sheet */}
      <TimingsModal
        isOpen={timingsOpen}
        onClose={() => setTimingsOpen(false)}
        onBookClick={() => setBookingOpen(true)}
      />

      {/* Guest Account / Booking Help Sheet */}
      <AccountSheet
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        onBookClick={() => setBookingOpen(true)}
      />
    </div>
  );
}
