import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Navbar />
      <Hero />
      <Categories />
      <Products title="Our Bestselling" />
      <Features />
      <Products title="Latest Arrivals" />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
