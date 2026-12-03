import React, { useState, useEffect, useRef } from 'react'
const weddingshero = "/assets/Wedding/images/weddings.webp";

/* ─────────────────────────────────────────────
   SVG DECORATIVE ELEMENTS
───────────────────────────────────────────── */

/* Floating Petal */
function PetalSVG({ style, color = 'rgba(255,215,180,0.6)' }) {
  return (
    <svg
      width="20"
      height="28"
      viewBox="0 0 20 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <ellipse
        cx="10" cy="14" rx="8" ry="12"
        fill={color}
        transform="rotate(-15 10 14)"
      />
      <ellipse
        cx="8" cy="10" rx="3" ry="5"
        fill="rgba(255,255,255,0.3)"
        transform="rotate(-15 8 10)"
      />
    </svg>
  )
}

/* Sparkle */
function SparkleSVG({ style, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <path
        d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z"
        fill="url(#sparkleGrad)"
      />
      <defs>
        <linearGradient id="sparkleGrad" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%"   stopColor="rgba(255,215,0,0.9)" />
          <stop offset="50%"  stopColor="rgba(255,255,255,0.95)" />
          <stop offset="100%" stopColor="rgba(255,200,100,0.8)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* Diamond */
function DiamondSVG({ style, size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <path
        d="M16 2L4 12L16 30L28 12L16 2Z"
        fill="url(#diamondGrad)"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="0.5"
      />
      <path d="M4 12H28L16 2L4 12Z" fill="rgba(255,255,255,0.2)" />
      <path d="M10 12L16 30L22 12" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      <path d="M4 12L16 30L16 12" fill="rgba(255,215,180,0.15)" />
      <defs>
        <linearGradient id="diamondGrad" x1="4" y1="2" x2="28" y2="30">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.3)" />
          <stop offset="50%"  stopColor="rgba(200,180,150,0.2)" />
          <stop offset="100%" stopColor="rgba(255,215,180,0.25)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* Ornate Frame */
function OrnateFrameSVG({ style }) {
  return (
    <svg
      style={style}
      width="200"
      height="60"
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 30C30 30 40 15 50 15C60 15 70 20 80 25C90 30 100 30 100 30C100 30 110 30 120 25C130 20 140 15 150 15C160 15 170 30 200 30"
        stroke="url(#frameGrad)"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="100" cy="30" r="4" fill="rgba(212,175,55,0.6)" />
      <circle cx="50"  cy="20" r="2" fill="rgba(212,175,55,0.4)" />
      <circle cx="150" cy="20" r="2" fill="rgba(212,175,55,0.4)" />
      <defs>
        <linearGradient id="frameGrad" x1="0" y1="30" x2="200" y2="30">
          <stop offset="0%"   stopColor="rgba(212,175,55,0)" />
          <stop offset="20%"  stopColor="rgba(212,175,55,0.6)" />
          <stop offset="50%"  stopColor="rgba(212,175,55,0.8)" />
          <stop offset="80%"  stopColor="rgba(212,175,55,0.6)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* Gold Ring */
function GoldRingSVG({ style }) {
  return (
    <svg
      style={style}
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="25" cy="25" r="20" stroke="url(#ringGrad)" strokeWidth="4" fill="none" />
      <circle cx="25" cy="25" r="15" stroke="rgba(212,175,55,0.3)" strokeWidth="1" fill="none" />
      <circle cx="18" cy="18" r="3" fill="rgba(255,255,255,0.4)" />
      <defs>
        <linearGradient id="ringGrad" x1="5" y1="5" x2="45" y2="45">
          <stop offset="0%"   stopColor="#d4af37" />
          <stop offset="50%"  stopColor="#f4e4bc" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   STATS
───────────────────────────────────────────── */
const stats = [
  { value: '500+', label: 'Dream Weddings' },
  { value: '20+',  label: 'Venue Options'  },
  { value: '5★',   label: 'Guest Experience' },
]

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function Weddingshero({ onBookClick }) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  /* Stable decoration arrays — no re-render flicker */
  const petalsRef = useRef(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${(i * 6.8 + 2) % 100}%`,
      delay: (i * 0.7) % 10,
      duration: 8 + (i % 5) * 1.2,
      size: 15 + (i % 4) * 3,
      color: `rgba(${220 + (i % 3) * 11}, ${180 + (i % 4) * 9}, ${150 + (i % 3) * 10}, ${0.45 + (i % 4) * 0.08})`,
    }))
  )

  const sparklesRef = useRef(
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${(i * 4.1 + 1) % 100}%`,
      top:  `${(i * 4.3 + 5) % 100}%`,
      delay: (i * 0.22) % 5,
      duration: 1.5 + (i % 5) * 0.4,
      size: 8 + (i % 4) * 3,
    }))
  )

  const diamondsRef = useRef(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${10 + (i * 10.5) % 80}%`,
      top:  `${10 + (i * 6.3)  % 50}%`,
      delay: (i * 0.42) % 3,
      size: 15 + (i % 3) * 8,
    }))
  )

  const petals   = petalsRef.current
  const sparkles = sparklesRef.current
  const diamonds = diamondsRef.current

  return (
    <section
      id="weddings-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] pt-24 pb-16 sm:py-24 px-4 sm:px-6"
      style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      }}
    >

      {/* ── BACKGROUND IMAGE + OVERLAYS ── */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={"https://images.pexels.com/photos/17023014/pexels-photo-17023014.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"}
          alt="Weddings & Events"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.7) saturate(1.1)',
          }}
        />

        {/* Deep warm overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(20,15,10,0.62) 0%, rgba(30,25,20,0.5) 40%, rgba(20,15,10,0.78) 100%)',
          }}
        />

        {/* Golden tint */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(180,140,60,0.16) 0%, transparent 50%, rgba(140,100,40,0.11) 100%)',
          }}
        />

        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 0 200px rgba(0,0,0,0.52)',
          }}
        />
      </div>

      {/* ── FALLING PETALS ── */}
      {petals.map((p) => (
        <PetalSVG
          key={p.id}
          color={p.color}
          style={{
            position: 'absolute',
            top: '-30px',
            left: p.left,
            width: `${p.size}px`,
            animation: `weddingPetalFall ${p.duration}s ease-in-out ${p.delay}s infinite`,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── SPARKLES ── */}
      {sparkles.map((s) => (
        <SparkleSVG
          key={s.id}
          size={s.size}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            animation: `weddingSparkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            willChange: 'opacity, transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── FLOATING DIAMONDS ── */}
      {diamonds.map((d) => (
        <DiamondSVG
          key={d.id}
          size={d.size}
          style={{
            position: 'absolute',
            left: d.left,
            top: d.top,
            opacity: 0.4,
            animation: `weddingFloat 6s ease-in-out ${d.delay}s infinite`,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── GOLD RINGS ── */}
      <GoldRingSVG
        style={{
          position: 'absolute',
          left: '8%',
          top: '25%',
          opacity: 0.3,
          animation: 'weddingFloat 8s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      <GoldRingSVG
        style={{
          position: 'absolute',
          right: '10%',
          bottom: '30%',
          opacity: 0.25,
          animation: 'weddingFloat 8s ease-in-out 2s infinite',
          pointerEvents: 'none',
        }}
      />

      {/* ── AMBIENT GLOW ORBS ── */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)',
          borderRadius: '50%',
          animation: 'weddingGlow 4s ease-in-out infinite',
          willChange: 'opacity',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(255,215,180,0.1) 0%, transparent 60%)',
          borderRadius: '50%',
          animation: 'weddingGlow 4s ease-in-out 2s infinite',
          willChange: 'opacity',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      {/* ── CONTENT ── */}
      <div
        className="relative z-10 text-center w-full max-w-[1000px] mx-auto sm:mt-0"
      >

        {/* Ornate frame — top */}
        <div
          style={{
            marginBottom: '24px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'scaleY(1)' : 'scaleY(0)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <OrnateFrameSVG style={{ margin: '0 auto' }} />
        </div>

        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 20px',
            borderRadius: '999px',
            background: 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(180,140,60,0.15))',
            border: '1px solid rgba(212,175,55,0.4)',
            marginBottom: '32px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"
              fill="#d4af37"
            />
          </svg>
          <span
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Luxury Weddings &amp; Events
          </span>
        </div>

        {/* Main Heading */}
        <h1
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 600,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: '#fff',
            textShadow: '0 4px 40px rgba(0,0,0,0.5)',
            lineHeight: 1.1,
            margin: '0 0 8px',
            letterSpacing: '0.02em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          Weddings &amp; Events
        </h1>

        {/* Golden subtitle */}
        <p
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 400,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            background: 'linear-gradient(135deg, #d4af37, #f4e4bc, #d4af37)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 32px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s',
          }}
        >
          Where Dreams Meet Elegance
        </p>

        {/* Description */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.8)',
            fontWeight: 300,
            maxWidth: '650px',
            margin: '0 auto 40px',
            lineHeight: 1.8,
            fontFamily: "'Inter', sans-serif",
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          Celebrate your most precious moments in breathtaking venues adorned with
          world-class amenities. From grand fairy-tale weddings to intimate celebrations,
          we craft unforgettable experiences that turn your vision into reality with
          impeccable service and timeless elegance.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s',
          }}
        >
          <button
            onClick={onBookClick}
            style={{
              padding: '18px 40px',
              background: 'linear-gradient(135deg, #d4af37, #c5a028)',
              color: '#1a1a0a',
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              borderRadius: '4px',
              fontSize: '15px',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 15px 40px rgba(212,175,55,0.35)',
              transition: 'all 0.4s ease',
              textTransform: 'uppercase',
              border: 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 20px 50px rgba(212,175,55,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(212,175,55,0.35)'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book Your Dream Event
          </button>

          <a
            href="/contact"
            style={{
              padding: '18px 40px',
              backgroundColor: 'transparent',
              color: '#fff',
              fontWeight: 500,
              fontFamily: "'Inter', sans-serif",
              borderRadius: '4px',
              fontSize: '15px',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              border: '1px solid rgba(212,175,55,0.5)',
              transition: 'all 0.4s ease',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(212,175,55,0.15)'
              e.currentTarget.style.borderColor = 'rgba(212,175,55,0.8)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'
            }}
          >
            Explore Venues
          </a>
        </div>

        {/* Ornate frame — bottom (flipped) */}
        <div
          style={{
            marginTop: '40px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'scaleY(1)' : 'scaleY(0)',
            transition: 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s',
          }}
        >
          <OrnateFrameSVG style={{ margin: '0 auto', transform: 'rotate(180deg)' }} />
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-[500px] mx-auto mt-12 mb-8 sm:mb-0"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s',
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                padding: '16px 8px',
                background: 'linear-gradient(180deg, rgba(212,175,55,0.1) 0%, transparent 100%)',
                borderRadius: '4px',
                border: '1px solid rgba(212,175,55,0.15)',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #d4af37, #f4e4bc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '11px',
                  marginTop: '6px',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <div
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: 'rgba(212,175,55,0.6)',
            fontSize: '10px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Discover
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(212,175,55,0.6), transparent)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '0',
              left: '-1px',
              width: '3px',
              height: '8px',
              backgroundColor: '#d4af37',
              borderRadius: '2px',
              animation: 'weddingScrollDown 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* ── KEYFRAME ANIMATIONS ── */}
      <style>{`
        @keyframes weddingPetalFall {
          0%   { transform: translateY(0)      translateX(0)    rotate(0deg);   opacity: 0;   }
          10%  { opacity: 0.7; }
          25%  { transform: translateY(25vh)   translateX(30px) rotate(45deg);  }
          50%  { transform: translateY(50vh)   translateX(-20px) rotate(90deg); }
          75%  { transform: translateY(75vh)   translateX(25px) rotate(180deg); opacity: 0.5; }
          100% { transform: translateY(110vh)  translateX(0)    rotate(270deg); opacity: 0;   }
        }
        @keyframes weddingSparkle {
          0%, 100% { opacity: 0;   transform: scale(0.5) rotate(0deg);   }
          50%      { opacity: 1;   transform: scale(1)   rotate(180deg);  }
        }
        @keyframes weddingFloat {
          0%, 100% { transform: translateY(0)     rotate(0deg); }
          50%      { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes weddingGlow {
          0%, 100% { opacity: 0.5; transform: scale(1);   }
          50%      { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes weddingScrollDown {
          0%, 100% { transform: translateY(0);    opacity: 1;   }
          50%      { transform: translateY(32px); opacity: 0.3; }
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
        }
      `}</style>
    </section>
  )
}