const mongoose = require("mongoose");

async function connectDB() {
  try {
    console.log("MongoDB URI loaded:", !!process.env.MONGO_URI);
    console.log("JWT Secret loaded:", !!process.env.JWT_SECRET);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error("Error code:", error.code);
    process.exit(1);
  }
}

module.exports = connectDB;