import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Specials from "../components/Specials";
import MenuCard from "../components/MenuCard";
import Footer from "../components/Footer";

const Menu = () => {
  return (
    <>
      <Navbar />

      <section className="bg-black min-h-screen pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#C89B63] hover:text-white transition mb-10"
          >
            <ArrowLeft size={20} />
            Back Home
          </Link>

          {/* Heading */}
          <div className="text-center mb-16">

            <p className="text-[#C89B63] uppercase tracking-[4px] text-sm">
              BrewHaven Menu
            </p>

            <h1 className="text-white text-4xl md:text-6xl font-bold mt-4">
              Freshly Brewed Coffee
              <br />
              & Artisan Bakery
            </h1>

            <p className="text-gray-400 max-w-2xl mx-auto mt-6">
              Explore our signature coffee collection and freshly baked
              delights crafted to make every visit memorable.
            </p>

          </div>

          {/* Coffee Menu */}
          <MenuCard />

          {/* Bakery Specials */}
          <Specials />

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Menu;