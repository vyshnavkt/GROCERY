import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">

      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        Have questions? We’re here to help! Reach out anytime.
      </p>

      <div className="contact-content">

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        {/* Contact Details */}
        <div className="contact-info">
          <h2>Our Store Info</h2>

          <p>📍 <strong>FreshMart Grocery</strong></p>
          <p>123 Green Street, Kochi, Kerala</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@freshmart.com</p>

          <h3>Working Hours</h3>
          <p>Mon - Sat: 8 AM – 10 PM</p>
          <p>Sun: 9 AM – 8 PM</p>

          {/* Map */}
          <iframe
            className="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.310743463927!2d76.29988441459488!3d10.026383692831372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d70ad9f4ef3%3A0x5f0db7e6085bc3!2sKochi!5e0!3m2!1sen!2sin!4v1621234567890"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Contact;
