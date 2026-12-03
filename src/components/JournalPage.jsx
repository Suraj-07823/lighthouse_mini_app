import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, ArrowLeft, Tag, Compass, Sparkles } from 'lucide-react';
import { blogData } from '../data/blogData';
import useJsonLd from '../hooks/useJsonLd';

export default function JournalPage() {
    const [selectedPost, setSelectedPost] = useState(null);

    // Scroll to top when post is selected or deselected
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [selectedPost]);

    // Structured Data for SEO (Blog / Articles)
    useJsonLd({
        "@context": "https://schema.org",
        "@type": selectedPost ? "BlogPosting" : "Blog",
        "headline": selectedPost ? selectedPost.title : "Lighthouse Waterpark & Resort Blog & Guides",
        "description": selectedPost ? selectedPost.excerpt : "Guides, picnic tips, and attraction highlights for visiting Lighthouse Waterpark & Resort, Nagpur.",
        "publisher": {
            "@type": "Organization",
            "name": "Lighthouse Waterpark & Resort",
            "logo": {
                "@type": "ImageObject",
                "url": "https://lighthousewaterpark.com/assets/Home/images/logo.png"
            }
        },
        "url": selectedPost ? `https://lighthousewaterpark.com/journal#${selectedPost.slug}` : "https://lighthousewaterpark.com/journal"
    });

    return (
        <section className="min-h-screen bg-[#07111e] text-white pt-28 md:pt-36 pb-24 px-4 sm:px-6 md:px-12 font-sans selection:bg-[#edc561] selection:text-[#07111e]">
            <div className="max-w-6xl mx-auto">
                <AnimatePresence mode="wait">
                    {selectedPost ? (
                        /* ── Full Article Reader View ── */
                        <motion.article
                            key="single-post"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="max-w-4xl mx-auto"
                        >
                            {/* Back Navigation */}
                            <button
                                onClick={() => setSelectedPost(null)}
                                className="inline-flex items-center gap-2 text-sm text-[#edc561] hover:text-[#f4d47c] transition-colors mb-8 group"
                            >
                                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                                <span>Back to All Articles</span>
                            </button>

                            {/* Category & Meta */}
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="bg-[#edc561]/15 text-[#edc561] border border-[#edc561]/30 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                    {selectedPost.category}
                                </span>
                                <span className="flex items-center gap-1.5 text-xs text-white/50">
                                    <Calendar size={13} />
                                    {selectedPost.date}
                                </span>
                                <span className="text-white/20">•</span>
                                <span className="flex items-center gap-1.5 text-xs text-white/50">
                                    <Clock size={13} />
                                    {selectedPost.readTime}
                                </span>
                            </div>

                            {/* Article Title */}
                            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] text-white font-bold mb-6">
                                {selectedPost.title}
                            </h1>

                            {/* Excerpt Lead */}
                            <p className="text-lg sm:text-xl text-white/70 font-sans leading-relaxed mb-8 border-l-4 border-[#edc561] pl-4 italic">
                                {selectedPost.excerpt}
                            </p>

                            {/* Hero Image */}
                            <div className="rounded-2xl overflow-hidden mb-12 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                <img
                                    src={selectedPost.image}
                                    alt={selectedPost.title}
                                    className="w-full max-h-[500px] object-cover"
                                />
                            </div>

                            {/* Structured Content Sections */}
                            <div className="space-y-10 text-white/80 text-base sm:text-lg leading-relaxed">
                                {selectedPost.sections.map((section, idx) => (
                                    <div key={idx} className="space-y-4">
                                        <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-tight text-[#f4d47c]">
                                            {section.heading}
                                        </h2>
                                        <div className="text-white/80 whitespace-pre-line leading-relaxed">
                                            {section.body}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Tags */}
                            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-2 items-center">
                                <span className="text-xs uppercase tracking-wider text-white/40 flex items-center gap-1 mr-2">
                                    <Tag size={12} /> Tags:
                                </span>
                                {selectedPost.tags.map((tag, i) => (
                                    <span key={i} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/60">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bottom Call to Action Card */}
                            <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#edc561]/15 via-white/5 to-[#0c1b2f] border border-[#edc561]/30 text-center relative overflow-hidden">
                                <div className="relative z-10">
                                    <Sparkles className="w-8 h-8 text-[#edc561] mx-auto mb-3" />
                                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold mb-3">
                                        Ready to Experience Lighthouse Waterpark?
                                    </h3>
                                    <p className="text-white/70 max-w-xl mx-auto mb-6 text-sm sm:text-base">
                                        Plan your family outing, book water park passes, or organize a memorable school picnic with special group discounts.
                                    </p>
                                    <Link
                                        to={selectedPost.ctaLink}
                                        className="inline-flex items-center gap-2 bg-[#edc561] text-[#07111e] font-extrabold px-8 py-3.5 rounded-full shadow-[0_4px_20px_rgba(237,197,97,0.4)] hover:bg-[#f4d47c] transition-all hover:scale-105 active:scale-95"
                                    >
                                        <span>{selectedPost.ctaText}</span>
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ) : (
                        /* ── Articles List / Grid View ── */
                        <motion.div
                            key="posts-list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Page Header */}
                            <div className="mb-16 md:mb-20 pb-8 border-b border-white/10">
                                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#edc561] uppercase tracking-[0.25em] mb-3">
                                    <Compass size={14} />
                                    <span>Official Blog & Travel Guides</span>
                                </div>
                                <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                                    Stories &amp; Guides.
                                </h1>
                                <p className="max-w-2xl font-sans text-base sm:text-lg text-white/60 leading-relaxed">
                                    Insider tips, attraction guides, and inspiration for planning the ultimate family picnic, school outing, or weekend getaway at Lighthouse Waterpark &amp; Resort, Nagpur.
                                </p>
                            </div>

                            {/* Blog Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                                {blogData.map((post, index) => (
                                    <motion.article
                                        key={post.id}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        onClick={() => setSelectedPost(post)}
                                        className="group cursor-pointer flex flex-col bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#edc561]/40 rounded-3xl overflow-hidden transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:-translate-y-1.5"
                                    >
                                        {/* Thumbnail Image */}
                                        <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-[#07111e]/90 text-[#edc561] border border-[#edc561]/40 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                                                    {post.category}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="flex flex-col flex-1 p-6 justify-between gap-6">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3 text-xs text-white/40 font-mono">
                                                    <span>{post.date}</span>
                                                    <span>•</span>
                                                    <span>{post.readTime}</span>
                                                </div>

                                                <h2 className="font-serif text-xl sm:text-2xl text-white font-bold leading-snug group-hover:text-[#edc561] transition-colors line-clamp-2">
                                                    {post.title}
                                                </h2>

                                                <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                                                    {post.excerpt}
                                                </p>
                                            </div>

                                            {/* Action Link */}
                                            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#edc561] group-hover:gap-3 transition-all pt-4 border-t border-white/5">
                                                <span>Read Full Guide</span>
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </motion.article>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
