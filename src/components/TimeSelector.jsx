import { useState } from "react";

export default function TimeSelector() {
  const times = ["9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

  const [selected, setSelected] = useState(null);

  return (
    <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
      {times.map((time, index) => (
        <button
          key={index}
          onClick={() => setSelected(index)}
          className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap ${
            selected === index
              ? "bg-[#495E57] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {time}
        </button>
      ))}
    </div>
  );
}
