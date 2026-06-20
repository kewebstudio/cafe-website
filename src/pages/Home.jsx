import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Specials from "../components/Specials";
import Gallery from "../components/Gallery";
import MenuCard from "../components/MenuCard";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";
import Booking from "../components/BookingForm"
import Testimonials from "../components/Testimonials"

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Specials />
      <Gallery />
      <MenuCard />
      <ContactInfo />
      <Footer />
      <Booking />
      <Testimonials />
    </>
  );
};

export default Home;