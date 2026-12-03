import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Shield, Sparkles, Utensils, Heart, Smile, Users, MapPin } from 'lucide-react';
import ReservationForm from '../../components/ReservationForm';
import useJsonLd from '../../hooks/useJsonLd';

export default function FamilyPicnic() {
    const { pathname } = useLocation();
    const [showReserve, setShowReserve] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    // Structured Schema for Family Day Outings / Picnic Packages
    const pageSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Family Picnic Package - Lighthouse Waterpark & Resort",
        "description": "Premium family picnic and day outing packages in Nagpur. Includes access to the water park, wave pool, amusement rides, Suvi Bird Park, and dining options.",
        "image": "https://lighthousewaterpark.com/assets/Common/images/birdpark.webp",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "1850",
          "bestRating": "5",
          "worstRating": "1"
        },
        "review": [
          {
            "@type": "Review",
            "author": {
              "@type": "Person",
              "name": "Pooja Deshmukh"
            },
            "datePublished": "2026-02-14",
            "reviewBody": "Best family outing spot near Nagpur! Kids enjoyed the wave pool and bird park conure feeding. The food buffet was delicious.",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5"
            }
          }
        ],
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "900",
          "valueAddedService": "Buffet lunch, Bird feeding session"
        },
        "brand": {
          "@type": "Brand",
          "name": "Lighthouse Waterpark & Resort"
        }
    };

    useJsonLd(pageSchema);

    const inclusions = [
        { icon: <Smile className="text-[#edc561]" size={22} />, name: "Full Park Entry", desc: "Access to Water Park, Amusement Park, Kids Zones, and the Mermaid Show." },
        { icon: <Heart className="text-[#edc561]" size={22} />, name: "Suvi Bird Park Visit", desc: "Interact with over 100+ exotic birds, plus optional feeding sessions." },
        { icon: <Utensils className="text-[#edc561]" size={22} />, name: "Delightful Dining", desc: "North & South Indian buffer lunch or quick bites at the Olive Cafe." },
        { icon: <Sparkles className="text-[#edc561]" size={22} />, name: "Recreational Zones", desc: "Unwind at our manicured lawns, darshan temple, or game zone." }
    ];

    const pricingCards = [
        {
            title: "Standard Day Outing",
            price: "₹900",
            unit: "per adult",
            childPrice: "₹600 per child (2-5 years)",
            inclusions: [
                "Full entry to Water Park & Slides",
                "Access to Wave Pool & DJ Zone",
                "Entry to Suvi Bird Park & Shows",
                "Complimentary parking & locker access",
                "Special rates for groups of 10+"
            ]
        },
        {
            title: "Premium Family Combo",
            price: "₹1,250",
            unit: "per person",
            childPrice: "₹800 per child (2-5 years)",
            featured: true,
            inclusions: [
                "All items in Standard Outing",
                "Unlimited Buffet Lunch (Veg & Non-Veg)",
                "Complementary Bird Feeding Food",
                "Priority reservation for gazebo cabins",
                "Access to the Resort Pool & Games"
            ]
        },
        {
            title: "Picnic Room Package",
            price: "₹3,999",
            unit: "per couple / day",
            childPrice: "Additional guests at extra charge",
            inclusions: [
                "Dedicated AC Deluxe Room (10 AM - 6 PM)",
                "Full park entry passes for 2 adults",
                "Breakfast, lunch & evening tea included",
                "Ideal for families with infants or elders",
                "Access to all resort amenities"
            ]
        }
    ];

    return (
        <main className="min-h-screen bg-[#0c0c0c] text-white pt-32 pb-24 font-['Inter',sans-serif]">
            
            {/* HERO SECTION */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/assets/Common/images/birdpark.webp" 
                        alt="Family Picnic Weekend Getaway near Nagpur" 
                        className="w-full h-full object-cover opacity-30 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-black/80" />
                </div>
                
                <div className="relative z-10 text-center px-6 max-w-4xl">
                    <span className="text-[#edc561] text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-4 inline-block">Best Weekend Picnic Spot in Nagpur</span>
                    <h1 className="font-serif text-4xl md:text-7xl font-bold leading-tight mb-6">
                        Family Picnic & <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#edc561] to-[#f3d582]">Day Outing Getaway</span>
                    </h1>
                    <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                        Reconnect with your loved ones. Spend a full day of excitement, wave pools, interactive bird experiences, and peaceful resort surroundings.
                    </p>
                    <button 
                        onClick={() => setShowReserve(true)}
                        className="px-8 py-4 bg-gradient-to-r from-[#edc561] to-[#f3d582] text-black font-bold uppercase tracking-wider text-xs md:text-sm rounded-full shadow-[0_0_20px_rgba(237,197,97,0.3)] hover:scale-105 transition-all duration-300"
                    >
                        Book Family Outing
                    </button>
                </div>
            </div>

            {/* KEY METRICS GRID */}
            <div className="max-w-7xl mx-auto px-6 mb-24">
                <h2 className="font-serif text-3xl md:text-5xl text-center mb-16">All-Inclusive Picnic Perks</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {inclusions.map((feat, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#edc561]/30 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-[#edc561]/10 flex items-center justify-center mb-6">
                                {feat.icon}
                            </div>
                            <h3 className="font-serif text-lg font-bold mb-3">{feat.name}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAMILY ENTITY DETAILS - GEO CONTENT */}
            <div className="max-w-7xl mx-auto px-6 mb-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7">
                        <span className="text-[#edc561] text-xs font-bold uppercase tracking-[0.2em] mb-3 block">Hassle-Free Day Outings</span>
                        <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">Create Lasting Memories Just 40km from Nagpur</h2>
                        <p className="text-white/70 mb-6 leading-relaxed">
                            Lighthouse Waterpark & Resort at Mansar, Nagpur is widely recognized as one of the best family picnic spots. Nestled away from city congestion, it provides a clean, green, and safe park environment.
                        </p>
                        <p className="text-white/70 mb-8 leading-relaxed">
                            Start your day diving into the refreshing waves in our lifeguard-monitored **Wave Pool** or enjoying the high-speed slides. Walk through the beautifully designed **Suvi Bird Park** where children can feed exotic conures, learn about nature, and watch beautiful bird aviaries. Finish the day with a relaxing stroll in our resort gardens and a delicious meal.
                        </p>
                        <div className="flex gap-4 items-center bg-[#142218] border border-[#edc561]/20 p-4 rounded-xl text-sm max-w-lg">
                            <MapPin className="text-[#edc561]" size={28} />
                            <p className="text-white/80"><strong>Location advantage:</strong> Situated directly on NH 44 (Nagpur-Jabalpur Highway), making it extremely easy to reach by car or bus with free onsite secure parking.</p>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h4 className="font-serif text-[#edc561] text-xl mb-3">Family Facilities</h4>
                            <ul className="space-y-3.5 text-sm text-white/60">
                                <li className="flex items-center gap-2">✓ Gazebo Cabins (on rent) for family privacy.</li>
                                <li className="flex items-center gap-2">✓ Child care/feeding zone and shallow toddler pools.</li>
                                <li className="flex items-center gap-2">✓ Safe, clean changing rooms with lockers.</li>
                                <li className="flex items-center gap-2">✓ Vegetarian-friendly and multi-cuisine restaurant options.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* PRICING PLANS */}
            <div className="max-w-7xl mx-auto px-6 mb-24">
                <h2 className="font-serif text-3xl md:text-5xl text-center mb-16">Day Outing & Picnic Packages</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {pricingCards.map((card, idx) => (
                        <div 
                            key={idx} 
                            className={`rounded-3xl border p-8 flex flex-col relative transition-all duration-300 hover:scale-[1.02] ${
                                card.featured 
                                ? 'bg-[#142218] border-[#edc561] shadow-[0_0_30px_rgba(237,197,97,0.25)]' 
                                : 'bg-white/5 border-white/10'
                            }`}
                        >
                            {card.featured && (
                                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#edc561] text-black text-[9px] uppercase tracking-widest font-black px-4 py-1.5 rounded-full">Most Popular</span>
                            )}
                            <h3 className="font-serif text-2xl mb-2">{card.title}</h3>
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-4xl font-extrabold text-[#edc561]">{card.price}</span>
                                <span className="text-xs text-white/50">{card.unit}</span>
                            </div>
                            <p className="text-[11px] text-[#edc561]/80 mb-6 italic">{card.childPrice}</p>
                            
                            <ul className="space-y-3 text-sm text-white/70 mb-8 flex-1">
                                {card.inclusions.map((inc, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-[#edc561] mt-0.5">•</span>
                                        <span>{inc}</span>
                                    </li>
                                ))}
                            </ul>
                            
                            <button 
                                onClick={() => setShowReserve(true)}
                                className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors ${
                                    card.featured 
                                    ? 'bg-[#edc561] text-black hover:bg-[#ebd596]' 
                                    : 'bg-white/10 text-white hover:bg-white/15'
                                }`}
                            >
                                Book Package
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* RESERVE OVERLAY FORM */}
            {showReserve && (
                <ReservationForm 
                    destination={{ title: "Family Picnic Outing", price: "Starting at ₹900", image: "/assets/Common/images/birdpark.webp" }}
                    onClose={() => setShowReserve(false)} 
                />
            )}
        </main>
    );
}
