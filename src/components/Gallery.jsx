import { Link } from "react-router-dom";

import cafeInterior from "../assets/gallery/cafe-interior.png";
import cafeCounter from "../assets/gallery/cafe-counter.png";
import bakeryDisplay from "../assets/gallery/bakery.png";
import coffeeBeans from "../assets/gallery/coffee-beans.png";
import latteArt from "../assets/gallery/latte-art.png";
import barista from "../assets/gallery/barista.png";

const galleryItems = [
  {
    image: cafeInterior,
    title: "Cozy Interior",
    desc: "Warm and inviting café atmosphere",
  },
  {
    image: cafeCounter,
    title: "Coffee Counter",
    desc: "Freshly brewed coffee served daily",
  },
  {
    image: bakeryDisplay,
    title: "Bakery Display",
    desc: "Fresh pastries and artisan treats",
  },
  {
    image: coffeeBeans,
    title: "Premium Beans",
    desc: "Carefully sourced coffee beans",
  },
  {
    image: latteArt,
    title: "Latte Art",
    desc: "Beautiful handcrafted coffee creations",
  },
  {
    image: barista,
    title: "Expert Baristas",
    desc: "Passionate coffee professionals",
  },
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="bg-[#0d0d0d] py-20 px-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-[#C89B63] uppercase tracking-[4px] text-xs md:text-sm">
            Our Gallery
          </p>

          <h2 className="text-white text-3xl md:text-5xl font-bold mt-4">
            Moments At BrewHaven
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Explore our warm atmosphere, handcrafted coffee,
            fresh bakery delights, and passionate baristas.
          </p>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">

          {galleryItems.slice(0, 4).map((item, index) => (
            <div
              key={index}
              className="group bg-[#151515] rounded-2xl md:rounded-3xl overflow-hidden border border-[#2a2a2a] hover:border-[#C89B63] transition-all duration-300 hover:-translate-y-1 md:hover:-translate-y-2"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-36 md:h-[350px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-3 md:p-6">

                <h3 className="text-white text-sm md:text-2xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs md:text-base leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* View More */}
        <div className="text-center mt-10">

          <Link
            to="/about"
            className="inline-block border border-[#C89B63] text-[#C89B63] px-8 py-3 rounded-xl font-semibold hover:bg-[#C89B63] hover:text-black transition"
          >
            View Full Gallery
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Gallery;