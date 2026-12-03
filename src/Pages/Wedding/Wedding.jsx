import React, { useState, useEffect, useRef } from 'react';
import Weddingshero from './Weddingshero';
import ReservationForm from '../../components/ReservationForm';
import { AnimatePresence } from 'framer-motion';

/* ── Elegant Leaf SVG ── */
function ElegantLeafSVG({ style, delay, duration }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      <path 
        d="M12 2C12 2 5 6 5 13C5 17 8 20 12 22C16 20 19 17 19 13C19 6 12 2 12 2Z" 
        fill="url(#leafGradient)" 
        style={{
          animation: `leafFloat ${duration}s ease-in-out infinite alternate`,
          animationDelay: `${delay}s`,
        }}
      />
      <path d="M12 22V10" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="0.5" />
      <defs>
        <linearGradient id="leafGradient" x1="5" y1="2" x2="19" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(212, 175, 55, 0.4)" />
          <stop offset="100%" stopColor="rgba(255, 223, 150, 0.1)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Wedding() {
  const [loaded, setLoaded] = useState(false);
  const [showReserve, setShowReserve] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  const leavesRef = useRef(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 90 + 5}%`,
      top: `${Math.random() * 90 + 5}%`,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 4,
      scale: Math.random() * 0.5 + 0.8,
    }))
  );
  const leaves = leavesRef.current;

  return (
    <div>
      <Weddingshero onBookClick={() => setShowReserve(true)} />
      
      <section
        id="wedding-details"
        style={{
          position: 'relative',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '100px 20px',
          background: '#faf9f6', /* Soft pearl/cream white */
          overflow: 'hidden',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Decorative Floating Leaves */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
          {leaves.map((leaf) => (
            <ElegantLeafSVG
              key={leaf.id}
              delay={leaf.delay}
              duration={leaf.duration}
              style={{
                position: 'absolute',
                top: leaf.top,
                left: leaf.left,
                transform: `scale(${leaf.scale})`,
              }}
            />
          ))}
          {/* Subtle background glow */}
          <div style={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}></div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '1200px',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '60px',
          }}
        >
          {/* Image Section */}
          <div
            style={{
              flex: '1 1 450px',
              position: 'relative',
              borderRadius: '20px 100px 20px 20px',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,0.08), 20px 20px 0px rgba(212, 175, 55, 0.1)',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.3) 100%)',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />
            <img
              src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Beautiful Destination Wedding"
              style={{
                width: '100%',
                height: '600px',
                display: 'block',
                objectFit: 'cover',
                transform: loaded ? 'scale(1)' : 'scale(1.05)',
                transition: 'transform 2s ease',
              }}
            />
          </div>

          {/* Content Section */}
          <div style={{ 
            flex: '1 1 400px', 
            color: '#2c3e35', /* Deep elegant green/charcoal */
            position: 'relative',
          }}>
            
            <div style={{
              display: 'inline-block',
              padding: '6px 0',
              color: '#d4af37', /* Gold */
              fontSize: '0.9rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '20px',
              borderBottom: '2px solid #d4af37',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s ease 0.2s',
            }}>
              A Match Made in Paradise
            </div>

            <h2
              style={{
                fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                fontWeight: 600,
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                lineHeight: 1.1,
                margin: '0 0 24px',
                color: '#1a2b22',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.3s',
              }}
            >
              Your Dream Destination Wedding
            </h2>
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: '#5a6b60',
                marginBottom: '20px',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.4s',
              }}
            >
              Exchange vows surrounded by lush landscapes, crystal-clear pools, and breathtaking views. Lighthouse offers an enchanting backdrop for your most cherished moments, perfectly blending luxurious resort amenities with a magical, romantic atmosphere.
            </p>
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: '#5a6b60',
                marginBottom: '40px',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.5s',
              }}
            >
              From grand banquets to intimate poolside ceremonies, our dedicated team ensures every detail of your special day is executed flawlessly, allowing you to celebrate your love story with elegance and joy.
            </p>

            {/* Features List */}
            <div style={{ 
              display: 'flex', 
              gap: '20px', 
              flexDirection: 'column',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s ease 0.6s',
            }}>
              {[
                'Elegant Grand Banquet Halls',
                'Picturesque Poolside & Lawn Venues',
                'Bespoke Catering & Decor Services'
              ].map((feature, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '30px',
                    height: '30px',
                    flexShrink: 0,
                    borderRadius: '50%',
                    background: 'rgba(212, 175, 55, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#d4af37',
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span style={{ fontSize: '1.05rem', fontWeight: 500, color: '#2c3e35' }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{
              marginTop: '45px',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s ease 0.7s',
            }}>
               <button
                onClick={() => setShowReserve(true)}
                style={{
                  display: 'inline-block',
                  padding: '16px 40px',
                  background: '#1a2b22',
                  color: '#fff',
                  fontWeight: 500,
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 20px rgba(26, 43, 34, 0.2)',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#d4af37';
                  e.currentTarget.style.boxShadow = '0 15px 25px rgba(212, 175, 55, 0.3)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#1a2b22';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(26, 43, 34, 0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes leafFloat {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(-15px) rotate(15deg); }
          }
        `}</style>
      </section>

      <AnimatePresence>
        {showReserve && (
          <ReservationForm
            onClose={() => setShowReserve(false)}
            destination={{
              title: "Wedding / Event",
              price: "Custom Package",
              image: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1200"
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Wedding;