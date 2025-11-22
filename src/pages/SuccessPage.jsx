import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">

        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="h-12 w-12 text-green-600"
              fill="none"
              strokeWidth="2"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Reservation Confirmed!
        </h1>

        <p className="text-gray-600 mb-8">
          Thank you for completing your reservation.
          A confirmation email has been sent to you.
        </p>

        <Link
          to="/"
          className="block w-full bg-yellow-500 hover:bg-yellow-600 transition text-white font-semibold py-3 rounded-xl shadow-md"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
