/**
 * Verified configuration & informational content for Lighthouse Waterpark & Resort Mini App.
 * Business facts, timings, package rates, offer details, contact numbers, social profiles,
 * and map coordinates are sourced directly from the existing Lighthouse Waterpark codebase
 * (offersStore.js, FamilyPicnic.jsx, SchoolPicnic.jsx, Footer.jsx, FAQPage.jsx, Chatbot.jsx).
 * Online booking & payment actions redirect to https://lighthousewaterpark.com/.
 */

export const OFFICIAL_WEBSITE_URL = 'https://lighthousewaterpark.com/';

/**
 * Builds an official lighthousewaterpark.com URL that auto-opens and pre-fills
 * the "Plan Your Journey" enquiry modal with visitor selections from the mini app.
 */
export function buildWebsiteEnquiryUrl({
  visitDate = '',
  adults = 2,
  childrenCount = 0,
  fullName = '',
  phone = '',
  email = '',
  notes = '',
  packageLabel = '',
} = {}) {
  const url = new URL(OFFICIAL_WEBSITE_URL);
  url.searchParams.set('reserve', '1');
  if (visitDate) url.searchParams.set('visitDate', visitDate);
  url.searchParams.set('adults', String(Math.max(1, Number(adults) || 2)));
  url.searchParams.set('children', String(Math.max(0, Number(childrenCount) || 0)));
  if (fullName.trim()) url.searchParams.set('fullName', fullName.trim());
  if (phone.trim()) url.searchParams.set('phone', phone.trim());
  if (email.trim()) url.searchParams.set('email', email.trim());

  const combinedNotes = [packageLabel ? `Interested in: ${packageLabel}` : '', notes.trim()]
    .filter(Boolean)
    .join(' — ');
  if (combinedNotes) url.searchParams.set('notes', combinedNotes);

  return url.toString();
}

export const PARK_INFO = {
  brandName: 'Lighthouse',
  descriptor: 'WATERPARK & RESORT',
  tagline: 'Make Memories, Splash Together!',
  logoSrc: '/assets/Home/images/logo.png',
  officialWebsite: OFFICIAL_WEBSITE_URL,
  addressShort: 'NH 44, Mansar, Nagpur',
  addressFull: 'NH 44, Mansar, Nagpur, Maharashtra - 441105',
  corporateOffice: 'Suryakiran Complex, Plot No.1, Opposite VNIT Main Gate, Bajaj Nagar, Nagpur - 440010',
  phones: [
    { display: '+91 62 6262 3303', href: 'tel:+916262623303' },
    { display: '+91 62 6262 3301', href: 'tel:+916262623301' },
    { display: '+91 62 6262 3304', href: 'tel:+916262623304' },
  ],
  whatsapp: {
    display: '+91 62 6262 3310',
    href: 'https://wa.me/916262623310',
  },
  email: 'info@lighthousewaterpark.com',
  googleMapsUrl:
    'https://www.google.com/maps/place/Lighthouse+Waterpark+%26+Resort/@21.3900505,79.2588211,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd4d14c735b6dc5:0xba1306d1d08a3d3e!8m2!3d21.3900505!4d79.2588211!16s%2Fg%2F11fpszmblf',
  locationPhoto: '/assets/Resort/images/Resort.webp',
  timings: [
    { zone: 'Waterpark', hours: '10:00 AM – 4:00 PM', note: 'Slides, Wave Pool & Kids Splash Zone' },
    { zone: 'Theme / Amusement Park', hours: '12:00 PM – 7:00 PM', note: 'Thrill rides & kids play zone' },
    { zone: 'Suvi Bird Park', hours: '10:00 AM – 6:00 PM', note: 'Bird feeding 11:00 AM – 3:30 PM' },
    { zone: 'Aqua Park Mermaid Show', hours: '12:00 PM, 3:00 PM & 5:30 PM', note: 'Daily live underwater shows' },
  ],
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      href: 'https://www.instagram.com/lighthouse_by_olive/?hl=en',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      href: 'https://www.facebook.com/LighthouseWaterpark/',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      href: 'https://www.youtube.com/@lighthousewaterpark',
    },
    {
      id: 'tripadvisor',
      name: 'Tripadvisor',
      href: 'https://www.tripadvisor.in/Hotel_Review-g3206481-d24976492-Reviews-Light_House_Waterpark-Mansar_Nagpur_District_Maharashtra.html',
    },
  ],
};

export const HERO_SLIDES = [
  {
    id: 'midweek-special',
    ribbon: 'Midweek Special',
    headline: '10% OFF',
    subtitle: 'on all Bookings',
    ctaLabel: 'Book Now',
    ctaHref: OFFICIAL_WEBSITE_URL,
    isExternal: true,
    image: '/assets/Home/images/hero-splash.png',
    imageAlt: 'Boy splashing joyfully beneath bright blue sky and colorful water slides at Lighthouse Waterpark',
    imagePosition: '76% 42%',
  },
  {
    id: 'splash-happiness',
    ribbon: "Nagpur's Favourite",
    headline: '40+ RIDES',
    subtitle: 'Waterpark, Wave Pool & Bird Park',
    ctaLabel: 'Explore Tickets',
    ctaTo: '/tickets',
    isExternal: false,
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    imageAlt: 'Colorful multi-lane water slides and pool at Lighthouse Waterpark',
    imagePosition: '70% 35%',
  },
  {
    id: 'waterfall-escape',
    ribbon: 'Family & Groups',
    headline: 'SPLASH DAY',
    subtitle: 'NH 44, Mansar, Nagpur',
    ctaLabel: 'Explore Offers',
    ctaTo: '/offers',
    isExternal: false,
    image: '/assets/Common/images/waterPark.webp',
    imageAlt: 'Guests enjoying the main waterfall pool at Lighthouse Waterpark',
    imagePosition: 'center center',
  },
];

export const MENU_SHORTCUTS = [
  { id: 'home', label: 'Home', action: 'home' },
  { id: 'offers', label: 'Offers', to: '/offers' },
  { id: 'tickets', label: 'Tickets', to: '/tickets' },
  { id: 'attractions', label: 'Attractions', action: 'scroll-attractions' },
  { id: 'timings', label: 'Timings', action: 'timings' },
  { id: 'location', label: 'Location', action: 'scroll-location' },
  { id: 'gallery', label: 'Gallery', to: '/gallery' },
  { id: 'contact', label: 'Contact Us', to: '/contact' },
];

export const ATTRACTIONS_DATA = [
  {
    id: 'water-slides',
    title: 'Water Slides',
    subtitle: 'Thrill for all ages',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Colorful curved water slides at Lighthouse Waterpark & Resort',
    to: '/aqua-park',
    highlightArrow: false,
  },
  {
    id: 'wave-pool',
    title: 'Wave Pool',
    subtitle: 'Feel the waves',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Guests splashing in the Lighthouse Waterpark pool beneath the rock waterfall',
    to: '/family-picnic',
    highlightArrow: false,
  },
  {
    id: 'kids-splash-zone',
    title: 'Kids Splash Zone',
    subtitle: 'Fun for little ones',
    image: '/assets/Gallery/optimized/P1106739.webp',
    alt: 'Colorful kids splash zone with tipping buckets and water fountains at Lighthouse Waterpark',
    to: '/amusement-park',
    highlightArrow: true,
  },
];

export const EXPERIENCES_DATA = [
  {
    id: 'family-fun',
    title: 'Family Fun',
    to: '/family-picnic',
    bgTint: 'from-[#EAF7FF] to-[#F5FAFF]',
  },
  {
    id: 'group-bookings',
    title: 'Group Bookings',
    to: '/school-picnic',
    bgTint: 'from-[#FFF1DB] to-[#FFF8EC]',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    to: '/weddings-events',
    bgTint: 'from-[#E5ECFF] to-[#F3F6FF]',
  },
];

export const OFFERS_FILTER_TABS = [
  { id: 'all', label: 'All Offers' },
  { id: 'family', label: 'Family' },
  { id: 'couple', label: 'Couple' },
  { id: 'school-picnic', label: 'School Picnic' },
];

/**
 * Confirmed active offers & packages from offersStore.js, FamilyPicnic.jsx, and SchoolPicnic.jsx.
 * Only verified rates, discounts, and eligibility details present in the codebase are listed.
 */
export const GENERAL_OFFERS_DATA = [
  {
    id: 'offer-splashology',
    badge: 'Best Deal',
    badgeClass: 'bg-[#FFE4EF] text-[#F31B73]',
    categories: ['family'],
    title: 'Splashology Buy 1 Get 1',
    highlight: 'Buy 1 Get 1 Free · ₹900',
    validity: 'For all visitors · Online terms apply',
    image: '/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp',
    alt: 'Guests sliding down bright water slides at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'offer-family-combo',
    badge: 'Family Pack',
    badgeClass: 'bg-[#FFF0DB] text-[#FF792D]',
    categories: ['family'],
    title: 'Family Fun Combo',
    highlight: 'Park + Buffet Lunch · ₹1,250',
    validity: 'Child ₹800 · Bird feeding & resort pool',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Families splashing in the main waterfall pool at Lighthouse Waterpark',
    href: `${OFFICIAL_WEBSITE_URL}family-picnic`,
  },
  {
    id: 'offer-monday-couple',
    badge: 'Couple Offer',
    badgeClass: 'bg-[#FFE4EF] text-[#F31B73]',
    categories: ['couple'],
    title: 'Monday Couple Offer',
    highlight: '50% Off (BOGO) · ₹600',
    validity: 'Valid every Monday · Was ₹1,200',
    image: '/assets/Resort/images/Resort.webp',
    alt: 'Poolside resort getaway at Lighthouse Waterpark & Resort',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'offer-school-picnic',
    badge: 'School Picnic',
    badgeClass: 'bg-[#ECF7E4] text-[#4E8C21]',
    categories: ['school-picnic'],
    title: 'School & Group Picnic',
    highlight: '₹450 – ₹650 / student',
    validity: 'Min. 30 students · 1 teacher free / 15',
    image: '/assets/Gallery/optimized/P1106739.webp',
    alt: 'Kids splash zone with tipping buckets at Lighthouse Waterpark',
    href: `${OFFICIAL_WEBSITE_URL}school-picnic`,
  },
  {
    id: 'offer-friends-day',
    badge: 'Group Combo',
    badgeClass: 'bg-[#EAF7FF] text-[#075FE5]',
    categories: ['family'],
    title: 'Friends Day Offer',
    highlight: 'Entry + Lunch & Snacks · ₹800',
    validity: 'Per person · Waterpark & meals',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Multi-lane water slides and pool at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'offer-student-special',
    badge: '25% Off',
    badgeClass: 'bg-[#EAF7FF] text-[#075FE5]',
    categories: ['school-picnic', 'family'],
    title: 'Student Special',
    highlight: '25% Off · ₹750 (was ₹1,000)',
    validity: 'College ID required at counter',
    image: '/assets/Gallery/optimized/DJI_20260211151438_0152_D.webp',
    alt: 'Colorful waterplay structures at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
];

/**
 * Confirmed packages & pricing tiers from FamilyPicnic.jsx and Chatbot.jsx:
 * - Only Park Entry from ₹600 / Standard Day Outing ₹900 weekday (₹1,000 weekend, ₹600 child 2-5 yrs)
 * - Premium Family Combo ₹1,250 per person (₹800 child 2-5 yrs)
 * - Picnic Room Package ₹3,999 per couple / day
 */
export const TICKET_PACKAGES_DATA = [
  {
    id: 'general-entry',
    title: 'General Entry',
    subtitle: 'Standard Day Outing',
    description: 'Waterpark slides, Wave Pool, Suvi Bird Park & Shows',
    priceDisplay: '₹900',
    priceUnit: '/ adult',
    confirmedDetail: 'Only Park ₹600 · Weekend ₹1,000 · Child ₹600',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Waterpark Entry slides at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'premium-pass',
    title: 'Premium Pass',
    subtitle: 'Premium Family Combo',
    description: 'All rides + Unlimited Buffet Lunch & Resort Pool',
    priceDisplay: '₹1,250',
    priceUnit: '/ person',
    confirmedDetail: 'Includes Buffet Lunch, Bird Feeding & Resort Pool · Child ₹800',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Lighthouse Waterpark and waterfall pool',
    href: `${OFFICIAL_WEBSITE_URL}family-picnic`,
  },
  {
    id: 'vip-experience',
    title: 'VIP Experience',
    subtitle: 'Picnic Room Package',
    description: 'AC Deluxe Room (10 AM–6 PM) + 2 Adult Passes & Meals',
    priceDisplay: '₹3,999',
    priceUnit: '/ couple',
    confirmedDetail: 'Private AC room + Breakfast, Lunch & Evening Tea',
    image: '/assets/Resort/images/Resort.webp',
    alt: 'Lighthouse Resort pool and AC deluxe cottages',
    href: `${OFFICIAL_WEBSITE_URL}family-picnic`,
  },
];

export const DRAWER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Offers & Deals', to: '/offers' },
  { label: 'Tickets & Packages', to: '/tickets' },
  { label: 'More & Support', to: '/more' },
  { label: 'Aqua Park & Mermaid Show', to: '/aqua-park' },
  { label: 'Amusement Park', to: '/amusement-park' },
  { label: 'Suvi Bird Park', to: '/bird-park' },
  { label: 'Family Picnic Packages', to: '/family-picnic' },
  { label: 'School & Group Picnics', to: '/school-picnic' },
  { label: 'Corporate & Events', to: '/weddings-events' },
  { label: 'Photo Gallery', to: '/gallery' },
  { label: 'Park Rules & Guidelines', to: '/rules' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];
