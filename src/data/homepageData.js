/**
 * Verified configuration & informational content for Lighthouse Waterpark & Resort Mini App.
 * All business facts, timings, contact numbers, social profiles, and map coordinates
 * are sourced directly from the main Lighthouse Waterpark project.
 * Booking & payment actions redirect directly to https://lighthousewaterpark.com/.
 */

export const OFFICIAL_WEBSITE_URL = 'https://lighthousewaterpark.com/';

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
      id: 'facebook',
      name: 'Facebook',
      href: 'https://www.facebook.com/LighthouseWaterpark/',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      href: 'https://www.instagram.com/lighthouse_by_olive/?hl=en',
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
    id: 'midweek-magic',
    eyebrow: 'A MONSOON EXTRAVAGANZA',
    headlineTop: 'Midweek Magic,',
    headlineHighlight: '10% Off!',
    description: 'Enjoy a refreshing midweek getaway with 10% off on all bookings.',
    ctaLabel: 'Explore Deals',
    ctaTo: '/offers',
    image: '/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp',
    imageAlt: 'Visitors sliding down yellow and blue water slides at Lighthouse Waterpark & Resort',
    imagePosition: 'center 42%',
  },
  {
    id: 'splash-happiness',
    eyebrow: "NAGPUR'S FAVOURITE WATERPARK",
    headlineTop: 'Splash Into',
    headlineHighlight: 'Happiness',
    description: 'Fun for everyone, all day long at NH 44, Mansar, Nagpur.',
    ctaLabel: 'Explore Waterpark',
    ctaTo: '/aqua-park',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    imageAlt: 'Colorful multi-lane water slides and pool at Lighthouse Waterpark',
    imagePosition: 'center 35%',
  },
  {
    id: 'waterfall-escape',
    eyebrow: '40+ RIDES & ATTRACTIONS',
    headlineTop: 'Make Memories,',
    headlineHighlight: 'Splash Together!',
    description: 'Water slides, wave pool, kids splash zone, and Suvi Bird Park.',
    ctaLabel: 'View Gallery',
    ctaTo: '/gallery',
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
    bgTint: 'from-[#DCEFFF] to-[#EDF7FF]',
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
  { id: 'group', label: 'Group' },
];

export const GENERAL_OFFERS_DATA = [
  {
    id: 'midweek-magic',
    badge: 'Best Deal',
    badgeClass: 'bg-[#FFE4EF] text-[#F02078]',
    category: 'family',
    title: 'Midweek Magic',
    highlight: '10% Off',
    subtitle: 'Mon – Thu | Waterpark Bookings',
    image: '/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp',
    alt: 'Guests enjoying water slides at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'family-fun-combo',
    badge: 'Family Pack',
    badgeClass: 'bg-[#FFF0DB] text-[#E66300]',
    category: 'family',
    title: 'Family Fun Combo',
    highlight: 'Park + Meals & Bird Park',
    subtitle: 'Waterpark, Wave Pool & Buffet Options',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Families splashing in Lighthouse Waterpark pool',
    href: `${OFFICIAL_WEBSITE_URL}family-picnic`,
  },
  {
    id: 'couple-special',
    badge: 'Couple Offer',
    badgeClass: 'bg-[#FFE4EF] text-[#F02078]',
    category: 'couple',
    title: 'Monday Couple Offer',
    highlight: 'Buy 1 Get 1 Free',
    subtitle: 'Valid on Mondays · Check live terms online',
    image: '/assets/Resort/images/Resort.webp',
    alt: 'Poolside resort getaway at Lighthouse Waterpark & Resort',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'school-picnic',
    badge: 'Group Package',
    badgeClass: 'bg-[#FFF0DB] text-[#E66300]',
    category: 'group',
    title: 'School & Group Picnics',
    highlight: 'Special Group Rates',
    subtitle: 'Guided Bird Park, rides & hygienic meals',
    image: '/assets/Gallery/optimized/P1106739.webp',
    alt: 'Kids splash zone and group play area at Lighthouse Waterpark',
    href: `${OFFICIAL_WEBSITE_URL}school-picnic`,
  },
];

export const TICKET_PACKAGES_DATA = [
  {
    id: 'waterpark-entry',
    title: 'Waterpark Entry',
    description: 'Access to 20+ water slides, Wave Pool, Kids Splash Zone & Rain Dance.',
    meta: '10:00 AM – 4:00 PM',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Waterpark Entry slides at Lighthouse Waterpark',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'combo-day-pass',
    title: 'All-Park & Dining Pass',
    description: 'Waterpark + Amusement Park + Suvi Bird Park & optional buffet lunch.',
    meta: 'Full-Day Access',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Lighthouse Waterpark and waterfall pool',
    href: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'resort-group-package',
    title: 'Resort & Group Packages',
    description: 'Day outing rooms, school picnics, family gatherings & corporate events.',
    meta: 'Custom Outings',
    image: '/assets/Resort/images/Resort.webp',
    alt: 'Lighthouse Resort pool and rooms',
    href: OFFICIAL_WEBSITE_URL,
  },
];

export const WHY_BOOK_ONLINE = [
  { id: 'instant', label: 'Instant Booking' },
  { id: 'deals', label: 'Official Deals' },
  { id: 'mobile', label: 'Mobile Entry' },
  { id: 'secure', label: 'Official Portal' },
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
