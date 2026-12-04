import React, { createContext, useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import BrandHeader from './BrandHeader';
import HomeWaveFooter from './HomeWaveFooter';
import BottomNav from './BottomNav';
import { TimingsModal } from './InfoModals';
import BookingRedirectModal from './BookingRedirectModal';

const TAB_ORDER = {
  '/': 0,
  '/offers': 1,
  '/tickets': 2,
  '/more': 3,
};

function getTomorrowISO() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const MiniAppShellContext = createContext({
  openDrawer: () => {},
  openTimings: () => {},
  openEnquiryModal: () => {},
  visitDate: '',
  setVisitDate: () => {},
  adults: 2,
  setAdults: () => {},
  childrenCount: 0,
  setChildrenCount: () => {},
  selectedPackageId: '',
  setSelectedPackageId: () => {},
  lastRedirectUrl: '',
});

// eslint-disable-next-line react-refresh/only-export-components
export function useMiniAppShell() {
  return useContext(MiniAppShellContext);
}

const pageVariants = {
  enter: ({ direction, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : direction * 24,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: ({ direction, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : direction * -18,
    transition: {
      duration: 0.14,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

export default function MiniAppShell({ children }) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [timingsOpen, setTimingsOpen] = useState(false);
  const [visitDate, setVisitDate] = useState(() => getTomorrowISO());
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [contactInfo, setContactInfo] = useState({
    fullName: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [enquiryModal, setEnquiryModal] = useState({
    isOpen: false,
    packageLabel: '',
  });
  const [lastRedirectUrl, setLastRedirectUrl] = useState('');

  const [navState, setNavState] = useState({
    path: location.pathname,
    direction: 1,
  });

  if (location.pathname !== navState.path) {
    const prevIdx = TAB_ORDER[navState.path] ?? 0;
    const nextIdx = TAB_ORDER[location.pathname] ?? 0;
    setNavState({
      path: location.pathname,
      direction: nextIdx >= prevIdx ? 1 : -1,
    });
  }

  const handleExitComplete = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const contextValue = {
    openDrawer: () => setDrawerOpen(true),
    openTimings: () => setTimingsOpen(true),
    openEnquiryModal: (packageLabel = '') =>
      setEnquiryModal({ isOpen: true, packageLabel }),
    visitDate,
    setVisitDate,
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
    selectedPackageId,
    setSelectedPackageId,
    lastRedirectUrl,
  };

  const transitionCustom = {
    direction: navState.direction,
    reduced: Boolean(prefersReducedMotion),
  };

  return (
    <MiniAppShellContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F5F9FF] text-[#08245F] flex flex-col">
        <BrandHeader
          isDrawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onCloseDrawer={() => setDrawerOpen(false)}
          onTimingsClick={() => setTimingsOpen(true)}
        />

        <main className="flex-1 overflow-x-clip">
          <AnimatePresence
            mode="wait"
            custom={transitionCustom}
            initial={false}
            onExitComplete={handleExitComplete}
          >
            <Motion.div
              key={location.pathname}
              custom={transitionCustom}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {children}
            </Motion.div>
          </AnimatePresence>
        </main>

        <HomeWaveFooter />

        <BottomNav />

        <TimingsModal isOpen={timingsOpen} onClose={() => setTimingsOpen(false)} />

        <BookingRedirectModal
          isOpen={enquiryModal.isOpen}
          onClose={() => setEnquiryModal({ isOpen: false, packageLabel: '' })}
          visitDate={visitDate}
          adults={adults}
          childrenCount={childrenCount}
          packageLabel={enquiryModal.packageLabel}
          contactInfo={contactInfo}
          onContactChange={setContactInfo}
          onRedirectTriggered={(url) => setLastRedirectUrl(url)}
        />
      </div>
    </MiniAppShellContext.Provider>
  );
}
