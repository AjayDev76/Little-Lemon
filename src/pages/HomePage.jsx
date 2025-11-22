import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-xl w-full text-center">

        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Little Lemon
        </h1>

        <p className="text-gray-600 mb-8">
          Experience the finest dining with fresh ingredients and delightful flavors.
        </p>

        <Link
          to="/reservation"
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition block"
        >
          Reserve a Table
        </Link>
      </div>
    </div>
  );
}
