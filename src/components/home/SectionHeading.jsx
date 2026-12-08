import React from 'react';

export default function SectionHeading({
  id,
  title,
  showAccent = true,
  rightSlot = null,
  className = 'mb-3',
}) {
  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      <div>
        <h2
          id={id}
          className="font-heading font-extrabold text-[19px] sm:text-[22px] text-[#063B70] leading-tight tracking-tight"
        >
          {title}
        </h2>
        {showAccent && (
          <span
            aria-hidden="true"
            className="block mt-1 h-[3px] w-14 rounded-full bg-[#FFD600]"
          />
        )}
      </div>
      {rightSlot}
    </div>
  );
}
