const express = require("express");
const path = require("path");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routing static files (HTML, CSS)
app.use(express.static(path.join(__dirname, "../")));

// Contoh route API
app.get("/api", (req, res) => {
  res.json({ message: "Server is running on Vercel!" });
});

// Import routes dari app.js kalau ada
require("../app")(app);

// Export (penting untuk Vercel)
module.exports = app;
