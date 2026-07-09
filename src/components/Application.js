// Application.js

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Application.css";

function Application() {

  // 200 Seats Generate
  const seats = [];

  for(let i = 1; i <= 198; i++){

    seats.push("S" + i);

  }

  // Selected Seats
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Show Timing
  const [timing, setTiming] = useState("");

  // Seat Selection
  const handleSeatSelect = (seat) => {

    if(selectedSeats.includes(seat)){

      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );

    }

    else{

      setSelectedSeats([
        ...selectedSeats,
        seat
      ]);

    }

  };

  return (

    <div className="booking-page">

      <div className="booking-box">

        <h1>🎟 Movie Ticket Booking</h1>

        {/* Show Timing */}

        <h2>Select Show Timing ⏰</h2>

        <select
          className="timing-select"
          value={timing}
          onChange={(e) => setTiming(e.target.value)}
        >

          <option value="">
            Select Timing
          </option>

          <option>
            10:00 AM
          </option>

          <option>
            1:00 PM
          </option>

          <option>
            4:00 PM
          </option>

          <option>
            7:00 PM
          </option>

          <option>
            10:00 PM
          </option>

        </select>

        {/* Seats */}

        <h2>Select Seats 💺</h2>

        <div className="seat-container">

          {
            seats.map((seat) => (

              <button
                key={seat}

                className={
                  selectedSeats.includes(seat)
                  ? "seat selected"
                  : "seat"
                }

                onClick={() => handleSeatSelect(seat)}
              >

                {seat}

              </button>

            ))
          }

        </div>

        {/* Selected Seats */}

        <h3>

          Selected Seats :

          {
            selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : " None"
          }

        </h3>

        {/* Timing */}

        <h3>

          Show Timing :

          {
            timing || " Not Selected"
          }

        </h3>

        {/* Total */}

        <h2>

          Total Amount :

          ₹ {selectedSeats.length * 189.30}

        </h2>

        {/* Payment */}

        <Link to="/payment">

          <button className="book-btn">

            Proceed To Payment

          </button>

        </Link>

      </div>

    </div>

  );
}

export default Application;