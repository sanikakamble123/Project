import React, { useState } from "react";
import "./Book.css";

const Book = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    people: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking submitted successfully!");
    console.log(formData);
    // Here you can send the data to your backend API
  };

  return (
    <div className="book-form-container">
      
      <h2>Book Your Trip Now</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="people"
          placeholder="Number of People"
          value={formData.people}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Special Requests"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default Book;
