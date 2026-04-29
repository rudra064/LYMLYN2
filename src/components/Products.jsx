import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import { useRef } from "react";

const products = [
  {
    id: 1,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNQwJCTqPPHrw87C2d6jIBKPn6neG8Ei4BtmYNgXWh7ddlKmYluZyVB67_G_ALHo6e5fYMtd0qZRe7UOjg3qtkhdPBbNDF1ceGrRwUO4sikpzVP-4bxoiMmVmg1USdCYT8Q_GEb3mC_S1BlNfN6ijNRMg=w800-h1200-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 2,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNs3ZXfBjEyMnVNWlkp0t7wP-dcFFQVTvJVYy9oa2zNpPDnWXiSi85hCp8nvgko_iS_-fSioMgeQqGEihcxTW07KZ3KC8kqqvO6izpQoiB4wPji0HedYANe8v-NNlrYmymWrf8PwG7bWzQh9FczdG8kfw=w1224-h923-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 3,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 1,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNQwJCTqPPHrw87C2d6jIBKPn6neG8Ei4BtmYNgXWh7ddlKmYluZyVB67_G_ALHo6e5fYMtd0qZRe7UOjg3qtkhdPBbNDF1ceGrRwUO4sikpzVP-4bxoiMmVmg1USdCYT8Q_GEb3mC_S1BlNfN6ijNRMg=w800-h1200-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 2,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNs3ZXfBjEyMnVNWlkp0t7wP-dcFFQVTvJVYy9oa2zNpPDnWXiSi85hCp8nvgko_iS_-fSioMgeQqGEihcxTW07KZ3KC8kqqvO6izpQoiB4wPji0HedYANe8v-NNlrYmymWrf8PwG7bWzQh9FczdG8kfw=w1224-h923-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 3,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 1,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNQwJCTqPPHrw87C2d6jIBKPn6neG8Ei4BtmYNgXWh7ddlKmYluZyVB67_G_ALHo6e5fYMtd0qZRe7UOjg3qtkhdPBbNDF1ceGrRwUO4sikpzVP-4bxoiMmVmg1USdCYT8Q_GEb3mC_S1BlNfN6ijNRMg=w800-h1200-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 2,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://lh3.googleusercontent.com/pw/AP1GczNs3ZXfBjEyMnVNWlkp0t7wP-dcFFQVTvJVYy9oa2zNpPDnWXiSi85hCp8nvgko_iS_-fSioMgeQqGEihcxTW07KZ3KC8kqqvO6izpQoiB4wPji0HedYANe8v-NNlrYmymWrf8PwG7bWzQh9FczdG8kfw=w1224-h923-s-no-gm?authuser=0",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
  {
    id: 3,
    brand: "Lymlyn",
    name: "Aopo Designs Woolrich Klettersack Backpack",
    price: "₹1000.00",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    variants: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=100&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&q=80",
    ],
  },
];

const Products = ({ title }) => {
  const swiperRef = useRef(null);

  const ProductCard = ({ product }) => (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button className="bg-white cursor-pointer text-black px-5 py-2 flex items-center gap-2 text-sm font-medium hover:bg-black hover:text-white transition">
            <FiShoppingBag />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-[#9E2A2B] text-sm font-medium">
            {product.brand}
          </span>

          <div className="flex gap-1 text-yellow-400 text-sm">
            {Array.from({ length: product.rating }).map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
        </div>

        <h4 className="mt-4 text-lg font-medium leading-snug">
          {product.name}
        </h4>

        <p className="text-[#9E2A2B] font-semibold text-lg mt-3">
          {product.price}
        </p>
      </div>
    </motion.div>
  );

  return (
    <section className="px-8 md:px-20 py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
        {title}
      </h2>
      <div className="relative w-full">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="pb-10"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* PREV */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute z-20 left-0 top-1/2 -translate-y-1/2 -translate-x-6
    w-14 h-14 rounded-full cursor-pointer
    bg-white/80 backdrop-blur-md
    shadow-lg hover:shadow-xl
    flex items-center justify-center
    transition-all duration-300 hover:scale-105"
        >
          <FaChevronLeft className="text-gray-700" />
        </button>

        {/* NEXT */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute z-20 right-0 top-1/2 -translate-y-1/2 translate-x-6
    w-14 h-14 rounded-full cursor-pointer
    bg-white/80 backdrop-blur-md
    shadow-lg hover:shadow-xl
    flex items-center justify-center
    transition-all duration-300 hover:scale-105"
        >
          <FaChevronRight className="text-gray-700" />
        </button>
      </div>
    </section>
  );
};

export default Products;
