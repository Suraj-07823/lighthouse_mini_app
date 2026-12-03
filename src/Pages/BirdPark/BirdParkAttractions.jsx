import React, { useState, useEffect, useRef } from "react";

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

const attractions = [
  {
    title: "Guided Tours",
    description: "Expert-led tours that introduce you to each bird species and their fascinating behaviours, bringing you closer to nature's wonders.",
    gradientFrom: "#1a3a0a",
    gradientTo: "#2d5016",
    icon: (
      <svg style={{ width: 28, height: 28 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Interactive Feeding",
    description: "Interactive feeding sessions led by trained staff for a closer connection with the birds — a truly hands-on experience.",
    gradientFrom: "#d4920a",
    gradientTo: "#f0b429",
    icon: (
      <svg style={{ width: 28, height: 28 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Educational Zone",
    description: "A dedicated educational zone designed for kids and families to learn through fun — where curiosity takes flight.",
    gradientFrom: "#4a7c2e",
    gradientTo: "#6ba34a",
    icon: (
      <svg style={{ width: 28, height: 28 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    title: "Scenic Walkways",
    description: "Scenic walkways and colourful aviaries offering perfect photo opportunities at every turn. Nature's canvas awaits.",
    gradientFrom: "#8b6f47",
    gradientTo: "#a68b5b",
    icon: (
      <svg style={{ width: 28, height: 28 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
  
];

export default function BirdParkAttractions() {
  return (
    <section
      id="bp-attractions"
      style={{
        position: "relative",
        backgroundColor: "#1a3a0a",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Top wave */}
      <div style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "60px", display: "block" }}>
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="#1a3a0a" />
        </svg>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 24px 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "48px", backgroundColor: "rgba(240,180,41,0.5)" }} />
              <span style={{ color: "#f0b429", fontWeight: 600, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em" }}>Things to Do</span>
              <div style={{ height: "1px", width: "48px", backgroundColor: "rgba(240,180,41,0.5)" }} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, fontFamily: "'Playfair Display', Georgia, serif", color: "#fff", lineHeight: 1.2, margin: "0 0 16px" }}>
              Attractions &amp; Activities
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>
              Discover a world of wonder with our curated experiences designed for every nature lover
            </p>
          </Reveal>
        </div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          {attractions.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "16px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  transition: "transform 0.3s ease, background-color 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(-8px)"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{
                  width: "56px", height: "56px", borderRadius: "12px",
                  background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", marginBottom: "20px",
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, fontFamily: "'Playfair Display', serif", color: "#fff", marginBottom: "12px", marginTop: 0 }}>
                  {item.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, flex: 1, margin: 0 }}>
                  {item.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "20px", color: "rgba(240,180,41,0.7)" }}>
                  <span style={{ fontSize: "14px", fontWeight: 500 }}>Learn more</span>
                  <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div style={{ width: "100%", overflow: "hidden", lineHeight: 0, transform: "rotate(180deg)" }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "60px", display: "block" }}>
          <path d="M0,30 C360,70 720,10 1080,40 C1260,55 1380,35 1440,30 L1440,80 L0,80 Z" fill="#1a3a0a" />
        </svg>
      </div>
    </section>
  );
}
