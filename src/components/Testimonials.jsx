import { Quote } from "lucide-react";
import { reviewsData, reviewStats } from "../data/reviewsData";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-[#0f0f0f] py-20 px-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-[#C89B63] uppercase tracking-[4px] text-xs md:text-sm">
            Customer Reviews
          </p>

          <h2 className="text-white text-3xl md:text-5xl font-bold mt-4">
            What Our Customers Say
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hear from the coffee lovers, food enthusiasts,
            and professionals who enjoy BrewHaven every day.
          </p>

        </div>

        {/* Reviews */}
        <div className="grid grid-cols-2 gap-4 md:gap-8">

          {reviewsData.map((item) => (
            <div
              key={item.id}
              className="bg-[#181818] border border-[#2a2a2a] rounded-2xl md:rounded-3xl p-4 md:p-8 hover:border-[#C89B63] hover:-translate-y-1 md:hover:-translate-y-2 transition-all duration-300"
            >

              <Quote
                size={24}
                className="text-[#C89B63] mb-3 md:mb-5 md:w-10 md:h-10"
              />

              <div className="text-[#C89B63] text-sm md:text-2xl mb-3">
                {"★".repeat(item.rating)}
              </div>

              <p className="text-gray-300 text-xs md:text-lg leading-relaxed mb-4 md:mb-8">
                "{item.review}"
              </p>

              <div className="border-t border-[#2a2a2a] pt-3 md:pt-5">

                <h3 className="text-white font-semibold text-sm md:text-xl">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-xs md:text-base">
                  {item.role}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">

          <div className="bg-[#181818] rounded-2xl md:rounded-3xl p-4 md:p-8 text-center">
            <h3 className="text-[#C89B63] text-2xl md:text-4xl font-bold">
              {reviewStats.customers}
            </h3>

            <p className="text-gray-400 text-xs md:text-base mt-2">
              Happy Customers
            </p>
          </div>

          <div className="bg-[#181818] rounded-2xl md:rounded-3xl p-4 md:p-8 text-center">
            <h3 className="text-[#C89B63] text-2xl md:text-4xl font-bold">
              {reviewStats.rating}
            </h3>

            <p className="text-gray-400 text-xs md:text-base mt-2">
              Average Rating
            </p>
          </div>

          <div className="bg-[#181818] rounded-2xl md:rounded-3xl p-4 md:p-8 text-center">
            <h3 className="text-[#C89B63] text-2xl md:text-4xl font-bold">
              {reviewStats.coffees}
            </h3>

            <p className="text-gray-400 text-xs md:text-base mt-2">
              Signature Coffees
            </p>
          </div>

          <div className="bg-[#181818] rounded-2xl md:rounded-3xl p-4 md:p-8 text-center">
            <h3 className="text-[#C89B63] text-2xl md:text-4xl font-bold">
              {reviewStats.openDays}
            </h3>

            <p className="text-gray-400 text-xs md:text-base mt-2">
              Open Weekly
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;