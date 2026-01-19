import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import eventRoutes from "./routes/eventRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

const app = express();
const port = 3000;

// DB Connection
await connectDB();

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "hive_events",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});
const upload = multer({ storage });

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => res.send("Hive API is running"));
app.use("/api/events", eventRoutes);
app.use("/api/auth", authRoutes);

// Image Upload Route
app.post("/api/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    res.status(200).json({ imageUrl: req.file.path });
  } catch (err) {
    res.status(500).json({ message: "Image upload failed" });
  }
});

app.listen(port, () =>
  console.log(`Server listening at http://localhost:${port}`),
);
