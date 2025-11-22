const foods = [
  {
    name: "Greek Salad",
    price: "$12.99",
    desc: "The famous greek salad of crispy lettuce, peppers, olives and our...",
    image: "/food1.png"
  },
  {
    name: "Bruschetta",
    price: "$7.99",
    desc: "Our Bruschetta is made from grilled bread that has been sme...",
    image: "/food2.png"
  },
  {
    name: "Grilled Fish",
    price: "$20.00",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    image: "/food3.png"
  }
];

export default function MenuList() {
  return (
    <div className="px-6 mt-6">
      {foods.map((item) => (
        <div 
          key={item.name} 
          className="bg-white p-4 rounded-xl shadow-sm mb-4 flex justify-between items-start"
        >
          <div className="w-2/3">
            <h4 className="font-bold text-lg">{item.name}</h4>
            <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
            <p className="text-black font-semibold mt-2">{item.price}</p>
          </div>

          <img 
            src={item.image} 
            alt={item.name}
            className="w-24 h-24 object-cover rounded-lg"
          />
        </div>
      ))}
    </div>
  );
}
