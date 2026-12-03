/**
 * offersStore.js
 * Shared storage layer for Offers & Combos.
 * Admin writes here; the public OffersPage reads from here.
 */

export const OFFERS_STORAGE_KEY = 'lighthouse_offers_v3';

export const OFFER_CATEGORIES = [
    { id: 'waterpark', label: 'Water Park' },
    { id: 'combo', label: 'Combos' },
    { id: 'birdpark', label: 'Bird Park' },
    { id: 'amusement', label: 'Amusement Park' },
    { id: 'seasonal', label: 'Seasonal' },
];

/** Default sample offers shown when no admin data exists yet */
export const DEFAULT_OFFERS = [
    {
        id: 'offer-splashology',
        active: true,
        featured: true,
        isNew: true,
        category: 'combo',
        title: 'Splashology Buy 1 Get 1',
        subtitle: 'Wetter The Better - BUY ONE GET ONE',
        description: 'Dive into an unforgettable day of fun with our exclusive Splashology offer! Grab an amazing Buy One Get One Free offer on park entry and double the fun. Bring your friends and family, beat the heat, and make a massive splash!',
        imageUrl: '/assets/Offers/splashology_offer.jpeg',
        discount: '',
        originalPrice: '',
        discountedPrice: '900',
        validFor: 'Everyone',
        promoCode: '',
        endDate: new Date('2027-08-31').toISOString(),
        buttonText: 'Claim Offer',
    },
    {
        id: 'offer-friendship-day',
        active: true,
        featured: true,
        isNew: true,
        category: 'combo',
        title: 'Friends Day Offer',
        subtitle: 'Celebrate Friends Day with Unlimited Fun & Food!',
        description: 'Celebrate Friends Day with your best friends! Includes Waterpark Entry, Lunch, and Evening Snacks. Just ₹800 per person.',
        imageUrl: '/assets/Offers/friendship_day_offer.jpg',
        discount: '',
        originalPrice: '',
        discountedPrice: '800',
        validFor: 'Per Person',
        promoCode: '',
        endDate: new Date('2027-08-31').toISOString(),
        buttonText: 'Book Deal',
    },
    {
        id: 'offer-monday-couple',
        active: true,
        featured: true,
        isNew: true,
        category: 'combo',
        title: 'Monday Couple Offer',
        subtitle: 'Buy 1 Get 1 Free',
        description: 'Enjoy a full day of fun with your partner! Valid every Monday. At Just Rs.600/-',
        imageUrl: '/assets/Offers/monday_couple_offer.jpeg',
        discount: '',
        originalPrice: '1200',
        discountedPrice: '600',
        validFor: 'Couples',
        promoCode: '',
        endDate: new Date('2027-09-30').toISOString(),
        buttonText: 'Book Deal',
    },
    {
        id: 'offer-monsoon-special',
        active: false, // Set to false to hide. Change to true anytime to unhide (or toggle in /admin)
        featured: false,
        isNew: false,
        category: 'combo',
        title: 'Monsoon Special',
        subtitle: 'A Full Day of Fun!',
        description: 'One Ticket. Full Experience. Includes Waterpark Entry, Lunch, and Evening Snacks Included.',
        imageUrl: '/assets/Offers/monsoon_special_offer.jpeg',
        discount: '',
        originalPrice: '',
        discountedPrice: '800',
        validFor: 'Per Person',
        promoCode: '',
        endDate: new Date('2027-09-30').toISOString(),
        buttonText: 'Book Deal',
    },
    {
        id: 'offer-birthday',
        active: true,
        featured: true,
        isNew: true,
        category: 'combo',
        title: 'Birthday Offer',
        subtitle: 'Buy 1 Get 1 Free',
        description: 'Celebrate your birthday month with us! Buy one ticket and get another absolutely free.',
        imageUrl: '/assets/Offers/birthday_offer_poster.png',
        discount: '',
        originalPrice: '2000',
        discountedPrice: '1000',
        validFor: 'Birthday Celebrants',
        promoCode: '',
        endDate: new Date('2027-12-31').toISOString(),
        buttonText: 'View Details',
    },
    {
        id: 'offer-college-discount',
        active: true,
        featured: true,
        isNew: true,
        category: 'combo',
        title: 'Student Special',
        subtitle: 'College ID = 25% Off',
        description: 'Get 25% off on all admissions & passes! Just show your valid college ID at the counter.',
        imageUrl: '/assets/Offers/college_id_offer_poster.png',
        discount: '25',
        originalPrice: '1000',
        discountedPrice: '750',
        validFor: 'College Students',
        promoCode: '',
        endDate: new Date('2027-12-31').toISOString(),
        buttonText: 'View Details',
    }
];

/** Load all offers from localStorage (falls back to defaults) */
export function loadAllOffers() {
    try {
        const saved = localStorage.getItem(OFFERS_STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch { /* ignore */ }
    return DEFAULT_OFFERS;
}

/** Persist offers to localStorage and notify listeners */
export function saveAllOffers(offers) {
    localStorage.setItem(OFFERS_STORAGE_KEY, JSON.stringify(offers));
    window.dispatchEvent(new Event('offersUpdated'));
}

/** Generate a unique ID for a new offer */
export function generateOfferId() {
    return `offer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Return a blank offer template */
export function newOfferTemplate() {
    return {
        id: generateOfferId(),
        active: true,
        featured: false,
        isNew: true,
        category: 'combo',
        title: '',
        subtitle: '',
        description: '',
        imageUrl: null,
        discount: '',
        originalPrice: '',
        discountedPrice: '',
        validFor: '',
        promoCode: '',
        endDate: '',
        buttonText: 'Book Now',
        validDays: 'all',
    };
}
