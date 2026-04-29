import { motion } from "framer-motion";
import {
  FiFeather,
  FiDroplet,
  FiShield,
  FiSun,
  FiRefreshCw,
  FiHeart,
} from "react-icons/fi";
import TShirt from "../assets/Features.png";

const leftFeatures = [
  {
    title: "Ultra Soft Fabric",
    desc: "Premium combed cotton for maximum comfort.",
    icon: <FiFeather />,
  },
  {
    title: "Sweat Resistant",
    desc: "Moisture-wicking breathable material.",
    icon: <FiDroplet />,
  },
  {
    title: "Fade Protection",
    desc: "Color stays vibrant after multiple washes.",
    icon: <FiSun />,
  },
];

const rightFeatures = [
  {
    title: "Perfect Fit",
    desc: "Tailored modern slim silhouette.",
    icon: <FiShield />,
  },
  {
    title: "Stretch Comfort",
    desc: "Flexible movement with soft elasticity.",
    icon: <FiRefreshCw />,
  },
  {
    title: "Skin Friendly",
    desc: "Hypoallergenic and irritation-free fabric.",
    icon: <FiHeart />,
  },
];

const FeatureItem = ({ item, align = "left" }) => (
  <motion.div
    initial={{ opacity: 0, x: align === "left" ? -40 : 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className={`flex items-start gap-5 ${
      align === "right" ? "flex-row-reverse text-right" : ""
    }`}
  >
    {/* Icon Circle */}
    <div className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-[#9E2A2B] text-[#9E2A2B] text-xl">
      {item.icon}
    </div>

    {/* Text */}
    <div>
      <h4 className="text-lg font-semibold">{item.title}</h4>
      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
    </div>
  </motion.div>
);

const Features = () => {
  return (
    <section className="py-28 px-6 md:px-16 bg-gray-100">
      {/* Heading */}
      <h2 className="text-center text-4xl font-semibold mb-20">
        Explore The Features
      </h2>

      <div className="grid md:grid-cols-3 items-center gap-16">
        {/* Left Features */}
        <div className="space-y-12">
          {leftFeatures.map((item, i) => (
            <FeatureItem key={i} item={item} align="left" />
          ))}
        </div>

        {/* Center 3D T-Shirt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.img
            src={TShirt}
            alt="T-shirt"
            className="w-[400px] drop-shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformStyle: "preserve-3d" }}
          />
        </motion.div>

        {/* Right Features */}
        <div className="space-y-12">
          {rightFeatures.map((item, i) => (
            <FeatureItem key={i} item={item} align="right" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
