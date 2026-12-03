import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Ticket } from 'lucide-react';
const jalpariImg = "/assets/AquaPark/images/jalpari.webp";

/* Floating Bubble Component */
function Bubble({ delay, size, left, duration }) {
  return (
    <motion.div
      initial={{ y: '100vh', opacity: 0, scale: 0 }}
      animate={{ 
        y: '-100vh', 
        opacity: [0, 0.8, 0.8, 0],
        scale: [0.5, 1, 1.2, 1.5],
        x: ['-20px', '20px', '-20px', '20px'] 
      }}
      transition={{ 
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "linear"
      }}
      className="absolute bottom-0 rounded-full border border-white/30 backdrop-blur-sm"
      style={{
        left: left,
        width: size,
        height: size,
        background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), rgba(255,255,255,0.05))'
      }}
    />
  );
}

export default function Jalpari() {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 8,
      duration: Math.random() * 8 + 10,
      size: Math.random() * 25 + 10,
    }));
    setBubbles(generated);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-24 overflow-hidden bg-gradient-to-br from-[#061121] via-[#0d2a4e] to-[#00749e] font-sans">
      
      {/* Background Animated Bubbles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {bubbles.map(b => (
          <Bubble key={b.id} {...b} />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 lg:p-14 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative group"
          >
            {/* Glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#0099cc] to-[#a0e8f5] rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none"></div>
              <img 
                src={jalpariImg} 
                alt="Enchanting Mermaid Show" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 text-white"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099cc]/20 border border-[#0099cc]/40 text-[#a0e8f5] text-xs font-bold tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(0,153,204,0.3)]">
              <span className="w-2 h-2 rounded-full bg-[#a0e8f5] animate-pulse"></span>
              Live Spectacle
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold font-['Playfair_Display'] mb-6 bg-gradient-to-r from-[#a0e8f5] to-white bg-clip-text text-transparent leading-tight drop-shadow-lg">
              Enchanting Mermaid Show
            </h2>
            
            <p className="text-lg text-white/80 leading-relaxed mb-6 font-light">
              Step into a world of wonder with our signature Mermaid Show. Watch real mermaids glide gracefully through crystal waters, surrounded by dazzling light choreography and magical soundscapes.
            </p>
            
            <p className="text-lg text-white/70 leading-relaxed mb-10 font-light">
              On special weekends, the spectacle becomes an evening extravaganza with live DJ beats and breathtaking aquatic acrobatics. A spellbinding fusion of art and marine beauty.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#a0e8f5] font-semibold tracking-widest uppercase text-sm">
                <Clock size={18} />
                <span>Show Timings</span>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {['12:00 PM', '3:00 PM', '5:30 PM'].map((time, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 border border-[#a0e8f5]/30 px-6 py-3 rounded-2xl font-semibold text-white/90 shadow-[0_8px_16px_rgba(0,0,0,0.2)] hover:bg-[#0099cc]/20 hover:border-[#a0e8f5] hover:text-white hover:shadow-[0_0_20px_rgba(0,153,204,0.4)] cursor-pointer transition-colors duration-300 flex items-center gap-2"
                  >
                    <Ticket size={16} className="text-[#a0e8f5]" />
                    {time}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}