import React from "react";
import { Link } from "react-router-dom";
import "./Thank.css";

const ThankYou = () => {
  return (
    <div className="thankyou-container">
      <h1>🎉 Thank You for Your Order!</h1>
      <p>Your order has been placed successfully.</p>
      <Link to="/shopnow" className="continue-btn">Continue Shopping</Link>
    </div>
  );
};

export default ThankYou;
