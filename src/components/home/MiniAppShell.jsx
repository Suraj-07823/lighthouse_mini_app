import React, { useState } from 'react';
import BrandHeader from './BrandHeader';
import HomeWaveFooter from './HomeWaveFooter';
import BottomNav from './BottomNav';
import { TimingsModal } from './InfoModals';

export default function MiniAppShell({
  children,
  drawerOpen: controlledDrawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  timingsOpen: controlledTimingsOpen,
  onOpenTimings,
  onCloseTimings,
}) {
  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);
  const [localTimingsOpen, setLocalTimingsOpen] = useState(false);

  const isDrawerOpen = controlledDrawerOpen ?? localDrawerOpen;
  const isTimingsOpen = controlledTimingsOpen ?? localTimingsOpen;

  const handleOpenDrawer = onOpenDrawer || (() => setLocalDrawerOpen(true));
  const handleCloseDrawer = onCloseDrawer || (() => setLocalDrawerOpen(false));
  const handleOpenTimings = onOpenTimings || (() => setLocalTimingsOpen(true));
  const handleCloseTimings = onCloseTimings || (() => setLocalTimingsOpen(false));

  return (
    <div className="min-h-screen bg-[#F3F8FF] text-[#102B5C] flex flex-col">
      <BrandHeader
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={handleOpenDrawer}
        onCloseDrawer={handleCloseDrawer}
        onTimingsClick={handleOpenTimings}
      />

      <main className="flex-1">{children({ openDrawer: handleOpenDrawer, openTimings: handleOpenTimings })}</main>

      <HomeWaveFooter />

      <BottomNav />

      <TimingsModal isOpen={isTimingsOpen} onClose={handleCloseTimings} />
    </div>
  );
}
