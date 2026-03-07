const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve static files from the 'uploads' directory
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/companies", require("./routes/companyRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

// Generic error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    message: err.message || "An unexpected error occurred",
    ...(process.env.NODE_ENV === "development" && { error: err }), // Include full error in dev
  });
});

const PORT = process.env.PORT || 5000;

// Bind to all interfaces so the dev proxy and local requests reliably connect.
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} (pid=${process.pid})`);
});

server.on('error', (err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
