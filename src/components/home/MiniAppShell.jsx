import React, { createContext, useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import BrandHeader from './BrandHeader';
import HomeWaveFooter from './HomeWaveFooter';
import BottomNav from './BottomNav';
import { HelpSupportModal, TimingsModal } from './InfoModals';

const TAB_ORDER = {
  '/': 0,
  '/experiences': 1,
  '/top-attractions': 1,
  '/gallery': 2,
  '/more': 3,
  '/location': 3,
  '/book': 4,
  '/thank-you': 5,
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
  openHelp: () => {},
  visitDate: '',
  setVisitDate: () => {},
  adults: 2,
  setAdults: () => {},
  childrenCount: 0,
  setChildrenCount: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export function useMiniAppShell() {
  return useContext(MiniAppShellContext);
}

const pageVariants = {
  enter: ({ direction, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : direction * 22,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: ({ direction, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : direction * -16,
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
  const [helpOpen, setHelpOpen] = useState(false);
  const [visitDate, setVisitDate] = useState(() => getTomorrowISO());
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);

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

  const isThankYouScreen = location.pathname === '/thank-you';

  const contextValue = {
    openDrawer: () => setDrawerOpen(true),
    openTimings: () => setTimingsOpen(true),
    openHelp: () => setHelpOpen(true),
    visitDate,
    setVisitDate,
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
  };

  const transitionCustom = {
    direction: navState.direction,
    reduced: Boolean(prefersReducedMotion),
  };

  return (
    <MiniAppShellContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#EAF6FF] text-[#063B70] flex flex-col">
        {!isThankYouScreen && (
          <BrandHeader
            isDrawerOpen={drawerOpen}
            onOpenDrawer={() => setDrawerOpen(true)}
            onCloseDrawer={() => setDrawerOpen(false)}
            onTimingsClick={() => setTimingsOpen(true)}
          />
        )}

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

        {!isThankYouScreen && <HomeWaveFooter />}

        {!isThankYouScreen && <BottomNav />}

        <TimingsModal isOpen={timingsOpen} onClose={() => setTimingsOpen(false)} />
        <HelpSupportModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
      </div>
    </MiniAppShellContext.Provider>
  );
}
