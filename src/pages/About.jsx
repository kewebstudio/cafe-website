import { ArrowLeft, Coffee, Cake, Users } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-black text-white pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#C89B63] mb-10 hover:text-white transition"
          >
            <ArrowLeft size={20} />
            Back Home
          </Link>

          {/* Heading */}
          <div className="text-center mb-16">

            <p className="text-[#C89B63] uppercase tracking-[4px] text-sm">
              About BrewHaven
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mt-4">
              Where Every Cup
              <br />
              Tells A Story
            </h1>

            <p className="text-gray-400 max-w-3xl mx-auto mt-6">
              BrewHaven was created with a simple mission:
              to bring people together through exceptional coffee,
              freshly baked treats, and a warm welcoming atmosphere.
            </p>

          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">

            <div>
              <h2 className="text-3xl font-bold mb-6">
                Our Story
              </h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                At BrewHaven, every cup begins with carefully selected
                coffee beans sourced from trusted growers. Our skilled
                baristas craft each beverage with passion and precision.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Alongside our signature coffee menu, we serve freshly
                baked pastries, desserts, and artisan treats that
                perfectly complement every sip.
              </p>
            </div>

            <div className="bg-[#151515] rounded-3xl p-10">
              <h3 className="text-2xl font-bold mb-6">
                Why Customers Love Us
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>✓ Premium Coffee Beans</li>
                <li>✓ Fresh Bakery Every Day</li>
                <li>✓ Cozy Modern Atmosphere</li>
                <li>✓ Friendly Professional Staff</li>
                <li>✓ Perfect For Work & Meetings</li>
              </ul>
            </div>

          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-[#151515] rounded-3xl p-8 text-center">
              <Coffee
                size={48}
                className="mx-auto text-[#C89B63] mb-4"
              />

              <h3 className="text-xl font-semibold mb-3">
                Premium Coffee
              </h3>

              <p className="text-gray-400">
                Expertly brewed using carefully sourced beans.
              </p>
            </div>

            <div className="bg-[#151515] rounded-3xl p-8 text-center">
              <Cake
                size={48}
                className="mx-auto text-[#C89B63] mb-4"
              />

              <h3 className="text-xl font-semibold mb-3">
                Fresh Bakery
              </h3>

              <p className="text-gray-400">
                Delicious pastries baked fresh every day.
              </p>
            </div>

            <div className="bg-[#151515] rounded-3xl p-8 text-center">
              <Users
                size={48}
                className="mx-auto text-[#C89B63] mb-4"
              />

              <h3 className="text-xl font-semibold mb-3">
                Community Space
              </h3>

              <p className="text-gray-400">
                A place where friends, families, and professionals connect.
              </p>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;