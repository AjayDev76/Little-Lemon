export default function MenuCategories() {
  return (
    <div className="px-6 mt-6">
      <h3 className="text-lg font-bold mb-3">ORDER FOR DELIVERY!</h3>
      
      <div className="flex gap-3 overflow-x-auto">
        {["Lunch", "Mains", "Desserts", "A La Carte"].map((cat) => (
          <button
            key={cat}
            className="px-4 py-2 bg-gray-200 rounded-full text-sm font-medium whitespace-nowrap"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
