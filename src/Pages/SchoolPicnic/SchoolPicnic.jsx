import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, Users, Shield, Clock, Coffee, Utensils, BookOpen } from 'lucide-react';
import ReservationForm from '../../components/ReservationForm';
import useJsonLd from '../../hooks/useJsonLd';

export default function SchoolPicnic() {
    const { pathname } = useLocation();
    const [showReserve, setShowReserve] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    // Structured Schema for School Picnic Outings
    const pageSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "School Picnic Package - Lighthouse Waterpark & Resort",
        "description": "All-inclusive school picnic packages in Nagpur featuring waterpark slides, amusement park rides, Suvi Bird Park visits, meals, and lifeguarded safety.",
        "image": "https://lighthousewaterpark.com/assets/Resort/images/resort.webp",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "1420",
          "bestRating": "5",
          "worstRating": "1"
        },
        "review": [
          {
            "@type": "Review",
            "author": {
              "@type": "Person",
              "name": "Rajesh Sharma"
            },
            "datePublished": "2026-02-10",
            "reviewBody": "Excellent picnic spot for school students in Nagpur. Well managed waterpark, clean food, and amazing Suvi Bird Park experience.",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5"
            }
          }
        ],
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "INR",
          "lowPrice": "450",
          "highPrice": "650",
          "offerCount": "3"
        },
        "brand": {
          "@type": "Brand",
          "name": "Lighthouse Waterpark & Resort"
        }
    };

    useJsonLd(pageSchema);

    const picnicFeatures = [
        { icon: <Shield className="text-[#edc561]" size={24} />, title: "Lifeguard Monitored", desc: "First-aid certified professional lifeguards stationed at all pools and slides." },
        { icon: <Utensils className="text-[#edc561]" size={24} />, title: "Healthy Meals", desc: "Breakfast, unlimited buffet lunch, and evening snacks prepared in highly hygienic kitchens." },
        { icon: <BookOpen className="text-[#edc561]" size={24} />, title: "Educational Walks", desc: "Guided tours at Suvi Bird Park with information on 100+ native and exotic bird species." },
        { icon: <Users className="text-[#edc561]" size={24} />, title: "Free Teacher Entry", desc: "Complimentary tickets and meals for teachers and school staff (1 teacher free per 15 students)." }
    ];

    const timeline = [
        { time: "09:30 AM", title: "Arrival & Welcome", desc: "Arrival at Lighthouse Waterpark & Resort, Nagpur. Fast-track entry check and distribution of wristbands." },
        { time: "10:00 AM", title: "Breakfast Feast", desc: "A fresh and nutritious breakfast (Poha, Upma, Idli, Tea/Milk) at the Waterpark restaurant." },
        { time: "10:30 AM", title: "Aqua Adventures & Waterpark", desc: "Enjoy our 20+ water slides, Wave Pool, Rainbow Tunnel, and kids splash zones under strict supervision." },
        { time: "01:30 PM", title: "Grand Buffet Lunch", desc: "Hygienic, student-friendly lunch buffet featuring popular North Indian options and dessert." },
        { time: "02:30 PM", title: "Suvi Bird Park & Shows", desc: "Explore Suvi Bird Park, watch the underwater Mermaid Show, and enjoy Magic/Amusement park rides." },
        { time: "04:30 PM", title: "Evening Snacks & Departure", desc: "Evening drinks and snacks (cookies, milk/tea) followed by group photos and departure." }
    ];

    return (
        <main className="min-h-screen bg-[#0c0c0c] text-white pt-32 pb-24 font-['Inter',sans-serif]">
            
            {/* HERO HERO SECTION */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/assets/Common/images/waterPark.webp" 
                        alt="School Picnic at Lighthouse Waterpark, Nagpur" 
                        className="w-full h-full object-cover opacity-30 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-black/80" />
                </div>
                
                <div className="relative z-10 text-center px-6 max-w-4xl">
                    <span className="text-[#edc561] text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-4 inline-block">Nagpur's Best Educational Picnic Spot</span>
                    <h1 className="font-serif text-4xl md:text-7xl font-bold leading-tight mb-6">
                        School Outing & <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#edc561] to-[#f3d582]">Educational Picnic</span>
                    </h1>
                    <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                        Treat your students to a day of thrilling water rides, interactive bird park learning, and fun amusement attractions at Lighthouse Waterpark & Resort.
                    </p>
                    <button 
                        onClick={() => setShowReserve(true)}
                        className="px-8 py-4 bg-gradient-to-r from-[#edc561] to-[#f3d582] text-black font-bold uppercase tracking-wider text-xs md:text-sm rounded-full shadow-[0_0_20px_rgba(237,197,97,0.3)] hover:scale-105 transition-all duration-300"
                    >
                        Request School Quote
                    </button>
                </div>
            </div>

            {/* KEY METRICS GRID */}
            <div className="max-w-7xl mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {picnicFeatures.map((feat, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#edc561]/30 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-[#edc561]/10 flex items-center justify-center mb-6">
                                {feat.icon}
                            </div>
                            <h3 className="font-serif text-xl mb-3">{feat.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* WHY CHOOSE US - GEO CONTENT */}
            <div className="max-w-7xl mx-auto px-6 mb-28">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-[#edc561] text-xs font-bold uppercase tracking-[0.2em] mb-3 block">GEO-Optimized Field Trip Packages</span>
                        <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">Why Lighthouse is the Best Picnic Spot for Schools in Nagpur</h2>
                        <p className="text-white/70 mb-6 leading-relaxed">
                            Conveniently located just off the NH 44 national highway at Mansar (near Ramtek), Lighthouse Resort offers a safe, self-contained environment designed for large groups of kids and students. 
                        </p>
                        <p className="text-white/70 mb-8 leading-relaxed">
                            Our educational packages bridge the gap between fun and classroom learning. At **Suvi Bird Park**, students encounter and learn about over 100+ native and foreign birds, learning about habitats, avian diets, and conservation biology in a hands-on format.
                        </p>
                        <ul className="space-y-4 text-sm text-white/80">
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#edc561]" />
                                Dedicated kids play zone and shallow baby pools (ages 2-8).
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#edc561]" />
                                Clean change rooms, lockers, and continuous sanitization.
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#edc561]" />
                                Full medical center with basic first-aid and ambulance ties.
                            </li>
                        </ul>
                    </div>
                    
                    <div className="bg-[#142218] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#edc561]/5 rounded-full blur-2xl" />
                        <h3 className="font-serif text-2xl mb-6 text-center text-[#edc561] border-b border-white/10 pb-4">Standard School Picnic Packages</h3>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                <div>
                                    <p className="font-bold text-base">Class 1st to 4th</p>
                                    <p className="text-xs text-white/50">Waterpark + Amusement + Birdpark + Meals</p>
                                </div>
                                <span className="text-[#edc561] font-bold text-lg">₹450 / student</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                <div>
                                    <p className="font-bold text-base">Class 5th to 9th</p>
                                    <p className="text-xs text-white/50">Waterpark + Amusement + Birdpark + Meals</p>
                                </div>
                                <span className="text-[#edc561] font-bold text-lg">₹550 / student</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                <div>
                                    <p className="font-bold text-base">Class 10th to 12th & College</p>
                                    <p className="text-xs text-white/50">Full Thrills Ride Access + Birdpark + Meals</p>
                                </div>
                                <span className="text-[#edc561] font-bold text-lg">₹650 / student</span>
                            </div>
                        </div>
                        <div className="mt-8 text-center">
                            <button 
                                onClick={() => setShowReserve(true)}
                                className="w-full py-4 bg-white text-black font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-slate-200 transition-colors"
                            >
                                Book Outing Now
                            </button>
                            <p className="text-[10px] text-white/40 mt-3 uppercase tracking-widest">*Minimum 30 students required for school rates.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* TIMELINE SECTION */}
            <div className="max-w-7xl mx-auto px-6 mb-24">
                <h2 className="font-serif text-3xl md:text-5xl text-center mb-16">Outing Itinerary</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {timeline.map((item, idx) => (
                        <div key={idx} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl relative">
                            <span className="absolute top-4 right-4 bg-[#edc561]/10 border border-[#edc561]/20 text-[#edc561] font-mono text-xs px-2.5 py-1 rounded-full">{item.time}</span>
                            <h3 className="font-bold text-lg mb-2 pr-20">{item.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* RESERVE OVERLAY FORM */}
            {showReserve && (
                <ReservationForm 
                    destination={{ title: "School Picnic Outing", price: "Special Rates (₹450 - ₹650)", image: "/assets/Common/images/waterPark.webp" }}
                    onClose={() => setShowReserve(false)} 
                />
            )}
        </main>
    );
}
