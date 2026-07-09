import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  return (

    <div className="navbar">

      {/* Logo */}

      <h1 className="logo">
        🎬 MovieBooking
      </h1>

      {/* Navigation Links */}

      <ul className="nav-links">

        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/movies">
            Movies
          </Link>
        </li>

        <li>
          <Link to="/booking">
            Booking
          </Link>
        </li>

        
        <li>
          <Link to="/payment">
            Payment
          </Link>
        </li>

      </ul>

    </div>

  );
}

export default Navbar;