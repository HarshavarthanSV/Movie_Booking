import React from "react";
import "./Payment.css";

function Payment() {

  return (

    <div className="payment-page">

      <div className="payment-box">

        <h1>💳 Payment Page</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("🎉 Payment Successful!");
          }}
        >

          <input
            type="text"
            placeholder="Card Holder Name"
            required
          />

          <input
            type="number"
            placeholder="Card Number"
            required
          />

          <input
            type="text"
            placeholder="Expiry Date"
            required
          />

          <input
            type="password"
            placeholder="CVV"
            required
          />

          <button type="submit">
            Pay Now
          </button>

        </form>

      </div>

    </div>

  );
}

export default Payment;