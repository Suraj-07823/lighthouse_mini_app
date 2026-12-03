import { useState, useEffect } from 'react';
import classNames from 'classnames';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ReservationForm from './ReservationForm';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [showReserve, setShowReserve] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Water Park', path: '/' },
        { name: 'Amusement Park', path: '/amusement-park' },
        { name: 'Bird Park', path: '/bird-park' },
        { name: 'Aqua Park', path: '/aqua-park' },
        { name: 'School Picnic', path: '/school-picnic' },
        { name: 'Family Picnic', path: '/family-picnic' },
        { name: 'Offers & Combos', path: '/offers' },
        { name: 'Gallery', path: '/gallery' }
    ];

    return (
        <>
            <header
                className={classNames(
                    "fixed top-2 lg:top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-in-out flex flex-col items-center justify-between backdrop-blur-2xl border",
                    {
                        "w-[98%] lg:w-[96%] max-w-[1400px] py-2 lg:py-3 px-3 lg:px-6 xl:px-8 bg-black/20 border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.15)]": !scrolled,
                        "w-[95%] lg:w-[90%] max-w-[1200px] py-1.5 lg:py-2 px-3 lg:px-6 bg-black/60 border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.4)] backdrop-blur-3xl": scrolled,
                        "rounded-[2rem]": isMobileMenuOpen,
                        "rounded-full": !isMobileMenuOpen
                    }
                )}
            >
                <div className="flex items-center justify-between w-full relative z-10 gap-2 lg:gap-4 xl:gap-8">
                    <Link to="/" className="flex items-center group flex-shrink-0">
                        <img
                            src="/assets/Home/images/logo.png"
                            alt="Lighthouse Waterpark & Resort"
                            className={classNames(
                                "w-auto object-contain transition-all duration-500",
                                { "h-8 lg:h-12": !scrolled, "h-6 lg:h-9": scrolled }
                            )}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-sans flex-1 justify-center overflow-visible">
                        {navItems.map(item => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={classNames(
                                        "relative px-2 xl:px-3.5 py-2 rounded-full uppercase tracking-widest text-[9px] xl:text-[11px] font-bold transition-all duration-300 group overflow-hidden whitespace-nowrap flex items-center justify-center",
                                        { 
                                            "text-[#07111e] bg-gradient-to-r from-[#edc561] to-[#f3d582] shadow-[0_0_15px_rgba(237,197,97,0.4)] scale-105": isActive,
                                            "text-white hover:text-[#edc561] hover:bg-white/10": !isActive 
                                        }
                                    )}
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    {isActive && (
                                        <motion.div 
                                            layoutId="activeNavBackground"
                                            className="absolute inset-0 bg-white/20"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    {/* Hover Glow Effect */}
                                    {!isActive && <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(237,197,97,0.15)_0%,transparent_70%)] pointer-events-none"></span>}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Reserve Button (Desktop) */}
                    <button
                        onClick={() => setShowReserve(true)}
                        className="hidden lg:block px-5 xl:px-6 py-2 xl:py-2.5 rounded-full text-[10px] xl:text-xs font-bold uppercase tracking-widest text-white border border-[#edc561] hover:bg-[#edc561] hover:text-[#07111e] transition-all duration-300 shadow-[0_0_15px_rgba(237,197,97,0.1)] hover:shadow-[0_0_25px_rgba(237,197,97,0.4)] whitespace-nowrap flex-shrink-0"
                    >
                        Book Now
                    </button>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        className="lg:hidden text-white/90 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors ml-auto"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>

                {/* Mobile Navigation Dropdown */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.nav
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: "auto", opacity: 1, marginTop: 24 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            className="w-full lg:hidden flex flex-col gap-2 overflow-hidden pb-4"
                        >
                            {navItems.map(item => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={classNames(
                                        "block text-center py-3.5 rounded-xl uppercase tracking-widest text-xs font-semibold transition-all duration-300",
                                        { 
                                            "bg-gradient-to-r from-[#edc561] to-[#f3d582] text-[#07111e] shadow-[0_0_15px_rgba(237,197,97,0.4)]": location.pathname === item.path,
                                            "text-white/70 hover:text-white hover:bg-white/10": location.pathname !== item.path
                                        }
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setShowReserve(true);
                                }}
                                className="mt-4 w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest text-white border border-[#edc561] hover:bg-[#edc561] hover:text-[#07111e] transition-colors"
                            >
                                Book Now
                            </button>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            <AnimatePresence>
                {showReserve && <ReservationForm onClose={() => setShowReserve(false)} />}
            </AnimatePresence>
        </>
    );
}
