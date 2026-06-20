import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";

const Contact = () => {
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
              Get In Touch
            </p>

            <h1 className="text-white text-4xl md:text-6xl font-bold mt-4">
              We'd Love
              <br />
              To Hear From You
            </h1>

            <p className="text-gray-400 max-w-2xl mx-auto mt-6">
              Whether you're planning a visit, making a reservation,
              or simply have a question, we're here to help.
            </p>

          </div>

          {/* Contact Information */}
          <ContactInfo />

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;