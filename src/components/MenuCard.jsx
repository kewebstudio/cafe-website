import { Link } from "react-router-dom";
import { coffeeMenu } from "../data/menuData";

const MenuCard = () => {
  return (
    <section
      id="menu"
      className="bg-[#0f0f0f] py-20 px-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-[#C89B63] uppercase tracking-[4px] text-xs md:text-sm">
            Signature Collection
          </p>

          <h2 className="text-white text-3xl md:text-5xl font-bold mt-4">
            Coffee Favorites
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Handcrafted beverages prepared using premium coffee beans,
            traditional brewing techniques, and a passion for excellence.
          </p>

        </div>

        {/* Coffee Cards */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">

          {coffeeMenu.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="group bg-[#181818] rounded-2xl md:rounded-3xl overflow-hidden border border-[#2a2a2a] hover:border-[#C89B63] transition-all duration-300 hover:-translate-y-1 md:hover:-translate-y-2"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-36 md:h-[320px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-3 md:p-6">

                <div className="flex justify-between items-center mb-2">

                  <h3 className="text-white text-sm md:text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <span className="bg-[#C89B63]/20 text-[#C89B63] px-2 md:px-4 py-1 md:py-2 rounded-full text-[10px] md:text-sm font-bold">
                    {item.price}
                  </span>

                </div>

                <p className="text-gray-400 text-xs md:text-base leading-relaxed mb-3 md:mb-6">
                  {item.desc}
                </p>

                <div className="flex flex-col gap-2 md:flex-row md:gap-3">

                  <Link
                    to="/menu"
                    className="flex-1 bg-[#C89B63] text-black py-2 md:py-3 rounded-xl font-semibold text-center text-xs md:text-base hover:opacity-90 transition"
                  >
                    Order Now
                  </Link>

                  <Link
                    to="/booking"
                    className="flex-1 border border-[#C89B63] text-white py-2 md:py-3 rounded-xl text-center font-semibold text-xs md:text-base hover:bg-[#C89B63] hover:text-black transition"
                  >
                    Reserve
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* View More */}
        <div className="text-center mt-10">

          <Link
            to="/menu"
            className="inline-block border border-[#C89B63] text-[#C89B63] px-8 py-3 rounded-xl font-semibold hover:bg-[#C89B63] hover:text-black transition"
          >
            View More Coffee Items
          </Link>

        </div>

        {/* CTA */}
        <div className="text-center mt-16 md:mt-20">

          <h3 className="text-white text-2xl md:text-3xl font-bold mb-4">
            Looking For Fresh Bakery Specials?
          </h3>

          <p className="text-gray-400 mb-6">
            Explore our handcrafted pastries, cakes, muffins and daily baked treats.
          </p>

          <Link
            to="/menu"
            className="inline-block bg-[#C89B63] text-black px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold hover:scale-105 transition"
          >
            View Full Menu
          </Link>

        </div>

      </div>
    </section>
  );
};

export default MenuCard;