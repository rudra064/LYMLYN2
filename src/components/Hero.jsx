import { motion } from "framer-motion";
import ImageCollage from "./ImageCollage";

const Hero = () => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-24 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#9E2A2B]/10 rounded-full blur-[120px]" />

      {/* Left Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-xl text-center md:text-left z-10"
      >
        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-lg uppercase tracking-[4px] font-medium"
        >
          Stylish & Trendy
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-extrabold text-[#9E2A2B] mt-4 leading-tight"
        >
          Men's Clothing
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-gray-600 mt-6 text-lg leading-relaxed"
        >
          Explore our newest selection showcasing contemporary and fashionable
          designs crafted for modern men.
        </motion.p>

        <motion.button
          variants={itemVariants}
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 20px 40px rgba(0,0,0,0.25)",
          }}
          whileTap={{ scale: 0.96 }}
          className="mt-8 bg-black text-white px-12 py-4 transition-all duration-300 cursor-pointer"
        >
          Shop Now
        </motion.button>
      </motion.div>

      {/* Right Collage */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 md:mt-0 z-10"
      >
        <ImageCollage />
      </motion.div>
    </section>
  );
};

export default Hero;
