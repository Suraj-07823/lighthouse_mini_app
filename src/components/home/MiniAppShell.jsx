import React, { createContext, useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import BrandHeader from './BrandHeader';
import HomeWaveFooter from './HomeWaveFooter';
import BottomNav from './BottomNav';
import { TimingsModal } from './InfoModals';

const TAB_ORDER = {
  '/': 0,
  '/offers': 1,
  '/tickets': 2,
  '/more': 3,
};

const MiniAppShellContext = createContext({
  openDrawer: () => {},
  openTimings: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export function useMiniAppShell() {
  return useContext(MiniAppShellContext);
}

const pageVariants = {
  enter: ({ direction, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : direction * 28,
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
    x: reduced ? 0 : direction * -20,
    transition: {
      duration: 0.14,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

export default function MiniAppShell({ children }) {
  const location = useLocation();
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [timingsOpen, setTimingsOpen] = useState(false);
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
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  const contextValue = {
    openDrawer: () => setDrawerOpen(true),
    openTimings: () => setTimingsOpen(true),
  };

  const transitionCustom = {
    direction: navState.direction,
    reduced: Boolean(prefersReducedMotion),
  };

  return (
    <MiniAppShellContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F3F8FF] text-[#102B5C] flex flex-col">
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
      </div>
    </MiniAppShellContext.Provider>
  );
}
