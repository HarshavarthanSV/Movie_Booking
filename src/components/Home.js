// Home.js

import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  return (

    <div className="home">

      <div className="banner">

        <h1>Book Movie Tickets Online 🎥</h1>

        <p>
          Watch latest movies in your favourite theaters
        </p>

        <Link to="/movies">
          <button className="home-btn">
            Explore Movies
          </button>
        </Link>

      </div>

      <div className="features">

        <div className="card">
          <h2>🍿 Latest Movies</h2>
          <p>Watch trending movies instantly</p>
        </div>

        <div className="card">
          <h2>🎟 Fast Booking</h2>
          <p>Easy and secure booking</p>
        </div>

        <div className="card">
          <h2>💺 Select Seats</h2>
          <p>Choose your favourite seats</p>
        </div>

      </div>

    </div>

  );
}

export default Home;