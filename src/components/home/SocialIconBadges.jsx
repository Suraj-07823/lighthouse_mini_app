import React from 'react';
import { PARK_INFO } from '../../data/homepageData';

function SocialBrandIcon({ id }) {
  if (id === 'facebook') {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
        <polygon fill="#FFFFFF" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    );
  }
  return <span className="text-[11px] font-bold">Tp</span>;
}

const SOCIAL_STYLE = {
  instagram: 'bg-gradient-to-tr from-[#F58529] via-[#F31B73] to-[#8134AF] text-white',
  facebook: 'bg-[#1877F2] text-white',
  youtube: 'bg-[#EF4444] text-white',
  tripadvisor: 'bg-[#00AA6C] text-white',
};

export default function SocialIconBadges({ className = '', size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  return (
    <div className={`flex items-center gap-2.5 flex-wrap ${className}`}>
      {PARK_INFO.socials.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow Lighthouse Waterpark on ${social.name}`}
          className={`${sizeClass} rounded-full flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-transform ${
            SOCIAL_STYLE[social.id] || 'bg-[#075FE5] text-white'
          }`}
        >
          <SocialBrandIcon id={social.id} />
        </a>
      ))}
    </div>
  );
}
