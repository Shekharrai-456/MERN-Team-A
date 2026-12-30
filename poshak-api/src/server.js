import express from "express";
import cors from "cors";
import config from "./config/config.js";
import connectDB from "./config/database.js";
import authRoutes from "./routes/auth.routes.js";
import cloudinaryConfig from "./config/cloudinary.js";
import multer from "multer";
import userRoutes from "./routes/user.routes.js"
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import adminRoutes from "./routes/admin.routes.js"


const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
connectDB();
cloudinaryConfig();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 3 * 1024 * 1024, // 3 MB
  }
}
);
// Test route
app.get("/", (req, res) => {
  res.send("Backend API is running!");
});
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

//route prefix
app.use("/api/user",userRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/user", upload.single("avatar"), userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products",upload.array("images",5),productRoutes);
app.use("/api/admin", adminRoutes);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});