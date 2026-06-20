import { Link } from "react-router-dom";
import heroBg from "../assets/hero-bg.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <img
        src={heroBg}
        alt="BrewHaven Coffee"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 pt-20">

        <div className="max-w-3xl">

          {/* Tagline */}
          <div className="inline-block bg-[#C89B63]/20 border border-[#C89B63]/40 px-4 py-2 rounded-full mb-6">
            <p className="text-[#C89B63] text-xs md:text-sm uppercase tracking-[3px]">
              Crafted With Passion Since 2025
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-white font-bold leading-tight text-5xl sm:text-6xl lg:text-7xl">
            Crafted Coffee,
            <br />
            Baked Fresh Daily
          </h1>

          {/* Description */}
          <p className="text-gray-300 mt-6 text-base md:text-lg leading-relaxed max-w-2xl">
            Experience premium handcrafted coffee, freshly baked pastries,
            and a cozy atmosphere designed for coffee lovers, meetings,
            and memorable conversations.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            <Link
              to="/menu"
              className="bg-[#C89B63] text-black px-8 py-4 rounded-xl font-semibold text-center hover:scale-105 transition duration-300"
            >
              Explore Menu
            </Link>

            <Link
              to="/booking"
              className="border border-[#C89B63] text-white px-8 py-4 rounded-xl font-semibold text-center hover:bg-[#C89B63] hover:text-black transition duration-300"
            >
              Reserve Table
            </Link>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-14 max-w-xl">

            <div>
              <h3 className="text-[#C89B63] text-3xl font-bold">
                10+
              </h3>

              <p className="text-gray-400 text-sm">
                Signature Coffees
              </p>
            </div>

            <div>
              <h3 className="text-[#C89B63] text-3xl font-bold">
                500+
              </h3>

              <p className="text-gray-400 text-sm">
                Happy Customers
              </p>
            </div>

            <div>
              <h3 className="text-[#C89B63] text-3xl font-bold">
                7 Days
              </h3>

              <p className="text-gray-400 text-sm">
                Open Weekly
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>

      </div>

    </section>
  );
};

export default Hero;