import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import classNames from 'classnames';
import useJsonLd from '../hooks/useJsonLd';

const faqData = [
  {
    category: "All About Our Resort",
    items: [
      {
        question: "What attractions and activities can I enjoy at Lighthouse Waterpark & Resort, Nagpur?",
        answer: "At Lighthouse Waterpark & Resort, you can enjoy over 40+ thrilling rides and attractions, including water slides, wave pools, adventure zones, mermaid shows, a bird park, and amusement park experiences for family fun."
      },
      {
        question: "Does the resort offer accommodation as well as park access?",
        answer: "Yes. The property has resort accommodation where guests can stay with views of the pool or garden, making it a perfect blend of adventure and relaxation."
      },
      {
        question: "Are there dining options available within the resort?",
        answer: "Yes. Lighthouse Waterpark & Resort offers dining spaces that serve a variety of hearty meals so you can refuel during your fun-filled day."
      },
      {
        question: "Is there parking available at the resort?",
        answer: "Yes. Complimentary free parking is available for guests visiting Lighthouse Waterpark & Resort."
      },
      {
        question: "How can I contact the resort for bookings or enquiries?",
        answer: "You can contact Lighthouse Waterpark & Resort, Nagpur via phone at +91 62 6262 3304 or +91 62 6262 3303, WhatsApp us at +91 62 6262 3310 or by email at info@lighthousewaterpark.com."
      }
    ]
  },
  {
    category: "Know More About Our Water Park",
    items: [
      {
        question: "What types of attractions and rides are available at the water park?",
        answer: "The waterpark features a variety of attractions, including thrilling slides like the Rainbow Tunnel Slide, Free Fall Slide, and Twisty Turvy Slide, as well as splash zones, a Wave Pool, a Water Jet Zone, and dedicated Kids’ and Family Pools for all ages."
      },
      {
        question: "Is the water park suitable for young children and non-swimmers?",
        answer: "Yes. There are Kids Tots Pools with shallow water and gentle play features designed specifically for younger children. The Family Pool offers a calmer, more relaxed environment suitable for non-swimmers and families. Lifeguards are also on duty to ensure safety throughout."
      },
      {
        question: "Are there safety measures and supervision in place at the water park?",
        answer: "The water park is lifeguard-supervised to enhance guest safety. It’s recommended to follow posted ride rules and height/age guidelines for each attraction to ensure a safe and fun experience for everyone."
      },
      {
        question: "Can I enjoy food and entertainment within the water park?",
        answer: "Yes, the water park includes Aqua & Dine options, and on weekends, you can enjoy the Live DJ & Aqua Party Zone, where music and interactive games add to the fun atmosphere."
      },
      {
        question: "Do I need to book in advance to visit the water park?",
        answer: "Yes. You can check availability and book tickets or packages in advance directly through the site’s booking feature to secure your preferred date and avoid last-minute unavailability."
      }
    ]
  },
  {
    category: "Your Guide to Our Amusement Park",
    items: [
      {
        question: "What attractions and rides are available in the amusement park?",
        answer: "Our amusement park includes a variety of exciting rides and zones such as thrilling pendulum swings, carousel rides, aeroplane rides, cross wheel, break dance, giant swing and more, offering fun for both kids and adults."
      },
      {
        question: "Is the amusement park suitable for children and families?",
        answer: "Yes, there are gentle and playful attractions such as the Kids Play Zone, merry-go-rounds and aeroplane rides designed especially for children, alongside exciting rides for older visitors."
      },
      {
        question: "Do I need a separate ticket for the amusement park?",
        answer: "Ticketing policies may vary depending on the package you choose. Please check our booking options to see whether amusement park access is included as part of your pass or available separately."
      },
      {
        question: "Are there food and refreshment options nearby?",
        answer: "Yes, the park offers dedicated dining options where you can enjoy snacks and meals during your visit, ensuring a comfortable and enjoyable experience."
      },
      {
        question: "Can I enjoy other attractions along with the amusement rides?",
        answer: "Absolutely! Alongside the amusement park rides, the property includes additional attractions such as water parks, bird park, agro park, and cultural & spiritual zones to make your day varied and memorable."
      }
    ]
  },
  {
    category: "Discover Our Bird Park",
    items: [
      {
        question: "What can I see and experience at the Bird Park?",
        answer: "Suvi Bird Park is a vibrant haven of feathered life, home to over 100+ exotic and native birds including colourful parrots, lovebirds, sun conures and more, offering visitors a chance to observe graceful flights and unique bird behaviours."
      },
      {
        question: "Are there opportunities to interact with the birds?",
        answer: "Yes, the park features interactive feeding sessions and guided tours led by trained staff, giving visitors a closer connection to the birds and an educational experience."
      },
      {
        question: "Is the Bird Park suitable for families and children?",
        answer: "Absolutely, the park’s lush, peaceful setting, scenic walkways, and dedicated educational zone make it ideal for family outings and learning experiences for kids."
      },
      {
        question: "Can I take photographs inside the Bird Park?",
        answer: "Yes, scenic paths and colourful aviaries make Suvi Bird Park a great spot for photography, whether capturing bird behaviour, close-up shots during feeding, or nature views throughout the park."
      },
      {
        question: "Do I need to purchase separate tickets for the Bird Park?",
        answer: "Yes. Entry to Suvi Bird Park requires a specific ticket. Check availability and prices when booking your visit through our reservations page or onsite ticket counter. (Typically, the bird park entry is separate from other park access tickets.)"
      }
    ]
  },
  {
    category: "Explore Our Aqua Park",
    items: [
      {
        question: "What attractions can I experience at the Aqua Park?",
        answer: "At our Aqua Park, you can enjoy magical Mermaid Shows and immersive Aquarium Shows featuring vibrant and exotic marine life, making it a delightful experience for both children and adults."
      },
      {
        question: "What is the Mermaid Show, and when does it happen?",
        answer: "The Mermaid Show brings a fantasy-like underwater performance to life, with graceful mermaids, music and lights. Shows are scheduled at 12:00 PM, 3:00 PM and 5:30 PM."
      },
      {
        question: "What can I see in the Aquarium Show?",
        answer: "The Aquarium Show features a peaceful underwater world with colourful clownfish and rare tropical varieties, offering a calm and educational experience amidst the park’s fun activities."
      },
      {
        question: "Is the Aqua Park suitable for all ages?",
        answer: "Yes. The Aqua Park’s marine life exhibits and live mermaid performances are designed to delight visitors of all ages, from young children to adults."
      },
      {
        question: "Do the Mermaid and Aquarium Shows have separate timings?",
        answer: "Yes, both the Mermaid Show and Aquarium Show are held three times a day at set timings to give visitors flexibility in planning their visit."
      }
    ]
  },
  {
    category: "Connect with Us",
    items: [
      {
        question: "How can I get in touch to enquire about bookings or information?",
        answer: "You can reach us by phone on +91 62 6262 3304 | +91 62 6262 3303 | +91 62 6262 3301 or email us at info@lighthousewaterpark.com for any booking enquiries or general information."
      },
      {
        question: "What is the address of the resort and park?",
        answer: "The resort and park are located at NH 44, Nagpur, Mansar, Maharashtra - 441105 in India."
      },
      {
        question: "Is there a corporate or alternate address for correspondence?",
        answer: "Yes, the corporate address is: Suryakiran Complex, Plot No.1, Bajaj Nagar, Opposite to VNIT Main Gate, Nagpur - 440010, for any official correspondence."
      },
      {
        question: "Can I submit my questions or feedback through an online form?",
        answer: "Yes, there’s a contact/feedback form on the Contact Us page where you can fill in your name, email, phone and message to get in touch with the team directly."
      },
      {
        question: "What details should I provide when contacting for a specific query?",
        answer: "When contacting us via the online form or email, please include your full name, contact information, and clear details of your request (e.g., booking help, ticket info, park inquiries) so we can respond promptly and accurately."
      }
    ]
  }
];

function AccordionItem({ item, isOpen, onClick }) {
    return (
        <div className="border-b border-white/10 last:border-0 py-4">
            <button 
                onClick={onClick}
                className="w-full flex justify-between items-center text-left focus:outline-none py-2"
            >
                <h3 className="font-sans text-lg md:text-xl font-medium pr-8">{item.question}</h3>
                <span className={classNames("transform transition-transform duration-300 flex-shrink-0", { "rotate-180": isOpen })}>
                    <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div 
                className={classNames(
                    "overflow-hidden transition-all duration-300 ease-in-out font-sans text-white/70 text-base leading-relaxed",
                    {
                        "max-h-[500px] opacity-100 mt-4": isOpen,
                        "max-h-0 opacity-0": !isOpen
                    }
                )}
            >
                <p>{item.answer}</p>
            </div>
        </div>
    );
}

export default function FAQPage() {
    const { pathname } = useLocation();
    const [openItem, setOpenItem] = useState(null);

    // Generate FAQ Schema for SEO / AI search engines dynamically
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.flatMap(category => 
            category.items.map(item => ({
                "@type": "Question",
                "name": item.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.answer
                }
            }))
        )
    };

    useJsonLd(faqSchema);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    const handleToggle = (id) => {
        setOpenItem(openItem === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-[#0c0c0c] text-white pt-32 px-6 pb-24">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl md:text-7xl mb-6">Frequently Asked Questions</h1>
                    <p className="font-sans text-lg md:text-xl text-white/70">
                        Everything you need to know about Lighthouse Waterpark & Resort.
                    </p>
                </div>

                <div className="space-y-16">
                    {faqData.map((categoryData, catIndex) => (
                        <div key={catIndex} className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
                            <h2 className="font-serif text-3xl md:text-4xl mb-8 text-brand-gold">
                                {categoryData.category}
                            </h2>
                            <div className="flex flex-col">
                                {categoryData.items.map((item, itemIndex) => {
                                    const uniqueId = `${catIndex}-${itemIndex}`;
                                    return (
                                        <AccordionItem 
                                            key={uniqueId}
                                            item={item}
                                            isOpen={openItem === uniqueId}
                                            onClick={() => handleToggle(uniqueId)}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
