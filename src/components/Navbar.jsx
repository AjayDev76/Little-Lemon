import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-800">Little Lemon</h1>

      <div className="flex space-x-6 text-gray-700 font-medium">
        <Link to="/">Home</Link>
        <Link to="/reservation">Reservation</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}
