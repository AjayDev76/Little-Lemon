export default function HeroSection() {
  return (
    <section className="bg-[#495E57] text-white px-6 py-8 rounded-b-3xl">
      <div className="flex justify-between items-start">
        
        {/* LEFT TEXT */}
        <div>
          <h1 className="text-3xl font-bold">Little Lemon</h1>
          <h2 className="text-xl mt-1">Sydney</h2>

          <p className="mt-3 w-64 text-sm leading-relaxed">
            We are a family owned Mediterranean restaurant, focused on 
            traditional recipes served with a modern twist.
          </p>

          <button className="bg-[#F4CE14] text-black px-5 py-2 rounded-xl mt-5 font-semibold">
            Reserve a table
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <img 
          src="/hero-food.png" 
          alt="Dish"
          className="w-32 h-32 object-cover rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
