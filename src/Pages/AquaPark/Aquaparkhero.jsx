import React, { useState, useEffect, useRef } from 'react'
const aviarywalk = "/assets/BirdPark/images/aviary-walk.webp";

/* ─────────────────────────────────────────────
   SVG DECORATIVE ELEMENTS  (water-world theme)
───────────────────────────────────────────── */

/* Water Bubble */
function BubbleSVG({ size = 24, style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <circle cx="16" cy="16" r="14" fill="url(#bg)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <ellipse cx="11" cy="10" rx="4" ry="3" fill="rgba(255,255,255,0.55)" />
      <ellipse cx="21" cy="19" rx="2" ry="1.5" fill="rgba(255,255,255,0.25)" />
      <defs>
        <radialGradient id="bg" cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.28)" />
          <stop offset="50%"  stopColor="rgba(80,190,240,0.12)" />
          <stop offset="100%" stopColor="rgba(30,120,180,0.08)" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/* Swimming Fish */
function FishSVG({ style, color = 'rgba(255,255,255,0.22)', size = 60 }) {
  return (
    <svg
      style={style}
      width={size}
      height={size * 0.5}
      viewBox="0 0 60 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5 15C5 15 15 5 30 5C45 5 55 15 55 15C55 15 45 25 30 25C15 25 5 15 5 15Z" fill={color} />
      <path d="M0 15L8 8V22L0 15Z" fill={color} />
      <circle cx="45" cy="13" r="2" fill="rgba(0,0,0,0.25)" />
      {/* Fin detail */}
      <path d="M28 5C28 5 32 0 38 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* Mermaid Silhouette */
function MermaidSVG({ style }) {
  return (
    <svg
      style={style}
      width="110"
      height="170"
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Head */}
      <ellipse cx="60" cy="25" rx="16" ry="20" fill="rgba(80,200,240,0.14)" />
      {/* Hair flow */}
      <path d="M44 18C44 18 36 30 40 50C44 70 50 80 60 90" stroke="rgba(80,200,240,0.2)" strokeWidth="4" strokeLinecap="round" />
      {/* Body */}
      <path d="M44 45C44 45 36 72 40 92C44 112 52 132 62 148C72 164 76 172 80 177C84 172 74 156 76 140C78 124 84 104 80 84C76 64 68 50 60 46C52 42 44 45 44 45Z" fill="rgba(80,200,240,0.11)" />
      {/* Tail fin */}
      <path d="M80 177C86 180 98 176 102 164C106 152 94 147 88 153C82 159 78 170 80 177Z" fill="rgba(80,200,240,0.15)" />
      <path d="M80 177C74 180 62 176 58 165C54 154 66 150 72 155C78 160 80 170 80 177Z" fill="rgba(80,200,240,0.1)" />
    </svg>
  )
}

/* Sea Star */
function SeaStarSVG({ style, size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
    >
      <path
        d="M20 2L24 14L36 16L26 24L28 36L20 30L12 36L14 24L4 16L16 14L20 2Z"
        fill="rgba(255,185,105,0.28)"
        stroke="rgba(255,205,140,0.4)"
        strokeWidth="1"
      />
    </svg>
  )
}

/* Coral */
function CoralSVG({ style }) {
  return (
    <svg
      style={style}
      width="100"
      height="80"
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 80V50C20 50 15 40 20 30C25 20 30 25 30 35V80" stroke="rgba(255,100,150,0.28)" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 80V40C50 40 45 25 50 15C55 5 60 15 60 30V80"  stroke="rgba(255,155,100,0.22)" strokeWidth="10" strokeLinecap="round" />
      <path d="M75 80V55C75 55 70 45 75 35C80 25 85 35 85 50V80" stroke="rgba(200,100,255,0.22)" strokeWidth="6"  strokeLinecap="round" />
      {/* Branch tips */}
      <circle cx="20" cy="30" r="4" fill="rgba(255,100,150,0.3)" />
      <circle cx="50" cy="15" r="5" fill="rgba(255,155,100,0.28)" />
      <circle cx="75" cy="35" r="3" fill="rgba(200,100,255,0.28)" />
    </svg>
  )
}

/* Jellyfish */
function JellyfishSVG({ style, size = 50, color = 'rgba(180,120,255,0.22)' }) {
  return (
    <svg
      style={style}
      width={size}
      height={size * 1.4}
      viewBox="0 0 50 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bell */}
      <path d="M5 25C5 11 14 2 25 2C36 2 45 11 45 25C45 30 42 34 25 36C8 34 5 30 5 25Z" fill={color} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <ellipse cx="25" cy="25" rx="12" ry="6" fill="rgba(255,255,255,0.08)" />
      {/* Tentacles */}
      {[10, 16, 22, 28, 34, 40].map((x, i) => (
        <path
          key={i}
          d={`M${x} 36 Q${x + (i % 2 === 0 ? 4 : -4)} ${50 + i * 2} ${x} ${60 + i}`}
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </svg>
  )
}

/* ─────────────────────────────────────────────
   STATS DATA
───────────────────────────────────────────── */
const stats = [
  { value: '200+', label: 'Fish Species' },
  { value: '5 Acres', label: 'Aviary Walk' },
  { value: '∞', label: 'Nature Magic' },
]

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function Aquaparkhero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  /* Stable random arrays — seeded once on mount */
  const bubblesRef = useRef(
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${(i * 4.7 + 2) % 100}%`,
      size: 10 + (i % 5) * 6,
      delay: (i * 0.9) % 9,
      duration: 7 + (i % 4) * 1.5,
    }))
  )

  const fishRef = useRef(
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${12 + i * 12}%`,
      delay: i * 3.5,
      size: 44 + (i % 3) * 20,
      color: `rgba(255,255,255,${0.1 + (i % 4) * 0.05})`,
    }))
  )

  const jellyfishRef = useRef(
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      left: `${10 + i * 22}%`,
      delay: i * 2,
      size: 40 + (i % 3) * 15,
      color: [
        'rgba(180,120,255,0.22)',
        'rgba(100,200,255,0.18)',
        'rgba(255,150,200,0.18)',
        'rgba(120,220,200,0.18)',
      ][i],
    }))
  )

  const bubbles = bubblesRef.current
  const fish    = fishRef.current
  const jellies = jellyfishRef.current

  return (
    <section
      id="aquapark-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans pt-24 pb-16 sm:py-24"
    >

      {/* ── BACKGROUND IMAGE + OVERLAYS ── */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={aviarywalk}
          alt="SUVI Bird Park Aviary Walk"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />

        {/* Deep-ocean tint — preserves image while layering the aqua theme */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,60,100,0.78) 0%, rgba(0,40,80,0.62) 40%, rgba(0,20,55,0.88) 100%)',
          }}
        />

        {/* Caustic-light shimmer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 28% 22%, rgba(80,200,255,0.14) 0%, transparent 52%),' +
              'radial-gradient(ellipse at 72% 62%, rgba(40,140,200,0.10) 0%, transparent 42%)',
            animation: 'aquaShimmer 9s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── RISING BUBBLES ── */}
      {bubbles.map((b) => (
        <BubbleSVG
          key={b.id}
          size={b.size}
          style={{
            position: 'absolute',
            bottom: '-50px',
            left: b.left,
            animation: `bubbleRise ${b.duration}s ease-in-out ${b.delay}s infinite`,
            willChange: 'transform',
            opacity: 0.75,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── SWIMMING FISH ── */}
      {fish.map((f) => (
        <FishSVG
          key={f.id}
          size={f.size}
          color={f.color}
          style={{
            position: 'absolute',
            top: f.top,
            left: '-120px',
            animation: `fishSwim 20s linear ${f.delay}s infinite`,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── DRIFTING JELLYFISH ── */}
      {jellies.map((j) => (
        <JellyfishSVG
          key={j.id}
          size={j.size}
          color={j.color}
          style={{
            position: 'absolute',
            bottom: `${8 + j.id * 12}%`,
            left: j.left,
            animation: `jellyfishDrift 7s ease-in-out ${j.delay}s infinite`,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── MERMAID – left corner ── */}
      <MermaidSVG
        style={{
          position: 'absolute',
          left: '4%',
          bottom: '8%',
          opacity: 0.45,
          animation: 'aquaFloat 6s ease-in-out infinite',
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      />

      {/* ── CORAL – bottom corners ── */}
      <CoralSVG
        style={{
          position: 'absolute',
          left: '2%',
          bottom: 0,
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      />
      <CoralSVG
        style={{
          position: 'absolute',
          right: '4%',
          bottom: 0,
          opacity: 0.45,
          transform: 'scaleX(-1)',
          pointerEvents: 'none',
        }}
      />

      {/* ── SEA STARS ── */}
      <SeaStarSVG
        size={38}
        style={{
          position: 'absolute',
          right: '14%',
          bottom: '14%',
          animation: 'aquaFloat 8s ease-in-out 2s infinite',
          pointerEvents: 'none',
        }}
      />
      <SeaStarSVG
        size={26}
        style={{
          position: 'absolute',
          left: '11%',
          bottom: '24%',
          animation: 'aquaFloat 7s ease-in-out 1s infinite',
          pointerEvents: 'none',
        }}
      />

      {/* ── AMBIENT GLOW ORBS ── */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '20%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(80,200,255,0.13) 0%, transparent 60%)',
          borderRadius: '50%',
          animation: 'aquaPulse 4.5s ease-in-out infinite',
          willChange: 'opacity',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '28%',
          right: '18%',
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(40,140,200,0.11) 0%, transparent 60%)',
          borderRadius: '50%',
          animation: 'aquaPulse 4.5s ease-in-out 2.2s infinite',
          willChange: 'opacity',
          pointerEvents: 'none',
        }}
      />

      {/* ── HERO CONTENT ── */}
      <div className="relative z-10 text-center w-full max-w-[960px] mx-auto px-4 md:px-6 sm:pt-32 sm:pb-24">
        {/* Badge */}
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
            Nagpur's Most Popular Aquarium Show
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
          Aqua Park
          <span style={{ display: "block", background: "linear-gradient(135deg, #d4920a, #f0b429)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontSize: "0.85em" }}>
           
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
         Dive into a World of Thrilling Rides, Refreshing Pools & Unforgettable Adventures
        </p>

        {/* CTA Buttons */}
      
        
        {/* Stats */}



        {/* Stats */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[480px] mx-auto mt-16"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.9s, transform 0.8s ease 0.9s',
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #4dd0e1, #26c6da)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFamily: "'Playfair Display', serif",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.58)', fontSize: '13px', marginTop: '6px' }}>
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
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '11px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '24px',
            height: '40px',
            borderRadius: '12px',
            border: '2px solid rgba(77,208,225,0.4)',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '8px',
          }}
        >
          <div
            style={{
              width: '4px',
              height: '12px',
              backgroundColor: 'rgba(77,208,225,0.65)',
              borderRadius: '2px',
              animation: 'scrollBounce 1.5s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* ── WAVE / WATER EDGE AT BOTTOM ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '64px',
          background:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 64'%3E%3Cpath fill='rgba(0,40,80,0.45)' d='M0,32 C360,64 720,0 1080,32 C1260,48 1440,32 1440,32 L1440,64 L0,64 Z'/%3E%3C/svg%3E\")",
          backgroundSize: 'cover',
          pointerEvents: 'none',
        }}
      />

      {/* ── KEYFRAME ANIMATIONS ── */}
      <style>{`
        @keyframes bubbleRise {
          0%   { transform: translateY(0)      translateX(0)    scale(1);   opacity: 0.75; }
          25%  { transform: translateY(-25vh)  translateX(14px) scale(1.08); }
          50%  { transform: translateY(-50vh)  translateX(-9px) scale(1);   }
          75%  { transform: translateY(-75vh)  translateX(18px) scale(0.92); }
          100% { transform: translateY(-110vh) translateX(0)    scale(0.8); opacity: 0; }
        }
        @keyframes fishSwim {
          0%   { transform: translateX(0)                translateY(0); }
          20%  { transform: translateX(20vw)             translateY(-12px); }
          40%  { transform: translateX(45vw)             translateY(8px); }
          65%  { transform: translateX(70vw)             translateY(-10px); }
          100% { transform: translateX(calc(100vw + 130px)) translateY(0); }
        }
        @keyframes jellyfishDrift {
          0%,100% { transform: translateY(0)    rotate(0deg); }
          33%     { transform: translateY(-18px) rotate(3deg); }
          66%     { transform: translateY(-8px)  rotate(-2deg); }
        }
        @keyframes aquaFloat {
          0%,100% { transform: translateY(0)    rotate(0deg); }
          50%     { transform: translateY(-14px) rotate(3deg); }
        }
        @keyframes aquaPulse {
          0%,100% { opacity: 0.4; transform: scale(1);    }
          50%     { opacity: 0.75; transform: scale(1.05); }
        }
        @keyframes aquaShimmer {
          0%,100% { opacity: 1;   transform: scale(1);    }
          50%     { opacity: 0.68; transform: scale(1.02); }
        }
        @keyframes scrollBounce {
          0%,100% { transform: translateY(0);  opacity: 0.6; }
          50%     { transform: translateY(8px); opacity: 1;   }
        }

        /* Respect reduced-motion preference */
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
        }
      `}</style>
    </section>
  )
}