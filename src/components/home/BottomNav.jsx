import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Home, Star, Ticket, MoreHorizontal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/', Icon: Home, fillOnActive: true },
  { id: 'offers', label: 'Offers', to: '/offers', Icon: Star, fillOnActive: true },
  { id: 'tickets', label: 'Tickets', to: '/tickets', Icon: Ticket, fillOnActive: true },
  { id: 'more', label: 'More', to: '/more', Icon: MoreHorizontal, fillOnActive: false },
];

export default function BottomNav() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white rounded-t-[24px] shadow-[0_-6px_24px_rgba(8,43,102,0.10)] border-t border-[#DCE8F6]/80 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-[64px] max-w-[600px] mx-auto">
        {NAV_ITEMS.map((item) => {
          const { id, label, to, Icon, fillOnActive } = item;
          const isActive = location.pathname === to;
          return (
            <Link
              key={id}
              to={to}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors ${
                isActive ? 'text-[#075FE5]' : 'text-[#08245F] hover:text-[#075FE5]'
              }`}
            >
              <Motion.span
                animate={{ scale: isActive && !prefersReducedMotion ? 1.08 : 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className="flex items-center justify-center"
              >
                <Icon
                  className="w-[22px] h-[22px]"
                  fill={isActive && fillOnActive ? '#075FE5' : 'none'}
                  strokeWidth={isActive ? 2 : 1.9}
                />
              </Motion.span>
              <span
                className={`text-[11px] leading-none ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {label}
              </span>
              {isActive && (
                <Motion.span
                  layoutId="bottomNavIndicator"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  aria-hidden="true"
                  className="absolute bottom-0 w-10 h-[3px] rounded-t-full bg-[#075FE5]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
