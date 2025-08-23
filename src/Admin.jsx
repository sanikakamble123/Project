import React, { useState, useEffect } from "react";
import "./Book.css";

const Book = () => {
  console.log("Book component rendered"); 
  const [formData, setFormData] = useState({
    
    name: "",
    email: "",
    phone: "",
    destination:"",
    date: "",
    message: "",
  });

  const [bookings, setBookings] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Fetch all bookings from backend
  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/bookings");
      const data = await res.json();
      console.log("Fetched bookings:", data);
      setBookings(data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Submitting form:", formData);

    try {
      const res = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Response from backend:", data);

      if (data.success) {
        alert("Booking successful!");
        setFormData({ name: "", email: "", phone: "", destination:"",date: "", message: "" });
        fetchBookings(); // Refresh bookings list
      } else {
        alert("Booking failed. Please try again.");
      }
    } catch (err) {
      console.error("Submit booking error:", err);
      alert("Error submitting booking. Check console.");
    }
  };

  // Fetch bookings when component mounts
  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="book-page">
      <div className="book-container">
        <h2>Book Your Slot</h2>
        <form className="book-form" onSubmit={handleSubmit}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
          />
          <button type="submit">Book Now</button>
        </form>

        <h3>All Bookings</h3>
        <div className="bookings-list">
          {bookings.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            bookings.map((b) => (
              <div key={b.id} className="booking-card">
                <p><strong>Name:</strong> {b.name}</p>
                <p><strong>Email:</strong> {b.email}</p>
                <p><strong>Phone:</strong> {b.phone}</p>
                <p><strong>Date:</strong> {b.date}</p>
                <p><strong>Message:</strong> {b.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Book;
