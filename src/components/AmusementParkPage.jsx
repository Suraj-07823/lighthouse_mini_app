import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
const amusementhero = "/assets/AmusementPark/images/amusement_park_hero.png";

// --- Formal SVG Icon Set ---
const Icons = {
  Thrill: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  Water: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-18 0 c0-4.97 4.03-9 9-9s9 4.03 9 9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.354 10.646l-2.646 2.647-1.646-1.647-2.646 2.647" />
    </svg>
  ),
  Compass: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  Family: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  Kids: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
};

const rides = [
  {
    name: "Water Shoot Roller Coaster",
    description: "Experience a one-of-a-kind adventure that fuses the rush of a roller coaster with the thrill of splashing water. Feel every twist, turn, and drop as you speed through winding water channels, an electrifying journey that keeps the excitement flowing till the very last splash.",
    icon: <Icons.Water className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/roller-coaster.mp4"
  },

  {
    name: "Giant Swing",
    description: "Fly through the air with your friends as you sway to the rhythm of the wind. Each swoop lifts you higher, each drop sends your heart racing, and every moment is filled with laughter that echoes through the skies. Safe, thrilling, and full of pure joy, it's the perfect blend of freedom and excitement.",
    icon: <Icons.Thrill className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/giant-swing.mp4"
  },
  {
    name: "Columbus Ship",
    description: "Set sail on the high seas with this giant swinging pirate ship! Experience the thrilling sensation of weightlessness as the Columbus ship swings higher and higher, sending you soaring through the air like a sailor caught in a wild ocean storm.",
    icon: <Icons.Thrill className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/columbus-ship.mp4"
  },
  {
    name: "Zero Gravity",
    description: "Float into a thrilling world where gravity takes a backseat and excitement takes charge! As you rise, spin, and feel the floor slip away beneath you, a rush of pure adrenaline kicks in. The world blurs into motion, your heart races, and for a few wild moments, it's just you, the wind, and the weightless joy of freedom.",
    icon: <Icons.Thrill className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/zero-gravity.mp4"
  },

  {
    name: "Break Dance",
    description: "Get ready for a whirlwind of fun that sweeps you off your feet! With upbeat music, flashing lights, and dizzying spins, every turn is packed with thrill and laughter. Feel the rhythm, the rush, and the excitement as you twist and twirl, a dazzling dance of motion that keeps you coming back for more.",
    icon: <Icons.Thrill className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/break-dance.mp4"
  },
  {
    name: "Frisbee",
    description: "Soar high and swing through the air as the ground disappears beneath you. Each sweep takes you higher, faster, and bolder, a dizzying dance between thrill and gravity. Feel the wind rush past your face and your heart race with every drop, as fear and fun collide in this unforgettable adventure.",
    icon: <Icons.Thrill className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/frisbee.mp4"
  },
  {
    name: "Gyroscope",
    description: "Spin 360° in every direction on a whirlwind adventure that defies gravity. Twist, turn, and tumble like an astronaut in training. It's fast, dizzying, and utterly thrilling. Each spin blurs the world around you, turning motion itself into a rush of pure excitement.",
    icon: <Icons.Compass className="w-6 h-6" />,
    category: "thrill",
    videoUrl: "/assets/AmusementPark/videos/gyroscope.mp4"
  },
  {
    name: "Carousel Ride",
    description: "The classic merry-go-round brings childhood dreams to life with its beautifully carved horses and cheerful tunes. Loved by both kids and grown-ups, it blends joy, charm, and nostalgia, making every graceful spin a moment to cherish forever.",
    icon: <Icons.Family className="w-6 h-6" />,
    category: "family",
    videoUrl: "/assets/AmusementPark/videos/carousel-ride.mp4"
  },
  {
    name: "Watermelon Ride",
    description: "A vibrant, fruit-themed spinning ride that brings a splash of colour and cheer to every turn. Perfect for families and kids to enjoy together, it's all about giggles, gentle spins, and fruity fun. Each swirl feels like being part of a playful fruit carnival, sweet, safe, and simply delightful!",
    icon: <Icons.Family className="w-6 h-6" />,
    category: "family",
    videoUrl: "/assets/AmusementPark/videos/watermelon-ride.mp4"
  },
  {
    name: "Aeroplane Ride",
    description: "Watch your little one take flight on a gentle spin that feels just like soaring among the clouds. With colourful planes, cheerful music, and endless smiles, it's an adventure that sparks imagination and joy. Safe, smooth, and full of wonder, it turns every child's dream of flying into reality.",
    icon: <Icons.Kids className="w-6 h-6" />,
    category: "kids",
    videoUrl: "/assets/AmusementPark/videos/aeroplane-ride.mp4"
  },
  {
    name: "Kids Play Zone",
    description: "From slides and swings to seesaws and activity zones, fun fills every corner of this lively dry play area. Designed with soft, safe flooring and constant supervision, it's the perfect space for toddlers to laugh, explore, and play freely. With bright colours, cheerful rides, and endless games, every moment here is pure joy.",
    icon: <Icons.Kids className="w-6 h-6" />,
    category: "kids",
    videoUrl: "/assets/AmusementPark/videos/kids-play-zone.mp4"
  }
];

const categories = [
  { id: "all", label: "All Rides" },
  { id: "thrill", label: "Thrill Rides" },
  { id: "family", label: "Family Fun" },
  { id: "kids", label: "Kids Zone" }
];

function RideRow({ ride, index, soundEnabled }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current || !ride.videoUrl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            videoRef.current.play().catch(e => console.warn("Video autoplay prevented by browser standard.", e));
            videoRef.current.muted = !soundEnabled;
          } else {
            videoRef.current.pause();
            videoRef.current.muted = true;
          }
        });
      },
      { threshold: 0.6 }
    );

    const currentContainer = containerRef.current;
    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) observer.unobserve(currentContainer);
      observer.disconnect();
    };
  }, [soundEnabled, ride.videoUrl]);

  useEffect(() => {
    if (videoRef.current && !videoRef.current.paused && ride.videoUrl) {
      videoRef.current.muted = !soundEnabled;
    }
  }, [soundEnabled, ride.videoUrl]);

  const isEven = index % 2 === 0;

  return (
    <article ref={containerRef} className="py-16 md:py-24 flex flex-col md:flex-row items-center gap-10 lg:gap-16 border-b border-white/5 last:border-0">
      {/* Media Side */}
      <div className={`group w-full md:w-1/2 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.4)] relative h-[280px] md:h-[380px] bg-black ${isEven ? 'md:order-1' : 'md:order-2'}`}>
        {ride.videoUrl ? (
          <video
            ref={videoRef}
            src={ride.videoUrl}
            aria-label={`Video demonstration of ${ride.name}`}
            className="absolute inset-0 w-full h-full object-cover scale-[1.35] group-hover:scale-[1.4] transition-transform duration-700"
            loop
            playsInline
            muted={!soundEnabled}
          />
        ) : ride.imageUrl ? (
          <img
            src={ride.imageUrl}
            alt={`Visual representation of ${ride.name}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
        ) : null}
      </div>

      {/* Info Side */}
      <div className={`w-full md:w-1/2 space-y-5 lg:space-y-6 ${isEven ? 'md:order-2' : 'md:order-1'} px-4 md:px-0`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-cyan-400 opacity-80" aria-hidden="true">{ride.icon}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-semibold text-cyan-400/80">
            {ride.category === 'thrill' ? 'Thrill Experience' : ride.category === 'family' ? 'Family Attraction' : 'Kids Adventure'}
          </span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white tracking-tight">{ride.name}</h2>
        <p className="font-sans text-base md:text-lg text-white/70 leading-relaxed max-w-xl">
          {ride.description}
        </p>
        <div className="pt-6 flex flex-wrap gap-6 items-center">
          {!soundEnabled && ride.videoUrl && (
            <div className="flex items-center text-xs font-sans text-cyan-400/60 uppercase tracking-widest" aria-live="polite">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-2.5"></span>
              Audio Available
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function RideCard({ ride, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group bg-[#0a1b35] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] hover:border-white/20 flex flex-col h-full relative"
    >
      {/* Subtle top accent line */}
      <div className={`absolute top-0 left-0 w-full h-1 opacity-60 ${ride.category === 'thrill' ? 'bg-red-500' :
        ride.category === 'family' ? 'bg-amber-500' :
          'bg-green-500'
        }`}></div>

      <div className="p-6 md:p-8 flex flex-col h-full">
        {/* Header Section */}
        <header className="flex items-start gap-5 mb-5">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/80 flex-shrink-0 border border-white/10 group-hover:bg-white/10 transition-colors" aria-hidden="true">
            {ride.icon}
          </div>
          <div className="flex-1 pt-0.5">
            <h3 className="font-serif text-xl md:text-2xl text-white mb-2 leading-tight group-hover:text-cyan-300 transition-colors">
              {ride.name}
            </h3>
            <span className={`inline-flex items-center text-[9px] uppercase tracking-[0.2em] font-sans font-bold px-2.5 py-1 rounded-sm border ${ride.category === 'thrill' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
              ride.category === 'family' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-green-500/10 text-green-400 border-green-500/20'
              }`}>
              {ride.category === 'thrill' ? 'Thrill' : ride.category === 'family' ? 'Family' : 'Kids'}
            </span>
          </div>
        </header>

        {/* Body Section with Standardized Read More */}
        <div className="flex-1 flex flex-col relative">
          <div className="relative">
            <p className={`font-sans text-sm text-white/60 leading-relaxed transition-all duration-300 ${!expanded ? 'line-clamp-3' : ''}`}>
              {ride.description}
            </p>
            {/* Gradient fade when collapsed to hint at more text safely */}
            {!expanded && (
              <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-[#0a1b35] to-transparent pointer-events-none" aria-hidden="true" />
            )}
          </div>

          <footer className="mt-6 pt-4 border-t border-white/5">
            <button
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              aria-controls={`desc-${index}`}
              className="inline-flex items-center font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/50 hover:text-cyan-400 transition-colors group/btn active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 rounded-sm py-1 px-1 -ml-1"
            >
              <span className="mr-2 opacity-50 group-hover/btn:opacity-100 transition-opacity">
                {expanded ? '—' : '+'}
              </span>
              {expanded ? 'View Less' : 'View Details'}
            </button>
          </footer>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Amusement Floating SVG (Star / Sparkle Bokeh representing energetic carnival lights) ── */
function AmusementSVG({ style }) {
  return (
    <svg style={style} viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M30 0 L33 12 L45 15 L33 18 L30 30 L27 18 L15 15 L27 12 Z"
        fill="currentColor"
      />
    </svg>
  );
}

const stats = [
  { value: "25+", label: "Thrilling Attractions" },
  { value: "100%", label: "Family-Friendly Fun" },
  { value: "∞", label: "Lasting Memories" },
];

function AmusementHeroSection({ onBookPassClick, soundEnabled, setSoundEnabled }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Vibrant, high-quality cinematic amusement park scene during golden hour
  const heroAmusementImg = "https://images.pexels.com/photos/14250752/pexels-photo-14250752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920";

  return (
    <section
      id="bp-hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden font-sans pt-24 pb-12"
    >
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0 }}>
        <img
          src={amusementhero}
          alt="LightHouse Amusement Park"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Same semi-transparent dark overlay used in the other hero sections to ensure text contrast */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(20,15,10,0.7) 0%, rgba(20,15,10,0.5) 50%, rgba(20,15,10,0.8) 100%)" }} />
      </div>

      {/* Animated floating elements */}
      <AmusementSVG style={{
        position: "absolute", top: "18%", left: 0,
        color: "rgba(255,255,255,0.2)", width: "48px",
        animation: "bpBirdFly 15s linear infinite",
        willChange: "transform"
      }} />
      <AmusementSVG style={{
        position: "absolute", top: "25%", left: 0,
        color: "rgba(255,255,255,0.12)", width: "36px",
        animation: "bpBirdFly 15s linear infinite",
        animationDelay: "5s",
        willChange: "transform"
      }} />

      {/* Glow orbs optimized */}
      <div style={{ position: "absolute", top: "25%", left: "25%", width: "256px", height: "256px", background: "radial-gradient(circle, rgba(240,180,41,0.12) 0%, transparent 60%)", borderRadius: "50%", animation: "bpPulse 3s ease-in-out infinite", willChange: "opacity" }} />
      <div style={{ position: "absolute", bottom: "25%", right: "25%", width: "192px", height: "192px", background: "radial-gradient(circle, rgba(240,180,41,0.12) 0%, transparent 60%)", borderRadius: "50%", animation: "bpPulse 3s ease-in-out infinite", animationDelay: "1.5s", willChange: "opacity" }} />

      {/* Content */}
      <div className="relative z-10 text-center w-full max-w-[960px] mx-auto px-4 md:px-6 pt-16">
        {/* Badge */}
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 16px", borderRadius: "999px",
            backgroundColor: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.2)", marginBottom: "32px",
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <span style={{ width: "8px", height: "8px", backgroundColor: "#f0b429", borderRadius: "50%", display: "inline-block", animation: "bpPulse 2s ease-in-out infinite" }} />
          <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "13px", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Lighthouse Waterpark &amp; Resort, Nagpur
          </span>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 700,
            fontFamily: "'Playfair Display', Georgia, serif", color: "#fff",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)", lineHeight: 1.1,
            margin: "0 0 24px",
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          Lighthouse
          <span style={{ display: "block", background: "linear-gradient(135deg, #d4920a, #f0b429)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontSize: "0.85em" }}>
            Amusement Park
          </span>
        </h2>

        {/* Tagline */}
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)", color: "rgba(255,255,255,0.85)",
            fontWeight: 300, maxWidth: "600px", margin: "0 auto 40px",
            lineHeight: 1.6,
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
          }}
        >
          Where Every Ride Brings Excitement &amp; Every Moment Creates Lasting Memories
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "16px",
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          <button
            onClick={onBookPassClick}
            style={{
              padding: "16px 32px", backgroundColor: "#f0b429", color: "#1a3a0a",
              fontWeight: 700, borderRadius: "999px", fontSize: "18px",
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px",
              border: "none", cursor: "pointer",
              boxShadow: "0 20px 40px rgba(240,180,41,0.3)", transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#fbbf24"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(240,180,41,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#f0b429"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(240,180,41,0.3)"; }}
          >
            <span>Explore the Park</span>
            <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            style={{
              padding: "16px 32px", backgroundColor: soundEnabled ? "rgba(240,180,41,0.2)" : "rgba(255,255,255,0.1)", color: soundEnabled ? "#f0b429" : "#fff",
              fontWeight: 600, borderRadius: "999px", fontSize: "18px",
              textDecoration: "none", border: soundEnabled ? "1px solid #f0b429" : "1px solid rgba(255,255,255,0.3)",
              cursor: "pointer", transition: "background-color 0.3s", display: "inline-flex", alignItems: "center", gap: "8px"
            }}
            onMouseEnter={e => { if (!soundEnabled) e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)"; }}
            onMouseLeave={e => { if (!soundEnabled) e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"; }}
          >
            {soundEnabled ? (
              <>
                <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 11-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" /><path d="M15.932 7.757a.75.75 0 011.061 0 4.5 4.5 0 010 6.364.75.75 0 01-1.06-1.06 3 3 0 000-4.243.75.75 0 010-1.061z" /></svg>
                Audio Active
              </>
            ) : (
              <>
                <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06z" /><path fillRule="evenodd" d="M17.3 8.2a.75.75 0 011.06-.053l2.84 2.645 2.84-2.645a.75.75 0 011.01 1.106L22.31 12l2.74 2.746a.75.75 0 01-1.01 1.106l-2.84-2.645-2.84 2.645a.75.75 0 01-1.01-1.106L20.09 12l-2.74-2.746a.75.75 0 01-.05-1.054z" clipRule="evenodd" /></svg>
                Enable Audio
              </>
            )}
          </button>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[480px] mx-auto mt-16"
          style={{
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.9s, transform 0.8s ease 0.9s",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0b429", fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginTop: "6px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "24px", height: "40px", borderRadius: "12px", border: "2px solid rgba(255,255,255,0.3)", display: "flex", justifyContent: "center", paddingTop: "8px" }}>
          <div style={{ width: "4px", height: "12px", backgroundColor: "rgba(255,255,255,0.5)", borderRadius: "2px", animation: "bpBounce 1.5s ease-in-out infinite" }} />
        </div>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes bpBirdFly {
          0% { transform: translateX(-100px) translateY(0); }
          25% { transform: translateX(25vw) translateY(-20px); }
          50% { transform: translateX(50vw) translateY(10px); }
          75% { transform: translateX(75vw) translateY(-15px); }
          100% { transform: translateX(calc(100vw + 100px)) translateY(0); }
        }
        @keyframes bpPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes bpBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}

export default function AmusementParkPage() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const featuredRides = rides.filter(r => r.videoUrl || r.imageUrl);
  const gridRides = activeCategory === "all"
    ? rides.filter(r => !r.videoUrl && !r.imageUrl)
    : rides.filter(r => r.category === activeCategory);

  return (
    <main className="relative z-10 w-full bg-[#03152d] min-h-screen text-white">
      <AmusementHeroSection
        onBookPassClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pb-24">
        {/* Featured Video/Image Rides */}
        {activeCategory === "all" && (
          <div className="flex flex-col mb-20 md:mb-32">
            {featuredRides.map((ride, idx) => (
              <RideRow key={ride.name} ride={ride} index={idx} soundEnabled={soundEnabled} />
            ))}
          </div>
        )}




        {/* Rides Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {gridRides.map((ride, idx) => (
            <RideCard key={ride.name} ride={ride} index={idx} />
          ))}
        </div>

      </section>
    </main>
  );
}