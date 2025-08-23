// backend/server.js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Parse form data if needed

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",           // <-- your MySQL password
  database: "booking_system"
});

db.connect(err => {
  if (err) return console.error("Database connection failed:", err);
  console.log("Database connected");
});

// Test route
app.get("/", (req, res) => res.send("Booking backend running"));

// POST a new booking
app.post("/bookings", (req, res) => {
  const { full_name, email, phone, destination, booking_date, special_request, message } = req.body;

  db.query(
    "INSERT INTO bookings (full_name, email, phone, destination, booking_date, special_request, message) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [full_name, email, phone, destination, booking_date, special_request, message],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});


app.get("/all-bookings", (req, res) => {
  db.query("SELECT * FROM bookings ORDER BY id DESC", (err, rows) => {
    if (err) return res.send("Error fetching bookings: " + err);

    let table = `
    <html>
    <head>
      <title>All Bookings</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f5f5f5;
          padding: 30px;
        }

        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
        }

        table {
          width: 90%;
          margin: auto;
          border-collapse: collapse;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          background-color: #fff;
          border-radius: 8px;
          overflow: hidden;
        }

        th, td {
          padding: 12px 15px;
          text-align: center;
          border-bottom: 1px solid #ddd;
        }

        th {
          background-color: #ff7f50; /* Coral header */
          color: white;
          text-transform: uppercase;
        }

        tr:hover {
          background-color: #f1f1f1;
        }

        tr:last-child td {
          border-bottom: none;
        }

        td img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: 8px;
        }

      </style>
    </head>
    <body>
      <h2>All Bookings</h2>
      <table>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Destination</th>
          <th>Date</th>
          <th>Special Request</th>
          <th>Message</th>
        </tr>`;

    rows.forEach(b => {
      table += `
        <tr>
          <td>${b.id}</td>
          <td>${b.full_name}</td>
          <td>${b.email}</td>
          <td>${b.phone}</td>
          <td>${b.destination}</td>
          <td>${new Date(b.booking_date).toLocaleDateString()}</td>
          <td>${b.special_request || "N/A"}</td>
          <td>${b.message || "N/A"}</td>
        </tr>`;
    });

    table += `
      </table>
    </body>
    </html>
    `;
    res.send(table);
  });
});


const PORT = 7000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
