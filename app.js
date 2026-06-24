const express = require("express");
const mongoose = require("mongoose");

const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/attendanceDB")
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// Routes
app.use(attendanceRoutes);

// Health Check API
app.get("/", (req, res) => {
  res.send("Attendance API Running...");
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});