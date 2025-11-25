import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-container">
      <h1 className="services-heading">Our Services</h1>
      <p className="services-subtitle">
        We provide fast, reliable, and affordable grocery services to make your
        shopping easier.
      </p>

      <div className="services-grid">

        <div className="service-card">
          <img src="https://cdn-icons-png.flaticon.com/512/3208/3208750.png" alt="Delivery" />
          <h3>Fast Delivery</h3>
          <p>Get your groceries delivered within hours, fresh & on time.</p>
        </div>

        <div className="service-card">
          <img src="https://cdn-icons-png.flaticon.com/512/3600/3600929.png" alt="Quality" />
          <h3>Quality Products</h3>
          <p>We provide clean, fresh, and quality-checked grocery items.</p>
        </div>

        <div className="service-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2965/2965567.png" alt="Support" />
          <h3>24/7 Support</h3>
          <p>Our customer service team is here for you anytime.</p>
        </div>

        <div className="service-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2913/2913465.png" alt="Payment" />
          <h3>Secure Payments</h3>
          <p>Your payment is secure with advanced encryption.</p>
        </div>

      </div>
    </div>
  );
};

export default Services;
