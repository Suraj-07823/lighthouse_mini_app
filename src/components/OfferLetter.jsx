import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, X } from 'lucide-react';
import { loadOfferContent } from './AdminEditor';

export default function OfferLetter() {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [isUnrolled, setIsUnrolled] = useState(false);
    const [content, setContent] = useState(loadOfferContent);

    // Re-read content when admin saves changes (same-tab support)
    useEffect(() => {
        const handleUpdate = () => setContent(loadOfferContent());
        window.addEventListener('offerContentUpdated', handleUpdate);
        return () => window.removeEventListener('offerContentUpdated', handleUpdate);
    }, []);

    // Auto-open on mount after a delay (only if enabled)
    useEffect(() => {
        if (!content.enabled) return;
        const timer = setTimeout(() => {
            setIsOpen(true);
            setTimeout(() => setIsUnrolled(true), 400);
        }, 1500);
        return () => clearTimeout(timer);
    }, [content.enabled]);

    const handleClose = () => {
        setIsUnrolled(false);
        setTimeout(() => setIsOpen(false), 600);
    };

    const handleOpen = () => {
        setIsOpen(true);
        setTimeout(() => setIsUnrolled(true), 400);
    };

    const handleOfferClick = () => {
        handleClose();
        navigate('/offers');
    };

    // If offer is disabled by admin, render nothing
    if (!content.enabled) return null;

    const isImageMode = content.mode === 'image' && content.imageUrl;

    return (
        <>
            {/* ── Floating Icon (Collapsed State) ── */}
            <div className="fixed bottom-6 left-4 sm:left-6 z-[90] flex items-center pointer-events-none">
                <AnimatePresence>
                    {!isOpen && (
                        <motion.button
                            layoutId="offer-scroll"
                            onClick={handleOpen}
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full flex justify-center items-center bg-gradient-to-br from-[#f4e4bc] to-[#d4af37] text-[#5c4033] shadow-[0_4px_20px_rgba(212,175,55,0.5)] transition-transform duration-300 hover:scale-110 active:scale-95 z-50 pointer-events-auto border-2 border-[#5c4033]"
                            aria-label="View Special Offer"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                        >
                            <ScrollText size={20} className="relative z-10 md:w-6 md:h-6" />
                            {/* Notification dot */}
                            <span className="absolute top-0 right-0 w-4 h-4 bg-red-600 border-2 border-[#f4e4bc] rounded-full animate-ping" />
                            <span className="absolute top-0 right-0 w-4 h-4 bg-red-600 border-2 border-[#f4e4bc] rounded-full" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* ── Expanded Overlay ── */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 pointer-events-none">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
                            onClick={handleClose}
                        />

                        <motion.div
                            layoutId="offer-scroll"
                            className="relative max-w-md w-full flex flex-col items-center pointer-events-auto"
                        >
                            {/* Top Roller */}
                            <div className="h-8 md:h-10 bg-gradient-to-b from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] z-20 shadow-[0_4px_10px_rgba(0,0,0,0.6)] border border-[#5c4033] relative flex items-center justify-between px-2">
                                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#FFD700] shadow-inner border border-[#B8860B]" />
                                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#FFD700] shadow-inner border border-[#B8860B]" />
                            </div>

                            {/* Paper / Content */}
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: isUnrolled ? 'auto' : 0, opacity: isUnrolled ? 1 : 0 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                className="bg-[#f4e4bc] w-[95%] overflow-hidden relative z-10 origin-top shadow-[inset_0_0_40px_rgba(139,69,19,0.3)] border-x border-[#8B4513]/40"
                            >
                                <div className="max-h-[65vh] overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-[#8B4513]/30 scrollbar-track-transparent">
                                    {/* Paper texture overlay */}
                                    <div
                                        className="absolute inset-0 opacity-10 pointer-events-none z-10"
                                        style={{ backgroundImage: 'radial-gradient(#8B4513 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                                    />

                                {/* Close button — always visible on top */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleClose();
                                    }}
                                    className="absolute top-2 right-2 z-20 text-[#8B4513] hover:text-red-700 transition-colors p-1 rounded-full hover:bg-black/10"
                                    aria-label="Close offer"
                                >
                                    <X size={24} />
                                </button>

                                {isImageMode ? (
                                    /* ── Image Mode ── */
                                    <div 
                                        className="relative z-0 cursor-pointer group"
                                        onClick={handleOfferClick}
                                        title="Click to view offers"
                                    >
                                        <img
                                            src={content.imageUrl}
                                            alt="Special Offer"
                                            className="w-full h-auto object-cover max-h-[75vh] group-hover:opacity-95 transition-opacity"
                                        />
                                    </div>
                                ) : (
                                    /* ── Text Mode ── */
                                    <div className="p-8 text-center text-[#5c4033] flex flex-col items-center relative z-0">
                                        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-[#3e2723] uppercase tracking-widest border-b-2 border-[#8B4513]/30 pb-4 w-full">
                                            {content.title}
                                        </h2>

                                        <h3 className="font-sans text-xl text-[#8B4513] font-bold mt-4 mb-2 uppercase tracking-[0.2em]">
                                            {content.subtitle}
                                        </h3>

                                        <p className="font-serif text-lg mb-8 leading-relaxed text-[#4a3219]">
                                            {content.description}
                                        </p>

                                        <div className="bg-[#e8d5a5] border-2 border-dashed border-[#8B4513] rounded-lg px-8 py-4 mb-8">
                                            <p className="text-xs text-[#8B4513] uppercase tracking-[0.3em] mb-2 font-bold">Present this token</p>
                                            <p className="font-mono text-3xl text-[#3e2723] tracking-[0.2em] font-bold">{content.promoCode}</p>
                                        </div>

                                        <button
                                            onClick={handleOfferClick}
                                            className="bg-gradient-to-b from-[#8B4513] to-[#5c4033] text-[#f4e4bc] font-bold uppercase tracking-widest py-3 px-8 rounded shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all border border-[#3e2723]"
                                        >
                                            {content.buttonText}
                                        </button>
                                    </div>
                                )}
                                </div>
                            </motion.div>

                            {/* Bottom Roller */}
                            <div className="h-8 md:h-10 bg-gradient-to-t from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] z-20 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border border-[#5c4033] relative flex items-center justify-between px-2">
                                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#FFD700] shadow-inner border border-[#B8860B]" />
                                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#FFD700] shadow-inner border border-[#B8860B]" />
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
