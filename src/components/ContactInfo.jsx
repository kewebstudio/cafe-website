import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const ContactInfo = () => {
  return (
    <section
      id="contact"
      className="bg-black py-14 px-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-[#C89B63] uppercase tracking-[3px] text-xs">
            Contact Us
          </p>

          <h2 className="text-white text-3xl md:text-5xl font-bold mt-3">
            Visit BrewHaven
          </h2>

          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
            We'd love to hear from you.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 gap-4 mb-10">

          <div className="bg-[#151515] p-4 rounded-2xl text-center border border-[#2a2a2a]">
            <MapPin
              size={24}
              className="mx-auto text-[#C89B63] mb-2"
            />

            <h3 className="text-white font-semibold">
              Location
            </h3>

            <p className="text-gray-400 text-xs mt-1">
              Hyderabad
            </p>
          </div>

          <div className="bg-[#151515] p-4 rounded-2xl text-center border border-[#2a2a2a]">
            <Phone
              size={24}
              className="mx-auto text-[#C89B63] mb-2"
            />

            <h3 className="text-white font-semibold">
              Phone
            </h3>

            <p className="text-gray-400 text-xs mt-1">
              +91 98765 43210
            </p>
          </div>

          <div className="bg-[#151515] p-4 rounded-2xl text-center border border-[#2a2a2a]">
            <Mail
              size={24}
              className="mx-auto text-[#C89B63] mb-2"
            />

            <h3 className="text-white font-semibold">
              Email
            </h3>

            <p className="text-gray-400 text-xs mt-1">
              hello@brewhaven.com
            </p>
          </div>

          <div className="bg-[#151515] p-4 rounded-2xl text-center border border-[#2a2a2a]">
            <Clock
              size={24}
              className="mx-auto text-[#C89B63] mb-2"
            />

            <h3 className="text-white font-semibold">
              Hours
            </h3>

            <p className="text-gray-400 text-xs mt-1">
              8AM - 10PM
            </p>
          </div>

        </div>

        {/* Form + Map */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Form */}
          <div className="bg-[#151515] rounded-3xl p-5 md:p-8 border border-[#2a2a2a]">

            <h3 className="text-white text-xl font-bold mb-5">
              Send Message
            </h3>

            <form className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[#262626] text-white p-3 rounded-xl outline-none focus:border-[#C89B63] border border-transparent"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#262626] text-white p-3 rounded-xl outline-none focus:border-[#C89B63] border border-transparent"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full bg-[#262626] text-white p-3 rounded-xl outline-none focus:border-[#C89B63] border border-transparent"
              />

              <button
                type="submit"
                className="w-full bg-[#C89B63] text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

          {/* Map */}
          <div className="bg-[#151515] rounded-3xl border border-[#2a2a2a] flex items-center justify-center min-h-[250px] md:min-h-[350px]">

            <div className="text-center px-4">

              <MapPin
                size={40}
                className="mx-auto text-[#C89B63] mb-3"
              />

              <h3 className="text-white text-xl font-bold mb-2">
                BrewHaven Location
              </h3>

              <p className="text-gray-400 text-sm">
                Google Maps Here
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactInfo;