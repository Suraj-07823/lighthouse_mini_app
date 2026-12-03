import { useState } from 'react';
const waterpark = "/assets/Common/images/waterPark.webp";
const birdpark = "/assets/Common/images/birdpark.webp";
const resort = "/assets/Common/images/resort.webp";
const amusementPark = "/assets/AmusementPark/images/amusement_park_hero.png";

export default function PricingSection() {
    const cards = [
    {
        title: "Water Park",
        price: "Thrills, Splash & Adventure",
        description: "Experience an exciting day of fun at our Water Park, featuring exhilarating water slides, splash pools, family-friendly attractions, and dedicated play zones for children. Whether you're seeking adrenaline-filled rides or a relaxing float along the lazy pool, there's something for every age. With well-maintained facilities, food courts, shaded seating areas, and safety measures in place, it's the perfect destination for families, friends, school trips, and corporate outings.",
        image: waterpark,
        dark: false
    },
    {
        title: "Bird Park",
        price: "Nature & Wildlife Experience",
        description: "Step into a vibrant world of nature at our Bird Park, home to a diverse collection of exotic and native bird species from around the globe. Walk through beautifully landscaped aviaries, observe colorful birds in their natural habitats, and enjoy an immersive wildlife experience perfect for visitors of all ages. The park offers educational encounters, scenic walking trails, and countless photography opportunities, making it an ideal destination for families, nature enthusiasts, and wildlife lovers.",
       
        footnote: "*Bird interactions and feeding sessions are subject to weather conditions and bird welfare guidelines.",
        image: birdpark,
        dark: true
    },
    {
        title: "Amusement Park",
        price: "Fun & Excitement for Everyone",
        description: "Get ready for a day full of thrills and laughter at our Amusement Park! With exciting rides for adrenaline seekers, family-friendly attractions, and dedicated kids' zones, there's non-stop entertainment for all ages. Enjoy spectacular shows, carnival games, and delicious treats at our food stalls. It's the ultimate destination for an unforgettable day out with family and friends.",
        facilities: [
            "Thrilling Rides",
            "Family Attractions",
            "Food & Carnival Games"
        ],
        
        image: amusementPark,
        dark: false,
        accent: true
    }
];

    return (
        <section className="relative z-10 w-full bg-[#0c0c0c] py-20 px-4 md:px-10">
            <div className="max-w-7xl mx-auto">
                <h2 className="font-serif text-white text-5xl md:text-7xl mb-6 text-center">Explore Our Experiences</h2>
                <p className="text-white/60 text-center max-w-2xl mx-auto mb-20 font-sans text-lg">
                   From thrilling water adventures and exotic bird encounters to exciting amusement park rides, discover unforgettable experiences for every kind of traveler.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {cards.map((card, idx) => (
                        <Card key={idx} card={card} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Card({ card }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div
            className={`group relative rounded-[40px] overflow-hidden transition-all duration-700 hover:scale-[1.02] cursor-pointer shadow-2xl
                ${card.dark ? 'bg-[#1a1a1a]' : 'bg-white'}
                ${card.accent ? 'border border-brand-gold/30' : ''}
            `}
        >
            {/* Base Image */}
            <div className="h-[280px] w-full overflow-hidden">
                <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
            </div>

            {/* Content */}
            <div className={`p-8 flex flex-col ${card.dark ? 'text-white' : 'text-black'}`}>
                <h3 className="font-serif text-3xl mb-3">{card.title}</h3>
                <p className={`font-sans tracking-wide text-sm opacity-80 mb-4 ${card.accent ? 'text-brand-gold' : ''}`}>
                    {card.price}
                </p>

                {/* Description with read more */}
                <div className="relative">
                    <p className={`font-sans text-sm opacity-60 leading-relaxed transition-all duration-500 ${!expanded ? 'line-clamp-3' : ''}`}>
                        {card.description}
                    </p>
                </div>

                {/* Expandable content */}
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expanded ? 'max-h-[600px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                    {/* Timings for dining */}
                    {card.timings && (
                        <div className="mt-3 pt-4 border-t border-white/10">
                            <p className="font-sans text-xs font-semibold uppercase tracking-widest opacity-50 mb-3">Timings</p>
                            <ul className="space-y-1.5">
                                {card.timings.map((t, i) => (
                                    <li key={i} className="font-sans text-sm opacity-70">{t}</li>
                                ))}
                            </ul>
                            {card.footnote && (
                                <p className="font-sans text-xs opacity-40 mt-3 italic">{card.footnote}</p>
                            )}
                        </div>
                    )}

                    {/* Facilities list */}
                    {card.facilities && (
                        <div className="mt-3 pt-4 border-t border-black/10">
                            <ul className="space-y-2">
                                {card.facilities.map((f, i) => (
                                    <li key={i} className="flex items-center gap-3 font-sans text-sm opacity-70">
                                        <span className="w-2 h-2 rounded-full bg-brand-gold flex-shrink-0"></span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            {card.facilityTiming && (
                                <p className="font-sans text-sm opacity-50 mt-4 font-medium">{card.facilityTiming}</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Read More / Read Less */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setExpanded(!expanded);
                    }}
                    className={`mt-4 font-sans text-xs font-semibold uppercase tracking-widest transition-colors duration-300 text-left ${
                        card.dark
                            ? 'text-white/50 hover:text-white'
                            : card.accent
                                ? 'text-brand-gold hover:text-brand-gold/80'
                                : 'text-black/40 hover:text-black'
                    }`}
                >
                    {expanded ? '— Read Less' : '+ Read More'}
                </button>
            </div>
        </div>
    );
}
