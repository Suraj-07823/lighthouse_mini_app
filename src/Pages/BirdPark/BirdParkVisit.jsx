import React, { useState, useEffect, useRef } from "react";
const heroBirdParkImg = "/assets/BirdPark/images/hero-birdpark.webp";

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`;
    el.style.willChange = "opacity, transform";
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

const infoCards = [
  {
    title: "Best Time to Visit",
    desc: "Early mornings offer the most active bird displays and comfortable weather for walking tours.",
    icon: (
      <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Family Friendly",
    desc: "Dedicated zones for children, accessible walkways, and safe interaction areas make it perfect for families.",
    icon: (
      <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Photography Welcome",
    desc: "Capture stunning moments with our photogenic residents. Best spots marked along the walkways.",
    icon: (
      <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
      </svg>
    ),
  },
];

export default function BirdParkVisit() {
  return (
    <section
      id="bp-visit"
      style={{
        position: "relative",
        backgroundColor: "#1a3a0a",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0 }}>
        <img src={heroBirdParkImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #1a3a0a, rgba(26,58,10,0.9), #1a3a0a)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text */}
          <div>
            <Reveal>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, fontFamily: "'Playfair Display', Georgia, serif", color: "#fff", lineHeight: 1.2, marginBottom: "24px", marginTop: 0 }}>
                Ready to Meet
                <span style={{ display: "block", background: "linear-gradient(135deg, #d4920a, #f0b429)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Our Feathered Friends?
                </span>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "18px", lineHeight: 1.7, marginBottom: "32px" }}>
                Whether you're a bird enthusiast, a family looking for a fun day out, or simply someone who loves nature — SUVI Bird Park promises an unforgettable experience surrounded by beauty and wonder.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "32px" }}>
                <a
                  href="https://suvibirdpark.com/"
                  style={{ padding: "14px 28px", backgroundColor: "#f0b429", color: "#1a3a0a", fontWeight: 700, borderRadius: "999px", fontSize: "17px", textDecoration: "none", display: "inline-block", transition: "all 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fbbf24"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0b429"}
                >
                  Plan Your Visit
                </a>
                <a
                  href="https://www.google.com/maps?sca_esv=b631901597e26bf7&sxsrf=APpeQnu5iBogQqDhqBm_8jJ7rWw9fKIWbg:1782031834896&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KZX0Rtm70dQ7Md-dUZ6b0C3R&daddr=1+RamDham,+MH+SH+249,+Mansar,+Maharashtra+441105"
                  target="_blank"
                  style={{ padding: "14px 28px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 600, borderRadius: "999px", fontSize: "17px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", display: "inline-block", transition: "all 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"}
                >
                  Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px", color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Nagpur, Maharashtra
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Open Daily: 9 AM – 6 PM
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Info cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {infoCards.map((item, i) => (
              <Reveal key={item.title} delay={i * 150}>
                <div
                  style={{
                    display: "flex", gap: "20px", padding: "20px", borderRadius: "16px",
                    backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    transition: "background-color 0.3s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"}
                >
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(240,180,41,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f0b429", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: "18px", margin: "0 0 4px" }}>{item.title}</h4>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
