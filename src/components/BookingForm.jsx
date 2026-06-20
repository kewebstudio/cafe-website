import { useState } from "react";

const BookingForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);

    e.target.reset();
  };

  return (
    <section
      id="booking"
      className="bg-[#111] py-20 px-5 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-[#C89B63] uppercase tracking-[4px] text-sm">
            Reserve Your Spot
          </p>

          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Book A Table
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Reserve your favorite table and enjoy handcrafted coffee,
            artisan bakery delights, and a cozy BrewHaven experience.
          </p>
        </div>

        {submitted && (
          <div className="bg-green-600 text-white text-center py-4 rounded-2xl mb-8">
            🎉 Table Reserved Successfully!
          </div>
        )}

        <div className="bg-[#1a1a1a] rounded-3xl p-6 md:p-10 border border-[#2a2a2a]">

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6"
          >

            <div>
              <label className="block text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                required
                placeholder="Enter phone number"
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Date
              </label>

              <input
                type="date"
                required
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Time
              </label>

              <input
                type="time"
                required
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Guests
              </label>

              <select
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              >
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
                <option>5 People</option>
                <option>6+ People</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Seating Preference
              </label>

              <select
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none"
              >
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>Window Seat</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2">
                Special Request
              </label>

              <textarea
                rows="5"
                placeholder="Any special request?"
                className="w-full bg-[#262626] text-white p-4 rounded-xl border border-transparent focus:border-[#C89B63] outline-none resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-[#C89B63] text-black font-semibold py-4 rounded-xl hover:scale-[1.02] transition duration-300"
              >
                Reserve Table
              </button>
            </div>

          </form>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;