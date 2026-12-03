import React from 'react';

export default function AquaWaveAccent({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 46 8"
      fill="none"
      className={`w-10 h-2 block mt-0.5 ${className}`}
    >
      <path
        d="M1.5 4.5C5 1.5 8.5 1.5 12 4.5C15.5 7.5 19 7.5 22.5 4.5C26 1.5 29.5 1.5 33 4.5C36.5 7.5 40 7.5 44.5 4.5"
        stroke="#087BEE"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
