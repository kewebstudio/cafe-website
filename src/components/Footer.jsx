import {
  Coffee,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8 px-5 md:px-10">

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-3 mb-5">

              <Coffee
                size={30}
                className="text-[#C89B63]"
              />

              <h2 className="text-white text-2xl font-bold">
                BrewHaven
              </h2>

            </div>

            <p className="text-gray-400 leading-relaxed">
              Experience handcrafted coffee, artisan bakery delights,
              and a warm atmosphere designed for every coffee lover.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="bg-[#151515] p-3 rounded-full text-white hover:bg-[#C89B63] hover:text-black transition"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="bg-[#151515] p-3 rounded-full text-white hover:bg-[#C89B63] hover:text-black transition"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="bg-[#151515] p-3 rounded-full text-white hover:bg-[#C89B63] hover:text-black transition"
              >
                <FaTwitter size={18} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-white text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link to="/" className="hover:text-[#C89B63] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/menu" className="hover:text-[#C89B63] transition">
                  Menu
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-[#C89B63] transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/booking" className="hover:text-[#C89B63] transition">
                  Book Table
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-[#C89B63] transition">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Opening Hours */}
          <div>

            <h3 className="text-white text-lg font-semibold mb-5">
              Opening Hours
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>Monday - Friday</p>
              <p>8:00 AM - 10:00 PM</p>

              <p className="pt-2">
                Saturday - Sunday
              </p>

              <p>9:00 AM - 11:00 PM</p>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-white text-lg font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="text-[#C89B63] mt-1"
                />
                <span>Hyderabad, Telangana, India</span>
              </div>

              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="text-[#C89B63]"
                />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="text-[#C89B63]"
                />
                <span>hello@brewhaven.com</span>
              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} BrewHaven. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Crafted with ❤️ for coffee lovers.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;