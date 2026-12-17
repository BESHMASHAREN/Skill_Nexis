
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// Create uploads folder if it doesn't exist
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Make uploaded images accessible
app.use("/uploads", express.static(uploadDir));

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");

    cb(null, uniqueName);
  },
});

// Accept image files only
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// Test route
app.get("/", (req, res) => {
  res.send("Image Upload API is running!");
});

// Image upload route
app.post("/api/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "Please select an image!",
    });
  }

  res.status(200).json({
    message: "Image uploaded successfully!",
    imageUrl: `http://localhost:5004/uploads/${req.file.filename}`,
    filename: req.file.filename,
  });
});

// Error handler
app.use((error, req, res, next) => {
  res.status(400).json({
    message: error.message,
  });
});

const PORT = 5004;

app.listen(PORT, () => {
  console.log(`Image Upload Server running on port ${PORT}`);
});
