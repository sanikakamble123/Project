// frontend/src/Book.jsx
import React, { useState } from "react";
import "./Book.css";

const Book = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    destination: "",
    booking_date: "",
    special_request: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:7000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        window.location.href = "http://localhost:7000/all-bookings"; // redirect
      }
    } catch (err) {
      console.error("Submit booking error:", err);
    }
  };

  return (
    <div className="book-page">
      <div className="book-container">
        <h2>Book Your Slot</h2>
        <form className="book-form" onSubmit={handleSubmit}>
          <input name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Full Name" required />
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
          <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
          <input name="destination" value={formData.destination} onChange={handleChange} placeholder="Destination" required />
          <input type="date" name="booking_date" value={formData.booking_date} onChange={handleChange} required />
          <input name="special_request" value={formData.special_request} onChange={handleChange} placeholder="Special Request" />
          <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" />
          <button type="submit">Book Now</button>
        </form>
      </div>
    </div>
  );
};

export default Book;
