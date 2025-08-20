const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // so we can read JSON from React

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",   // your MySQL username
  password: "",   // your MySQL password
  database: "traveldb"
});

// ✅ Test connection
db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// ✅ Insert Booking (from React form)
app.post("/book", (req, res) => {
  const { name, email, phone, destination, date, message } = req.body;

  const sql = `INSERT INTO bookings (name, email, phone, destination, date, message) 
               VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [name, email, phone, destination, date, message], (err, result) => {
    if (err) {
      console.error("Insert error:", err);
      res.status(500).json({ error: "Failed to insert booking" });
    } else {
      res.json({ success: true, id: result.insertId });
    }
  });
});

// ✅ Get All Bookings
app.get("/bookings", (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    } else {
      res.json(results);
    }
  });
});

// ✅ Start Server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
