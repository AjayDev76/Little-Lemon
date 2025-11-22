import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ReservationPage from "./pages/ReservationPage";
import ReservationFormPage from "./pages/ReservationFormPage";
import ReservationConfirmationPage from "./pages/ReservationConfirmationPage";
import SuccessPage from "./pages/SuccessPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/form" element={<ReservationFormPage />} />
        <Route path="/confirmation" element={<ReservationConfirmationPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </>
  );
}
