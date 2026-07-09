// Info.js

import React from "react";
import { Link } from "react-router-dom";
import "./Info.css";

function Info() {

  return (

    <div className="movies-page">

      <h1>Now Showing Movies 🎬</h1>

      <div className="movies-container">

        {/* Movie 1 */}

        <div className="movie-card">

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOwlcAlC9UIhKNyJ3BhfQLvcSpaMnzWEcZ4g&s"
            alt="Leo"
          />

          <h2>LEO</h2>

          <p>⭐ 8.5/10</p>

          <p>AGS Cinemas</p>

          <Link to="/booking">
            <button>Book Now</button>
          </Link>

        </div>

        {/* Movie 2 */}

        <div className="movie-card">

          <img
            src="https://assets-in.bmscdn.com/discovery-catalog/events/et00401441-bdhprwznyv-landscape.jpg"
            alt="GOAT"
          />

          <h2>GOAT</h2>

          <p>⭐ 8.2/10</p>

          <p>PVR Cinemas</p>

          <Link to="/booking">
            <button>Book Now</button>
          </Link>

        </div>

        {/* Movie 3 */}

        <div className="movie-card">

          <img
            src="https://m.media-amazon.com/images/S/pv-target-images/e40e50510afe106bb1c3d0d38451db12f800c66c80432c6d9a5ce260e9b0d6e1._SX1080_FMjpg_.jpg"
            alt="Jailer"
          />

          <h2>JAILER</h2>

          <p>⭐ 9.0/10</p>

          <p>INOX</p>

          <Link to="/booking">
            <button>Book Now</button>
          </Link>

        </div>

      </div>

    </div>

  );
}


export default Info;