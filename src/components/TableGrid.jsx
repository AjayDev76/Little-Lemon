export default function TableGrid() {
  // Example availability — red means unavailable
  const tableData = [
    { id: 1, status: "green" },
    { id: 2, status: "green" },
    { id: 3, status: "green" },
    { id: 4, status: "red" },
    { id: 5, status: "green" },
    { id: 6, status: "red" },
    { id: 7, status: "green" },
    { id: 8, status: "green" },
    { id: 9, status: "red" },
    { id: 10, status: "green" },
    { id: 11, status: "green" },
    { id: 12, status: "green" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mt-4 px-6">
      {tableData.map((table) => (
        <div
          key={table.id}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-semibold 
            ${table.status === "green" ? "bg-green-500" : "bg-red-500"} 
            text-white`}
        >
          Table {table.id}
        </div>
      ))}
    </div>
  );
}
