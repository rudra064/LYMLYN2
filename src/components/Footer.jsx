const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-8 md:px-16">
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <h4 className="font-bold mb-4">LYMLYN.</h4>
          <p className="text-gray-400">
            We are designers and developers who create high-quality products.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4">Main Menu</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Shop</li>
            <li>Products</li>
            <li>Trending</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Opening Hours</h4>
          <p className="text-gray-400">Mon - Fri: 10AM - 6PM</p>
          <p className="text-gray-400">Saturday: 11AM - 5PM</p>
          <p className="text-gray-400">Sunday: Closed</p>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        © 2026 LYMLYN. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
