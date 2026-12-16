
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const User = require("./models/User");
const protect = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "User Authentication API is running successfully!"
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected profile route
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    message: "Protected profile accessed successfully",
    user: req.user
  });
});

const PORT = process.env.PORT || 5001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
