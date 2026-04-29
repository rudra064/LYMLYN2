import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Amber Laha",
    title: "Trustworthy and powerful",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    review:
      "Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding and experts on their fields!",
  },
  {
    id: 2,
    name: "Daniel Morris",
    title: "Excellent quality",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    review:
      "Amazing collection and outstanding quality. The customer support was incredibly responsive and professional.",
  },
  {
    id: 3,
    name: "Sophia Grant",
    title: "Highly recommended",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    review:
      "Elegant design, smooth experience, and truly premium service. Would definitely recommend!",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-18 px-6 md:px-16 bg-gray-100 overflow-hidden">
      <h2 className="text-center text-3xl font-semibold pb-16">
        What Our Clients Say
      </h2>
      {/* Soft Decorative Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#9E2A2B_0%,_transparent_60%)]" />

      <div className="relative max-w-3xl mx-auto text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonials[index].id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* Avatar */}
            <img
              src={testimonials[index].image}
              alt={testimonials[index].name}
              className="w-24 h-24 mx-auto rounded-full object-cover shadow-lg"
            />

            {/* Title */}
            <h3 className="text-3xl md:text-4xl font-semibold mt-8">
              {testimonials[index].title}
            </h3>

            {/* Review */}
            <p className="text-gray-600 mt-6 leading-relaxed text-lg">
              {testimonials[index].review}
            </p>

            {/* Quote Icon */}
            <div className="flex justify-center mt-10 text-3xl text-gray-400">
              <FaQuoteRight />
            </div>

            {/* Name */}
            <p className="mt-6 text-sm tracking-[0.4em] uppercase text-gray-700 font-medium">
              {testimonials[index].name}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === i ? "w-8 bg-gray-700" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
