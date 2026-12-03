import React, { useState } from "react";
import ResortHero from "./ResortHero";
const LuxiaryRoom = "/assets/Resort/images/LuxiaryRoom.webp";
const cafe = "/assets/Resort/images/cafe.webp";
const Restaurant = "/assets/Resort/images/Restaurant.webp";

/* ── Wave SVG ── */
function WaveSVG({ style }) {
  return (
    <svg style={style} width="100%" height="80" viewBox="0 0 1440 80" preserveAspectRatio="none">
      <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1440,40 1440,40 L1440,80 L0,80 Z" fill="rgba(20,35,25,0.5)" />
      <path d="M0,50 C360,90 720,10 1080,50 C1260,70 1440,50 1440,50 L1440,80 L0,80 Z" fill="rgba(30,50,35,0.3)" />
    </svg>
  );
}

/* ── Room Card Component ── */
function RoomCard({ title, image, size, capacity, features, description }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        background: "rgba(30,50,35,0.6)",
        border: "1px solid rgba(180,160,100,0.2)",
        transition: "all 0.4s ease",
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered
          ? "0 25px 50px rgba(0,0,0,0.4)"
          : "0 10px 30px rgba(0,0,0,0.2)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: "relative", height: "250px", overflow: "hidden" }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: isHovered ? "scale(1.1)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(20,35,25,0.9) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            left: "20px",
            right: "20px",
          }}
        >
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              fontFamily: "'Cormorant Garamond', serif",
              color: "#fff",
              margin: 0,
            }}
          >
            {title}
          </h3>
        </div>
      </div>
      <div style={{ padding: "24px" }}>
        <div style={{ display: "flex", gap: "20px", marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.8)" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>{size}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.8)" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>{capacity}</span>
          </div>
        </div>
        <p
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "14px",
            lineHeight: 1.7,
            marginBottom: "16px",
          }}
        >
          {description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {features.map((feature, i) => (
            <span
              key={i}
              style={{
                padding: "6px 12px",
                background: "rgba(180,160,100,0.15)",
                border: "1px solid rgba(180,160,100,0.3)",
                borderRadius: "20px",
                color: "rgba(255,255,255,0.9)",
                fontSize: "12px",
              }}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Dining Card Component ── */
function DiningCard({ title, image, description, capacity, timings, specialties }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        background: "rgba(30,50,35,0.6)",
        border: "1px solid rgba(180,160,100,0.2)",
        transition: "all 0.4s ease",
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered
          ? "0 25px 50px rgba(0,0,0,0.4)"
          : "0 10px 30px rgba(0,0,0,0.2)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: isHovered ? "scale(1.1)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(20,35,25,0.9) 0%, transparent 60%)",
          }}
        />
        <div style={{ position: "absolute", bottom: "16px", left: "20px" }}>
          <h3
            style={{
              fontSize: "1.4rem",
              fontWeight: 600,
              fontFamily: "'Cormorant Garamond', serif",
              color: "#fff",
              margin: 0,
            }}
          >
            {title}
          </h3>
        </div>
      </div>
      <div style={{ padding: "20px" }}>
        <p
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "13px",
            lineHeight: 1.7,
            marginBottom: "12px",
          }}
        >
          {description}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.8)" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span
            style={{
              color: "rgba(180,160,100,0.9)",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            {timings}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.8)" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
          </svg>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>
            {capacity}
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {specialties.map((item, i) => (
            <span
              key={i}
              style={{
                padding: "5px 10px",
                background: "rgba(180,160,100,0.12)",
                borderRadius: "15px",
                color: "rgba(255,255,255,0.85)",
                fontSize: "11px",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Facility Card Component ── */
function FacilityCard({ icon, title, description, timing }) {
  return (
    <div
      style={{
        padding: "32px 24px",
        background:
          "linear-gradient(135deg, rgba(30,50,35,0.7) 0%, rgba(20,35,25,0.6) 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(180,160,100,0.2)",
        textAlign: "center",
        transition: "all 0.4s ease",
      }}
    >
      <div
        style={{
          width: "70px",
          height: "70px",
          margin: "0 auto 20px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(180,160,100,0.2), rgba(180,160,100,0.1))",
          border: "1px solid rgba(180,160,100,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontSize: "1.3rem",
          fontWeight: 600,
          fontFamily: "'Cormorant Garamond', serif",
          color: "#fff",
          margin: "0 0 12px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          color: "rgba(255,255,255,0.7)",
          fontSize: "14px",
          lineHeight: 1.6,
          margin: "0 0 12px",
        }}
      >
        {description}
      </p>
      {timing && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 16px",
            background: "rgba(180,160,100,0.15)",
            borderRadius: "20px",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.9)" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span
            style={{
              color: "rgba(180,160,100,0.9)",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            {timing}
          </span>
        </div>
      )}
    </div>
  );
}

/* ── Image URLs ── */
const poolViewRoom =
  LuxiaryRoom
const gardenViewRoom =
  "https://images.pexels.com/photos/133920/pexels-photo-133920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const resortRestaurant =Restaurant
const waterparkRestaurant =
  "https://images.pexels.com/photos/12387875/pexels-photo-12387875.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const cafeImage = cafe
/* ══════════════════════════════════════════════════════════════════════
   RESORT PAGE
══════════════════════════════════════════════════════════════════════ */
function Resort() {
  return (
    <main style={{ background: "#0d1a12" }}>
      {/* ── Hero ── */}
      <ResortHero />

      {/* ══════════════════════════════════════════════════════════════
          ROOMS SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="resort-rooms"
        style={{
          position: "relative",
          padding: "100px 24px",
          background:
            "linear-gradient(180deg, #0d1a12 0%, #142218 50%, #0d1a12 100%)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "8px 20px",
                background: "rgba(180,160,100,0.15)",
                border: "1px solid rgba(180,160,100,0.3)",
                borderRadius: "999px",
                color: "rgba(180,160,100,0.9)",
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
                marginBottom: "20px",
              }}
            >
              Accommodation
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 600,
                fontFamily: "'Cormorant Garamond', serif",
                color: "#fff",
                margin: "0 0 16px",
              }}
            >
              Our Rooms
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.7)",
                maxWidth: "600px",
                margin: "0 auto",
                lineHeight: 1.7,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Choose between inviting room types, each offering its own touch of comfort
              and calm. Perfect for families seeking rooms near the waterpark in Nagpur.
            </p>
          </div>

          {/* Room Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "30px",
            }}
          >
            <RoomCard
              title="luxurious room"
              image={poolViewRoom}
              size="200 sq. ft."
              
              features={["King Size Bed", "Private Balcony", "Wardrobe", "Pool View"]}
              description="Wake up to serene views of the shimmering pool from your private balcony. Perfect for families seeking a refreshing retreat just moments away from endless waterpark fun."
            />
            <RoomCard
              title="Garden View Room"
              image={gardenViewRoom}
              size="276 sq. ft."
              
              features={["King Size Bed", "Garden View", "Wardrobe", "Premium Amenities"]}
              description="Surrounded by soothing greenery, these spacious rooms create a refreshing retreat. Enjoy thoughtful amenities that make your stay effortlessly relaxing."
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          DINING SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="resort-dining"
        style={{
          position: "relative",
          padding: "100px 24px",
          background: "#0d1a12",
        }}
      >
        {/* Decorative wave */}
        <div style={{ position: "absolute", top: -1, left: 0, right: 0 }}>
          <WaveSVG />
        </div>

        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "8px 20px",
                background: "rgba(180,160,100,0.15)",
                border: "1px solid rgba(180,160,100,0.3)",
                borderRadius: "999px",
                color: "rgba(180,160,100,0.9)",
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
                marginBottom: "20px",
              }}
            >
              Culinary Experience
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 600,
                fontFamily: "'Cormorant Garamond', serif",
                color: "#fff",
                margin: "0 0 16px",
              }}
            >
              Dining Options
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.7)",
                maxWidth: "650px",
                margin: "0 auto",
                lineHeight: 1.7,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Embark on a flavourful journey across our distinctive dining spaces, each
              offering its own culinary charm and ambiance.
            </p>
            <p
              style={{
                fontSize: "12px",
                color: "rgba(180,160,100,0.7)",
                marginTop: "16px",
                fontStyle: "italic",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              *Buffet is subject to availability
            </p>
          </div>

          {/* Dining Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            <DiningCard
              title="Resort Restaurant"
              image={resortRestaurant}
              description="Enjoy authentic North and South Indian cuisines in a serene poolside setting with a hearty buffet."
              capacity="150 Seater"
              timings="8:00 AM - 10:00 PM"
              specialties={["North Indian", "South Indian", "Buffet", "Poolside View"]}
            />
            <DiningCard
              title="Waterpark Restaurant"
              image={waterparkRestaurant}
              description="Take a tasty break with a fixed North Indian buffet and à la carte options in a comfortable setting."
              capacity="150 Seater"
              timings="10:00 AM - 5:30 PM"
              specialties={["North Indian", "Buffet", "À La Carte"]}
            />
            <DiningCard
              title="Olive Cafe"
              image={cafeImage}
              description="Amidst the vibrant waterpark, enjoy mocktails, baked treats, and quick bites with a hint of Chinese zest."
              capacity="Quick Bites"
              timings="10:00 AM - 5:30 PM"
              specialties={["Mocktails", "Baked Treats", "Chinese", "Quick Bites"]}
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FACILITIES SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="resort-facilities"
        style={{
          position: "relative",
          padding: "100px 24px",
          background: "linear-gradient(180deg, #0d1a12 0%, #142218 100%)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "8px 20px",
                background: "rgba(180,160,100,0.15)",
                border: "1px solid rgba(180,160,100,0.3)",
                borderRadius: "999px",
                color: "rgba(180,160,100,0.9)",
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
                marginBottom: "20px",
              }}
            >
              Amenities
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 600,
                fontFamily: "'Cormorant Garamond', serif",
                color: "#fff",
                margin: "0 0 16px",
              }}
            >
              Facilities
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.7)",
                maxWidth: "550px",
                margin: "0 auto",
                lineHeight: 1.7,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Experience a stay made for comfort and fun, with facilities that help you
              relax, play, and unwind with ease.
            </p>
          </div>

          {/* Facilities Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            <FacilityCard
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.9)" strokeWidth="1.5">
                  <path d="M2 12h2M4 12c0-4 3-8 8-8s8 4 8 8M20 12h2" />
                  <path d="M6 12c0-3 2.5-6 6-6s6 3 6 6" />
                  <circle cx="12" cy="16" r="2" />
                  <path d="M12 18v4M8 22h8" />
                </svg>
              }
              title="Swimming Pool"
              description="Dive into our pristine swimming pool, perfect for a refreshing morning dip or a relaxing evening swim under the stars."
              timing="8:00 AM - 7:00 PM"
            />
            <FacilityCard
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.9)" strokeWidth="1.5">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <path d="M6 6V4M18 6V4" />
                  <circle cx="9" cy="12" r="2" />
                  <circle cx="15" cy="12" r="2" />
                </svg>
              }
              title="Games Zone"
              description="Challenge your family and friends at our lively games zone, featuring a variety of entertaining activities for all ages."
              timing="8:00 AM - 7:00 PM"
            />
            <FacilityCard
              icon={
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(180,160,100,0.9)" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
              }
              title="Free Parking"
              description="Enjoy hassle-free parking during your stay with our spacious and secure parking facility, available at no extra cost."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Resort;