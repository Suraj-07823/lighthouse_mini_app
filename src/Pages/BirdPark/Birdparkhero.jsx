import React from "react";
const BirdParkHero = "/assets/BirdPark/images/BirdParkheropng.webp";

function Birdparkhero() {
  return (
    <section
      className="relative min-h-[60vh] md:min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: `url(${BirdParkHero})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl px-6 md:px-10 text-center">
        <h1 className="text-white font-bold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          SUVI Bird Park - A Flutter of
          <br />
          Feathers, a Rush of Joy
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-white/90 text-base sm:text-lg md:text-xl leading-relaxed">
          Home to 100+ exotic birds, interactive feeding sessions,
          and family-friendly guided tours.
        </p>

        <button
          className="
            mt-8
            px-8
            py-4
            bg-white
            text-[#5F6F52]
            font-semibold
            text-lg
            rounded-full
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-xl
            hover:bg-[#F8F8F8]
          "
        >
          Know More
        </button>
      </div>
    </section>
  );
}

export default Birdparkhero;