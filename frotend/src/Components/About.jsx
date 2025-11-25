import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="heading1">About Us</h1>

      <p className="para">
        Welcome to <strong>FreshMart</strong>, your trusted online grocery store!
        We bring fresh, high-quality groceries right to your home — fast,
        convenient, and affordable.
      </p>

      <h2 className="heading2">What We Offer</h2>
      <ul className="list">
        <li>Fresh Fruits & Vegetables</li>
        <li>Dairy, Bakery & Frozen Items</li>
        <li>Snacks & Beverages</li>
        <li>Home & Personal Care Products</li>
        <li>Daily Essentials</li>
      </ul>

      <h2 className="heading2">Why Choose Us?</h2>
      <ul className="list">
        <li>Fresh & Quality-Assured Products</li>
        <li>Fast & Reliable Delivery</li>
        <li>Affordable Prices & Exclusive Deals</li>
        <li>Easy Returns & 24/7 Customer Support</li>
        <li>Secure Online Payments</li>
      </ul>
    </div>
  );
};

export default About;
