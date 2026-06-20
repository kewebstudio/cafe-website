import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10">

        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-5 md:px-10">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center"
          >
            <img
              src={logo}
              alt="BrewHaven"
              className="h-12 md:h-16 object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-white font-medium">

            <Link
              to="/"
              className="hover:text-[#C89B63] transition"
            >
              Home
            </Link>

            <Link
              to="/menu"
              className="hover:text-[#C89B63] transition"
            >
              Menu
            </Link>

            <Link
              to="/about"
              className="hover:text-[#C89B63] transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="hover:text-[#C89B63] transition"
            >
              Contact
            </Link>

          </div>

          {/* Desktop Button */}
          <Link
            to="/booking"
            className="hidden md:flex bg-[#C89B63] text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
          >
            Book Table
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-20 left-0 w-full bg-[#111] z-40 transition-all duration-300 ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col px-6 py-8">

          <Link
            to="/"
            className="py-4 text-white border-b border-gray-800"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/menu"
            className="py-4 text-white border-b border-gray-800"
            onClick={() => setOpen(false)}
          >
            Menu
          </Link>

          <Link
            to="/about"
            className="py-4 text-white border-b border-gray-800"
            onClick={() => setOpen(false)}
          >
            About
          </Link>

          <Link
            to="/contact"
            className="py-4 text-white border-b border-gray-800"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>

          <Link
            to="/booking"
            className="mt-6 bg-[#C89B63] text-black py-4 rounded-xl text-center font-semibold"
            onClick={() => setOpen(false)}
          >
            Book Table
          </Link>

        </div>
      </div>
    </>
  );
};

export default Navbar;