import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Clock, Ticket, Users, Sparkles, ChevronRight, Copy, Check, Waves, Bird, Smile, Sun, LayoutGrid } from 'lucide-react';
import { loadAllOffers, OFFER_CATEGORIES } from '../lib/offersStore';
import ReservationForm from './ReservationForm';

const CATEGORY_ICONS = {
    waterpark: Waves,
    combo: Ticket,
    birdpark: Bird,
    amusement: Smile,
    seasonal: Sun,
    all: LayoutGrid
};

// ─── Countdown Hook ────────────────────────────────────────────────────────────
function useCountdown(endDate) {
    const [timeLeft, setTimeLeft] = useState(null);

    useEffect(() => {
        if (!endDate) return;
        const calc = () => {
            const diff = new Date(endDate) - new Date();
            if (diff <= 0) return setTimeLeft({ expired: true });
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            setTimeLeft({ d, h, m, expired: false });
        };
        calc();
        const t = setInterval(calc, 60000);
        return () => clearInterval(t);
    }, [endDate]);

    return timeLeft;
}

// ─── Promo Code Copy Button ────────────────────────────────────────────────────
function PromoCodeBadge({ code }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        });
    };

    return (
        <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#edc561]/10 border border-[#edc561]/30 hover:bg-[#edc561]/20 transition-all group"
            title="Copy promo code"
        >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#edc561] uppercase">{code}</span>
            {copied
                ? <Check size={12} className="text-emerald-400 shrink-0" />
                : <Copy size={12} className="text-[#edc561]/60 group-hover:text-[#edc561] shrink-0 transition-colors" />
            }
        </button>
    );
}

// ─── Single Offer Card ─────────────────────────────────────────────────────────
function OfferCard({ offer, index, onBookNow }) {
    const countdown = useCountdown(offer.endDate);
    const categoryMeta = OFFER_CATEGORIES.find(c => c.id === offer.category);
    const CategoryIcon = CATEGORY_ICONS[offer.category] || Tag;

    const badgeColors = {
        waterpark: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300',
        resort: 'from-amber-500/20 to-yellow-500/20 border-amber-500/30 text-amber-300',
        combo: 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-300',
        birdpark: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-300',
        amusement: 'from-rose-500/20 to-orange-500/20 border-rose-500/30 text-rose-300',
        seasonal: 'from-[#edc561]/20 to-amber-600/20 border-[#edc561]/30 text-[#edc561]',
    };
    const badgeClass = badgeColors[offer.category] || badgeColors.combo;

    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
            className="group relative rounded-[2rem] overflow-hidden bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-[#edc561]/40 hover:shadow-[0_12px_40px_rgba(237,197,97,0.12)] transition-all duration-500 flex flex-col hover:-translate-y-1 w-full"
        >
            {/* Image */}
            {offer.imageUrl ? (
                <div 
                    className="relative aspect-square w-full overflow-hidden bg-[#0c0c0c] cursor-pointer"
                    onClick={() => {
                        if (onBookNow) onBookNow(offer);
                        else document.getElementById('booking-cta')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    <img
                        src={offer.imageUrl}
                        alt={offer.title}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent" />
                    {offer.discount && (
                        <div className="absolute top-4 right-4 bg-[#edc561] text-[#07111e] font-bold text-sm px-3 py-1.5 rounded-full shadow-lg">
                            {offer.discount}% OFF
                        </div>
                    )}
                    {offer.featured && (
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-gradient-to-r from-[#edc561] to-[#f4d47c] text-[#07111e] font-extrabold text-[11px] tracking-wider uppercase px-3.5 py-1.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.45)] border border-[#ffe082]">
                            <Sparkles size={12} className="text-[#07111e] fill-[#07111e]" />
                            Featured
                        </div>
                    )}
                </div>
            ) : (
                <div 
                    className="relative aspect-square w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-white/5 to-white/[0.02] cursor-pointer"
                    onClick={() => {
                        if (onBookNow) onBookNow(offer);
                        else document.getElementById('booking-cta')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10">
                        <Tag size={32} className="text-[#edc561]/40" />
                    </div>
                    {offer.discount && (
                        <div className="absolute top-4 right-4 bg-[#edc561] text-[#07111e] font-bold text-sm px-3 py-1.5 rounded-full shadow-lg">
                            {offer.discount}% OFF
                        </div>
                    )}
                    {offer.featured && (
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-gradient-to-r from-[#edc561] to-[#f4d47c] text-[#07111e] font-extrabold text-[11px] tracking-wider uppercase px-3.5 py-1.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.45)] border border-[#ffe082]">
                            <Sparkles size={12} className="text-[#07111e] fill-[#07111e]" />
                            Featured
                        </div>
                    )}
                </div>
            )}

            {/* Content */}
            <div className="flex flex-col flex-1 p-5 md:p-6 gap-4">
                {/* Category badge */}
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full border bg-gradient-to-r ${badgeClass}`}>
                        <CategoryIcon size={12} />
                        {categoryMeta?.label || offer.category}
                    </span>
                    {offer.isNew && (
                        <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                            New
                        </span>
                    )}
                </div>

                {/* Title & Subtitle */}
                <div className="mt-1">
                    <h3 className="font-serif text-xl md:text-2xl text-white font-bold leading-snug mb-1 group-hover:text-[#edc561] transition-colors">{offer.title}</h3>
                    {offer.subtitle && (
                        <p className="text-[#edc561]/90 text-sm font-sans font-medium tracking-wide">{offer.subtitle}</p>
                    )}
                </div>

                {/* Description */}
                {offer.description && (
                    <p className="text-white/60 text-sm font-sans leading-relaxed flex-1">{offer.description}</p>
                )}

                {/* Offer Details */}
                <div className="space-y-2">
                    {offer.discountedPrice && (
                        <div className="flex items-baseline gap-2">
                            {offer.originalPrice && (
                                <span className="text-white/35 line-through text-sm font-sans">₹{offer.originalPrice}</span>
                            )}
                            <span className="text-[#edc561] font-bold text-lg font-sans">₹{offer.discountedPrice}</span>
                            <span className="text-white/40 text-xs font-sans">per person</span>
                        </div>
                    )}

                    {offer.validFor && (
                        <div className="flex items-center gap-2 text-white/50 text-xs font-sans">
                            <Users size={12} className="text-[#edc561]/60 shrink-0" />
                            <span>{offer.validFor}</span>
                        </div>
                    )}
                </div>


                {/* Promo Code + CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/8 mt-auto">
                    {offer.promoCode ? (
                        <PromoCodeBadge code={offer.promoCode} />
                    ) : <div />}
                    <button
                        className="flex items-center gap-1.5 text-[#edc561] text-xs font-bold uppercase tracking-widest hover:gap-2.5 transition-all group/btn"
                        onClick={() => {
                            if (onBookNow) onBookNow(offer);
                            else document.getElementById('booking-cta')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Book Now
                        <ChevronRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                    </button>
                </div>
            </div>

            {/* Hover glow */}
            <div className="absolute inset-0 pointer-events-none rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_0_1px_rgba(237,197,97,0.3)]" />
        </motion.div>
    );
}

// ─── Hero / Page Header ────────────────────────────────────────────────────────
function OffersHero() {
    return (
        <div className="relative pt-36 pb-20 px-6 overflow-hidden">
            {/* Ambient blobs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#edc561]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-20 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-20 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[#edc561]/30 bg-[#edc561]/8 text-[#edc561] text-xs font-bold uppercase tracking-[0.2em]"
                >
                    <Sparkles size={12} />
                    Exclusive Deals & Packages
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="font-serif text-4xl sm:text-5xl md:text-7xl text-white mb-5 leading-tight"
                >
                    Offers &amp; Combos
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.15 }}
                    className="font-sans text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
                >
                    Explore our hand-picked deals, seasonal discounts, and exclusive combo packages for an unforgettable day at Lighthouse Waterpark &amp; Resort.
                </motion.p>
            </div>
        </div>
    );
}

// ─── Filter Tabs ───────────────────────────────────────────────────────────────
function FilterTabs({ active, onChange, counts }) {
    const all = [{ id: 'all', label: 'All Offers' }, ...OFFER_CATEGORIES];

    return (
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap justify-center px-4 md:px-6 pb-12">
            {all.map(tab => {
                const count = tab.id === 'all' ? counts.all : (counts[tab.id] || 0);
                const Icon = CATEGORY_ICONS[tab.id] || Tag;
                return (
                    <button
                        key={tab.id}
                        onClick={() => onChange(tab.id)}
                        className={`
                            relative px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest font-sans transition-all duration-300 flex items-center gap-1.5 sm:gap-2
                            ${active === tab.id
                                ? 'bg-[#edc561] text-[#07111e] shadow-[0_4px_20px_rgba(237,197,97,0.4)] scale-105'
                                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/10'
                            }
                        `}
                    >
                        <Icon size={14} className={active === tab.id ? 'text-[#07111e]' : 'text-[#edc561]/80'} />
                        {tab.label}
                        {count > 0 && (
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ml-1 ${active === tab.id ? 'bg-[#07111e]/20 text-[#07111e]' : 'bg-white/10 text-white/40'}`}>
                                {count}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

// ─── Booking CTA Banner ────────────────────────────────────────────────────────
function BookingCTA() {
    return (
        <section id="booking-cta" className="py-20 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="relative rounded-3xl overflow-hidden border border-[#edc561]/20 bg-gradient-to-br from-white/5 to-white/[0.02] p-12 text-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#edc561]/5 via-transparent to-cyan-500/5 pointer-events-none" />
                    <Ticket size={40} className="text-[#edc561] mx-auto mb-5" strokeWidth={1.5} />
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Ready to Dive In?</h2>
                    <p className="font-sans text-white/60 text-lg mb-8 max-w-lg mx-auto">
                        Book your visit today and take advantage of our best offers before they expire.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:+916262623303"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#edc561] hover:bg-[#f3d582] text-[#07111e] font-bold text-sm uppercase tracking-widest transition-all shadow-[0_8px_24px_rgba(237,197,97,0.3)] hover:shadow-[0_8px_32px_rgba(237,197,97,0.5)]"
                        >
                            Call to Book
                        </a>
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[#edc561]/40 text-[#edc561] font-bold text-sm uppercase tracking-widest hover:bg-[#edc561]/10 transition-all"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Empty State ───────────────────────────────────────────────────────────────
function EmptyState({ category }) {
    return (
        <div className="col-span-full flex flex-col items-center justify-center py-32 text-center relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
                <div className="w-[400px] h-[400px] bg-[#edc561]/5 rounded-full blur-[100px]" />
            </div>
            <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(237,197,97,0.1)]">
                <Tag size={40} className="text-white/30" strokeWidth={1.5} />
            </div>
            <p className="font-serif text-3xl text-white/70 mb-3 relative z-10">No offers yet</p>
            <p className="font-sans text-white/40 text-base max-w-md mx-auto relative z-10">
                {category === 'all'
                    ? 'Check back soon — our exclusive deals and packages are on the way!'
                    : `No active offers in this category at the moment. Explore other categories for amazing deals.`}
            </p>
        </div>
    );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function OffersPage() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [offers, setOffers] = useState([]);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState(null);

    const handleBookNow = (offer) => {
        setSelectedOffer(offer);
        setIsBookingModalOpen(true);
    };

    // Load offers and listen for admin updates (and cross-tab updates)
    useEffect(() => {
        const load = () => setOffers(loadAllOffers());
        load();
        window.addEventListener('offersUpdated', load);
        
        const handleStorage = (e) => {
            if (e.key === 'lighthouse_offers_v1') load();
        };
        window.addEventListener('storage', handleStorage);

        return () => {
            window.removeEventListener('offersUpdated', load);
            window.removeEventListener('storage', handleStorage);
        };
    }, []);

    // Active / visible offers only
    const visibleOffers = offers.filter(o => o.active);

    const filtered = activeFilter === 'all'
        ? visibleOffers
        : visibleOffers.filter(o => o.category === activeFilter);

    const counts = {
        all: visibleOffers.length,
        ...OFFER_CATEGORIES.reduce((acc, cat) => {
            acc[cat.id] = visibleOffers.filter(o => o.category === cat.id).length;
            return acc;
        }, {})
    };

    // Separate featured offers
    const featured = filtered.filter(o => o.featured);
    const regular = filtered.filter(o => !o.featured);

    return (
        <div className="min-h-screen bg-[#0c0c0c] text-white">
            <OffersHero />

            <FilterTabs active={activeFilter} onChange={setActiveFilter} counts={counts} />

            <main className="max-w-7xl mx-auto px-4 md:px-8 pb-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeFilter}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {filtered.length === 0 ? (
                            <div className="grid"><EmptyState category={activeFilter} /></div>
                        ) : (
                            <>
                                {/* Featured section */}
                                {featured.length > 0 && (
                                    <div className="mb-12">
                                        <div className="flex items-center gap-3 mb-6">
                                            <Sparkles size={18} className="text-[#edc561]" />
                                            <h2 className="font-serif text-2xl text-white">Featured Offers</h2>
                                        </div>
                                        <div className="flex flex-wrap justify-center gap-6">
                                            {featured.map((offer, i) => (
                                                <div key={offer.id} className="w-full md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] flex">
                                                    <OfferCard offer={offer} index={i} onBookNow={handleBookNow} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* All other offers */}
                                {regular.length > 0 && (
                                    <div>
                                        {featured.length > 0 && (
                                            <div className="flex items-center gap-3 mb-6">
                                                <Tag size={18} className="text-white/40" />
                                                <h2 className="font-serif text-2xl text-white">More Deals</h2>
                                            </div>
                                        )}
                                        <div className="flex flex-wrap justify-center gap-6">
                                            {regular.map((offer, i) => (
                                                <div key={offer.id} className="w-full md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] flex">
                                                    <OfferCard offer={offer} index={featured.length + i} onBookNow={handleBookNow} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </motion.div>
                </AnimatePresence>
            </main>

            <BookingCTA />

            <AnimatePresence>
                {isBookingModalOpen && (
                    <ReservationForm 
                        onClose={() => setIsBookingModalOpen(false)} 
                        destination={selectedOffer ? {
                            title: selectedOffer.title,
                            subtitle: selectedOffer.subtitle,
                            price: selectedOffer.discountedPrice ? `₹${selectedOffer.discountedPrice}` : "Tailored Experience",
                            image: selectedOffer.imageUrl || "/assets/Home/images/reservation-bg.jpg",
                            isOffer: true
                        } : null}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
