import React from "react";
import { Clock3, MapPin, Ticket } from "lucide-react";
const Birdparkfirstpng = "/assets/BirdPark/images/Birdparkfirstpng.webp";

function Birdparkfirst() {
  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url(${Birdparkfirstpng})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-end">
        <div className="w-full lg:w-[45%] px-6 md:px-10 lg:px-16 py-12">

          {/* Heading */}
          <h1
            className="
              text-[#F4E7C8]
              font-serif
              font-bold
              uppercase
              leading-[0.85]
              text-5xl
              md:text-7xl
              lg:text-8xl
            "
          >
            Bird
            <br />
            Park
          </h1>

          {/* Subtitle */}
          <h2 className="mt-6 text-white text-xl md:text-2xl font-medium">
            Meet Over 50 Exotic Species
          </h2>

          {/* Description */}
          <p className="mt-6 text-white/90 leading-relaxed text-base md:text-lg max-w-xl">
            Step into a vibrant tropical aviary home to macaws,
            flamingos, cockatoos, and lorikeets. Walk through lush
            gardens, feed friendly parrots from your hand, and discover
            the wonders of exotic birdlife in a natural lakeside setting.
          </p>

          {/* Features Card */}
          <div
            className="
              mt-10
              bg-[#0F7B68]/90
              rounded-full
              px-6
              py-4
              flex
              flex-wrap
              gap-6
              items-center
              w-fit
            "
          >
            <div className="flex items-center gap-3">
              <Clock3 size={26} className="text-orange-400" />
              <div>
                <p className="text-white font-semibold text-sm">
                  OPEN DAILY
                </p>
                <p className="text-white/80 text-xs">
                  9 AM - 6 PM
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={26} className="text-orange-400" />
              <div>
                <p className="text-white font-semibold text-sm">
                  LAKESIDE
                </p>
                <p className="text-white/80 text-xs">
                  AVIARY ZONE
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Ticket size={26} className="text-orange-400" />
              <div>
                <p className="text-white font-semibold text-sm">
                  FROM $12
                </p>
                <p className="text-white/80 text-xs">
                  ADULT ENTRY
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            className="
              mt-12
              px-10
              py-4
              rounded-full
              bg-gradient-to-r
              from-orange-500
              to-orange-400
              text-white
              font-semibold
              text-lg
              shadow-lg
              hover:scale-105
              hover:shadow-xl
              transition-all
              duration-300
            "
          >
            PLAN YOUR VISIT
          </button>

          {/* URL */}
          <p className="mt-10 text-white/60 text-sm md:text-base">
            lighthousewaterpark.com/bird-park
          </p>
        </div>
      </div>
    </section>
  );
}

export default Birdparkfirst;