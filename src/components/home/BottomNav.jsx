import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Home, Star, Image, LayoutGrid } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/', Icon: Home, fillOnActive: true },
  { id: 'experiences', label: 'Experiences', to: '/experiences', Icon: Star, fillOnActive: true },
  { id: 'gallery', label: 'Gallery', to: '/gallery', Icon: Image, fillOnActive: false },
  { id: 'more', label: 'More', to: '/more', Icon: LayoutGrid, fillOnActive: true },
];

export default function BottomNav() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white rounded-t-[20px] shadow-[0_-6px_22px_rgba(6,59,112,0.09)] border-t border-[#D6EAF8] pb-[env(safe-area-inset-bottom)]"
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
                isActive ? 'text-[#063B70]' : 'text-[#66839D] hover:text-[#087FC5]'
              }`}
            >
              <Motion.span
                animate={{ scale: isActive && !prefersReducedMotion ? 1.07 : 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className="flex items-center justify-center"
              >
                <Icon
                  className="w-[21px] h-[21px]"
                  fill={isActive && fillOnActive ? '#063B70' : 'none'}
                  strokeWidth={isActive ? 2.2 : 1.85}
                />
              </Motion.span>
              <span
                className={`text-[11px] leading-none ${
                  isActive ? 'font-bold text-[#063B70]' : 'font-medium text-[#66839D]'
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
                  className="absolute bottom-0 w-10 h-[3px] rounded-t-full bg-[#087FC5]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
