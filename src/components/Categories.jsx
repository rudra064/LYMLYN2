import { motion } from "framer-motion";

const categories = [
  {
    subtitle: "For Him",
    title: "Polo",
    image:
      "https://t3.ftcdn.net/jpg/05/97/94/02/360_F_597940292_dmaVD664ccNHMDJqi0Wv0SCSexklLyhO.jpg",
  },
  {
    subtitle: "Classic",
    title: "Regular Crew Neck",
    image:
      "https://t3.ftcdn.net/jpg/05/97/94/02/360_F_597940292_dmaVD664ccNHMDJqi0Wv0SCSexklLyhO.jpg",
  },
  {
    subtitle: "Trending",
    title: "Oversize",
    image:
      "https://t3.ftcdn.net/jpg/05/97/94/02/360_F_597940292_dmaVD664ccNHMDJqi0Wv0SCSexklLyhO.jpg",
  },
];

const Categories = () => {
  return (
    <section className="px-8 md:px-20 py-16">
      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="relative h-[260px] rounded-xl overflow-hidden group cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-500" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8">
              <p className="text-gray-600 text-sm uppercase tracking-widest font-medium">
                {item.subtitle}
              </p>

              <h3 className="text-3xl font-semibold mt-2 text-gray-100">
                {item.title}
              </h3>

              <span className="mt-6 text-sm font-medium tracking-wide relative w-fit">
                VIEW COLLECTION
                <span className="block h-[2px] bg-[#9E2A2B] mt-1 w-10 group-hover:w-full transition-all duration-500"></span>
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
