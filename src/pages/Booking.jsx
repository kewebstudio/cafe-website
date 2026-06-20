import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";

const Booking = () => {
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
          <div className="text-center mb-14">

            <p className="text-[#C89B63] uppercase tracking-[4px] text-sm">
              Reserve Your Table
            </p>

            <h1 className="text-white text-4xl md:text-6xl font-bold mt-4">
              Book Your
              <br />
              BrewHaven Experience
            </h1>

            <p className="text-gray-400 max-w-2xl mx-auto mt-6">
              Reserve your table and enjoy handcrafted coffee,
              fresh bakery delights, and a warm atmosphere.
            </p>

          </div>

          {/* Booking Form */}
          <BookingForm />

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Booking;