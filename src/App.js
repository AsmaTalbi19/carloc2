import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Reservation from "./pages/Reservation";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";

/* ✅ AJOUT */
import Admin from "./pages/Admin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/reservation" element={<Reservation />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/confirmation" element={<Confirmation />} />

      {/* ✅ AJOUT */}
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;