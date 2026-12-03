import React, { useState, useEffect, useRef } from "react";
const aviaryWalkImg = "/assets/BirdPark/images/aviary-walk.webp";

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

const features = [
  { icon: "🌿", title: "Lush Green Enclosures", desc: "Natural habitats designed for comfort" },
  { icon: "📸", title: "Photo Opportunities", desc: "Perfect moments at every corner" },
  { icon: "👨‍👩‍👧‍👦", title: "Family Friendly", desc: "Fun experiences for all ages" },
  { icon: "🎓", title: "Learn & Discover", desc: "Educational programs for curious minds" },
];

export default function BirdParkGallery() {
  return (
    <section
      id="bp-gallery"
      style={{
        backgroundColor: "#fdf8ef",
        padding: "80px 0",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "48px", backgroundColor: "rgba(74,124,46,0.5)" }} />
              <span style={{ color: "#4a7c2e", fontWeight: 600, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em" }}>A Glimpse Inside</span>
              <div style={{ height: "1px", width: "48px", backgroundColor: "rgba(74,124,46,0.5)" }} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, fontFamily: "'Playfair Display', Georgia, serif", color: "#1a3a0a", margin: "0 0 16px", lineHeight: 1.2 }}>
              Experience the Magic
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p style={{ color: "#8b6f47", fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>
              Immerse yourself in the vivid colors, soothing sounds, and serene beauty of SUVI Bird Park
            </p>
          </Reveal>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main large image */}
          <Reveal delay={100}>
            <div
              className="relative rounded-3xl overflow-hidden min-h-[420px] lg:col-span-2 lg:row-span-2"
              onMouseEnter={e => e.currentTarget.querySelector("img").style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.querySelector("img").style.transform = "scale(1)"}
            >
              <img
                src={aviaryWalkImg}
                alt="Scenic walkway through SUVI Bird Park aviary"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,58,10,0.7) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "24px", left: "24px", right: "24px" }}>
                <h3 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, fontFamily: "'Playfair Display', serif", margin: "0 0 8px" }}>Scenic Aviary Walkways</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}>Wander through lush enclosures alive with colour and song</p>
              </div>
            </div>
          </Reveal>

          {/* Side card 1 */}
          <Reveal delay={200}>
            <div style={{ borderRadius: "24px", overflow: "hidden", minHeight: "200px", background: "linear-gradient(135deg, #2d5016, #4a7c2e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
              <svg style={{ width: "48px", height: "48px", marginBottom: "16px" }} fill="#f0b429" viewBox="0 0 24 24">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: 700, fontFamily: "'Playfair Display', serif", margin: "0 0 8px" }}>Exotic Bird Species</h3>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", margin: 0 }}>Sun Conures, Lorikeets, and many more vibrant species await</p>
            </div>
          </Reveal>

          {/* Side card 2 */}
          <Reveal delay={300}>
            <div style={{ borderRadius: "24px", overflow: "hidden", minHeight: "200px", background: "linear-gradient(135deg, #d4920a, #f0b429)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
              <svg style={{ width: "48px", height: "48px", marginBottom: "16px" }} fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
              </svg>
              <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: 700, fontFamily: "'Playfair Display', serif", margin: "0 0 8px" }}>Gentle Companions</h3>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", margin: 0 }}>Meet rabbits, guinea pigs, sugar gliders &amp; iguanas</p>
            </div>
          </Reveal>
        </div>

        {/* Feature highlights */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px", marginTop: "64px" }}>
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 100}>
              <div
                style={{ textAlign: "center", padding: "24px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.6)", border: "1px solid rgba(26,58,10,0.05)", transition: "background-color 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fff"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.6)"}
              >
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>{feature.icon}</div>
                <h4 style={{ fontWeight: 700, color: "#1a3a0a", fontFamily: "'Playfair Display', serif", fontSize: "18px", margin: "0 0 6px" }}>{feature.title}</h4>
                <p style={{ color: "#8b6f47", fontSize: "14px", margin: 0 }}>{feature.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
