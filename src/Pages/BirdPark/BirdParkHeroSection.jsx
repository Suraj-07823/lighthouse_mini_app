import React, { useState, useEffect } from "react";
const heroBirdParkImg = "/assets/BirdPark/images/hero-birdpark.webp";

/* ── Flying bird SVG ── */
function BirdSVG({ style }) {
  return (
    <svg style={style} viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 15 Q10 5 20 12 Q25 15 30 10 Q35 5 40 8 Q45 5 50 12 Q55 8 60 15 Q55 18 50 16 Q45 20 40 18 Q35 22 30 18 Q25 20 20 18 Q10 22 0 15Z"
        fill="currentColor"
      />
    </svg>
  );
}

const stats = [
  { value: "100+", label: "Exotic Birds" },
  { value: "5+", label: "Animal Species" },
  { value: "∞", label: "Moments of Joy" },
];

export default function BirdParkHeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="bp-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans pt-24 pb-12"
    >
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0 }}>
        <img
          src={heroBirdParkImg}
          alt="SUVI Bird Park"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(26,58,10,0.7) 0%, rgba(26,58,10,0.5) 50%, rgba(26,58,10,0.8) 100%)" }} />
      </div>

      {/* Animated flying birds */}
      <BirdSVG style={{
        position: "absolute", top: "18%", left: 0,
        color: "rgba(255,255,255,0.2)", width: "48px",
        animation: "bpBirdFly 15s linear infinite",
        willChange: "transform"
      }} />
      <BirdSVG style={{
        position: "absolute", top: "25%", left: 0,
        color: "rgba(255,255,255,0.12)", width: "36px",
        animation: "bpBirdFly 15s linear infinite",
        animationDelay: "5s",
        willChange: "transform"
      }} />

      {/* Glow orbs optimized */}
      <div style={{ position: "absolute", top: "25%", left: "25%", width: "256px", height: "256px", background: "radial-gradient(circle, rgba(240,180,41,0.12) 0%, transparent 60%)", borderRadius: "50%", animation: "bpPulse 3s ease-in-out infinite", willChange: "opacity" }} />
      <div style={{ position: "absolute", bottom: "25%", right: "25%", width: "192px", height: "192px", background: "radial-gradient(circle, rgba(74,124,46,0.12) 0%, transparent 60%)", borderRadius: "50%", animation: "bpPulse 3s ease-in-out infinite", animationDelay: "1.5s", willChange: "opacity" }} />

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
          SUVI
          <span style={{ display: "block", background: "linear-gradient(135deg, #d4920a, #f0b429)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontSize: "0.85em" }}>
            Bird Park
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
          Where Every Flutter Tells a Story &amp; Every Chirp Fills the Air with Joy
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "16px",
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          <a
            href="https://suvibirdpark.com/"
             target="_blank"
            rel="noopener noreferrer"
            style={{
              
              padding: "16px 32px", backgroundColor: "#f0b429", color: "#1a3a0a",
              fontWeight: 700, borderRadius: "999px", fontSize: "18px",
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px",
              boxShadow: "0 20px 40px rgba(240,180,41,0.3)", transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#fbbf24"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(240,180,41,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#f0b429"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(240,180,41,0.3)"; }}
          >
            Explore the Park
            <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#bp-about"
            style={{
              padding: "16px 32px", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff",
              fontWeight: 600, borderRadius: "999px", fontSize: "18px",
              textDecoration: "none", border: "1px solid rgba(255,255,255,0.3)",
              transition: "background-color 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"}
          >
            View Attractions
          </a>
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
