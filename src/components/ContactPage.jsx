import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sendContactEmail } from '../lib/emailjs';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        preferredContact: 'email',
        subject: 'General Inquiry',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            await sendContactEmail({
                ...formData,
                pageUrl: window.location.href,
            });

            setStatus({
                type: 'success',
                message: 'Your message has been sent successfully. We will respond shortly.'
            });
            setFormData({ name: '', email: '', phone: '', preferredContact: 'email', subject: 'General Inquiry', message: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error instanceof Error ? error.message : 'Unable to send your message right now.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <section className="min-h-screen bg-[#0c0c0c] text-white pt-32 pb-20 relative overflow-hidden">
            {/* Background Ambient */}
            <div className="absolute top-0 right-0 w-125 h-125 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-100 h-100 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="font-sans text-cyan-400 text-sm tracking-[0.3em] uppercase mb-4">
                        Contact Us
                    </p>
                    <h1 className="font-serif text-5xl md:text-7xl mb-4">
                        Reach Out to Us
                    </h1>
                </motion.div>

                {/* Contact Info + Image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="rounded-3xl overflow-hidden h-100"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop"
                            alt="Lighthouse Waterpark & Resort"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex flex-col justify-center"
                    >
                                                <h2 className="font-serif text-2xl md:text-3xl text-cyan-300 mb-8">
                                                    Lighthouse Waterpark & Resort
                        </h2>

                        <div className="space-y-6 font-sans">
                            {/* Address */}
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-1">Address</h3>
                                    <p className="text-white/60 leading-relaxed">NH 44, Nagpur, Mansar, Maharashtra - 441105</p>
                                </div>
                            </div>

                            {/* Corporate Address */}
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-1">Corporate Address</h3>
                                    <p className="text-white/60 leading-relaxed">Suryakiran Complex, Plot No.1, Bajaj Nagar, Opposite to VNIT Main Gate, Nagpur - 440010</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-1">Phone Number</h3>
                                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                                        <a href="tel:+916262623304" className="text-cyan-400 hover:text-cyan-300 transition-colors">+91 62 6262 3304</a>
                                        <span className="text-white/30">|</span>
                                        <a href="tel:+916262623303" className="text-cyan-400 hover:text-cyan-300 transition-colors">+91 62 6262 3303</a>
                                        <span className="text-white/30">|</span>
                                        <a href="tel:+916262623301" className="text-cyan-400 hover:text-cyan-300 transition-colors">+91 62 6262 3301</a>
                                    </div>
                                    <p className="text-white/40 text-sm mt-1">
                                        <a href="https://wa.me/916262623310" className="text-green-400 hover:text-green-300 transition-colors">+91 62 6262 3310</a>
                                        <span className="text-white/40 ml-1">(WhatsApp)</span>
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-1">Email</h3>
                                    <a href="mailto:info@lighthousewaterpark.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                                        info@lighthousewaterpark.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Reach Out Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">Reach Out to Us</h2>

                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Name */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Name<span className="text-cyan-400">*</span></label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Enter your name"
                                />
                            </div>

                            {/* Subject */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Subject<span className="text-cyan-400">*</span></label>
                                <select
                                    required
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                                >
                                    <option className="bg-[#0c0c0c]">General Inquiry</option>
                                    <option className="bg-[#0c0c0c]">Booking Assistance</option>
                                    <option className="bg-[#0c0c0c]">Resort Stay</option>
                                    <option className="bg-[#0c0c0c]">Wedding / Event</option>
                                    <option className="bg-[#0c0c0c]">Water Park Tickets</option>
                                    <option className="bg-[#0c0c0c]">Other</option>
                                </select>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Email<span className="text-cyan-400">*</span></label>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Enter your email"
                                />
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Phone<span className="text-cyan-400">*</span></label>
                                <input
                                    required
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            {/* Preferred Contact */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Preferred Contact Method<span className="text-cyan-400">*</span></label>
                                <select
                                    required
                                    name="preferredContact"
                                    value={formData.preferredContact}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                                >
                                    <option value="email" className="bg-[#0c0c0c]">Email</option>
                                    <option value="phone" className="bg-[#0c0c0c]">Phone</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-white/50">Message<span className="text-cyan-400">*</span></label>
                                <textarea
                                    required
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                                    placeholder="Tell us how we can help you."
                                />
                            </div>

                            {status.message && (
                                <div className={`rounded-2xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/30 bg-rose-400/10 text-rose-200'}`}>
                                    {status.message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-linear-to-r from-cyan-500 to-blue-600 text-white font-sans font-bold uppercase tracking-widest py-4 rounded-full hover:from-cyan-400 hover:to-blue-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all mt-4 shadow-lg shadow-cyan-500/20"
                            >
                                {isSubmitting ? 'Sending...' : 'Submit'}
                            </button>
                            <p className="text-center text-white/35 text-xs uppercase tracking-[0.25em]">
                                Messages are delivered directly to info@lighthousewaterpark.com.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
