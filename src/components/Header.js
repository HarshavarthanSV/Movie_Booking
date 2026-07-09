// Header.js

import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Movies from "./Info";
import Booking from "./Application";
import Payment from "./Payment";

import "./Header.css";

function Header() {

  return (

    <BrowserRouter>

      <div className="navbar">

        <h1 className="logo">🎬 BookMyMovie</h1>

        <ul>

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/movies">Movies</Link>
          </li>

          <li>
            <Link to="/booking">Book Tickets</Link>
          </li>
          
          <li>
            <Link to="/payment">Payment</Link>
          </li>

        </ul>

      </div>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/movies" element={<Movies />} />

        <Route path="/booking" element={<Booking />} />

        <Route path="/payment" element={<Payment />} />
      </Routes>

    </BrowserRouter>

  );
}

export default Header;