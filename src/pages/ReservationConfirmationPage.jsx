import { useLocation, useNavigate } from "react-router-dom";

export default function ReservationConfirmationPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // If no reservation data, redirect back
  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-700 mb-4">
            No reservation found!
          </p>
          <button
            onClick={() => navigate("/reservation")}
            className="bg-blue-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const {
    name,
    date,
    time,
    guests,
    email,
    phone,
    note,
  } = state;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-lg p-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Reservation Confirmation
        </h1>

        {/* Summary Card */}
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-2xl border">
            <p className="text-gray-700">
              <span className="font-semibold">Name:</span> {name}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Date:</span> {date}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Time:</span> {time}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Guests:</span> {guests}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Email:</span> {email}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Phone:</span> {phone}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Special Note:</span>{" "}
              {note ? note : "No notes"}
            </p>
          </div>
        </div>

        {/* Proceed Button */}
        <button
          onClick={() => navigate("/checkout", { state })}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
