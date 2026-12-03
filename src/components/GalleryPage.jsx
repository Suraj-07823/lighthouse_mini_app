import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '../data/galleryData';

export default function GalleryPage() {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <section className="min-h-screen bg-[#0c0c0c] text-white pt-32 pb-20 px-4 md:px-12">
            <div className="max-w-[1920px] mx-auto">
                <div className="mb-20 text-center">
                    <h1 className="font-serif text-[12vw] md:text-[8vw] leading-none opacity-90">
                        Moments.
                    </h1>
                    <p className="font-sans text-sm md:text-base opacity-60 mt-4 tracking-widest uppercase">
                        Capturing the art of travel
                    </p>
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-8">
                    {galleryData.map((item) => (
                        <motion.div
                            layoutId={`container-${item.id}`}
                            key={item.id}
                            className="relative group cursor-pointer break-inside-avoid mb-4 md:mb-8 rounded-xl md:rounded-2xl overflow-hidden"
                            onClick={() => setSelectedId(item.id)}
                        >
                            <motion.img
                                layoutId={`image-${item.id}`}
                                src={item.src}
                                alt={item.alt || 'Gallery Image'}
                                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <p className="text-[10px] md:text-xs font-sans tracking-[0.2em] text-white uppercase">Click to Expand</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
                            onClick={() => setSelectedId(null)}
                        >
                            {galleryData.map((item) => {
                                if (item.id === selectedId) {
                                    return (
                                        <motion.div
                                            layoutId={`container-${item.id}`}
                                            key={item.id}
                                            className="relative max-w-7xl w-full h-full max-h-full flex flex-col items-center justify-center"
                                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
                                        >
                                            <motion.img
                                                layoutId={`image-${item.id}`}
                                                src={item.src}
                                                alt={item.alt || 'Expanded Image'}
                                                className="w-full max-h-[80vh] md:max-h-[85vh] object-contain rounded-lg shadow-2xl"
                                            />

                                            <button
                                                onClick={() => setSelectedId(null)}
                                                className="absolute top-2 right-2 md:top-6 md:right-6 lg:-top-12 lg:right-0 text-white md:text-white/50 hover:text-white transition-colors bg-black/50 md:bg-transparent rounded-full md:rounded-none p-3 md:p-0 backdrop-blur-sm md:backdrop-blur-none z-50 text-xs md:text-base font-bold md:font-normal tracking-widest"
                                            >
                                                <span className="hidden md:inline">CLOSE [X]</span>
                                                <span className="md:hidden">X</span>
                                            </button>
                                        </motion.div>
                                    );
                                }
                                return null;
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
