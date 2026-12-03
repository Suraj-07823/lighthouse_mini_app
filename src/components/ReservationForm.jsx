import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { sendBookingEmail } from '../lib/emailjs';
import { loadAllOffers } from '../lib/offersStore';

export default function ReservationForm({
    destination,
    onClose,
    initialVisitDate = '',
    initialAdults = 2,
    initialChildren = 0,
    initialBookingType = 'General Enquiry',
}) {
    // Default values for General Inquiry
    const displayInfo = destination || {
        title: "Plan Your Journey",
        price: "Tailored Experience",
        image: "/assets/Home/images/reservation-bg.jpg" // Elegant hero image
    };

    const [offers, setOffers] = useState([]);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    useEffect(() => {
        const load = () => {
            const allOffers = loadAllOffers();
            setOffers(allOffers.filter(o => o.active));
        };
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

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        visitDate: initialVisitDate || '',
        adults: initialAdults ?? 2,
        children: initialChildren ?? 0,
        bookingType: initialBookingType || 'General Enquiry', // Hidden offer prefill: (destination && destination.isOffer) ? destination.title : 'General Enquiry'
        notes: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        // Validate day-specific offers and end dates
        if (formData.bookingType !== 'General Enquiry') {
            const selectedOffer = offers.find(o => o.title === formData.bookingType);
            
            if (selectedOffer) {
                // 1. Check End Date
                if (selectedOffer.endDate && formData.visitDate) {
                    const selectedDate = new Date(formData.visitDate);
                    const offerEnd = new Date(selectedOffer.endDate);
                    // Compare just the dates (ignoring time)
                    selectedDate.setHours(0, 0, 0, 0);
                    offerEnd.setHours(0, 0, 0, 0);
                    
                    if (selectedDate > offerEnd) {
                        setStatus({
                            type: 'error',
                            message: `This offer expired or is only valid upto ${offerEnd.toLocaleDateString()}. Please select an earlier date.`
                        });
                        setIsSubmitting(false);
                        return;
                    }
                }

                // 2. Check Day of Week (from admin explicit setting)
                if (selectedOffer.validDays && selectedOffer.validDays !== 'all' && formData.visitDate) {
                    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
                    const requiredDay = daysOfWeek.indexOf(selectedOffer.validDays);
                    
                    if (requiredDay !== -1) {
                        const selectedDate = new Date(formData.visitDate);
                        if (selectedDate.getDay() !== requiredDay) {
                            const dayName = daysOfWeek[requiredDay].charAt(0).toUpperCase() + daysOfWeek[requiredDay].slice(1);
                            setStatus({
                                type: 'error',
                                message: `This offer is only valid on ${dayName}s. Please select a valid visit date.`
                            });
                            setIsSubmitting(false);
                            return;
                        }
                    }
                }
            }
        }

        try {
            if (formData.bookingType === 'General Enquiry') {
                // Just send the email, no payment required
                await sendBookingEmail({
                    ...formData,
                    destination: displayInfo.title,
                    pageUrl: window.location.href,
                    paymentId: 'N/A - Enquiry Only'
                });
                
                setStatus({
                    type: 'success',
                    message: 'Enquiry sent successfully! We will get back to you soon.'
                });
                setFormData({
                    fullName: '', email: '', phone: '', visitDate: '', adults: 2, children: 0, bookingType: 'General Enquiry', notes: ''
                });
                setIsSubmitting(false);
                return;
            }

            // 1. Calculate amount
            const priceString = String(displayInfo.price || '');
            const match = priceString.match(/\d+/);
            const basePrice = match ? parseInt(match[0], 10) : 500;
            
            const adults = parseInt(formData.adults || 0);
            const children = parseInt(formData.children || 0);
            let totalAmount = 0;

            if (formData.bookingType !== 'General Enquiry') {
                // Calculate based on adults for offers as requested
                const selectedOffer = offers.find(o => o.title === formData.bookingType);
                let currentBasePrice = basePrice;
                let isBuyOneGetOne = false;

                if (selectedOffer) {
                    currentBasePrice = parseInt(selectedOffer.discountedPrice, 10) || currentBasePrice;
                    const titleAndSub = (selectedOffer.title + ' ' + (selectedOffer.subtitle || '')).toLowerCase();
                    isBuyOneGetOne = titleAndSub.includes('buy 1 get 1') || titleAndSub.includes('buy one get one') || titleAndSub.includes('couple');
                } else if (destination && destination.isOffer) {
                    const titleAndSub = (displayInfo.title + ' ' + (displayInfo.subtitle || '')).toLowerCase();
                    isBuyOneGetOne = titleAndSub.includes('buy 1 get 1') || titleAndSub.includes('buy one get one') || titleAndSub.includes('couple');
                }

                if (isBuyOneGetOne) {
                    totalAmount = currentBasePrice * Math.ceil(adults / 2) * 100;
                } else {
                    totalAmount = currentBasePrice * adults * 100;
                }
            } else {
                // Standard calculation
                totalAmount = basePrice * (adults + children) * 100;
            }

            // Ensure amount is at least 1 rupee to avoid Razorpay error
            if (totalAmount <= 0) totalAmount = 100;

            // 2. Load script
            const res = await loadRazorpayScript();
            if (!res) throw new Error('Razorpay SDK failed to load. Are you online?');

            // 3. Create order on backend
            const orderRes = await fetch('/api/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    amount: totalAmount,
                    fullName: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    visitDate: formData.visitDate,
                    adults: formData.adults,
                    children: formData.children,
                    bookingType: formData.bookingType,
                    notes: formData.notes
                })
            });

            if (!orderRes.ok) throw new Error('Failed to create order on server');
            const orderData = await orderRes.json();

            // 4. Open Razorpay Checkout
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Lighthouse Waterpark',
                description: `Booking for ${displayInfo.title}`,
                order_id: orderData.id,
                handler: async function (response) {
                    // Payment successful, now send email
                    try {
                        await sendBookingEmail({
                            ...formData,
                            destination: displayInfo.title,
                            pageUrl: window.location.href,
                            paymentId: response.razorpay_payment_id
                        });
                        setStatus({
                            type: 'success',
                            message: 'Payment successful! Your booking confirmation has been sent.'
                        });
                        setFormData({
                            fullName: '', email: '', phone: '', visitDate: '', adults: 2, children: 0, bookingType: 'General Enquiry', notes: ''
                        });
                    } catch (err) {
                        setStatus({ type: 'error', message: 'Payment succeeded, but email failed to send.' });
                    } finally {
                        setIsSubmitting(false);
                    }
                },
                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: {
                    color: '#edc561'
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response){
                setStatus({ type: 'error', message: 'Payment failed: ' + response.error.description });
                setIsSubmitting(false);
            });
            rzp.on('modal.closed', function() {
                setIsSubmitting(false);
            });
            rzp.open();

        } catch (error) {
            setStatus({
                type: 'error',
                message: error instanceof Error ? error.message : 'Unable to initiate payment right now.'
            });
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Ticket booking and enquiry form"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90svh]"
            >
                {/* Header Image */}
                <div className="h-32 sm:h-40 w-full relative shrink-0">
                    <img
                        src={displayInfo.image}
                        alt={displayInfo.title}
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#111] to-transparent" />
                    <button
                        onClick={onClose}
                        type="button"
                        aria-label="Close booking form"
                        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25 transition-colors cursor-pointer"
                    >
                        ✕
                    </button>
                    <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6">
                        <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">{displayInfo.title}</h3>
                        <p className="text-brand-gold text-xs sm:text-sm font-mono uppercase tracking-widest mt-1">{displayInfo.price}</p>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="overflow-y-auto overscroll-contain w-full flex-1 min-h-0 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
                    <form className="p-5 pb-8 sm:p-8 space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-white/60">Full Name <span className="text-red-500">*</span></label>
                            <input
                                required
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-white/60">Phone Number <span className="text-red-500">*</span></label>
                            <input
                                required
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="+91 98xxxxxx10"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/60">Email Address</label>
                        <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-white/60">Adults</label>
                            <input
                                required
                                type="number"
                                min="1"
                                name="adults"
                                value={formData.adults}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-white/60">Children</label>
                            <input
                                required
                                type="number"
                                min="0"
                                name="children"
                                value={formData.children}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 mt-4">
                        <label className="text-xs uppercase tracking-widest text-white/60">Visit Date <span className="text-red-500">*</span></label>
                        <input
                            required
                            type="date"
                            name="visitDate"
                            value={formData.visitDate}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white/80 focus:outline-none focus:border-brand-gold transition-colors"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/60">Booking Type</label>
                        <select
                            name="bookingType"
                            value={formData.bookingType}
                            onChange={handleChange}
                            className="w-full bg-black/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                        >
                            <option className="bg-[#111] text-white" value="General Enquiry">General Enquiry</option>
                            {/* Hidden — uncomment to restore offer options in Booking Type dropdown
                            {offers.map((offer) => (
                                <option key={offer.id} className="bg-[#111] text-white" value={offer.title}>
                                    {offer.title}
                                </option>
                            ))}
                            */}
                        </select>
                        
                        {/* ID Proof Note for Offers */}
                        {formData.bookingType !== 'General Enquiry' && (
                            <div className="mt-2 bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3 text-sm text-amber-200/90 flex gap-3">
                                <span className="text-amber-500 mt-0.5">ℹ</span>
                                <p><strong>Important:</strong> Please bring valid ID proof (e.g. Aadhar Card, Date of Birth Proof) to claim Birthday Offers, and a valid College ID for Student Offers at the counter.</p>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2 mt-4">
                        <label className="text-xs uppercase tracking-widest text-white/60">Special Requests</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows="4"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors resize-none"
                            placeholder="Tell us about your preferred time, occasion, or any assistance you need."
                        />
                    </div>

                    {status.message && (
                        <div className={`rounded-xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/30 bg-rose-400/10 text-rose-200'}`}>
                            {status.message}
                        </div>
                    )}

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-white text-black font-sans font-bold uppercase tracking-widest rounded-lg hover:bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
                        >
                            {isSubmitting 
                                ? 'Sending Request...' 
                                : formData.bookingType === 'General Enquiry' 
                                    ? 'Send Enquiry' 
                                    : 'Confirm Reservation'}
                        </button>
                        <p className="text-center text-white/40 text-[10px] mt-3 uppercase tracking-wider">
                            Your request will be sent to info@lighthousewaterpark.com.
                        </p>
                    </div>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
}
