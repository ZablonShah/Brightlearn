// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to BrightLearn API 💡");
});

// Import routes
const userRoutes = require("./routes/users");
const courseRoutes = require("./routes/courses");

// Use routes
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found ❌" });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
