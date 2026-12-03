import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Ticket } from 'lucide-react';
const aquariumImg = "/assets/AquaPark/images/auuariem.webp";

/* Light Ray Component */
function LightRay({ delay, duration, left, rotation }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.1, 0.4, 0.1] }}
      transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
      className="absolute top-0 w-[100px] h-[150vh] origin-top pointer-events-none"
      style={{
        left,
        transform: `rotate(${rotation}deg)`,
        background: 'linear-gradient(180deg, rgba(123,224,255,0.15) 0%, transparent 100%)',
        filter: 'blur(20px)'
      }}
    />
  );
}

export default function Aquarium() {
  const [rays, setRays] = useState([]);

  useEffect(() => {
    const generatedRays = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${(i * 12) + Math.random() * 10}%`,
      rotation: (Math.random() - 0.5) * 40,
      delay: Math.random() * 4,
      duration: Math.random() * 4 + 5,
    }));
    setRays(generatedRays);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-24 overflow-hidden bg-gradient-to-b from-[#021124] via-[#063959] to-[#0b6085] font-sans">
      
      {/* Background Rays */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {rays.map(r => (
          <LightRay key={r.id} {...r} />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-[#041a30]/60 backdrop-blur-2xl border border-[#7be0ff]/20 rounded-[2.5rem] p-8 lg:p-14 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
          
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative group"
          >
            {/* Glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#0b6085] to-[#7be0ff] rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <motion.div 
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none"></div>
              <img 
                src={aquariumImg} 
                alt="Spectacular Aquarium Show" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 text-white"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7be0ff]/10 border border-[#7be0ff]/30 text-[#7be0ff] text-xs font-bold tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(123,224,255,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#7be0ff] animate-pulse"></span>
              Explore The Depths
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold font-['Playfair_Display'] mb-6 bg-gradient-to-r from-[#7be0ff] to-white bg-clip-text text-transparent leading-tight drop-shadow-lg">
              Spectacular Aquarium
            </h2>
            
            <p className="text-lg text-white/80 leading-relaxed mb-6 font-light">
              Drift into a world of gentle blues and graceful fins. Our massive aquarium habitats bring you face-to-face with exotic marine life gliding through crystal-clear waters.
            </p>
            
            <p className="text-lg text-white/70 leading-relaxed mb-10 font-light">
              From colorful clownfish to rare tropical varieties, it’s an educational and mesmerizing experience. Creating a calm, captivating escape amidst the park’s high-energy thrills.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#7be0ff] font-semibold tracking-widest uppercase text-sm">
                <Clock size={18} />
                <span>Show Timings</span>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {['12:00 PM', '3:00 PM', '5:30 PM'].map((time, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 border border-[#7be0ff]/30 px-6 py-3 rounded-2xl font-semibold text-white/90 shadow-[0_8px_16px_rgba(0,0,0,0.3)] hover:bg-[#7be0ff]/20 hover:border-[#7be0ff] hover:text-white hover:shadow-[0_0_20px_rgba(123,224,255,0.4)] cursor-pointer transition-colors duration-300 flex items-center gap-2"
                  >
                    <Ticket size={16} className="text-[#7be0ff]" />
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

