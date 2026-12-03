import React, { useState, useEffect, useRef } from "react";
const aboutBirdsImg = "/assets/BirdPark/images/about-birds.webp";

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

export default function BirdParkAbout() {
  const animals = ["Sun Conures", "Lorikeets", "Rabbits", "Guinea Pigs", "Sugar Gliders", "Iguanas"];

  return (
    <section
      id="bp-about"
      style={{
        backgroundColor: "#fdf8ef",
        position: "relative",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Wave divider top */}
      <div style={{ width: "100%", overflow: "hidden", lineHeight: 0, transform: "rotate(180deg)" }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "60px", display: "block" }}>
          <path d="M0,30 C360,70 720,10 1080,40 C1260,55 1380,35 1440,30 L1440,80 L0,80 Z" fill="#fdf8ef" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text Side */}
          <div>
            <Reveal>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{ height: "1px", width: "48px", backgroundColor: "#4a7c2e" }} />
                <span style={{ color: "#4a7c2e", fontWeight: 600, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em" }}>About the Park</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, fontFamily: "'Playfair Display', Georgia, serif", color: "#1a3a0a", lineHeight: 1.2, marginBottom: "24px", marginTop: 0 }}>
                A Flutter of Feathers,{" "}
                <span style={{ display: "block", color: "#6ba34a" }}>a Rush of Joy</span>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p style={{ color: "#8b6f47", fontSize: "18px", lineHeight: 1.7, marginBottom: "20px" }}>
                Amidst the lively setting of Lighthouse Waterpark &amp; Resort, SUVI Bird Park in Nagpur unfolds as a vibrant haven where every flutter tells a story and every chirp fills the air with joy.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p style={{ color: "#8b6f47", lineHeight: 1.7, marginBottom: "20px" }}>
                Stroll through this vibrant paradise, home to over <strong style={{ color: "#1a3a0a" }}>100+ exotic birds</strong>, from radiant Sun Conures to playful Lorikeets — each adding colour and charm to the skies. You'll also meet rabbits, guinea pigs, sugar gliders, and iguanas.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <p style={{ color: "#8b6f47", lineHeight: 1.7, marginBottom: "32px" }}>
                With lush green enclosures and the soft hum of nature all around, the park invites you to slow down, listen, and rediscover the quiet magic of the wild.
              </p>
            </Reveal>

            <Reveal delay={500}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {animals.map((animal) => (
                  <span
                    key={animal}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "rgba(26,58,10,0.06)",
                      color: "#2d5016",
                      borderRadius: "999px",
                      fontSize: "14px",
                      fontWeight: 500,
                      border: "1px solid rgba(26,58,10,0.1)",
                    }}
                  >
                    {animal}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Image Side */}
          <Reveal delay={200}>
            <div className="relative mt-8 lg:mt-0 px-4 md:px-8 lg:px-0">
              <div className="absolute -top-4 -left-0 md:-left-4 w-full h-full bg-[#4a7c2e]/10 rounded-3xl" />
              <img
                src={aboutBirdsImg}
                alt="Beautiful Sun Conure at SUVI Bird Park"
                className="relative rounded-3xl shadow-[0_25px_50px_rgba(26,58,10,0.2)] w-full object-cover aspect-[4/5]"
              />
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-2 md:-left-8 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-[#f0b429]/15 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#d4920a]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-[#1a3a0a] font-serif leading-none">100+</div>
                  <div className="text-[#8b6f47] text-xs md:text-sm mt-1">Exotic Species</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
