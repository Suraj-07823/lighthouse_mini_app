import React from 'react';
import AquaWaveAccent from './AquaWaveAccent';

export default function SectionHeading({
  id,
  title,
  showWave = true,
  rightSlot = null,
  className = 'mb-3',
}) {
  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      <div>
        <h2
          id={id}
          className="font-heading font-bold text-[19px] sm:text-[22px] text-[#08245F] leading-tight tracking-tight"
        >
          {title}
        </h2>
        {showWave && <AquaWaveAccent />}
      </div>
      {rightSlot}
    </div>
  );
}
