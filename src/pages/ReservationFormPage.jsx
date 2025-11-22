import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ReservationFormPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    guests: "",
    email: "",
    phone: "",
    note: "",
    accepted: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    let temp = {};

    if (!formData.name.trim()) temp.name = "Name is required";
    if (!formData.guests) temp.guests = "Number of guests is required";
    if (!formData.email.trim()) temp.email = "Email is required";
    if (!formData.phone.trim()) temp.phone = "Phone number is required";
    if (!formData.accepted) temp.accepted = "Please accept the terms";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    navigate("/success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 max-w-xl w-full space-y-6"
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Reservation Form
        </h2>

        {/* Name */}
        <div>
          <label className="block font-semibold mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-400 outline-none"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* Guests */}
        <div>
          <label className="block font-semibold mb-1">Number of Guests</label>
          <input
            type="number"
            name="guests"
            className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-400 outline-none"
            value={formData.guests}
            onChange={handleChange}
          />
          {errors.guests && <p className="text-red-500 text-sm">{errors.guests}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-400 outline-none"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block font-semibold mb-1">Phone</label>
          <input
            type="tel"
            name="phone"
            className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-400 outline-none"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
        </div>

        {/* Note */}
        <div>
          <label className="block font-semibold mb-1">Notes (optional)</label>
          <textarea
            name="note"
            className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-400 outline-none"
            rows={3}
            value={formData.note}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Checkbox */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="accepted"
            checked={formData.accepted}
            onChange={handleChange}
            className="h-5 w-5"
          />
          <span className="text-gray-700">I agree to the reservation policy</span>
        </div>
        {errors.accepted && <p className="text-red-500 text-sm">{errors.accepted}</p>}

        {/* Submit Button */}
        <button
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-xl shadow-md transition"
          type="submit"
        >
          Confirm Reservation
        </button>
      </form>
    </div>
  );
}
