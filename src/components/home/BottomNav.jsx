import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Star, Ticket, User } from 'lucide-react';

export default function BottomNav({ onTicketsClick, onAccountClick }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isOffers = location.pathname === '/offers';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white rounded-t-[24px] shadow-[0_-6px_24px_rgba(8,43,102,0.10)] border-t border-[#DCE8F6]/80 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-[64px] max-w-[600px] mx-auto">
        {/* 1. Home */}
        <Link
          to="/"
          aria-current={isHome ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
            isHome ? 'text-[#075DE0]' : 'text-[#082B66] hover:text-[#075DE0]'
          }`}
        >
          <Home
            className="w-[22px] h-[22px]"
            fill={isHome ? '#075DE0' : 'none'}
            strokeWidth={isHome ? 1.8 : 2}
          />
          <span className="text-[11px] font-semibold leading-none">Home</span>
          {isHome && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 w-10 h-[3px] rounded-t-full bg-[#075DE0]"
            />
          )}
        </Link>

        {/* 2. Offers */}
        <Link
          to="/offers"
          aria-current={isOffers ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
            isOffers ? 'text-[#075DE0]' : 'text-[#082B66] hover:text-[#075DE0]'
          }`}
        >
          <Star
            className="w-[22px] h-[22px]"
            fill={isOffers ? '#075DE0' : 'none'}
            strokeWidth={2}
          />
          <span className="text-[11px] font-medium leading-none">Offers</span>
          {isOffers && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 w-10 h-[3px] rounded-t-full bg-[#075DE0]"
            />
          )}
        </Link>

        {/* 3. Tickets */}
        <button
          type="button"
          onClick={onTicketsClick}
          className="relative flex flex-col items-center justify-center gap-1 text-[#082B66] hover:text-[#075DE0] transition-colors cursor-pointer"
        >
          <Ticket className="w-[22px] h-[22px]" strokeWidth={2} />
          <span className="text-[11px] font-medium leading-none">Tickets</span>
        </button>

        {/* 4. Account */}
        <button
          type="button"
          onClick={onAccountClick}
          className="relative flex flex-col items-center justify-center gap-1 text-[#082B66] hover:text-[#075DE0] transition-colors cursor-pointer"
        >
          <User className="w-[22px] h-[22px]" strokeWidth={2} />
          <span className="text-[11px] font-medium leading-none">Account</span>
        </button>
      </div>
    </nav>
  );
}
