import React, { useState, useEffect, useRef } from "react";
const resortHeroImage = "/assets/Common/images/resort.webp";
const LuxiaryRoom = "/assets/Resort/images/LuxiaryRoom.webp";
const cafe = "/assets/Resort/images/cafe.webp";


/* ── Floating Leaf SVG ── */
function LeafSVG({ style, color = "rgba(180,200,120,0.5)" }) {
  return (
    <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      <path d="M12 0C12 0 24 8 24 20C24 28 18 32 12 32C6 32 0 28 0 20C0 8 12 0 12 0Z" fill={color} />
      <path d="M12 4V28M12 12L8 8M12 18L6 14M12 24L8 20" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
    </svg>
  );
}

/* ── Sparkle SVG ── */
function SparkleSVG({ style, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" fill="url(#resortSparkle)" />
      <defs>
        <linearGradient id="resortSparkle" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="rgba(180,160,100,0.9)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="100%" stopColor="rgba(200,180,120,0.8)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── Palm Leaf SVG ── */
function PalmLeafSVG({ style, size = 80 }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      <path d="M40 120V60M40 60C40 60 20 40 10 20M40 60C40 60 60 40 70 20M40 60C40 60 30 35 20 15M40 60C40 60 50 35 60 15" stroke="rgba(100,140,80,0.4)" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 120V80C40 80 25 65 15 45C25 55 40 80 40 80M40 120V80C40 80 55 65 65 45C55 55 40 80 40 80" fill="rgba(120,160,90,0.3)" />
    </svg>
  );
}

const heroImage = resortHeroImage;

export default function ResortHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* stable decoration arrays via useRef */
  const leavesRef = useRef(
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 8.5 + 3) % 100}%`,
      delay: (i * 0.67) % 8,
      duration: ((i * 1.3) % 5) + 10,
      size: ((i * 2.1) % 15) + 20,
      color: `rgba(${120 + ((i * 17) % 60)}, ${150 + ((i * 11) % 50)}, ${80 + ((i * 9) % 40)}, ${
        0.3 + ((i * 0.05) % 0.3)
      })`,
    }))
  );

  const sparklesRef = useRef(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${(i * 5.2 + 2) % 100}%`,
      top: `${(i * 4.9 + 5) % 100}%`,
      delay: (i * 0.21) % 4,
      duration: ((i * 0.17) % 2) + 1.5,
      size: ((i * 1.3) % 10) + 8,
    }))
  );

  const leaves = leavesRef.current;
  const sparkles = sparklesRef.current;

  return (
    <>
      <section
        id="resort-hero"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}
      >
        {/* Background image */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <img
            src={heroImage}
            alt="Luxury Resort"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.75) saturate(1.1)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(13,26,18,0.5) 0%, rgba(13,26,18,0.4) 50%, rgba(13,26,18,0.7) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 30% 30%, rgba(100,140,80,0.15) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Floating leaves */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {leaves.map((leaf) => (
            <LeafSVG
              key={leaf.id}
              color={leaf.color}
              style={{
                position: "absolute",
                top: "-40px",
                left: leaf.left,
                animation: `resortLeafFall ${leaf.duration}s ease-in-out infinite`,
                animationDelay: `${leaf.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Sparkles */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {sparkles.map((sparkle) => (
            <SparkleSVG
              key={sparkle.id}
              size={sparkle.size}
              style={{
                position: "absolute",
                left: sparkle.left,
                top: sparkle.top,
                animation: `resortSparkle ${sparkle.duration}s ease-in-out infinite`,
                animationDelay: `${sparkle.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Palm decorations */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <PalmLeafSVG
            size={100}
            style={{
              position: "absolute",
              left: "3%",
              top: "15%",
              opacity: 0.3,
              transform: "rotate(-20deg)",
            }}
          />
          <PalmLeafSVG
            size={80}
            style={{
              position: "absolute",
              right: "5%",
              bottom: "20%",
              opacity: 0.25,
              transform: "rotate(15deg)",
            }}
          />
        </div>

        {/* Glow effects */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: "20%",
              right: "15%",
              width: "350px",
              height: "350px",
              background:
                "radial-gradient(circle, rgba(180,160,100,0.12) 0%, transparent 60%)",
              borderRadius: "50%",
              animation: "resortGlow 4s ease-in-out infinite",
              filter: "blur(50px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "25%",
              left: "10%",
              width: "300px",
              height: "300px",
              background:
                "radial-gradient(circle, rgba(100,140,80,0.1) 0%, transparent 60%)",
              borderRadius: "50%",
              animation: "resortGlow 4s ease-in-out infinite",
              animationDelay: "2s",
              filter: "blur(50px)",
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "24px",
            maxWidth: "1000px",
            width: "100%",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background:
                "linear-gradient(135deg, rgba(180,160,100,0.2), rgba(100,140,80,0.15))",
              border: "1px solid rgba(180,160,100,0.3)",
              marginBottom: "32px",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 21h18M5 21V7l8-4 8 4v14M9 21v-6h6v6" stroke="#b4a064" strokeWidth="2" />
            </svg>
            <span
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}
            >
             OLIVE RESORTS & VILLAS PENCH TIGER RESERVE &amp; Resort, Nagpur
            </span>
          </div>

          {/* Main Heading */}
          <h1
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 600,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              color: "#fff",
              textShadow: "0 4px 40px rgba(0,0,0,0.4)",
              lineHeight: 1.1,
              margin: "0 0 12px",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
            }}
          >
            OLIVE RESORT
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
              fontWeight: 400,
              fontStyle: "italic",
              background: "linear-gradient(135deg, #b4a064, #d4c494, #b4a064)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: "0 0 28px",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
            }}
          >
           More Than A Stay.
An Experience 
          </p>

          {/* Description */}
          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              color: "rgba(255,255,255,0.8)",
              fontWeight: 300,
              maxWidth: "650px",
              margin: "0 auto 40px",
              lineHeight: 1.8,
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Discover a haven of tranquility where lush greenery meets modern comfort.
            Unwind in thoughtfully designed spaces, savor exquisite dining, and create
            lasting memories in a retreat crafted for relaxation and rejuvenation.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
            }}
          >
            <a
              href="https://oliveresorts.com/"
              target="blank"
              style={{
                padding: "16px 36px",
                background: "linear-gradient(135deg, #b4a064, #9a8850)",
                color: "#0d1a12",
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
                borderRadius: "4px",
                fontSize: "14px",
                letterSpacing: "0.05em",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 15px 40px rgba(180,160,100,0.3)",
                transition: "all 0.4s ease",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(180,160,100,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(180,160,100,0.3)";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 21h18M5 21V7l8-4 8 4v14" />
              </svg>
              Explore Rooms
            </a>
            <a
              href="#resort-dining"
              style={{
                padding: "16px 36px",
                backgroundColor: "transparent",
                color: "#fff",
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
                borderRadius: "4px",
                fontSize: "14px",
                letterSpacing: "0.05em",
                textDecoration: "none",
                border: "1px solid rgba(180,160,100,0.4)",
                transition: "all 0.4s ease",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(180,160,100,0.15)";
                e.currentTarget.style.borderColor = "rgba(180,160,100,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "rgba(180,160,100,0.4)";
              }}
            >
              View Dining
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              color: "rgba(180,160,100,0.6)",
              fontSize: "10px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Discover
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, rgba(180,160,100,0.6), transparent)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "0",
                left: "-1px",
                width: "3px",
                height: "8px",
                backgroundColor: "#b4a064",
                borderRadius: "2px",
                animation: "resortScrollDown 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* Hero-scoped keyframes */}
      <style>{`
        @keyframes resortLeafFall {
          0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
          10%  { opacity: 0.6; }
          25%  { transform: translateY(25vh) translateX(40px) rotate(45deg); }
          50%  { transform: translateY(50vh) translateX(-30px) rotate(180deg); }
          75%  { transform: translateY(75vh) translateX(35px) rotate(270deg); opacity: 0.4; }
          100% { transform: translateY(110vh) translateX(0) rotate(360deg); opacity: 0; }
        }
        @keyframes resortSparkle {
          0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          50%       { opacity: 1; transform: scale(1) rotate(180deg); }
        }
        @keyframes resortGlow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50%       { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes resortScrollDown {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50%       { transform: translateY(32px); opacity: 0.3; }
        }
      `}</style>
    </>
  );
}