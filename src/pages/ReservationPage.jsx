import DateSelector from "../components/DateSelector";
import TimeSelector from "../components/TimeSelector";
import TableGrid from "../components/TableGrid";
import { Link } from "react-router-dom";

export default function ReservationPage() {
  return (
    <div className="px-5 py-5">
      <h2 className="text-lg font-semibold mb-3">Date</h2>

      <DateSelector />
      <TimeSelector />

      <h3 className="mt-5 text-center font-medium text-gray-700">
        Please Select a available Table
      </h3>

      <TableGrid />

      <Link to="/form">
        <button className="w-full mt-6 bg-[#F4CE14] text-black py-3 rounded-xl font-semibold">
          Continue
        </button>
      </Link>
    </div>
  );
}
