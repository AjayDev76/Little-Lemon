import { useState } from "react";

export default function DateSelector() {
  const dates = [
    { day: "Sun", date: 30 },
    { day: "Mon", date: 31 },
    { day: "Tue", date: 1 },
    { day: "Wed", date: 2 },
    { day: "Thu", date: 3 },
    { day: "Fri", date: 4 },
    { day: "Sat", date: 5 },
  ];

  const [selected, setSelected] = useState(0);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {dates.map((item, index) => (
        <div
          key={index}
          onClick={() => setSelected(index)}
          className={`min-w-[60px] text-center px-3 py-2 rounded-xl cursor-pointer ${
            selected === index
              ? "bg-[#495E57] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          <p className="text-sm">{item.day}</p>
          <p className="font-bold">{item.date}</p>
        </div>
      ))}
    </div>
  );
}
