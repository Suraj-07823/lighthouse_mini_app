/**
 * Verified configuration & informational content for Lighthouse Waterpark & Resort Mini App.
 * Aligned with documents/lighthouse_mini_app_design.md & documents/implementation-prompt.md.
 * Business details, timings, contact numbers, coordinates, and attraction counts are verified
 * against the official Lighthouse codebase (index.html, FAQPage.jsx, AmusementParkPage.jsx, Chatbot.jsx).
 */

export const OFFICIAL_WEBSITE_URL = 'https://lighthousewaterpark.com/';

/**
 * Builds an official lighthousewaterpark.com URL that pre-fills the "Plan Your Journey" modal.
 */
export function buildWebsiteEnquiryUrl({
  visitDate = '',
  adults = 2,
  childrenCount = 0,
  fullName = '',
  phone = '',
  email = '',
  notes = '',
  enquiryType = '',
} = {}) {
  const url = new URL(OFFICIAL_WEBSITE_URL);
  url.searchParams.set('reserve', '1');
  if (visitDate) url.searchParams.set('visitDate', visitDate);
  url.searchParams.set('adults', String(Math.max(1, Number(adults) || 2)));
  url.searchParams.set('children', String(Math.max(0, Number(childrenCount) || 0)));
  if (fullName.trim()) url.searchParams.set('fullName', fullName.trim());
  if (phone.trim()) url.searchParams.set('phone', phone.trim());
  if (email.trim()) url.searchParams.set('email', email.trim());

  const combinedNotes = [enquiryType ? `Enquiry Type: ${enquiryType}` : '', notes.trim()]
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
  addressShort: 'Mansar, Near Nagpur',
  addressLine: 'NH 44, Mansar, Nagpur',
  addressFull: 'NH 44, Mansar, Nagpur, Maharashtra - 441105',
  corporateOffice: 'Suryakiran Complex, Plot No.1, Opposite VNIT Main Gate, Bajaj Nagar, Nagpur - 440010',
  distanceNote: 'Located along NH 44 in Mansar, approx. 40 km from Nagpur city, with complimentary guest parking.',
  geo: {
    lat: 21.3900505,
    lng: 79.2588211,
  },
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
  // Confirmed overall daily schedule from Structured Data (10:00 AM - 6:00 PM) + zone schedules
  parkHoursSummary: '10:00 AM – 6:00 PM',
  attractionsSummary: '15+ Water Slides | 10+ Rides',
  timings: [
    { zone: 'Main Park & Suvi Bird Park', hours: '10:00 AM – 6:00 PM', note: 'Open daily at NH 44, Mansar' },
    { zone: 'Waterpark', hours: '10:00 AM – 4:00 PM', note: 'Slides, Wave Pool & Kids Splash Zone' },
    { zone: 'Amusement Park', hours: '12:00 PM – 7:00 PM', note: '11 thrill, family & kids rides' },
    { zone: 'Mermaid & Aquarium Show', hours: '12:00 PM, 3:00 PM & 5:30 PM', note: 'Three live underwater shows daily' },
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
    id: 'experience-the-fun',
    titleLine1: 'Experience',
    titleAccent: 'the Fun!',
    subtitle: 'Water Slides • Rides • Resort',
    ctaLabel: 'Book Now',
    ctaTo: '/book',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    imageAlt: 'Colorful multi-lane water slide complex and pool at Lighthouse Waterpark & Resort',
    imagePosition: '76% 42%',
  },
  {
    id: 'wave-and-thrills',
    titleLine1: 'Dive Into',
    titleAccent: 'Thrills!',
    subtitle: '15+ Water Slides • Wave Pool • Shows',
    ctaLabel: 'Book Now',
    ctaTo: '/book',
    image: '/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp',
    imageAlt: 'Visitors zooming down the yellow and blue water slides at Lighthouse Waterpark',
    imagePosition: '72% 45%',
  },
  {
    id: 'family-getaway',
    titleLine1: 'All-Day',
    titleAccent: 'Family Escape',
    subtitle: 'Mansar, Near Nagpur • Open 10 AM – 6 PM',
    ctaLabel: 'Explore Attractions',
    ctaTo: '/top-attractions',
    image: '/assets/Common/images/waterPark.webp',
    imageAlt: 'Lighthouse Waterpark rock waterfall pool with swimmers surrounded by greenery',
    imagePosition: '62% 38%',
  },
];

export const EXPLORE_TILES = [
  {
    id: 'water-slides',
    title: 'Water Slides',
    image: '/assets/Gallery/optimized/DJI_20260211151326_0150_D.webp',
    alt: 'High-speed yellow and blue water slides at Lighthouse Waterpark',
    to: '/top-attractions',
  },
  {
    id: 'wave-pool',
    title: 'Wave Pool',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Guests splashing beneath the Lighthouse rock waterfall pool',
    to: '/experiences',
  },
  {
    id: 'kids-splash-zone',
    title: 'Kids Splash Zone',
    image: '/assets/Gallery/optimized/P1106739.webp',
    alt: 'Colorful tipping buckets and water fountains for kids',
    to: '/experiences',
  },
  {
    id: 'amusement-park',
    title: 'Amusement Park',
    image: '/assets/AmusementPark/images/amusement_park_hero.png',
    alt: 'Ferris wheel, roller coaster and amusement rides at Lighthouse',
    to: '/amusement-park',
  },
];

export const QUICK_LINKS = [
  {
    id: 'visit-website',
    label: 'Visit Website',
    icon: 'globe',
    externalHref: OFFICIAL_WEBSITE_URL,
  },
  {
    id: 'photo-gallery',
    label: 'Photo Gallery',
    icon: 'image',
    to: '/gallery',
  },
  {
    id: 'location-directions',
    label: 'Location & Directions',
    icon: 'map-pin',
    to: '/location',
  },
  {
    id: 'group-events',
    label: 'Group & Events',
    icon: 'users',
    to: '/book?type=Group+%26+Events',
  },
];

export const EXPERIENCES_DATA = [
  {
    id: 'water-slides',
    title: 'Water Slides',
    description: 'Thrilling slides for all ages',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Multi-lane curved water slides above emerald pool',
    to: '/top-attractions',
  },
  {
    id: 'wave-pool',
    title: 'Wave Pool',
    description: 'Feel the waves of excitement',
    image: '/assets/Common/images/waterPark.webp',
    alt: 'Visitors enjoying waves and waterfalls in the main pool',
    to: '/aqua-park',
  },
  {
    id: 'kids-splash-zone',
    title: 'Kids Splash Zone',
    description: 'Safe & fun zone for little ones',
    image: '/assets/Gallery/optimized/P1106739.webp',
    alt: 'Tipping splash buckets and play fountains for children',
    to: '/family-picnic',
  },
  {
    id: 'amusement-park',
    title: 'Amusement Park',
    description: '10+ Rides for endless fun',
    image: '/assets/AmusementPark/images/amusement_park_hero.png',
    alt: 'Ferris wheel and thrilling dry rides',
    to: '/amusement-park',
  },
  {
    id: 'family-fun',
    title: 'Family Fun',
    description: 'Create memories together',
    image: '/assets/Home/images/hero-splash.png',
    alt: 'Happy child splashing in a waterpark tube under blue skies',
    to: '/family-picnic',
  },
];

export const TOP_ATTRACTIONS_CARDS = [
  {
    id: 'water-slides',
    title: '15+ Water Slides',
    subtitle: 'Feel the thrill',
    highlights: 'Rainbow Tunnel • Free Fall • Twisty Turvy • Wave Pool',
    image: '/assets/Gallery/optimized/DJI_20260211150233_0117_D.webp',
    alt: 'Towering multi-lane Lighthouse Waterpark slides',
    imagePosition: 'center center',
    to: '/aqua-park',
  },
  {
    id: 'amusement-rides',
    title: '10+ Rides',
    subtitle: 'Non-stop excitement',
    highlights: 'Giant Swing • Columbus Ship • Zero Gravity • Carousel',
    image: '/assets/AmusementPark/images/ans.jpg',
    alt: 'Amusement park Ferris wheel and roller coasters under clear sky',
    imagePosition: 'center center',
    to: '/amusement-park',
  },
];

export const MORE_MENU_ROWS = [
  {
    id: 'timings',
    title: 'Timings',
    subtitle: PARK_INFO.parkHoursSummary,
    icon: 'clock',
    action: 'timings',
  },
  {
    id: 'location',
    title: 'Location & Directions',
    subtitle: PARK_INFO.addressShort,
    icon: 'map-pin',
    to: '/location',
  },
  {
    id: 'attractions',
    title: 'Attractions',
    subtitle: PARK_INFO.attractionsSummary,
    icon: 'waves',
    to: '/top-attractions',
  },
  {
    id: 'general-enquiry',
    title: 'General Enquiry',
    subtitle: 'Have a Query?',
    icon: 'mail',
    to: '/book?type=General+Enquiry',
  },
  {
    id: 'group-events',
    title: 'Group & Events',
    subtitle: 'Plan Your Group Visit',
    icon: 'users',
    to: '/book?type=Group+%26+Events',
  },
  {
    id: 'help-support',
    title: 'Help & Support',
    subtitle: "We're Here to Help",
    icon: 'help',
    action: 'help',
  },
];

export const ENQUIRY_TYPES = [
  'Park Booking / Tickets',
  'General Enquiry',
  'Group & Events',
  'School Picnic',
  'Family & Resort Stay',
];

export const DRAWER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Top Attractions', to: '/top-attractions' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Book Online', to: '/book' },
  { label: 'Location & Directions', to: '/location' },
  { label: 'General Enquiry', to: '/book?type=General+Enquiry' },
  { label: 'More & Support', to: '/more' },
  { label: 'Aqua Park & Mermaid Show', to: '/aqua-park' },
  { label: 'Amusement Park', to: '/amusement-park' },
  { label: 'Suvi Bird Park', to: '/bird-park' },
  { label: 'Family Picnic Packages', to: '/family-picnic' },
  { label: 'School & Group Picnics', to: '/school-picnic' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];
