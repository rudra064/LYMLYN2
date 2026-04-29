import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    label: "SS 2025",
    tag: "EDITORIAL",
  },
  {
    src: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    label: "LOOKBOOK",
    tag: "EXCLUSIVE",
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    label: "RESORT",
    tag: "NEW IN",
  },
];

const Card = ({ img, index, isActive, onClick, totalCount }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-60, 60], [4, -4]);
  const rotateY = useTransform(x, [-60, 60], [-4, 4]);

  const baseRotations = [-6, 2, -3];
  const basePositions = [
    { top: 0, left: 0 },
    { top: 50, left: 70 },
    { top: 100, left: 140 },
  ];

  return (
    <motion.div
      className="absolute"
      style={{
        top: basePositions[index].top,
        left: basePositions[index].left,
        zIndex: isActive ? 20 : totalCount - index,
      }}
      initial={{ opacity: 0, y: 40, rotate: baseRotations[index] }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: isActive ? 0 : baseRotations[index],
        scale: isActive ? 1.05 : 1,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.04 }}
      onClick={() => onClick(index)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <div
          className={`relative w-[200px] h-[270px] rounded-2xl overflow-hidden transition-all duration-300
          ${
            isActive
              ? "shadow-[0_30px_60px_rgba(0,0,0,0.25)]"
              : "shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
          }`}
        >
          <img
            src={img.src}
            alt={img.label}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isActive ? "scale-105" : ""
            }`}
          />

          {/* Soft overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

          {/* Tag */}
          <div className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-widest text-white bg-white/10 backdrop-blur-md border border-white/20 rounded">
            {img.tag}
          </div>

          {/* Label */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-lg italic font-serif leading-tight">
              {img.label}
            </p>
            <div
              className={`mt-1 h-[1px] bg-white/70 transition-all duration-300 ${
                isActive ? "w-full" : "w-1/3"
              }`}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ImageCollage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="relative w-[420px] h-[380px]">
      {images.map((img, index) => (
        <Card
          key={index}
          img={img}
          index={index}
          isActive={activeIndex === index}
          onClick={handleClick}
          totalCount={images.length}
        />
      ))}
    </div>
  );
};

export default ImageCollage;
