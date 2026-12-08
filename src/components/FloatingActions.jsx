import React, { useState, useEffect } from 'react';
import { Phone, FileText, MessageCircle, ChevronUp, CalendarPlus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ReservationForm from './ReservationForm';

import Chatbot from './Chatbot';

export default function FloatingActions() {
    const [showScroll, setShowScroll] = useState(false);
    const [showReserve, setShowReserve] = useState(false);
    const [showChatbot, setShowChatbot] = useState(false);
    const [hoveredIcon, setHoveredIcon] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setShowScroll(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const actions = [
        {
            id: 'call',
            icon: <Phone size={20} fill="currentColor" strokeWidth={0} />,
            label: "Call Us",
            href: "tel:+916262623304",
            color: "bg-gradient-to-tr from-[#edc561] to-[#f3d582]",
            textColor: "text-[#07111e]",
            shadow: "shadow-[0_4px_15px_rgba(237,197,97,0.4)]"
        },
        {
            id: 'brochure',
            icon: <FileText size={20} fill="currentColor" strokeWidth={0} />,
            label: "Brochure",
            href: "https://cdn1.simplotel.com/generic_uploads/production/Joz0bQLl/lighthouse_brochure_final_1_1.pdf",
            color: "bg-gradient-to-tr from-[#edc561] to-[#f3d582]",
            textColor: "text-[#07111e]",
            shadow: "shadow-[0_4px_15px_rgba(237,197,97,0.4)]",
            target: "_blank"
        },
        {
            id: 'whatsapp',
            icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.01 2.01c-5.52 0-9.99 4.47-9.99 9.99 0 1.98.58 3.82 1.57 5.36L2 22l4.81-1.55c1.51.92 3.28 1.45 5.19 1.45 5.52 0 9.99-4.47 9.99-9.99s-4.47-9.99-9.99-9.99zm5.32 14.18c-.22.62-1.3.1.2-1.34 1.25-.05.15-.22.34-.48.74-.26 1.34-.36 1.54-.42.2-.06.34-.1.44-.28.1-.18.1-.38.08-.42-.02-.04-.08-.06-.18-.12-.1-.06-.58-.29-.68-.32-.1-.04-.18-.06-.24.04-.06.1-.26.32-.38-.06.06-.12.08-.22.04-.1-.04-.42-.16-.8-.42-.46-.32-.78-.72-.88-.82-.08-.1-.02-.16.04-.2.04-.04.1-.12.14-.18.06-.06.08-.1.12-.18.04-.06.02-.12.0-.18-.02-.04-.26-.62-.36-.84-.1-.22-.18-.18-.24-.18h-.22c-.08 0-.22.02-.32.14-.1.1-.4.4-.4.98s.4 1.14.46 1.22c.06.08.82 1.26 2 1.74.28.12.5.2.68.24.28.06.54.04.74-.02.24-.06.72-.3 1.02-.72s.3-.72.3-.82c0-.1-.04-.14-.14-.2z" /></svg>,
            label: "WhatsApp",
            href: "https://web.whatsapp.com/send?phone=916262623304",
            color: "bg-gradient-to-tr from-[#25D366] to-[#128C7E]",
            textColor: "text-white",
            shadow: "shadow-[0_4px_15px_rgba(37,211,102,0.4)]",
            target: "_blank"
        },
        {
            id: 'chatbot',
            icon: <MessageCircle size={22} fill="currentColor" strokeWidth={0} />,
            label: "Chat With Us",
            onClick: () => setShowChatbot(prev => !prev),
            color: showChatbot
                ? "bg-gradient-to-tr from-[#edc561] to-[#f3a220]"
                : "bg-gradient-to-tr from-[#3b82f6] to-[#2563eb]",
            textColor: showChatbot ? "text-[#07111e]" : "text-white",
            shadow: showChatbot
                ? "shadow-[0_4px_15px_rgba(237,197,97,0.4)]"
                : "shadow-[0_4px_15px_rgba(59,130,246,0.4)]"
        }
    ];

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-4 sm:right-6 z-[100] flex flex-col items-end gap-4 pointer-events-none">
                
                {/* ALWAYS VISIBLE BOOK NOW BUTTON */}
                <button 
                    onClick={() => { setShowReserve(true); setIsOpen(false); }}
                    className="pointer-events-auto group relative flex items-center gap-2 md:gap-3 bg-gradient-to-r from-[#edc561] to-[#f3d582] text-[#07111e] px-4 py-2 md:px-6 md:py-3 rounded-full shadow-[0_8px_30px_rgba(237,197,97,0.6)] transition-all duration-300 hover:scale-105"
                >
                    <CalendarPlus size={18} className="relative z-10 md:w-5 md:h-5" />
                    <span className="font-bold uppercase tracking-widest text-[11px] md:text-[13px] pr-1">Book Now</span>
                </button>

                {/* Speed Dial Menu Container */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col items-end gap-4 pointer-events-auto"
                        >
                            {/* Main Action Stack (Glassmorphism Container) */}
                            <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-2.5 rounded-[30px] flex flex-col gap-3 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                                {actions.map((action) => (
                                    <div 
                                        key={action.id} 
                                        className="relative group flex items-center"
                                        onMouseEnter={() => setHoveredIcon(action.id)}
                                        onMouseLeave={() => setHoveredIcon(null)}
                                    >
                                        {/* Expandable Label Tooltip */}
                                        <AnimatePresence>
                                            {hoveredIcon === action.id && (
                                                <motion.div
                                                    initial={{ opacity: 0, x: 10, scale: 0.9 }}
                                                    animate={{ opacity: 1, x: -12, scale: 1 }}
                                                    exit={{ opacity: 0, x: 5, scale: 0.9 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute right-full px-3 py-1.5 rounded-lg bg-[#07111e] text-white text-[11px] uppercase tracking-wider font-bold whitespace-nowrap border border-white/10 shadow-xl"
                                                >
                                                    {action.label}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {action.href ? (
                                            <a
                                                href={action.href}
                                                target={action.target}
                                                rel={action.target ? "noopener noreferrer" : undefined}
                                                className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex justify-center items-center ${action.color} ${action.textColor} ${action.shadow} transition-transform duration-300 hover:scale-110 active:scale-95`}
                                                aria-label={action.label}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {action.icon}
                                            </a>
                                        ) : (
                                            <button
                                                onClick={() => {
                                                    if(action.onClick) action.onClick();
                                                    setIsOpen(false);
                                                }}
                                                className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex justify-center items-center ${action.color} ${action.textColor} ${action.shadow} transition-transform duration-300 hover:scale-110 active:scale-95`}
                                                aria-label={action.label}
                                            >
                                                {action.icon}
                                            </button>
                                        )}
                                    </div>
                                ))}

                                {/* Scroll to Top */}
                                <AnimatePresence>
                                    {showScroll && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="pt-2 border-t border-white/20 mt-1"
                                        >
                                            <button 
                                                onClick={() => { scrollToTop(); setIsOpen(false); }}
                                                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/90 hover:bg-white text-[#edc561] flex justify-center items-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300"
                                                aria-label="Scroll to top"
                                            >
                                                <ChevronUp size={22} className="md:w-6 md:h-6" strokeWidth={3} />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#021631] text-white flex justify-center items-center shadow-[0_10px_30px_rgba(2,22,49,0.6)] border border-white/10 transition-transform duration-300 hover:scale-105 active:scale-95 pointer-events-auto"
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center justify-center w-full h-full"
                    >
                        {isOpen ? (
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        ) : (
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        )}
                    </motion.div>
                </button>
            </div>

            {/* Reservation Form */}
            <AnimatePresence>
                {showReserve && <ReservationForm onClose={() => setShowReserve(false)} />}
            </AnimatePresence>

            {/* AI Chatbot */}
            <Chatbot isOpen={showChatbot} onClose={() => setShowChatbot(false)} />
        </>
    );
}
