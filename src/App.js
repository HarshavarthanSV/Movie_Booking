import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Info from "./components/Info";
import Application from "./components/Application";
import Payment from "./components/Payment";
import Navbar from "./components/Navbar";
function App() {
  return (
 <Router>

      {/* Navbar */}

      <Navbar />

      {/* Routes */}

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/movies"
          element={<Info />}
        />

        <Route
          path="/booking"
          element={<Application />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />

      </Routes>

    </Router>
  );
}

export default App;