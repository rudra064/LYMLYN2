import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import logo from "../assets/LYMLYN.png";

const Navbar = () => {
  return (
    <>
      <header className="flex justify-between items-center px-8 py-3 bg-white shadow-sm">
        <img src={logo} alt="LYMLYN" className="w-12 h-12 cursor-pointer" />
        {/* <h1 className="text-xl font-bold text-[#9E2A2B]">LYMLYN</h1> */}

        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-[#9E2A2B] cursor-pointer">Home</li>
          <li className="hover:text-[#9E2A2B] cursor-pointer">Shop</li>
          <li className="hover:text-[#9E2A2B] cursor-pointer">Products</li>
          <li className="hover:text-[#9E2A2B] cursor-pointer">Trending</li>
        </ul>

        <div className="flex gap-4 text-lg">
          <FiSearch className="cursor-pointer hover:text-[#9E2A2B]" />
          <FiShoppingCart className="cursor-pointer hover:text-[#9E2A2B]" />
          <FiUser className="cursor-pointer hover:text-[#9E2A2B]" />
        </div>
      </header>
    </>
  );
};

export default Navbar;
