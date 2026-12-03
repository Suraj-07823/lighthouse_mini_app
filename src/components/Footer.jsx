import { Link } from 'react-router-dom';
const Footerimage = "/assets/Common/images/lighthouse_golden_flare_dark.png";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative w-full bg-black text-white pt-24 overflow-hidden font-['Inter',sans-serif]">

            {/* BACKGROUND IMAGE LAYER WITH FADE */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `url(${Footerimage}), url(/assets/Common/images/footer_bg_extension.png)`,
                    backgroundSize: 'contain, 100% 100%',
                    backgroundPosition: 'left bottom, right bottom',
                    backgroundRepeat: 'no-repeat, no-repeat',
                }}
            >
                {/* Overlays for readability and premium feel */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            </div>

            {/* CONTENT CONTAINER */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

                {/* TOP NEWSLETTER / BRANDING ROW */}


                {/* MAIN 4 COLUMNS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* COL 1: BRANDING & SOCIALS (Spans 4 cols on lg) */}
                    <div className="lg:col-span-4 flex flex-col">
                        <Link to="/" className="mb-6 inline-block hover:scale-105 transition-transform duration-300">
                            <img
                                src="/assets/Home/images/logo.png"
                                alt="Lighthouse Waterpark"
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm">
                            Lighthouse Waterpark & Resort is your ultimate destination for thrilling rides, luxurious stays, and unforgettable memories. Dive into happiness and relax in elegance.
                        </p>

                        {/* SOCIAL ICONS ROW */}
                        <div className="flex items-center gap-3">
                            {[
                                { name: 'Tripadvisor', icon: <span className="text-[10px] font-bold">Tp</span>, bg: 'bg-[#00aa6c]', link: "https://www.tripadvisor.in/Hotel_Review-g3206481-d24976492-Reviews-Light_House_Waterpark-Mansar_Nagpur_District_Maharashtra.html#/chat/019efaea-47dc-7ce3-8f88-d4b359c8841e" },
                                { name: 'Facebook', icon: <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>, bg: 'bg-[#1877F2]', link: "https://www.facebook.com/LighthouseWaterpark/" },
                                { name: 'Instagram', icon: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>, bg: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]', link: "https://www.instagram.com/lighthouse_by_olive/?hl=en" },
                                { name: 'YouTube', icon: <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" /><polygon fill="#050b14" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>, bg: 'bg-[#FF0000]', link: "https://www.youtube.com/@lighthousewaterpark" },
                                { name: 'Google', icon: <span className="font-bold text-[12px]">G</span>, bg: 'bg-[#4285F4]', link: "https://www.google.com/maps/place/Lighthouse+Waterpark+%26+Resort/@21.3900505,79.2588211,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd4d14c735b6dc5:0xba1306d1d08a3d3e!8m2!3d21.3900505!4d79.2588211!16s%2Fg%2F11fpszmblf!5m2!1e2!1e4?entry=ttu&g_ep=EgoyMDI2MDYyMS4wIKXMDSoASAFQAw%3D%3D" },
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-9 h-9 rounded-full flex items-center justify-center ${social.bg} text-white shadow-lg hover:-translate-y-1 hover:shadow-white/20 transition-all duration-300`}
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* COL 2: EXPLORE (Spans 2 cols on lg) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold tracking-[0.2em] text-[#edc561] uppercase mb-6">Explore</h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Amusement Park", path: "/amusement-park" },
                                { name: "Bird Park", path: "/bird-park" },
                                { name: "Aqua Park", path: "/aqua-park" },
                                { name: "School Picnic", path: "/school-picnic" },
                                { name: "Family Picnic", path: "/family-picnic" },
                                { name: "Gallery", path: "/gallery" },
                                { name: "Blog & Guides", path: "/blog" },
                                { name: "Weddings & Events", path: "/weddings-events" }
                            ].map((item, idx) => (
                                <li key={idx}>
                                    <Link to={item.path} className="text-white/70 hover:text-white text-sm transition-colors inline-block relative group">
                                        {item.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#edc561] transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COL 3: IMPORTANT LINKS (Spans 3 cols on lg) */}
                    <div className="lg:col-span-3">
                        <h4 className="text-xs font-bold tracking-[0.2em] text-[#edc561] uppercase mb-6">Important Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: "FAQ", path: "/faq" },
                                { name: "Rules & Regulations", path: "/rules" },
                                { name: "Cancellation Policy", path: "/cancellation-policy" },
                                { name: "Payment & Refund Policy", path: "/payment-refund-policy" }
                            ].map((item, idx) => (
                                <li key={idx}>
                                    <Link to={item.path} className="text-white/70 hover:text-white text-sm transition-colors inline-block relative group">
                                        {item.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#edc561] transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COL 4: CONTACT INFO (Spans 3 cols on lg) */}
                    <div className="lg:col-span-3">
                        <h4 className="text-xs font-bold tracking-[0.2em] text-[#edc561] uppercase mb-6">Get in Touch</h4>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 text-white/70 text-sm">
                                <svg className="w-[18px] h-[18px] text-[#edc561] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span className="leading-relaxed">Lighthouse Waterpark & Resort,<br />NH 44, Nagpur, Mansar,<br />Maharashtra - 441105</span>
                            </li>
                            <li className="flex items-center gap-4 text-white/70 text-sm">
                                <svg className="w-[18px] h-[18px] text-[#edc561] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <a href="mailto:info@lighthousewaterpark.com" className="hover:text-white transition-colors">info@lighthousewaterpark.com</a>
                            </li>
                            <li className="flex items-center gap-4 text-white/70 text-sm">
                                <svg className="w-[18px] h-[18px] text-[#edc561] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <div className="flex flex-col gap-1">
                                    <a href="tel:+916262623303" className="hover:text-white transition-colors">+91 62 6262 3303</a>
                                    <a href="tel:+916262623301" className="hover:text-white transition-colors">+91 62 6262 3301</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* BIG WATERMARK AND COPYRIGHT BAR */}
                <div className="pt-8 border-t border-white/10 relative">

                    {/* Big Watermark Wordmark */}


                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50 pb-24 md:pb-8 relative z-10 text-center md:text-left">
                        <p className="max-w-[250px] md:max-w-none mx-auto md:mx-0">&copy; {currentYear} Lighthouse Waterpark & Resort. All Rights Reserved.</p>
                    </div>
                </div>

            </div>
        </footer>
    );
}