const Newsletter = () => {
  return (
    <section className="bg-gray-100 py-16 text-center">
      <h3 className="text-4xl font-semibold mb-6">
        Ten Percent Member Discount
      </h3>

      <div className="flex justify-center gap-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-3 border rounded w-64"
        />
        <button className="bg-black text-white px-6 py-3 hover:bg-gray-800">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
